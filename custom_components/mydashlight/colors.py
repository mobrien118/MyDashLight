"""Colors events nobody is going to red in Google Calendar, and back when someone is again.

An event counts as not going when every card for it on the board is: its notes say
``Attending: no`` (the board's "isn't going" button), or its title starts with the old "NO"
prefix. Taking one person off a shared event that others still go to doesn't count.

Only red that MyDashLight added comes off again. It marks each event it colors with a private
property, which never shows in Google Calendar. An event someone colored red themselves is left
alone, and so is one someone recolors while it's marked: then only the mark comes off once
somebody is going again. Events that are over are left as they are.
"""

from __future__ import annotations

import asyncio
from collections.abc import Sequence
from dataclasses import dataclass
from datetime import datetime, tzinfo
import logging

from homeassistant.core import HomeAssistant, callback
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .google import NOT_GOING_COLOR, NOT_GOING_MARK, GoogleCalendarApi, GoogleConflict, GoogleError
from .reminders import at_minutes
from .week import DayInput

_LOGGER = logging.getLogger(__name__)


@dataclass(frozen=True, slots=True)
class ColorWrite:
    """A change to one event: make it red, or take MyDashLight's red off."""

    calendar_id: str
    event_id: str
    etag: str
    not_going: bool
    reset_color: bool = True
    """When taking the red off: whether the event is still red, so it goes back to the
    calendar's color. Someone else's color is kept."""


def color_writes(week: Sequence[DayInput], now: datetime, tz: tzinfo, enabled: bool = True) -> list[ColorWrite]:
    """What to change so each event nobody is going to is red, and each one MyDashLight made red
    that someone is going to again isn't. With ``enabled`` off, all of MyDashLight's red comes off."""
    going: dict[tuple[str, str], bool] = {}
    over: dict[tuple[str, str], bool] = {}
    refs = {}
    for day in week:
        for e in day.events:
            ref = day.refs[e.id]
            where = (ref.calendar_id, ref.event_id)
            refs[where] = ref
            going[where] = going.get(where, False) or e.attending
            ended = at_minutes(day.day, e.end, tz) <= now
            over[where] = over.get(where, True) and ended
    out: list[ColorWrite] = []
    for where, ref in refs.items():
        if over[where]:
            continue
        marked = dict(ref.private).get(NOT_GOING_MARK) == "1"
        if enabled and not going[where]:
            if not marked and ref.color != NOT_GOING_COLOR:
                out.append(ColorWrite(*where, ref.etag, True))
        elif marked:
            out.append(ColorWrite(*where, ref.etag, False, reset_color=ref.color == NOT_GOING_COLOR))
    return out


class NotGoingColors:
    """Keeps each event nobody is going to red in Google Calendar, after every new plan."""

    def __init__(self, hass: HomeAssistant, api: GoogleCalendarApi, lock: asyncio.Lock, enabled: bool) -> None:
        self.hass = hass
        self.api = api
        self.lock = lock
        self.enabled = enabled
        self._done: dict[tuple[str, str], str] = {}
        """Each event's etag after it was last changed, so a plan read before the save landed
        doesn't change it again."""
        self._task: asyncio.Task[None] | None = None
        self._failing = False

    @callback
    def async_plan_updated(self, week: Sequence[DayInput]) -> None:
        if self._task is not None and not self._task.done():
            return  # The next update catches anything this one would have.
        tz = dt_util.get_default_time_zone()
        writes = [
            w
            for w in color_writes(week, dt_util.now(tz), tz, self.enabled)
            if self._done.get((w.calendar_id, w.event_id)) != w.etag
        ]
        if writes:
            self._task = self.hass.async_create_background_task(self._async_save(writes), f"{DOMAIN} colors")

    @callback
    def async_stop(self) -> None:
        if self._task is not None:
            self._task.cancel()

    async def _async_save(self, writes: list[ColorWrite]) -> None:
        async with self.lock:
            for w in writes:
                try:
                    etag = await self.api.async_mark_not_going(
                        w.calendar_id, w.event_id, w.etag, w.not_going, reset_color=w.reset_color
                    )
                except GoogleConflict:
                    continue  # Changed since it was read. The next update reads it again.
                except GoogleError as err:
                    if not self._failing:
                        self._failing = True
                        _LOGGER.warning("Couldn't change an event's color in Google Calendar: %s", err)
                    continue
                self._failing = False
                self._done[(w.calendar_id, w.event_id)] = etag
