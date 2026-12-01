"""Reads the outside calendars every half hour, and keeps the events added from them in step.

Each outside calendar is an iCal link (read here) or one of the account's own Google calendars.
The events added from them are found on the family calendar by their hidden mark. A feed that
can't be read keeps what it showed last, and nothing added from it is changed or flagged until
it can be read again.
"""

from __future__ import annotations

import asyncio
from dataclasses import dataclass, field
from datetime import date, datetime, timedelta
import logging
from typing import TYPE_CHECKING, Any

from aiohttp import ClientError, ClientSession, ClientTimeout
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util

from .const import DOMAIN, OUTSIDE_UPDATE_MINUTES
from .google import CalendarEvent, GoogleAuthError, GoogleCalendarApi, GoogleConflict, GoogleError
from .ical import FeedError, FeedItem, read_calendar
from .menu_feed import webcal_to_https
from .notes import write_notes
from .outside import (
    FEED_MARK,
    GONE_KEPT,
    HORIZON_DAYS,
    MAX_FEED_BYTES,
    MAX_ITEMS,
    MOVED_MARK,
    OFFER_MARK,
    SHOW_DAYS,
    SYNCED_MARK,
    Copy,
    FeedRead,
    OutsideFeed,
    alike,
    board_payload,
    copy_marks,
    copy_notes,
    copy_of,
    item_from_google,
    read_when,
    sync_steps,
)
from .settings import HubSettings
from .who import names_text, read_title

if TYPE_CHECKING:
    from . import MyDashLightConfigEntry

_LOGGER = logging.getLogger(__name__)

_TIMEOUT = ClientTimeout(total=45)


async def async_fetch_feed(session: ClientSession, url: str, start: datetime, end: datetime, tz: Any) -> list[FeedItem]:
    """The events in the calendar at ``url`` from ``start`` to ``end``. Raises :class:`FeedError`."""
    try:
        async with session.get(webcal_to_https(url), timeout=_TIMEOUT) as resp:
            if resp.status >= 400:
                raise FeedError(f"The calendar answered with HTTP {resp.status}")
            raw = bytearray()
            async for chunk in resp.content.iter_chunked(64 * 1024):
                raw += chunk
                if len(raw) > MAX_FEED_BYTES:
                    raise FeedError("The calendar is too big")
    except (ClientError, TimeoutError, ValueError) as err:
        raise FeedError(f"The calendar couldn't be read: {err}") from err
    text = raw.decode("utf-8", errors="replace")
    if "END:VCALENDAR" not in text.upper() and "BEGIN:VCALENDAR" in text.upper():
        # Cut short: the events after the cut would look dropped.
        raise FeedError("The calendar was cut short")
    return read_calendar(text, start, end, tz)[:MAX_ITEMS]


def _local(moment: datetime | date) -> datetime | date:
    """A time in Home Assistant's time zone, the way the family's own events are written."""
    if isinstance(moment, datetime):
        return moment.astimezone(dt_util.get_default_time_zone())
    return moment


@dataclass(slots=True)
class OutsideData:
    reads: list[FeedRead] = field(default_factory=list)
    copies: list[Copy] = field(default_factory=list)
    today: date = field(default_factory=date.today)

    def item(self, feed_id: str, key: str) -> tuple[OutsideFeed, FeedItem] | None:
        for read in self.reads:
            if read.feed.id == feed_id:
                found = next((i for i in read.items if i.key == key), None)
                return (read.feed, found) if found else None
        return None


class OutsideCoordinator(DataUpdateCoordinator[OutsideData]):
    config_entry: MyDashLightConfigEntry

    def __init__(
        self,
        hass: HomeAssistant,
        entry: MyDashLightConfigEntry,
        api: GoogleCalendarApi,
        settings: HubSettings,
        write_lock: asyncio.Lock,
        session: ClientSession,
    ) -> None:
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=f"{DOMAIN}_outside",
            update_interval=timedelta(minutes=OUTSIDE_UPDATE_MINUTES),
        )
        self.api = api
        self.settings = settings
        self.write_lock = write_lock
        self.session = session
        self._last: dict[str, tuple[FeedItem, ...]] = {}
        """Each feed's events from the last read that worked, for when a read fails."""

    def window(self, today: date) -> tuple[datetime, datetime]:
        tz = dt_util.get_default_time_zone()
        start = datetime.combine(today - timedelta(days=1), datetime.min.time(), tz)
        return start, start + timedelta(days=HORIZON_DAYS + 1)

    async def _async_update_data(self) -> OutsideData:
        tz = dt_util.get_default_time_zone()
        today = dt_util.now(tz).date()
        start, end = self.window(today)
        feeds = self.settings.outside
        reads = list(await asyncio.gather(*(self._read(f, start, end) for f in feeds)))
        copies = await self._copies(feeds, start, end)
        if self.settings.events_calendar and copies:
            items = {f"{r.feed.id}|{i.key}": i for r in reads for i in r.items}
            steps = sync_steps(copies, items, {r.feed.id: r.ok for r in reads}, (start, end), tz)
            if steps:
                await self._apply(steps)
                copies = await self._copies(feeds, start, end)
        return OutsideData(reads=reads, copies=copies, today=today)

    async def _read(self, feed: OutsideFeed, start: datetime, end: datetime) -> FeedRead:
        tz = dt_util.get_default_time_zone()
        try:
            if feed.calendar_id:
                events = await self.api.async_list_events(feed.calendar_id, start, end)
                items = [item_from_google(e) for e in events if not e.declined]
            else:
                items = await async_fetch_feed(self.session, feed.url, start, end, tz)
        except GoogleAuthError:
            raise
        except (FeedError, GoogleError) as err:
            _LOGGER.warning("Couldn't read the outside calendar %s: %s", feed.name, err)
            return FeedRead(feed, self._last.get(feed.id, ()), ok=False, error=str(err))
        kept = tuple(i for i in items if feed.keeps(i.title))
        self._last[feed.id] = kept
        return FeedRead(feed, kept)

    async def _copies(self, feeds: tuple[OutsideFeed, ...], start: datetime, end: datetime) -> list[Copy]:
        cal = self.settings.events_calendar
        if not cal or not feeds:
            return []
        out: list[Copy] = []
        for feed in feeds:
            try:
                events = await self.api.async_list_events(cal, start, end, marked=(FEED_MARK, feed.id))
            except GoogleAuthError:
                raise
            except GoogleError as err:
                _LOGGER.warning("Couldn't read the events added from %s: %s", feed.name, err)
                continue
            out.extend(c for e in events if (c := copy_of(e)) is not None)
        return out

    async def _apply(self, steps: list[Any]) -> None:
        cal = self.settings.events_calendar
        async with self.write_lock:
            for step in steps:
                event: CalendarEvent = step.copy.event
                try:
                    if step.kind == "follow" and step.when is not None:
                        await self.api.async_change_event(
                            cal,
                            event.id,
                            event.etag,
                            start=_local(step.when.start),
                            end=_local(step.when.end),
                            location=step.when.location,
                            private=step.private,
                        )
                    else:
                        await self.api.async_change_event(cal, event.id, event.etag, private=step.private)
                except GoogleConflict:
                    continue  # Changed meanwhile: the next read decides again.
                except GoogleError as err:
                    _LOGGER.warning("Couldn't keep %s in step with its outside calendar: %s", event.title, err)

    def payload(self) -> dict[str, Any] | None:
        """The outside calendars for the board (see :func:`.outside.board_payload`)."""
        if self.data is None or not self.settings.outside:
            return None
        tz = dt_util.get_default_time_zone()
        today = dt_util.now(tz).date()
        return board_payload(self.data.reads, self.data.copies, today, tz, SHOW_DAYS)

    # Changes from the board

    async def async_add(self, feed_id: str, key: str, people: list[str], title: str, every: bool) -> int:
        """Add an outside event to the family calendar, or every one from today with its title.
        Returns how many were added. Raises :class:`HomeAssistantError` when it can't be found."""
        cal = self.settings.events_calendar
        data = self.data
        found = data.item(feed_id, key) if data else None
        if not cal or data is None or found is None:
            raise HomeAssistantError("That event isn't on the outside calendar any more")
        feed, item = found
        tz = dt_util.get_default_time_zone()
        read = next(r for r in data.reads if r.feed.id == feed_id)
        added = {c.item for c in data.copies if c.feed == feed_id}
        items = alike(read.items, item, dt_util.now(tz).date(), tz) if every else [item]
        if item not in items:
            items.insert(0, item)
        people_text = names_text(people, self.settings.people)
        default = f"{people_text} {item.title}".strip()
        wanted = " ".join(title.split()) or default
        n = 0
        async with self.write_lock:
            for it in items:
                if it.key in added:
                    continue
                name = wanted if it.title == item.title else f"{people_text} {it.title}".strip()
                notes = copy_notes(it, feed)
                # Say who it's for in the notes when the title doesn't.
                if people and set(read_title(name, self.settings.people).people) != set(people):
                    notes = write_notes(notes, self.settings.directory, people=people_text)
                await self.api.async_add_event(
                    cal, _local(it.start), _local(it.end), name, notes, it.location, copy_marks(feed, it)
                )
                n += 1
        await self.async_refresh()
        return n

    async def async_remove_all(self, feed_id: str) -> int:
        """Delete every event added from one outside calendar, from today on. Returns how many."""
        cal = self.settings.events_calendar
        if not cal:
            return 0
        tz = dt_util.get_default_time_zone()
        today = dt_util.now(tz).date()
        start = datetime.combine(today, datetime.min.time(), tz)
        end = start + timedelta(days=HORIZON_DAYS * 3)
        events = await self.api.async_list_events(cal, start, end, marked=(FEED_MARK, feed_id))
        n = 0
        async with self.write_lock:
            for e in events:
                if e.recurring_id:
                    continue  # Added events never repeat; one that does was made by hand.
                await self.api.async_delete_event(cal, e.id)
                n += 1
        await self.async_refresh()
        return n

    async def async_settle(self, event_id: str, choice: str) -> None:
        """Answer the board's question about an added event: for one the feed dropped, ``keep``
        or ``remove``; for one you both changed, ``theirs`` or ``ours``."""
        cal = self.settings.events_calendar
        copy = next((c for c in (self.data.copies if self.data else []) if c.event.id == event_id), None)
        if not cal or copy is None:
            raise HomeAssistantError("That event isn't one added from an outside calendar")
        event = copy.event
        async with self.write_lock:
            if choice == "remove":
                await self.api.async_delete_event(cal, event.id, event.etag)
            elif choice == "keep":
                await self.api.async_change_event(
                    cal, event.id, event.etag, private={"mydashlight_feed_gone": GONE_KEPT}
                )
            elif choice == "ours":
                # Their change is noted as seen, so it isn't asked again unless they change it again.
                await self.api.async_change_event(
                    cal, event.id, event.etag, private={SYNCED_MARK: copy.offer, OFFER_MARK: ""}
                )
            elif choice == "theirs" and (when := read_when(copy.offer)) is not None:
                await self.api.async_change_event(
                    cal,
                    event.id,
                    event.etag,
                    start=_local(when.start),
                    end=_local(when.end),
                    location=when.location,
                    private={SYNCED_MARK: copy.offer, OFFER_MARK: "", MOVED_MARK: ""},
                )
        await self.async_refresh()
