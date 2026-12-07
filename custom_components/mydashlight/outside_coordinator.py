"""Reads the outside calendars every half hour, and keeps the events added from them in step.

Each outside calendar is an iCal link (read here) or one of the account's own Google calendars.
The events added from them are found on the family calendar by their hidden mark. A feed that
can't be read keeps what it showed last, and nothing added from it is changed or flagged until
it can be read again.
"""

from __future__ import annotations

import asyncio
from collections.abc import Sequence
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
from .notes import parse_notes, write_notes
from .outside import (
    FEED_MARK,
    GONE_KEPT,
    HORIZON_DAYS,
    ITEM_MARK,
    MAX_FEED_BYTES,
    MAX_ITEMS,
    MOVED_MARK,
    OFFER_MARK,
    SHOW_DAYS,
    SYNCED_MARK,
    Copy,
    FeedRead,
    OutsideFeed,
    SyncStep,
    alike,
    auto_plan,
    board_payload,
    copy_marks,
    copy_notes,
    copy_of,
    held_back,
    item_from_google,
    read_when,
    sync_steps,
    untouched,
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


def _clock(moment: datetime | date) -> int | None:
    """A timed event's start or end in minutes after midnight, in Home Assistant's time zone."""
    if not isinstance(moment, datetime):
        return None
    local = moment.astimezone(dt_util.get_default_time_zone())
    return local.hour * 60 + local.minute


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
        self._held: dict[str, tuple[FeedItem, ...]] = {}
        """For a feed set to add automatically: events it wanted to add, too many at once."""
        self._skipped: dict[str, set[str]] = {}
        """Events the board said "Not now" to, by feed: not added by themselves till a restart."""
        self._deleted: dict[str, set[str]] = {}
        """Events added from a feed that someone deleted while the feed still lists them, by feed."""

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
        before = self.data.copies if self.data else None
        copies = await self._copies(feeds, start, end)
        if not self.settings.events_calendar:
            return OutsideData(reads=reads, copies=copies, today=today)
        self._note_deleted(reads, before, copies)
        items = {f"{r.feed.id}|{i.key}": i for r in reads for i in r.items}
        steps = held_back(sync_steps(copies, items, {r.feed.id: r.ok for r in reads}, (start, end), tz))
        todo: list[SyncStep] = []
        adds: list[tuple[OutsideFeed, tuple[FeedItem, ...]]] = []
        removes: list[Copy] = []
        for read in reads:
            feed = read.feed
            leave_out = await self._leave_out(feed, start, end) if feed.auto else set()
            if leave_out is None:
                todo.extend(s for s in steps if s.copy.feed == feed.id)
                continue
            plan = auto_plan(feed, read, copies, steps, leave_out, self._untouched, today, tz)
            todo.extend(plan.steps)
            removes.extend(plan.remove)
            if plan.add:
                adds.append((feed, plan.add))
            if plan.held:
                self._held[feed.id] = plan.held
            else:
                self._held.pop(feed.id, None)
        if todo or adds or removes:
            await self._apply(todo, removes)
            for feed, new in adds:
                await self._add_items(feed, new, list(feed.people), "")
            copies = await self._copies(feeds, start, end)
        return OutsideData(reads=reads, copies=copies, today=today)

    def _note_deleted(self, reads: list[FeedRead], before: list[Copy] | None, now: list[Copy]) -> None:
        """Remembers events someone deleted from the family calendar while their feed still lists
        them, so a feed set to add automatically doesn't add them back."""
        if before is None:
            return
        listed = {(r.feed.id, i.key) for r in reads if r.ok for i in r.items}
        still = {(c.feed, c.item) for c in now}
        for c in before:
            if (c.feed, c.item) not in still and (c.feed, c.item) in listed:
                self._deleted.setdefault(c.feed, set()).add(c.item)

    async def _leave_out(self, feed: OutsideFeed, start: datetime, end: datetime) -> set[str] | None:
        """The events a feed set to add automatically mustn't add: ones deleted from the family
        calendar (Google keeps them a while), or that the board said "Not now" to. None when that
        can't be told, so nothing is added this time."""
        try:
            gone = await self.api.async_deleted_marks(
                self.settings.events_calendar, start, end, (FEED_MARK, feed.id), ITEM_MARK
            )
        except GoogleAuthError:
            raise
        except GoogleError as err:
            _LOGGER.warning("Couldn't check the events deleted from %s: %s", feed.name, err)
            return None
        return gone | self._deleted.get(feed.id, set()) | self._skipped.get(feed.id, set())

    def _untouched(self, copy: Copy) -> bool:
        feed = next((f for f in self.settings.outside if f.id == copy.feed), None)
        start, end = _clock(copy.event.start), _clock(copy.event.end)
        rides = parse_notes(copy.event.description, self.settings.directory, start, end)
        return untouched(copy, rides, feed, start)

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

    async def _apply(self, steps: list[SyncStep], removes: list[Copy] | None = None) -> None:
        cal = self.settings.events_calendar
        async with self.write_lock:
            for copy in removes or []:
                try:
                    await self.api.async_delete_event(cal, copy.event.id, copy.event.etag)
                except GoogleConflict:
                    continue  # Changed meanwhile: the next read decides again.
                except GoogleError as err:
                    _LOGGER.warning("Couldn't remove %s, which its outside calendar dropped: %s", copy.event.title, err)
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
        return board_payload(self.data.reads, self.data.copies, today, tz, SHOW_DAYS, self._held)

    # Changes from the board

    async def async_add(
        self,
        feed_id: str,
        key: str,
        people: list[str],
        title: str,
        every: bool,
        *,
        arrive_early: int | None = None,
        built_in: int | None = None,
    ) -> int:
        """Add an outside event to the family calendar, or every one from today with its title.
        ``arrive_early`` and ``built_in`` are minutes, or None for the outside calendar's own
        settings. Returns how many were added. Raises :class:`HomeAssistantError` when it can't
        be found."""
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
        n = await self._add_items(
            feed, [i for i in items if i.key not in added], people, title, item.title, arrive_early, built_in
        )
        await self.async_refresh()
        return n

    async def _add_items(
        self,
        feed: OutsideFeed,
        items: Sequence[FeedItem],
        people: list[str],
        title: str,
        titled: str = "",
        arrive_early: int | None = None,
        built_in: int | None = None,
    ) -> int:
        """Adds feed events to the family calendar for ``people``. Each is named for who it's for
        and its own title ("Ben Climbing"), except that events titled ``titled`` get ``title``
        when one is given. Each gets the feed's Arrive early and Times already include, or
        ``arrive_early`` and ``built_in`` when given. Returns how many."""
        cal = self.settings.events_calendar
        people_text = names_text(people, self.settings.people)
        wanted = " ".join(title.split())
        n = 0
        async with self.write_lock:
            for it in items:
                name = wanted if wanted and it.title == titled else f"{people_text} {it.title}".strip()
                notes = copy_notes(it, feed, arrive_early, built_in)
                # Say who it's for in the notes when the title doesn't.
                if people and set(read_title(name, self.settings.people).people) != set(people):
                    notes = write_notes(notes, self.settings.directory, people=people_text)
                await self.api.async_add_event(
                    cal, _local(it.start), _local(it.end), name, notes, it.location, copy_marks(feed, it)
                )
                n += 1
        return n

    async def async_answer_held(self, feed_id: str, add: bool) -> int:
        """Answers the board's question about a feed that wanted to add too many events at once:
        add them all, or not now. Returns how many were added."""
        held = self._held.pop(feed_id, ())
        feed = next((f for f in self.settings.outside if f.id == feed_id), None)
        if feed is None or not held:
            raise HomeAssistantError("That calendar isn't waiting to add anything now")
        n = 0
        if add:
            n = await self._add_items(feed, held, list(feed.people), "")
        else:
            self._skipped.setdefault(feed_id, set()).update(i.key for i in held)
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
