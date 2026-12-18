"""Reads the calendars every minute and plans the next two weeks' rides (more while a board
shows more)."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass, field, replace
from datetime import datetime, timedelta
import logging
import time
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from .changes import Target
from .const import DAYS_WANTED, DOMAIN, DRIVERS, MAX_PLAN_DAYS, PLAN_DAYS, UPDATE_SECONDS
from .google import (
    CalendarEvent,
    EventNotes,
    GoogleApiDisabled,
    GoogleAuthError,
    GoogleCalendarApi,
    GoogleCalendarUnavailable,
    GoogleError,
)
from .lookups import RoutesLookups, Status
from .payload import plan_week
from .planner import RideEvent
from .settings import HubSettings
from .shared import Split, in_window, people_events, split_events
from .travel import DriveTimes
from .week import DayInput, EventRef, WeekInput, build_week, window

if TYPE_CHECKING:
    from . import MyDashLightConfigEntry
    from .outside_coordinator import OutsideCoordinator

_LOGGER = logging.getLogger(__name__)

SAVED_GRACE_SECONDS = 180
"""How long a saved change is shown over what Google lists, while its list catches up."""


@dataclass(slots=True)
class PlanData:
    updated: datetime
    time_zone: str
    days: list[dict[str, Any]]
    week: WeekInput
    unavailable: list[str] = field(default_factory=list)
    """Calendars that couldn't be read this time."""
    event_counts: dict[str, int] = field(default_factory=dict)
    drive_times: dict[str, Any] = field(default_factory=dict)
    """Where the drive times came from: see :data:`~.lookups.Status`."""
    needs_setup: str | None = None
    """``events_calendar`` until the shared family calendar is picked."""
    split: Split = field(default_factory=Split)

    def as_dict(self, days: list[dict[str, Any]] | None = None) -> dict[str, Any]:
        """The plan as the app and ``get_plan`` see it: every day, or just ``days``."""
        return {
            "updated": self.updated.isoformat(),
            "time_zone": self.time_zone,
            "unavailable_calendars": list(self.unavailable),
            "drive_times": dict(self.drive_times),
            "needs_setup": self.needs_setup,
            "days": self.days if days is None else days,
        }


class MyDashLightCoordinator(DataUpdateCoordinator[PlanData]):
    config_entry: MyDashLightConfigEntry

    def __init__(
        self,
        hass: HomeAssistant,
        entry: MyDashLightConfigEntry,
        api: GoogleCalendarApi,
        settings: HubSettings,
        lookups: RoutesLookups,
    ) -> None:
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=DOMAIN,
            update_interval=timedelta(seconds=UPDATE_SECONDS),
        )
        self.api = api
        self.settings = settings
        self.lookups = lookups
        self._unavailable: set[str] = set()
        self.outside: OutsideCoordinator | None = None
        self.not_left: Callable[[], list[dict[str, Any]]] | None = None
        """The drives whose driver hasn't left yet (see :class:`~.alerts.Notifier`)."""
        """The outside calendars, which go out with the plan."""
        self._saved: dict[tuple[str, str], tuple[EventNotes, float]] = {}
        """Notes this saved lately, by calendar and event id, with when (monotonic seconds)."""

    def note_saved(self, saved: list[tuple[str, EventNotes]]) -> None:
        """Remember notes just saved, so the next reads show them even if Google's list of
        events is a moment behind (it can be, right after a change)."""
        now = time.monotonic()
        for calendar_id, notes in saved:
            self._saved[(calendar_id, notes.id)] = (notes, now)

    def _with_saved(self, events: list[CalendarEvent]) -> list[CalendarEvent]:
        """``events`` with the notes saved lately in place of older ones Google still lists."""
        if not self._saved:
            return events
        now = time.monotonic()
        self._saved = {k: v for k, v in self._saved.items() if now - v[1] < SAVED_GRACE_SECONDS}
        out = []
        for e in events:
            found = self._saved.get((e.calendar_id, e.id))
            if found is not None:
                notes = found[0]
                if e.etag == notes.etag:
                    # Google lists it as saved now.
                    del self._saved[(e.calendar_id, e.id)]
                else:
                    e = replace(e, description=notes.description, title=notes.title or e.title, etag=notes.etag)
            out.append(e)
        return out

    @property
    def horizon(self) -> int:
        """How many days to plan: the two weeks a board starts with, or more while one shows more."""
        wanted: dict[object, int] = self.hass.data.get(DAYS_WANTED, {})
        return min(MAX_PLAN_DAYS, max([PLAN_DAYS, *wanted.values()]))

    async def _async_update_data(self) -> PlanData:
        tz = dt_util.get_default_time_zone()
        today = dt_util.now(tz).date()
        horizon = self.horizon
        start, end = window(today, horizon, tz)
        cal_id = self.settings.events_calendar
        events: list[CalendarEvent] = []
        unavailable: list[str] = []
        if cal_id:
            try:
                events = await self.api.async_list_events(cal_id, start, end)
            except GoogleAuthError as err:
                raise ConfigEntryAuthFailed(translation_domain=DOMAIN, translation_key="auth_failed") from err
            except GoogleApiDisabled as err:
                raise UpdateFailed(translation_domain=DOMAIN, translation_key="api_disabled") from err
            except GoogleCalendarUnavailable:
                unavailable.append(cal_id)
            except GoogleError as err:
                raise UpdateFailed(
                    translation_domain=DOMAIN,
                    translation_key="google_error",
                    translation_placeholders={"error": str(err)},
                ) from err
        self._note_unavailable(unavailable)
        events = self._with_saved(events)

        settings = self.settings
        split = split_events(events, settings.people, tz)
        lanes = people_events(split, {**settings.people.kids, **settings.people.parents})
        week = build_week(
            lanes,
            settings.roles,
            settings.directory,
            today,
            horizon,
            tz,
            settings.home_address,
            split.escorts,
            split.stays,
        )
        shown = in_window(split, [d.day for d in week.days])
        for day in week.days:
            day.all_day = shown[day.day.isoformat()]["all_day"]
            day.unplaced = shown[day.day.isoformat()]["unplaced"]
        now = dt_util.now(tz)
        days, drive = await self._async_plan(week, now)
        # Planning showed which trips it needs. Look those up, then plan again with them.
        if (await self.lookups.async_fill(drive, now)).added:
            days, drive = await self._async_plan(week, now)
        status: Status = self.lookups.status(now)
        return PlanData(
            updated=dt_util.utcnow(),
            time_zone=str(tz),
            days=days,
            week=week,
            unavailable=unavailable,
            event_counts={pid: len(evs) for pid, evs in lanes.items()},
            needs_setup=None if cal_id else "events_calendar",
            split=split,
            drive_times={
                "source": status,
                "looked_up": drive.used,
                "estimated": len(drive.misses),
                "lookups_today": self.lookups.cache.calls if self.lookups.cache.day == today.isoformat() else 0,
                "daily_limit": self.lookups.daily_limit,
            },
        )

    async def _async_plan(self, week: WeekInput, now: datetime) -> tuple[list[dict[str, Any]], DriveTimes]:
        cache = self.lookups.cache if self.lookups.status(now) not in ("off", "no_home") else None
        drive = DriveTimes(week, cache, self.settings.no_address_travel, now.timestamp())
        # Suggested fixes replan the day many times over, so keep that off the event loop.
        days = await self.hass.async_add_executor_job(plan_week, week, drive.travel_for, self.settings.planner, DRIVERS)
        return days, drive

    def payload(self, days: list[dict[str, Any]] | None = None) -> dict[str, Any] | None:
        """The plan for the app and ``get_plan``, with who's who and whether it's up to date."""
        if self.data is None:
            return None
        out = self.data.as_dict(days)
        directory = self.settings.directory
        out["people"] = {
            "drivers": [{"id": d, "name": directory.display(d)} for d in DRIVERS],
            "kids": [{"id": k.calendar_id, "name": k.name} for k in self.settings.roles.kids],
            "carpools": list(directory.carpools),
        }
        # Who each event is for, by its Google id, so the app can show it and change it.
        out["who"] = {
            event_id: {"people": list(people), "from_notes": noted}
            for event_id, (people, noted) in self.data.split.who.items()
        }
        # Outside calendars (a school's, a team's): their events not added yet, and the marks on
        # the ones that were (MyDashLight 0.30 and later). Left out when none are set up.
        if self.outside is not None and (outside := self.outside.payload()) is not None:
            out["outside"] = outside
        # Drives whose driver's phone still shows them at the start, past time to go.
        if self.not_left is not None and (late := self.not_left()):
            out["not_left"] = late
        error = None if self.last_update_success or self.last_exception is None else str(self.last_exception)
        out["status"] = {"ok": self.last_update_success, "error": error}
        return out

    def find(self, ride_id: str, day: str | None = None) -> tuple[DayInput, RideEvent, EventRef] | None:
        """A planned event by its id in the plan, preferring the day it's dropped off.

        An event that runs over several days is planned on each of them under the same id.
        ``day`` (an ISO date) looks only on that day.
        """
        found: list[tuple[DayInput, RideEvent, EventRef]] = [
            (d, e, d.refs[e.id])
            for d in (self.data.week.days if self.data else [])
            if day is None or d.day.isoformat() == day
            for e in d.events
            if e.id == ride_id
        ]
        return next((f for f in found if "drop" in f[2].sides), found[0] if found else None)

    def occurrences(self, calendar_id: str, series: str) -> list[Target]:
        """The planned occurrences of a repeating event."""
        out: dict[str, Target] = {}
        for d in self.data.week.days if self.data else []:
            for e in d.events:
                ref = d.refs[e.id]
                if ref.calendar_id == calendar_id and ref.recurring_id == series and ref.event_id not in out:
                    out[ref.event_id] = target_for(e, ref)
        return list(out.values())

    def _note_unavailable(self, unavailable: list[str]) -> None:
        now = set(unavailable)
        for cal_id in sorted(now - self._unavailable):
            _LOGGER.warning(
                "Can't read the calendar %s. It may have been deleted or unshared. "
                "Pick the calendars again in the MyDashLight options",
                cal_id,
            )
        for cal_id in sorted(self._unavailable - now):
            _LOGGER.info("The calendar %s can be read again", cal_id)
        self._unavailable = now


def target_for(event: RideEvent, ref: EventRef) -> Target:
    """Where to save a change to a planned event. Its start and end read and write times like
    "15 min early", when they're on this day."""
    return Target(
        ref.calendar_id,
        ref.event_id,
        event.start if "drop" in ref.sides else None,
        event.end if "pick" in ref.sides else None,
    )
