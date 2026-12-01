"""Outside calendars: what other people publish (a school, a team, a club), shown on the board.

An outside calendar is set up under Configure, with who it's for and, for a big one, which
events to keep ("1st/2nd Grade (Red)"). Its events show on the board dashed and grey, and
they're not on the family calendar. Tapping one adds it there ("Add to our calendar"), and only
then does it get rides. Turning a feed's Show switch off hides it all at once (Marty,
2026-12-01).

An added event is an ordinary event on the family calendar with two marks:

* a ``From: <feed>`` line in its Rides block, for people, and
* hidden (private) properties for MyDashLight: which feed, which event in it, and the date,
  time and place last copied from it.

Those let a later read of the feed tell "the feed moved it" from "you moved it":

* The feed moved it (or changed the place) and you didn't: the copy follows, marked so the
  board can say "Moved by <feed> · was 4:30".
* You both changed it, differently: yours stays, and the board asks "Use theirs / Keep ours".
* The feed doesn't list it any more: it stays, and the board asks "Remove it / Keep it".

Removing everything added from one feed is a board action, since it changes calendar data;
the feed itself is only configuration (Marty, 2026-12-01).

Pure module, no Home Assistant imports.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping, Sequence
from dataclasses import dataclass, field
from datetime import UTC as _UTC, date, datetime, time, timedelta, tzinfo
from typing import Any, Final, Literal

from .google import CalendarEvent
from .ical import FeedItem
from .notes import RIDES_HEADER

FEED_MARK: Final = "mydashlight_feed"
"""Private property: the id of the outside calendar an event was added from."""
ITEM_MARK: Final = "mydashlight_feed_item"
"""Private property: which event in that calendar (see :attr:`.ical.FeedItem.key`)."""
SYNCED_MARK: Final = "mydashlight_feed_synced"
"""Private property: the date, time and place last copied from the feed (see :func:`when_text`)."""
MOVED_MARK: Final = "mydashlight_feed_moved"
"""Private property: what the feed's last change replaced, so the board can say what moved."""
GONE_MARK: Final = "mydashlight_feed_gone"
"""Private property: "1" while the feed no longer lists it, "kept" once someone said keep it."""
OFFER_MARK: Final = "mydashlight_feed_offer"
"""Private property: the feed's change, when the family changed the copy too (see :func:`when_text`)."""
ALL_MARKS: Final = (FEED_MARK, ITEM_MARK, SYNCED_MARK, MOVED_MARK, GONE_MARK, OFFER_MARK)

FROM_LABEL: Final = "From"
SHOW_DAYS: Final = 7
"""How many days of an outside calendar the board shows: the board's own week."""
HORIZON_DAYS: Final = 120
"""How far ahead added events are kept in step with their feed, and "Add all like this" reaches."""
MAX_FEED_BYTES: Final = 8 * 1024 * 1024
"""The biggest calendar file read. A whole club's year is well under 1 MB."""
MAX_ITEMS: Final = 5000
"""The most events one outside calendar shows. A feed with more is cut, by date."""

GONE_ASKING: Final = "1"
GONE_KEPT: Final = "kept"


@dataclass(frozen=True, slots=True)
class OutsideFeed:
    """One outside calendar, as set up under Configure."""

    id: str
    name: str
    url: str = ""
    """Its iCal link (webcal:// already turned into https://), or "" for a Google calendar."""
    calendar_id: str = ""
    """One of the signed-in account's Google calendars, or "" for a link."""
    people: tuple[str, ...] = ()
    """Who it's for, by kid or driver id. Empty for everyone."""
    match: tuple[str, ...] = ()
    """Only events whose titles contain one of these (any case). Empty keeps every event."""
    show: bool = True
    """False hides it from the board. Events added from it stay as they are."""

    def keeps(self, title: str) -> bool:
        if not self.match:
            return True
        text = " ".join(title.split()).casefold()
        return any(" ".join(m.split()).casefold() in text for m in self.match if m.strip())

    def as_option(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "name": self.name,
            "url": self.url,
            "calendar_id": self.calendar_id,
            "people": list(self.people),
            "match": list(self.match),
            "show": self.show,
        }


def feeds_from(value: object, known_people: Iterable[str]) -> tuple[OutsideFeed, ...]:
    """The outside calendars saved in the options, skipping any that make no sense."""
    known = set(known_people)
    out: list[OutsideFeed] = []
    seen: set[str] = set()
    for raw in value if isinstance(value, list) else []:
        if not isinstance(raw, Mapping):
            continue
        fid = str(raw.get("id") or "").strip()
        url = str(raw.get("url") or "").strip()
        cal = str(raw.get("calendar_id") or "").strip()
        if not fid or fid in seen or not (url or cal):
            continue
        seen.add(fid)
        people = raw["people"] if isinstance(raw.get("people"), list) else []
        match = raw["match"] if isinstance(raw.get("match"), list) else []
        out.append(
            OutsideFeed(
                id=fid,
                name=" ".join(str(raw.get("name") or "").split()) or "Outside calendar",
                url="" if cal else url,
                calendar_id=cal,
                people=tuple(p for p in dict.fromkeys(str(p) for p in people) if p in known),
                match=tuple(m for m in (" ".join(str(x).split()) for x in match) if m),
                show=bool(raw.get("show", True)),
            )
        )
    return tuple(out)


def item_from_google(event: CalendarEvent) -> FeedItem:
    """An event on one of the account's own Google calendars, as an outside calendar's event.

    Google gives each occurrence of a repeating event an id of its own, which stays when that
    occurrence is moved, so the id alone says which event it is.
    """
    return FeedItem(
        uid=event.id,
        rid="",
        title=event.title,
        notes=event.description,
        location=event.location,
        start=event.start,
        end=event.end,
    )


# The date, time and place of an event, as one comparable string.


@dataclass(frozen=True, slots=True)
class When:
    start: datetime | date
    end: datetime | date
    location: str

    @property
    def all_day(self) -> bool:
        return not isinstance(self.start, datetime)


def when_text(start: datetime | date, end: datetime | date, location: str) -> str:
    """ "2026-12-01T23:00:00+00:00|2026-12-02T00:00:00+00:00|Field 3", or dates all day.

    Timed values are in UTC, so the same moment always reads the same.
    """

    def one(m: datetime | date) -> str:
        if isinstance(m, datetime):
            return m.astimezone(_UTC).isoformat()
        return m.isoformat()

    return f"{one(start)}|{one(end)}|{' '.join(location.split())}"


def read_when(text: str | None) -> When | None:
    if not text:
        return None
    parts = text.split("|", 2)
    if len(parts) != 3:
        return None
    try:
        start = _moment(parts[0])
        end = _moment(parts[1])
    except ValueError:
        return None
    if isinstance(start, datetime) != isinstance(end, datetime):
        return None
    return When(start, end, parts[2])


def _moment(text: str) -> datetime | date:
    if "T" in text:
        moment = datetime.fromisoformat(text)
        if moment.tzinfo is None:
            raise ValueError("no zone")
        return moment
    return date.fromisoformat(text)


def item_when(item: FeedItem) -> str:
    return when_text(item.start, item.end, item.location)


def event_when(event: CalendarEvent) -> str:
    return when_text(event.start, event.end, event.location)


# Keeping added events in step


@dataclass(frozen=True, slots=True)
class Copy:
    """An event on the family calendar that was added from an outside calendar."""

    event: CalendarEvent
    feed: str
    item: str
    synced: str
    moved: str = ""
    gone: str = ""
    offer: str = ""

    @property
    def original_start(self) -> datetime | date:
        """When the feed had it last: the start it was copied with."""
        found = read_when(self.synced)
        return found.start if found else self.event.start


def copy_of(event: CalendarEvent) -> Copy | None:
    """The marks on an event added from an outside calendar, or None for any other event."""
    marks = dict(event.private)
    feed, item = marks.get(FEED_MARK, ""), marks.get(ITEM_MARK, "")
    if not feed or not item:
        return None
    return Copy(
        event=event,
        feed=feed,
        item=item,
        synced=marks.get(SYNCED_MARK) or event_when(event),
        moved=marks.get(MOVED_MARK, ""),
        gone=marks.get(GONE_MARK, ""),
        offer=marks.get(OFFER_MARK, ""),
    )


SyncKind = Literal["follow", "offer", "gone", "back", "settled"]


@dataclass(frozen=True, slots=True)
class SyncStep:
    """One change to make to an added event so it's in step with its feed."""

    copy: Copy
    kind: SyncKind
    """``follow``: move it to where the feed has it now. ``offer``: you changed it too, so ask.
    ``gone``: the feed dropped it, so ask. ``back``: the feed lists it again. ``settled``: the
    copy already matches the feed's change (or the feed went back), so just note that."""
    when: When | None = None
    """For ``follow``, the date, time and place to move it to."""
    private: Mapping[str, str] = field(default_factory=dict)
    """The marks to save on it."""


def sync_steps(
    copies: Sequence[Copy],
    items: Mapping[str, FeedItem],
    read: Mapping[str, bool],
    window: tuple[datetime, datetime],
    tz: tzinfo,
) -> list[SyncStep]:
    """What to change on each added event, from what its feed lists now.

    ``items`` is every feed event read this time, by ``f"{feed}|{item key}"``. ``read`` says
    which feeds were read this time: nothing is decided for a feed that couldn't be. An event
    only counts as dropped when the feed was read and its last-copied start is in ``window``
    (the days the feed was read for).
    """
    steps: list[SyncStep] = []
    for copy in copies:
        if not read.get(copy.feed):
            continue
        item = items.get(f"{copy.feed}|{copy.item}")
        if item is None:
            if copy.gone or not _within(copy.original_start, window, tz):
                continue
            steps.append(SyncStep(copy, "gone", private={GONE_MARK: GONE_ASKING}))
            continue
        back: dict[str, str] = {GONE_MARK: ""} if copy.gone else {}
        theirs = item_when(item)
        ours = event_when(copy.event)
        if theirs == copy.synced:
            # The feed hasn't changed it since it was copied (or went back to that).
            if copy.offer:
                steps.append(SyncStep(copy, "settled", private={**back, OFFER_MARK: ""}))
            elif back:
                steps.append(SyncStep(copy, "back", private=back))
            continue
        if ours == theirs:
            # The family already made the same change.
            steps.append(SyncStep(copy, "settled", private={**back, SYNCED_MARK: theirs, OFFER_MARK: ""}))
            continue
        if ours == copy.synced:
            steps.append(
                SyncStep(
                    copy,
                    "follow",
                    When(item.start, item.end, item.location),
                    {**back, SYNCED_MARK: theirs, MOVED_MARK: copy.synced, OFFER_MARK: ""},
                )
            )
            continue
        if copy.offer != theirs:
            steps.append(SyncStep(copy, "offer", private={**back, OFFER_MARK: theirs}))
        elif back:
            steps.append(SyncStep(copy, "back", private=back))
    return steps


def _within(moment: datetime | date, window: tuple[datetime, datetime], tz: tzinfo) -> bool:
    at = moment if isinstance(moment, datetime) else datetime.combine(moment, time(0), tz)
    return window[0] <= at < window[1]


# Adding


def copy_notes(item: FeedItem, feed: OutsideFeed) -> str:
    """An added event's notes: the feed's own notes, then a Rides block saying where it's from."""
    body = item.notes.strip()
    block = f"{RIDES_HEADER}\n{FROM_LABEL}: {feed.name}"
    return f"{body}\n\n{block}" if body else block


def copy_marks(feed: OutsideFeed, item: FeedItem) -> dict[str, str]:
    return {FEED_MARK: feed.id, ITEM_MARK: item.key, SYNCED_MARK: item_when(item)}


def alike(items: Iterable[FeedItem], item: FeedItem, today: date, tz: tzinfo) -> list[FeedItem]:
    """The feed's events from today on with the same title as ``item``, ``item`` included:
    the rest of a season of practices, when the feed lists each one separately."""
    title = " ".join(item.title.split()).casefold()
    return [
        i
        for i in items
        if " ".join(i.title.split()).casefold() == title and _day_of(i.start, tz) >= today and i.all_day == item.all_day
    ]


def _day_of(moment: datetime | date, tz: tzinfo) -> date:
    return moment.astimezone(tz).date() if isinstance(moment, datetime) else moment


# What the board shows


@dataclass(frozen=True, slots=True)
class FeedRead:
    """One outside calendar's events this time, and whether reading it worked."""

    feed: OutsideFeed
    items: tuple[FeedItem, ...] = ()
    ok: bool = True
    error: str = ""


def board_payload(
    reads: Sequence[FeedRead],
    copies: Sequence[Copy],
    today: date,
    tz: tzinfo,
    days: int = SHOW_DAYS,
) -> dict[str, Any]:
    """The outside calendars as the board needs them.

    ``days``: each shown feed's events on each of the board's days that aren't added yet,
    by date. ``copies``: each added event's feed and marks, by its Google event id. ``feeds``:
    each feed's name, who it's for, whether it's shown, how many events added from it are
    still to come, and whether the last read worked.
    """
    added = {(c.feed, c.item) for c in copies}
    names = {r.feed.id: r.feed.name for r in reads}
    shown_days: dict[str, list[dict[str, Any]]] = {(today + timedelta(days=n)).isoformat(): [] for n in range(days)}
    last = today + timedelta(days=days - 1)
    for read in reads:
        if not read.feed.show:
            continue
        titles: dict[str, int] = {}
        for i in read.items:
            if (read.feed.id, i.key) not in added and _day_of(i.start, tz) >= today:
                key = " ".join(i.title.split()).casefold()
                titles[key] = titles.get(key, 0) + 1
        for item in read.items:
            if (read.feed.id, item.key) in added:
                continue
            first, final = _days_of(item, tz)
            for n in range((min(final, last) - max(first, today)).days + 1):
                day = max(first, today) + timedelta(days=n)
                shown_days[day.isoformat()].append(
                    _item_dict(
                        read.feed, item, day, first, final, tz, titles.get(" ".join(item.title.split()).casefold(), 1)
                    )
                )
    for items in shown_days.values():
        items.sort(key=lambda x: (not x["all_day"], x["start"], x["title"]))
    future = {r.feed.id: 0 for r in reads}
    for c in copies:
        if c.feed in future and _day_of(c.event.start, tz) >= today:
            future[c.feed] += 1
    return {
        "feeds": [
            {
                "id": r.feed.id,
                "name": r.feed.name,
                "people": list(r.feed.people),
                "show": r.feed.show,
                "added": future.get(r.feed.id, 0),
                "ok": r.ok,
            }
            for r in reads
        ],
        "days": shown_days,
        "copies": {c.event.id: _copy_dict(c, names.get(c.feed, ""), tz) for c in copies if c.feed in names},
    }


def _days_of(item: FeedItem, tz: tzinfo) -> tuple[date, date]:
    """An event's first and last days. A timed one shows on the day it starts."""
    if isinstance(item.start, datetime):
        day = _day_of(item.start, tz)
        return day, day
    assert isinstance(item.end, date)
    return item.start, max(item.start, item.end - timedelta(days=1))


def _minutes(moment: datetime | date, day: date, tz: tzinfo) -> int:
    if not isinstance(moment, datetime):
        return 0
    local = moment.astimezone(tz)
    return (local.date() - day).days * 1440 + local.hour * 60 + local.minute


def _item_dict(
    feed: OutsideFeed, item: FeedItem, day: date, first: date, last: date, tz: tzinfo, alike_count: int
) -> dict[str, Any]:
    start = _minutes(item.start, day, tz)
    end = _minutes(item.end, day, tz) if not item.all_day else 1440
    return {
        "feed": feed.id,
        "key": item.key,
        "title": item.title or "(No title)",
        "all_day": item.all_day,
        "start": start,
        "end": max(start, end),
        "first": first.isoformat(),
        "last": last.isoformat(),
        "place": item.location,
        "notes": _short(item.notes),
        "people": list(feed.people),
        "alike": alike_count,
    }


def _short(text: str, limit: int = 600) -> str:
    plain = "\n".join(line.rstrip() for line in text.replace("\r", "").split("\n")).strip()
    return plain if len(plain) <= limit else plain[: limit - 1].rstrip() + "…"


def _copy_dict(copy: Copy, feed_name: str, tz: tzinfo) -> dict[str, Any]:
    out: dict[str, Any] = {"feed": copy.feed, "feed_name": feed_name, "gone": copy.gone == GONE_ASKING}
    moved = read_when(copy.moved) if copy.moved else None
    now = read_when(copy.synced)
    if moved is not None and now is not None and moved != now:
        out["moved"] = _change(moved, now, tz)
    offer = read_when(copy.offer) if copy.offer else None
    if offer is not None:
        out["offer"] = {**_change(When(copy.event.start, copy.event.end, copy.event.location), offer, tz)}
    return out


def _change(before: When, after: When, tz: tzinfo) -> dict[str, Any]:
    """What a change did, for the board's wording: the old and new day and clock times, and
    whether the place changed."""

    def day_clock(w: When) -> tuple[str, int | None, int | None]:
        if isinstance(w.start, datetime):
            local = w.start.astimezone(tz)
            end = w.end.astimezone(tz) if isinstance(w.end, datetime) else local
            return local.date().isoformat(), local.hour * 60 + local.minute, end.hour * 60 + end.minute
        return w.start.isoformat(), None, None

    b_day, b_start, b_end = day_clock(before)
    a_day, a_start, a_end = day_clock(after)
    return {
        "was_date": b_day,
        "was_start": b_start,
        "was_end": b_end,
        "date": a_day,
        "start": a_start,
        "end": a_end,
        "place": after.location if after.location != before.location else None,
        "was_place": before.location if after.location != before.location else None,
    }
