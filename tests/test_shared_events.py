"""One calendar event for several kids, from the shared calendar to the trip, cards and alerts.

Marty, 2026-12-23: the Brewery Lights trip (all three kids and both parents, Stay) told the
driver to pick up two of the kids they were staying with. Each kid had their own copy of the
event, and only the last copy stayed. Now an event is planned once, for all its kids.
"""

from __future__ import annotations

from datetime import date, datetime, timedelta
from typing import Any
from zoneinfo import ZoneInfo

from custom_components.mydashlight.google import parse_event
from custom_components.mydashlight.notes import DriverDirectory
from custom_components.mydashlight.payload import plan_week
from custom_components.mydashlight.planner import PlannerSettings
from custom_components.mydashlight.reminders import leave_reminders, missing_rides
from custom_components.mydashlight.shared import people_events, split_events
from custom_components.mydashlight.week import CalendarRoles, KidCalendar, build_week, make_travel
from custom_components.mydashlight.who import People

TZ = ZoneInfo("America/Chicago")
DAY = date(2026, 11, 3)  # a Tuesday
KIDS = {"ava": "Ava", "ben": "Ben", "cleo": "Cleo"}
PARENTS = {"mom": "Robin", "dad": "Sam"}
BREWERY = "Brewery, 1200 Lynch St"


def item(event_id: str, title: str, start: str, end: str, location: str = BREWERY, notes: str = "") -> dict[str, Any]:
    return {
        "id": event_id,
        "summary": title,
        "location": location,
        "description": f"--- Rides ---\n{notes}" if notes else "",
        "start": {"dateTime": f"2026-11-03T{start}:00-06:00"},
        "end": {"dateTime": f"2026-11-03T{end}:00-06:00"},
    }


def plan(*items: dict[str, Any]) -> tuple[dict[str, Any], list[Any], list[str]]:
    """The day's plan, its leave reminders and its missing-ride lines, as Home Assistant has them."""
    events = [e for e in (parse_event(i, "family") for i in items) if e is not None]
    split = split_events(events, People(kids=KIDS, parents=PARENTS), TZ)
    roles = CalendarRoles(
        kids=tuple(KidCalendar(k, v) for k, v in KIDS.items()), busy={"mom": ("mom",), "dad": ("dad",)}
    )
    week = build_week(
        people_events(split, {**KIDS, **PARENTS}),
        roles,
        DriverDirectory(names=PARENTS, carpools=["the Parkers"], kids=KIDS),
        DAY,
        1,
        TZ,
        "12 Oak St, Springfield",
        split.escorts,
        split.stays,
    )
    travel = make_travel(week.travel_overrides, 15)
    days = plan_week(week, lambda _day: travel, PlannerSettings(), ("mom", "dad"))
    reminders = leave_reminders(days, ("mom", "dad"), {"mom", "dad", *KIDS}, 15, TZ)
    missing = missing_rides(days, datetime.combine(DAY, datetime.min.time(), TZ), TZ, timedelta(days=2))
    return days[0], reminders, [m.text for m in missing]


def test_staying_with_all_the_kids_picks_nobody_up() -> None:
    day, reminders, _ = plan(
        item(
            "lights",
            "Ava, Ben & Cleo Brewery Lights",
            "17:00",
            "19:00",
            notes="For: Ava, Ben, Cleo, Robin & Sam\nDrop-off: Sam, Robin\nPick-up: Sam, Robin\nStay: yes",
        )
    )
    (e,) = day["events"]
    assert (e["id"], e["kids"], e["drop"], e["pick"], e["stay"]) == (
        "lights",
        ["ava", "ben", "cleo"],
        "dad",
        "dad",
        True,
    )
    # A card in each kid's column, all the same.
    assert e["lines"] == {
        k: {
            "drop": {"text": "Sam stays · leaves 4:39", "tone": "normal"},
            "pick": {"text": "Home 7:15 with Sam", "tone": "normal"},
        }
        for k in KIDS
    }
    (trip,) = day["drivers"]["dad"]["outings"]
    assert trip["title"] == "Drive Ava, Ben and Cleo to Brewery and stay"
    assert trip["lines"] == ["4:54  Brewery, stay with Ava, Ben and Cleo", "7:00  Leave Brewery", "7:15  Home"]
    assert trip["riders"] == {k: "Leave home at 4:39 PM with Sam" for k in KIDS}
    assert trip["parents"] == {"mom": "Leave home at 4:39 PM with Sam"}
    assert day["issues"] == []
    # The alerts: the driver's trip, and one for each person in the car. Nobody hears of a pick-up.
    assert {(r.who, r.title) for r in reminders} == {
        ("dad", "Leave at 4:39 PM: Drive Ava, Ben and Cleo to Brewery and stay"),
        *((k, "Leave home at 4:39 PM with Sam") for k in (*KIDS, "mom")),
    }
    assert not any("ick" in r.message.replace("Brewery", "") for r in reminders)


def test_switching_the_driver_keeps_it_one_stay() -> None:
    # Marty switched tonight's driver from himself to Reese.
    day, _, _ = plan(
        item(
            "lights",
            "Ava, Ben & Cleo Brewery Lights",
            "17:00",
            "19:00",
            notes="Drop-off: Robin\nPick-up: Robin\nStay: yes",
        )
    )
    (trip,) = day["drivers"]["mom"]["outings"]
    assert trip["lines"] == ["4:54  Brewery, stay with Ava, Ben and Cleo", "7:00  Leave Brewery", "7:15  Home"]
    assert day["drivers"]["dad"]["outings"] == []


def test_each_kid_s_card_says_how_they_get_there() -> None:
    # Robin picks Ben up from swim, then gets Ava at home, and takes them both to the party.
    day, _, _ = plan(
        item("swim", "Ben Swim", "15:00", "16:00", location="Pool, 5 Water St", notes="Pick-up: Robin"),
        item(
            "party",
            "Ava & Ben Party",
            "16:30",
            "18:00",
            location="Park, 9 Green Rd",
            notes="Drop-off: Robin\nPick-up: Robin",
        ),
    )
    party = next(e for e in day["events"] if e["id"] == "party")
    assert party["lines"]["ava"]["drop"] == {"text": "Leaves 4:15 with Robin", "tone": "normal"}
    assert party["lines"]["ben"]["drop"] == {"text": "With Robin", "tone": "normal"}
    there, back = day["drivers"]["mom"]["outings"]
    # Only Ava gets in at home: Ben is in the car already.
    assert there["lines"] == [
        "4:00  Pool, pick up Ben",
        "4:15  Home, get Ava",
        "4:30  Park, drop off Ava and Ben",
        "4:45  Home",
    ]
    assert back["lines"] == ["6:00  Park, pick up Ava and Ben", "6:15  Home"]


def test_nobody_driving_is_one_problem_and_one_alert_line() -> None:
    day, _, missing = plan(item("dinner", "Ava & Ben Dinner", "17:00", "18:00", location="Grill, 4 Main St"))
    assert [(x["key"], x["title"]) for x in day["issues"]] == [
        ("unassigned||dinner|drop|", "No drop-off for Ava and Ben"),
        ("unassigned||dinner|pick|", "No pick-up for Ava and Ben"),
    ]
    # Picking a driver from the problem drives them both.
    (fix, _) = day["issues"][0]["suggestions"]
    assert (fix["label"], fix["change"]) == ("Robin drops off", {"id": "dinner", "field": "drop", "value": "mom"})
    assert missing == [
        "Tue 5:00 PM  Ava and Ben to Dinner (Grill)",
        "Tue 6:00 PM  Ava and Ben home from Dinner (Grill)",
    ]


def test_a_kid_at_the_event_is_not_a_rider_on_it() -> None:
    # "Pick-up: Sam, Ava" on Ava's own event: she's coming home anyway, not riding along.
    day, _, _ = plan(
        item("party", "Ava & Ben Party", "17:00", "18:00", notes="Drop-off: Sam\nPick-up: Sam, Ava\nStay: yes")
    )
    (e,) = day["events"]
    assert (e["along"], e["pick_along"], e["problems"]) == ([], [], [])
    assert day["issues"] == []


def test_an_event_with_no_address_is_one_stop() -> None:
    # Each kid's copy used to be a place of its own, so a pick-up went from one to the next.
    day, _, _ = plan(item("party", "Ava, Ben & Cleo Party", "18:35", "20:05", location="", notes="Pick-up: Sam"))
    (trip,) = day["drivers"]["dad"]["outings"]
    assert trip["lines"] == ["8:05  Party, pick up Ava, Ben and Cleo", "8:20  Home"]


def test_two_busy_blocks_with_one_name_are_two_problems() -> None:
    # Sam's two stretches of work both overlap the drive to piano: each is its own problem.
    day, _, _ = plan(
        item("w1", "Sam Work", "15:00", "16:10", location=""),
        item("w2", "Sam Work", "16:12", "16:40", location=""),
        item("piano", "Ava & Cleo Piano", "16:30", "17:20", location="Dance Studio, 9 Oak Ave", notes="Drop-off: Sam"),
    )
    busy = [(x["key"], x["body"]) for x in day["issues"] if x["kind"] == "busy"]
    assert busy == [
        ("busy|dad|piano||Work@900", "Leaving at 4:09 for Ava and Cleo’s piano overlaps Work until 4:10."),
        ("busy|dad|piano||Work@972", "Leaving at 4:09 for Ava and Cleo’s piano overlaps Work until 4:40."),
    ]
