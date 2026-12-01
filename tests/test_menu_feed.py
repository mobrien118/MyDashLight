"""School menu feeds: reading an iCal feed, picking out lunch, and the changes that copy it
onto a kid's calendar."""

from __future__ import annotations

from datetime import date, timedelta

from custom_components.mydashlight.google import CalendarEvent
from custom_components.mydashlight.menu_feed import (
    FEED_NOTE,
    FeedMenu,
    MenuFeed,
    feed_changes,
    feed_menus,
    lunch_of_meal,
    lunch_with_marker,
    marker_matches,
    menu_feed,
    read_feed,
    webcal_to_https,
)
from custom_components.mydashlight.school import MENU_FROM_FEED, MENU_MARK, SchoolCalendar, read_school

# Shaped like a real district feed: breakfast and lunch as separate all-day events, escaped
# commas and semicolons, a folded line, and days with no school.
FEED = (
    "BEGIN:VCALENDAR\r\n"
    "VERSION:2.0\r\n"
    "PRODID:-//School District/finalsite//NONSGML v1.0//EN\r\n"
    "X-WR-CALNAME:Elementary School Menus\r\n"
    "BEGIN:VEVENT\r\n"
    "UID:1@example\r\n"
    "DTSTART;VALUE=DATE:20261105\r\n"
    "SUMMARY:B: Dutch Waffle\\, Choice of Fruit and/or Juice\\, Choice of Cold Milk\r\n"
    "DESCRIPTION:\r\n"
    "END:VEVENT\r\n"
    "BEGIN:VEVENT\r\n"
    "UID:2@example\r\n"
    "DTSTART;VALUE=DATE:20261105\r\n"
    "SUMMARY:L\\; Wild Mike's Cheese Pocket w/ Marinara Sauce\\, Italian Sweet Peas\\, Fres\r\n"
    " h Honeydew Slices\\, Choice of Cold Milk\r\n"
    "DESCRIPTION:\r\n"
    "END:VEVENT\r\n"
    "BEGIN:VEVENT\r\n"
    "UID:3@example\r\n"
    "DTSTART;VALUE=DATE:20261106\r\n"
    "SUMMARY:L: Nachos Supreme w/ Queso\\, Southwestern Refried Beans\r\n"
    "END:VEVENT\r\n"
    "BEGIN:VEVENT\r\n"
    "UID:4@example\r\n"
    "DTSTART;VALUE=DATE:20261109\r\n"
    "SUMMARY:L: Create Your Own Pizza\\, Parmesan Roasted Broccoli\r\n"
    "END:VEVENT\r\n"
    "BEGIN:VEVENT\r\n"
    "UID:5@example\r\n"
    "DTSTART;VALUE=DATE:20261125\r\n"
    "SUMMARY:NO SCHOOL\r\n"
    "END:VEVENT\r\n"
    "END:VCALENDAR\r\n"
)

FIRST = date(2026, 11, 1)
LAST = date(2026, 12, 31)
TODAY = date(2026, 11, 5)


def test_reads_the_feed() -> None:
    events = read_feed(FEED)
    assert [(e.day.isoformat(), e.title[:24]) for e in events] == [
        ("2026-11-05", "B: Dutch Waffle, Choice "),
        ("2026-11-05", "L; Wild Mike's Cheese Po"),
        ("2026-11-06", "L: Nachos Supreme w/ Que"),
        ("2026-11-09", "L: Create Your Own Pizza"),
        ("2026-11-25", "NO SCHOOL"),
    ]
    assert events[1].title.endswith("Fresh Honeydew Slices, Choice of Cold Milk")
    assert read_feed("<html>Not found</html>") == []


def test_lunch_of_meal() -> None:
    assert lunch_of_meal("B: Waffles") is None
    assert lunch_of_meal("Breakfast - Waffles") is None
    assert lunch_of_meal("L: Pizza, Peas") == "Pizza, Peas"
    assert lunch_of_meal("Lunch: Pizza") == "Pizza"
    assert lunch_of_meal("Chicken nuggets") == "Chicken nuggets"
    assert lunch_of_meal("NO SCHOOL") is None
    assert lunch_of_meal("No School - Thanksgiving") is None
    assert lunch_of_meal("  ") is None
    assert webcal_to_https("webcal://example.org/menu.ics") == "https://example.org/menu.ics"
    assert webcal_to_https(" https://example.org/menu.ics ") == "https://example.org/menu.ics"


def test_feed_menus() -> None:
    menus = feed_menus(read_feed(FEED))
    assert menus == {
        date(2026, 11, 5): FeedMenu(
            "Wild Mike's Cheese Pocket w/ Marinara Sauce",
            "Italian Sweet Peas, Fresh Honeydew Slices, Choice of Cold Milk",
        ),
        date(2026, 11, 6): FeedMenu("Nachos Supreme w/ Queso", "Southwestern Refried Beans"),
        date(2026, 11, 9): FeedMenu("Create Your Own Pizza", "Parmesan Roasted Broccoli"),
    }
    # Two lunches the same day are joined, so the board shows both.
    two = feed_menus(read_feed(FEED.replace("SUMMARY:B: Dutch Waffle", "SUMMARY:L: Chef Salad\\, Croutons")))
    assert two[date(2026, 11, 5)] == FeedMenu(
        "Chef Salad / Wild Mike's Cheese Pocket w/ Marinara Sauce",
        "Croutons, Choice of Fruit and/or Juice, Choice of Cold Milk\n"
        "Italian Sweet Peas, Fresh Honeydew Slices, Choice of Cold Milk",
    )


def test_unlabelled_items() -> None:
    """In a feed that labels its meals, an item with no label could be breakfast: it's left out.
    In a feed that labels nothing, every item is lunch."""
    # The real feed once had a breakfast with its "B:" left off.
    mixed = FEED.replace("SUMMARY:B: Dutch Waffle", "SUMMARY:National Hot Chocolate Day! Mini Cinnis")
    assert feed_menus(read_feed(mixed))[date(2026, 11, 5)].dish == "Wild Mike's Cheese Pocket w/ Marinara Sauce"
    plain = (
        FEED.replace("SUMMARY:B: Dutch Waffle\\, ", "SUMMARY:Waffles: ")
        .replace("SUMMARY:L\\; ", "SUMMARY:")
        .replace("SUMMARY:L: ", "SUMMARY:")
    )
    menus = feed_menus(read_feed(plain))
    assert menus[date(2026, 11, 6)].dish == "Nachos Supreme w/ Queso"
    both = "Waffles: Choice of Fruit and/or Juice / Wild Mike's Cheese Pocket w/ Marinara Sauce"
    assert menus[date(2026, 11, 5)].dish == both
    assert lunch_of_meal("Mini Cinnis", labelled_feed=True) is None
    assert lunch_of_meal("L: Pizza", labelled_feed=True) == "Pizza"


def test_lunches_start_with() -> None:
    """With "lunches start with" set, only the items that start with it are lunch."""
    assert lunch_with_marker("L: Pizza, Peas", "L:") == "Pizza, Peas"
    assert lunch_with_marker("L; Pizza", "L:") == "Pizza"
    assert lunch_with_marker("l - Pizza", "L") == "Pizza"
    assert lunch_with_marker("Lasagna", "L:") is None
    assert lunch_with_marker("B: Waffles", "L:") is None
    assert lunch_with_marker("Lunch Entree - Tacos, Rice", "lunch entree") == "Tacos, Rice"
    assert lunch_with_marker("Lunch Entree", "Lunch Entree") is None
    assert lunch_with_marker("Pizza", ":") is None

    # A whole school calendar, with lunches among the other events.
    school_feed = (
        FEED.replace("SUMMARY:B: Dutch Waffle", "SUMMARY:Pajama Day")
        .replace("SUMMARY:L\\; ", "SUMMARY:Lunch - ")
        .replace("SUMMARY:L: Nachos", "SUMMARY:Lunch - Nachos")
        .replace("SUMMARY:L: Create Your Own Pizza", "SUMMARY:Book Fair")
    )
    events = read_feed(school_feed)
    feed = menu_feed(events, "Lunch -")
    assert sorted(feed.menus) == [date(2026, 11, 5), date(2026, 11, 6)]
    assert feed.menus[date(2026, 11, 6)].dish == "Nachos Supreme w/ Queso"
    assert feed.days_off == frozenset({date(2026, 11, 25)})
    assert marker_matches(events, "lunch -")
    assert not marker_matches(events, "L:")


def event(event_id: str, title: str, day: str, notes: str = "", feed: bool = False) -> CalendarEvent:
    start = date.fromisoformat(day)
    private = ((MENU_MARK, MENU_FROM_FEED),) if feed else ()
    return CalendarEvent(
        "ava", event_id, f'"{event_id}"', title, "", notes, start, start + timedelta(days=1), False, private=private
    )


def school(*events: CalendarEvent) -> SchoolCalendar:
    return read_school({"ava": list(events)}, {}, FIRST, LAST)


def test_feed_changes() -> None:
    menus = feed_menus(read_feed(FEED))
    cal = school(
        # Typed by hand: left alone.
        event("hand", "Lunch: Pizza Friday!", "2026-11-06"),
        # Copied from the feed before, now different: follows the feed.
        event("old", "Lunch: Tacos", "2026-11-09", FEED_NOTE, feed=True),
        # Copied from the feed, and the feed dropped that day: removed.
        event("gone", "Lunch: Fish", "2026-11-05", FEED_NOTE, feed=True),
        event("gone2", "Lunch: Fish", "2026-11-10", FEED_NOTE, feed=True),
        # Out of the feed's days: left alone.
        event("later", "Lunch: Soup", "2026-12-01", FEED_NOTE, feed=True),
        event("off", "No School", "2026-11-25"),
    )
    changes = feed_changes(cal, "ava", menus, TODAY, LAST)
    made = [(c.day.isoformat(), c.make) for c in changes if c.make]
    updated = [(c.day.isoformat(), c.update) for c in changes if c.update]
    removed = [(c.day.isoformat(), c.remove) for c in changes if c.remove]
    assert made == []
    assert updated == [
        (
            "2026-11-05",
            (
                "gone",
                '"gone"',
                "Lunch: Wild Mike's Cheese Pocket w/ Marinara Sauce",
                f"Italian Sweet Peas, Fresh Honeydew Slices, Choice of Cold Milk\n\n{FEED_NOTE}",
            ),
        ),
        ("2026-11-09", ("old", '"old"', "Lunch: Create Your Own Pizza", f"Parmesan Roasted Broccoli\n\n{FEED_NOTE}")),
    ]
    assert removed == []
    assert all(c.from_feed for c in changes)

    # A calendar with nothing yet gets every school day from today on.
    changes = feed_changes(school(), "ava", menus, date(2026, 11, 6), LAST)
    assert [(c.day.isoformat(), c.make[0]) for c in changes if c.make] == [
        ("2026-11-06", "Lunch: Nachos Supreme w/ Queso"),
        ("2026-11-09", "Lunch: Create Your Own Pizza"),
    ]

    # Nothing changes the second time.
    synced = school(
        event("a", "Lunch: Nachos Supreme w/ Queso", "2026-11-06", f"Southwestern Refried Beans\n\n{FEED_NOTE}", True),
        event("b", "Lunch: Create Your Own Pizza", "2026-11-09", f"Parmesan Roasted Broccoli\n\n{FEED_NOTE}", True),
        # A feed menu on a day the feed no longer has, inside the days it covers.
        event("c", "Lunch: Fish", "2026-11-07", FEED_NOTE, True),
    )
    changes = feed_changes(synced, "ava", menus, date(2026, 11, 6), LAST)
    assert [(c.day.isoformat(), c.remove) for c in changes] == [("2026-11-07", ("c", '"c"'))]


def test_feed_keeps_the_pick() -> None:
    """The kid's pick at the end of the notes stays when the feed fills, changes or drops a menu."""
    menus = feed_menus(read_feed(FEED))
    pick = "\n\n--- Lunch ---\nPick: Bring"
    cal = school(
        # A pick with no menu yet: the feed fills it in.
        event("p", "Lunch", "2026-11-06", pick.strip()),
        # A feed menu the feed changed: the pick stays.
        event("old", "Lunch: Tacos", "2026-11-09", FEED_NOTE + pick, feed=True),
        # A feed menu the feed dropped: back to just the pick.
        event("gone", "Lunch: Fish", "2026-11-07", FEED_NOTE + pick, feed=True),
    )
    changes = feed_changes(cal, "ava", menus, date(2026, 11, 6), LAST)
    assert [(c.day.isoformat(), c.update) for c in changes] == [
        (
            "2026-11-06",
            ("p", '"p"', "Lunch: Nachos Supreme w/ Queso", f"Southwestern Refried Beans\n\n{FEED_NOTE}{pick}"),
        ),
        (
            "2026-11-09",
            ("old", '"old"', "Lunch: Create Your Own Pizza", f"Parmesan Roasted Broccoli\n\n{FEED_NOTE}{pick}"),
        ),
        ("2026-11-07", ("gone", '"gone"', "Lunch", pick.strip())),
    ]
    assert [c.from_feed for c in changes] == [True, True, False]


def test_feed_days_off() -> None:
    """The feed's "NO SCHOOL" days are days off: the menus skip them and they go on the calendar."""
    feed = menu_feed(read_feed(FEED))
    assert feed == MenuFeed(feed_menus(read_feed(FEED)), frozenset({date(2026, 11, 25)}))
    # Winter break, as the district feed lists it: one NO SCHOOL a weekday.
    off = frozenset({date(2026, 12, 23), date(2026, 12, 24), date(2026, 12, 25), date(2026, 12, 28)})

    changes = feed_changes(school(), "ava", {}, date(2026, 12, 1), LAST, off)
    assert [(c.day.isoformat(), c.make, c.from_feed) for c in changes] == [
        ("2026-12-23", ("No School", FEED_NOTE), True),
        ("2026-12-24", ("No School", FEED_NOTE), True),
        ("2026-12-25", ("No School", FEED_NOTE), True),
        ("2026-12-28", ("No School", FEED_NOTE), True),
    ]

    cal = school(
        # Already off on the family calendar: left as it is, no second one.
        event("break", "No School - Winter Break", "2026-12-23"),
        # Copied before: nothing to do.
        event("f24", "No School", "2026-12-24", FEED_NOTE, feed=True),
        # Copied before, and the feed dropped it (a make-up day): removed.
        event("f22", "No School", "2026-12-22", FEED_NOTE, feed=True),
        # Copied before, but outside the days the feed covers now: left alone.
        event("f30", "No School", "2026-12-30", FEED_NOTE, feed=True),
        # Before today: left alone.
        event("past", "No School", "2026-11-25", FEED_NOTE, feed=True),
    )
    menus = {date(2026, 12, 21): FeedMenu("Pizza", "")}
    changes = feed_changes(cal, "ava", menus, date(2026, 12, 1), LAST, off)
    assert [(c.day.isoformat(), c.make or c.remove) for c in changes if not c.update] == [
        ("2026-12-25", ("No School", FEED_NOTE)),
        ("2026-12-28", ("No School", FEED_NOTE)),
        ("2026-12-22", ("f22", '"f22"')),
        ("2026-12-21", ("Lunch: Pizza", FEED_NOTE)),
    ]
    # The days off it makes are read back as days off.
    assert not cal.is_school_day("ava", date(2026, 12, 24))
    assert cal.day_off("ava", date(2026, 12, 24)).from_feed  # type: ignore[union-attr]
    assert not cal.day_off("ava", date(2026, 12, 23)).from_feed  # type: ignore[union-attr]

    # Only days off in the feed, as near the end of a month: still copied.
    assert len(feed_changes(school(), "ava", {}, date(2026, 12, 23), LAST, off)) == 4
