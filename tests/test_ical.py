"""Reading published calendars: repeats, moved and cancelled occurrences, time zones."""

from __future__ import annotations

from datetime import date, datetime
from zoneinfo import ZoneInfo

import pytest

from custom_components.mydashlight.ical import FeedError, read_calendar

TZ = ZoneInfo("America/Chicago")
START = datetime(2026, 11, 30, tzinfo=TZ)
END = datetime(2027, 3, 1, tzinfo=TZ)


def cal(*events: str) -> str:
    body = "\r\n".join(f"BEGIN:VEVENT\r\n{e.strip()}\r\nEND:VEVENT" for e in events)
    return f"BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Club//EN\r\n{body}\r\nEND:VCALENDAR\r\n"


def starts(text: str, start: datetime = START, end: datetime = END) -> list[str]:
    return [i.start.isoformat() for i in read_calendar(text, start, end, TZ)]


def test_not_a_calendar() -> None:
    with pytest.raises(FeedError):
        read_calendar("<html>Sign in</html>", START, END, TZ)


def test_single_events_and_all_day() -> None:
    items = read_calendar(
        cal(
            "UID:a\nSUMMARY:Game vs. Eagles\nDTSTART;TZID=America/Chicago:20261202T170000\n"
            "DTEND;TZID=America/Chicago:20261202T180000\nLOCATION:Field 3\\, Webster\n"
            "DESCRIPTION:Wear red\\nBring water",
            "UID:b\nSUMMARY:Pajama Day\nDTSTART;VALUE=DATE:20261204\nDTEND;VALUE=DATE:20261205",
            "UID:c\nSUMMARY:Too early\nDTSTART:20261101T170000Z",
            "UID:d\nSUMMARY:Cancelled game\nSTATUS:CANCELLED\nDTSTART:20261203T170000Z",
        ),
        START,
        END,
        TZ,
    )
    assert [(i.key, i.title, i.location, i.notes) for i in items] == [
        ("a|", "Game vs. Eagles", "Field 3, Webster", "Wear red\nBring water"),
        ("b|", "Pajama Day", "", ""),
    ]
    assert items[0].start == datetime(2026, 12, 2, 17, tzinfo=TZ)
    assert items[1].start == date(2026, 12, 4)
    assert items[1].all_day


def test_weekly_repeat_with_skips_and_a_moved_day() -> None:
    text = cal(
        "UID:p\nSUMMARY:Practice\nDTSTART;TZID=America/Chicago:20261103T170000\nDURATION:PT1H\n"
        "RRULE:FREQ=WEEKLY;BYDAY=TU,TH;UNTIL=20261218T000000Z\nEXDATE;TZID=America/Chicago:20261203T170000",
        "UID:p\nRECURRENCE-ID;TZID=America/Chicago:20261201T170000\nSUMMARY:Practice (gym)\n"
        "DTSTART;TZID=America/Chicago:20261201T183000\nDTEND;TZID=America/Chicago:20261201T193000",
        "UID:p\nRECURRENCE-ID;TZID=America/Chicago:20261210T170000\nSTATUS:CANCELLED\n"
        "DTSTART;TZID=America/Chicago:20261210T170000",
    )
    items = read_calendar(text, START, END, TZ)
    assert [(i.title, i.start.isoformat(), i.rid) for i in items] == [
        ("Practice (gym)", "2026-12-01T18:30:00-06:00", "2026-12-01T23:00:00Z"),
        ("Practice", "2026-12-08T17:00:00-06:00", "2026-12-08T23:00:00Z"),
        ("Practice", "2026-12-15T17:00:00-06:00", "2026-12-15T23:00:00Z"),
        ("Practice", "2026-12-17T17:00:00-06:00", "2026-12-17T23:00:00Z"),
    ]
    assert items[1].end == datetime(2026, 12, 8, 18, tzinfo=TZ)


def test_repeats_keep_the_clock_time_across_daylight_saving() -> None:
    text = cal("UID:s\nSUMMARY:Swim\nDTSTART;TZID=America/Chicago:20270313T090000\nRRULE:FREQ=DAILY;COUNT=3")
    assert starts(text, START, datetime(2027, 4, 1, tzinfo=TZ)) == [
        "2027-03-13T09:00:00-06:00",
        "2027-03-14T09:00:00-05:00",
        "2027-03-15T09:00:00-05:00",
    ]


def test_monthly_last_friday_and_count() -> None:
    text = cal("UID:m\nSUMMARY:Board meeting\nDTSTART:20261030T230000Z\nRRULE:FREQ=MONTHLY;BYDAY=-1FR;COUNT=4")
    assert starts(text) == ["2026-12-25T23:00:00+00:00", "2027-01-29T23:00:00+00:00"]


def test_monthly_second_tuesday_every_other_month() -> None:
    text = cal("UID:m\nSUMMARY:PTA\nDTSTART;VALUE=DATE:20261208\nRRULE:FREQ=MONTHLY;INTERVAL=2;BYDAY=2TU")
    assert starts(text) == ["2026-12-08", "2027-02-09"]


def test_yearly_and_bymonthday() -> None:
    yearly = cal("UID:y\nSUMMARY:Founders Day\nDTSTART;VALUE=DATE:20250115\nRRULE:FREQ=YEARLY")
    assert starts(yearly) == ["2027-01-15"]
    month_end = cal("UID:e\nSUMMARY:Dues\nDTSTART;VALUE=DATE:20261130\nRRULE:FREQ=MONTHLY;BYMONTHDAY=-1")
    assert starts(month_end) == ["2026-11-30", "2026-12-31", "2027-01-31", "2027-02-28"]


def test_outlook_zone_names_and_unknown_rules() -> None:
    outlook = cal("UID:o\nSUMMARY:Recital\nDTSTART;TZID=Central Standard Time:20261205T140000")
    assert starts(outlook) == ["2026-12-05T14:00:00-06:00"]
    odd = cal("UID:h\nSUMMARY:Each hour\nDTSTART:20261201T150000Z\nRRULE:FREQ=HOURLY;COUNT=5")
    assert starts(odd) == ["2026-12-01T15:00:00+00:00"]


def test_alarms_inside_events_are_skipped() -> None:
    text = cal("UID:a\nSUMMARY:Game\nDTSTART:20261201T150000Z\nBEGIN:VALARM\nSUMMARY:Reminder\nEND:VALARM")
    assert [i.title for i in read_calendar(text, START, END, TZ)] == ["Game"]
