"""Reads the events out of a published calendar (an iCal feed), with repeats expanded.

Schools, teams and clubs publish their calendars as an iCal link to subscribe to. This reads
one: each event's id (its UID), title, notes, place, start and end, with a repeating event
turned into its occurrences in a window of days, moved or cancelled occurrences applied, and
time zones honoured.

It covers what published calendars use in practice: daily, weekly, monthly and yearly repeats
with an interval, a count or an end, weekdays (with "2nd Tuesday" or "last Friday"), days of the
month, months, BYSETPOS, skipped dates (EXDATE) and extra dates (RDATE). A rule it can't follow
counts as no repeat, so the first occurrence still shows.

Pure module, no Home Assistant imports.
"""

from __future__ import annotations

from collections.abc import Iterator
from dataclasses import dataclass, field
from datetime import UTC, date, datetime, time, timedelta, tzinfo
import re
from typing import Final
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

MAX_OCCURRENCES: Final = 3000
"""How many occurrences of one repeating event are worked through at most, from its start."""

# Outlook and Exchange name time zones their own way. The ones a US family is likely to meet.
_WINDOWS_ZONES: Final = {
    "eastern standard time": "America/New_York",
    "central standard time": "America/Chicago",
    "mountain standard time": "America/Denver",
    "us mountain standard time": "America/Phoenix",
    "pacific standard time": "America/Los_Angeles",
    "alaskan standard time": "America/Anchorage",
    "hawaiian standard time": "Pacific/Honolulu",
    "gmt standard time": "Europe/London",
    "utc": "UTC",
}
_DURATION_RE: Final = re.compile(
    r"^([+-])?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$", re.IGNORECASE
)
_BYDAY_RE: Final = re.compile(r"^([+-]?\d{1,2})?(MO|TU|WE|TH|FR|SA|SU)$", re.IGNORECASE)
_WEEKDAYS: Final = ("MO", "TU", "WE", "TH", "FR", "SA", "SU")


class FeedError(Exception):
    """The calendar couldn't be read: not a calendar, or not one with events in it."""


@dataclass(frozen=True, slots=True)
class FeedItem:
    """One occurrence of an event in a published calendar."""

    uid: str
    """The event's id in the feed. All of a repeating event's occurrences share it."""
    rid: str
    """Which occurrence of a repeating event this is: its original start ("2026-12-01T23:00:00Z",
    or "2026-12-01" all day), or "" for an event that doesn't repeat."""
    title: str
    notes: str
    location: str
    start: datetime | date
    """Aware, or a date for an all-day event."""
    end: datetime | date
    """Aware, or the day after the last day for an all-day event."""

    @property
    def all_day(self) -> bool:
        return not isinstance(self.start, datetime)

    @property
    def key(self) -> str:
        """The occurrence's id in the feed, which stays put when the feed moves it."""
        return f"{self.uid}|{self.rid}"


@dataclass(slots=True)
class _Prop:
    value: str
    params: dict[str, str]


@dataclass(slots=True)
class _Event:
    props: dict[str, list[_Prop]] = field(default_factory=dict)

    def one(self, name: str) -> _Prop | None:
        found = self.props.get(name)
        return found[0] if found else None

    def text(self, name: str) -> str:
        prop = self.one(name)
        return _unescape(prop.value).strip() if prop else ""


def read_calendar(text: str, start: datetime, end: datetime, tz: tzinfo) -> list[FeedItem]:
    """The occurrences in ``text`` (an iCal calendar) that overlap ``start`` to ``end``.

    Times with no zone are read in ``tz``. Cancelled events and occurrences are left out.
    Raises :class:`FeedError` when ``text`` isn't a calendar.
    """
    if "BEGIN:VCALENDAR" not in text[:2000].upper():
        raise FeedError("Not an iCal calendar")
    events = _events(text)
    masters: dict[str, _Event] = {}
    overrides: dict[str, dict[str, _Event]] = {}
    singles: list[_Event] = []
    for ev in events:
        uid = ev.text("UID")
        if ev.one("DTSTART") is None:
            continue
        if not uid:
            singles.append(ev)
        elif ev.one("RECURRENCE-ID") is not None:
            rid = _rid(_moment(ev.one("RECURRENCE-ID"), tz))
            if rid:
                overrides.setdefault(uid, {})[rid] = ev
        elif uid not in masters:
            masters[uid] = ev
        else:
            # The same UID twice without RECURRENCE-ID: some feeds do this for separate events.
            singles.append(ev)

    out: list[FeedItem] = []
    for uid, ev in masters.items():
        moved = overrides.pop(uid, {})
        repeats = ev.one("RRULE") is not None or ev.one("RDATE") is not None
        for first, last in _occurrences(ev, tz, end):
            rid = _rid(first) if repeats else ""
            if rid in moved:
                continue  # Its moved version is added below.
            if _overlaps(first, last, start, end, tz) and (item := _item(ev, uid, rid, first, last)):
                out.append(item)
        for rid, override in moved.items():
            span = _span(override, tz)
            if span and _overlaps(*span, start, end, tz) and (item := _item(override, uid, rid, *span)):
                out.append(item)
    for orphan_uid, moved in overrides.items():
        # An occurrence whose repeating event isn't in the feed: show it as it is.
        for rid, override in moved.items():
            span = _span(override, tz)
            if span and _overlaps(*span, start, end, tz) and (item := _item(override, orphan_uid, rid, *span)):
                out.append(item)
    for n, ev in enumerate(singles):
        if (span := _span(ev, tz)) and _overlaps(*span, start, end, tz):
            uid = ev.text("UID") or f"no-uid-{n}-{ev.text('SUMMARY')}-{_rid(span[0])}"
            # A second event under a UID already used gets its start for an id of its own.
            rid = _rid(span[0]) if ev.text("UID") else ""
            if (item := _item(ev, uid, rid, *span)) is not None:
                out.append(item)
    out.sort(key=lambda i: (_sort_moment(i.start, tz), i.title))
    return out


def _item(ev: _Event, uid: str, rid: str, start: datetime | date, end: datetime | date) -> FeedItem | None:
    if ev.text("STATUS").upper() == "CANCELLED":
        return None
    return FeedItem(
        uid=uid,
        rid=rid,
        title=" ".join(ev.text("SUMMARY").split()),
        notes=ev.text("DESCRIPTION"),
        location=" ".join(ev.text("LOCATION").split()),
        start=start,
        end=end,
    )


# Reading the text


def _events(text: str) -> list[_Event]:
    events: list[_Event] = []
    current: _Event | None = None
    depth = 0
    for line in _unfold(text):
        upper = line.upper()
        if upper == "BEGIN:VEVENT":
            current, depth = _Event(), 0
            continue
        if current is None:
            continue
        if upper.startswith("BEGIN:"):
            depth += 1  # A VALARM inside the event: its lines aren't the event's.
            continue
        if upper.startswith("END:"):
            if upper == "END:VEVENT" and depth == 0:
                events.append(current)
                current = None
            else:
                depth = max(0, depth - 1)
            continue
        if depth or ":" not in line:
            continue
        name, params, value = _split_line(line)
        current.props.setdefault(name, []).append(_Prop(value, params))
    return events


def _unfold(text: str) -> list[str]:
    lines: list[str] = []
    for raw in text.replace("\r\n", "\n").replace("\r", "\n").split("\n"):
        if raw[:1] in (" ", "\t") and lines:
            lines[-1] += raw[1:]
        elif raw.strip():
            lines.append(raw)
    return lines


def _split_line(line: str) -> tuple[str, dict[str, str], str]:
    """A content line's name, parameters and value. A parameter value can be quoted and hold a colon."""
    head_end = 0
    quoted = False
    for i, ch in enumerate(line):
        if ch == '"':
            quoted = not quoted
        elif ch == ":" and not quoted:
            head_end = i
            break
    head, value = line[:head_end], line[head_end + 1 :]
    name, *parts = head.split(";")
    params: dict[str, str] = {}
    for part in parts:
        if "=" in part:
            k, v = part.split("=", 1)
            params[k.strip().upper()] = v.strip().strip('"')
    return name.strip().upper(), params, value


def _unescape(value: str) -> str:
    out: list[str] = []
    i = 0
    while i < len(value):
        ch = value[i]
        if ch == "\\" and i + 1 < len(value):
            nxt = value[i + 1]
            out.append("\n" if nxt in "nN" else nxt)
            i += 2
            continue
        out.append(ch)
        i += 1
    return "".join(out)


# Times


def _zone(name: str | None, tz: tzinfo) -> tzinfo:
    if not name:
        return tz
    key = name.strip().strip("/")
    try:
        return ZoneInfo(key)
    except (ZoneInfoNotFoundError, ValueError):
        pass
    if (mapped := _WINDOWS_ZONES.get(key.casefold())) is not None:
        return ZoneInfo(mapped)
    # Some feeds prefix the Olson name ("/mozilla.org/20050126_1/America/New_York").
    for i in range(len(key.split("/")) - 1):
        candidate = "/".join(key.split("/")[i + 1 :])
        try:
            return ZoneInfo(candidate)
        except (ZoneInfoNotFoundError, ValueError):
            continue
    return tz


def _parse_value(raw: str, zone: tzinfo, date_only: bool) -> datetime | date | None:
    raw = raw.strip()
    try:
        if date_only or (len(raw) == 8 and raw.isdigit()):
            return date(int(raw[:4]), int(raw[4:6]), int(raw[6:8]))
        if len(raw) >= 15 and raw[8] in "Tt":
            moment = datetime(
                int(raw[:4]), int(raw[4:6]), int(raw[6:8]), int(raw[9:11]), int(raw[11:13]), int(raw[13:15])
            )
            return moment.replace(tzinfo=UTC) if raw.upper().endswith("Z") else moment.replace(tzinfo=zone)
    except ValueError:
        return None
    return None


def _moment(prop: _Prop | None, tz: tzinfo) -> datetime | date | None:
    if prop is None:
        return None
    zone = _zone(prop.params.get("TZID"), tz)
    first = prop.value.split(",")[0]
    return _parse_value(first, zone, prop.params.get("VALUE", "").upper() == "DATE")


def _moments(prop: _Prop, tz: tzinfo) -> list[datetime | date]:
    zone = _zone(prop.params.get("TZID"), tz)
    date_only = prop.params.get("VALUE", "").upper() == "DATE"
    return [m for raw in prop.value.split(",") if (m := _parse_value(raw, zone, date_only)) is not None]


def _duration(raw: str) -> timedelta | None:
    m = _DURATION_RE.match(raw.strip())
    if not m or not any(m.group(i) for i in range(2, 7)):
        return None
    weeks, days, hours, minutes, seconds = (int(m.group(i) or 0) for i in range(2, 7))
    span = timedelta(weeks=weeks, days=days, hours=hours, minutes=minutes, seconds=seconds)
    return -span if m.group(1) == "-" else span


def _span(ev: _Event, tz: tzinfo) -> tuple[datetime | date, datetime | date] | None:
    start = _moment(ev.one("DTSTART"), tz)
    if start is None:
        return None
    return start, _end_for(ev, start, tz)


def _end_for(ev: _Event, start: datetime | date, tz: tzinfo) -> datetime | date:
    end = _moment(ev.one("DTEND"), tz)
    if end is not None and isinstance(end, datetime) == isinstance(start, datetime) and end > start:
        return end
    prop = ev.one("DURATION")
    if prop is not None and (span := _duration(prop.value)) is not None and span > timedelta(0):
        return start + span
    # No end: a timed event takes no time, an all-day one takes its day.
    return start if isinstance(start, datetime) else start + timedelta(days=1)


def _rid(moment: datetime | date | None) -> str:
    if moment is None:
        return ""
    if isinstance(moment, datetime):
        return moment.astimezone(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")
    return moment.isoformat()


def _sort_moment(moment: datetime | date, tz: tzinfo) -> datetime:
    if isinstance(moment, datetime):
        return moment
    return datetime.combine(moment, time(0), tz)


def _overlaps(first: datetime | date, last: datetime | date, start: datetime, end: datetime, tz: tzinfo) -> bool:
    a, b = _sort_moment(first, tz), _sort_moment(last, tz)
    if b <= a:
        return start <= a < end
    return a < end and b > start


# Repeats


def _occurrences(ev: _Event, tz: tzinfo, until: datetime) -> Iterator[tuple[datetime | date, datetime | date]]:
    """Each occurrence's start and end, from the first, until ``until`` or the rule ends."""
    start = _moment(ev.one("DTSTART"), tz)
    if start is None:
        return
    length: timedelta = _end_for(ev, start, tz) - start
    skip = {_rid(m) for prop in ev.props.get("EXDATE", []) for m in _moments(prop, tz)}
    extra = [m for prop in ev.props.get("RDATE", []) for m in _moments(prop, tz) if type(m) is type(start)]
    rule = ev.one("RRULE")
    starts: list[datetime | date] = []
    if rule is None:
        starts.append(start)
    else:
        starts.extend(_expand(_parse_rule(rule.value), start, until, tz))
    seen: set[str] = set()
    for moment in sorted([*starts, *extra], key=lambda m: _sort_moment(m, tz)):
        rid = _rid(moment)
        if rid in seen or rid in skip:
            continue
        seen.add(rid)
        yield moment, moment + length


def _parse_rule(value: str) -> dict[str, str]:
    parts: dict[str, str] = {}
    for part in value.split(";"):
        if "=" in part:
            k, v = part.split("=", 1)
            parts[k.strip().upper()] = v.strip().upper()
    return parts


def _expand(rule: dict[str, str], start: datetime | date, until: datetime, tz: tzinfo) -> list[datetime | date]:
    """The starts a rule gives, from ``start`` (which counts as the first) up to ``until``."""
    freq = rule.get("FREQ")
    if freq not in ("DAILY", "WEEKLY", "MONTHLY", "YEARLY"):
        return [start]
    try:
        interval = max(1, int(rule.get("INTERVAL", "1")))
        count = int(rule["COUNT"]) if "COUNT" in rule else None
        by_month_day = [int(v) for v in rule["BYMONTHDAY"].split(",")] if "BYMONTHDAY" in rule else []
        by_month = [int(v) for v in rule["BYMONTH"].split(",")] if "BYMONTH" in rule else []
        set_pos = [int(v) for v in rule["BYSETPOS"].split(",")] if "BYSETPOS" in rule else []
    except ValueError:
        return [start]
    by_day: list[tuple[int | None, int]] = []
    for raw in rule.get("BYDAY", "").split(",") if rule.get("BYDAY") else []:
        m = _BYDAY_RE.match(raw.strip())
        if not m:
            return [start]
        by_day.append((int(m.group(1)) if m.group(1) else None, _WEEKDAYS.index(m.group(2).upper())))
    zone = start.tzinfo if isinstance(start, datetime) else None
    end_at = _until(rule.get("UNTIL"), start, tz)
    limit = until if end_at is None else min(until, _sort_moment(end_at, tz))
    first_day = start.date() if isinstance(start, datetime) else start
    clock = start.timetz().replace(tzinfo=None) if isinstance(start, datetime) else None

    def at(day: date) -> datetime | date:
        if clock is None:
            return day
        return datetime.combine(day, clock, zone)

    out: list[datetime | date] = [start]
    made = 1
    for days in _periods(freq, first_day, interval):
        candidates = _days_in(freq, days, first_day, by_day, by_month_day, by_month)
        if set_pos:
            candidates = [
                candidates[p - 1 if p > 0 else p] for p in set_pos if -len(candidates) <= p <= len(candidates) and p
            ]
        for day in sorted(set(candidates)):
            if day <= first_day:
                continue
            moment = at(day)
            if _sort_moment(moment, tz) > limit:
                return out
            out.append(moment)
            made += 1
            if (count is not None and made >= count) or made >= MAX_OCCURRENCES:
                return out
        if days and days[0] > limit.date() + timedelta(days=1):
            return out
    return out


def _until(raw: str | None, start: datetime | date, tz: tzinfo) -> datetime | date | None:
    if not raw:
        return None
    zone = start.tzinfo if isinstance(start, datetime) and start.tzinfo else tz
    value = _parse_value(raw, zone or tz, False)
    if isinstance(value, date) and not isinstance(value, datetime) and isinstance(start, datetime):
        # A date-only end on a timed event includes that whole day.
        return datetime.combine(value, time(23, 59, 59), zone)
    return value


def _periods(freq: str, first: date, interval: int) -> Iterator[list[date]]:
    """The days of each period the rule repeats in (a day, a week, a month or a year), in turn."""
    n = 0
    while n <= MAX_OCCURRENCES * 2:
        if freq == "DAILY":
            yield [first + timedelta(days=n * interval)]
        elif freq == "WEEKLY":
            monday = first - timedelta(days=first.weekday()) + timedelta(weeks=n * interval)
            yield [monday + timedelta(days=i) for i in range(7)]
        elif freq == "MONTHLY":
            month = first.month - 1 + n * interval
            year, month = first.year + month // 12, month % 12 + 1
            yield _month_days(year, month)
        else:
            year = first.year + n * interval
            yield [d for m in range(1, 13) for d in _month_days(year, m)]
        n += 1


def _month_days(year: int, month: int) -> list[date]:
    if year > 9998:
        return []
    day = date(year, month, 1)
    out = []
    while day.month == month:
        out.append(day)
        day += timedelta(days=1)
    return out


def _days_in(
    freq: str,
    days: list[date],
    first: date,
    by_day: list[tuple[int | None, int]],
    by_month_day: list[int],
    by_month: list[int],
) -> list[date]:
    """The days in one period the rule picks. With nothing to pick by, the first day's
    weekday (weekly), day of the month (monthly) or date (yearly)."""
    if by_month:
        days = [d for d in days if d.month in by_month]
    if freq == "DAILY":
        return [d for d in days if not by_day or any(w == d.weekday() for _, w in by_day)]
    if freq == "WEEKLY":
        weekdays = {w for _, w in by_day} or {first.weekday()}
        return [d for d in days if d.weekday() in weekdays]
    picked = days
    if by_month_day:
        picked = [d for d in picked if _month_day_matches(d, by_month_day)]
    if by_day:
        picked = [d for d in picked if _weekday_matches(d, by_day, freq, days)]
    if not by_month_day and not by_day:
        if freq == "MONTHLY":
            picked = [d for d in picked if d.day == first.day]
        else:
            picked = [d for d in picked if (d.month, d.day) == (first.month, first.day)]
    return picked


def _month_day_matches(d: date, wanted: list[int]) -> bool:
    last = (date(d.year + (d.month == 12), d.month % 12 + 1, 1) - timedelta(days=1)).day
    return any(d.day == (w if w > 0 else last + 1 + w) for w in wanted)


def _weekday_matches(d: date, wanted: list[tuple[int | None, int]], freq: str, period: list[date]) -> bool:
    for nth, weekday in wanted:
        if d.weekday() != weekday:
            continue
        if nth is None:
            return True
        # "2TU" in a monthly rule is the month's 2nd Tuesday; "-1FR" its last Friday. In a
        # yearly rule with no month it counts through the year.
        scope = [x for x in period if x.weekday() == weekday and (freq == "YEARLY" or x.month == d.month)]
        index = scope.index(d)
        if nth > 0 and index == nth - 1:
            return True
        if nth < 0 and index - len(scope) == nth:
            return True
    return False
