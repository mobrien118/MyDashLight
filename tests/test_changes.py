"""Changing rides through the services: saved in the event notes on Google, then replanned."""

from __future__ import annotations

from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.config_entries import SOURCE_REAUTH
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.mydashlight.changes import KEEP, RideChange, _Notes
from custom_components.mydashlight.const import DOMAIN
from custom_components.mydashlight.notes import RideNotes

from .common import AVA, BEN, FAMILY, FakeGoogle, all_day, google_error, make_entry, setup_credentials, timed

NOW = "2026-11-03T15:00:00+00:00"  # 9 AM in Central time, a Tuesday
PIANO = "Piano studio, 1 Elm St"
SWIM = "Pool, 9 Lake Rd"


@pytest.fixture(autouse=True)
async def setup(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    await hass.config.async_set_time_zone("America/Chicago")
    freezer.move_to(NOW)
    await setup_credentials(hass)


@pytest.fixture
def google(aioclient_mock: AiohttpClientMocker) -> FakeGoogle:
    g = FakeGoogle(aioclient_mock)
    g.add(
        FAMILY,
        **timed(
            "piano",
            "Ava Piano",
            "2026-11-03T16:00:00-06:00",
            "2026-11-03T17:00:00-06:00",
            location=PIANO,
            description="Bring the music book.",
        ),
    )
    return g


async def load(hass: HomeAssistant) -> MockConfigEntry:
    entry = make_entry()
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def call(hass: HomeAssistant, service: str, **data: Any) -> None:
    await hass.services.async_call(DOMAIN, service, data, blocking=True)


def planned(entry: MockConfigEntry, ride_id: str, day: int = 0) -> dict[str, Any]:
    days: list[dict[str, Any]] = entry.runtime_data.coordinator.data.days
    return next(e for e in days[day]["events"] if e["id"] == ride_id)


async def test_a_parents_busy_time_can_be_marked_not_going(hass: HomeAssistant, google: FakeGoogle) -> None:
    # Away for two days: only busy time, never driven to. Not going frees Robin's time.
    google.add(
        FAMILY,
        # At an address, it would be a stay, but the board's "Not a stay" says otherwise.
        **timed(
            "trip",
            "Robin Car rental",
            "2026-11-03T08:00:00-06:00",
            "2026-11-04T18:00:00-06:00",
            location="Air",
            description="--- Rides ---\nOvernight: no",
        ),
    )
    entry = await load(hass)
    trip = planned(entry, "trip")
    assert (trip["own"], trip["busy_only"], trip["attending"], trip["where"]) == ("mom", True, True, "anywhere")
    assert (trip["place_name"], trip["busy_why"]) == ("Air", "days")
    days = entry.runtime_data.coordinator.data.days
    assert {"start": 480, "end": 1800, "title": "Car rental", "event": "trip"} in days[0]["drivers"]["mom"]["busy"]
    assert planned(entry, "trip", day=1)["end"] == 1080

    await call(hass, "set_attending", event="trip", attending=False)

    assert google.patches[-1][3] == {"description": "--- Rides ---\nOvernight: no\nAttending: no"}
    trip = planned(entry, "trip")
    assert (trip["attending"], trip["lines"]["mom"]["drop"]["text"]) == (False, "Not attending")
    days = entry.runtime_data.coordinator.data.days
    assert all(b["event"] != "trip" for d in days for b in d["drivers"]["mom"]["busy"])


async def test_set_driver(hass: HomeAssistant, google: FakeGoogle) -> None:
    entry = await load(hass)
    assert planned(entry, "piano")["drop"] == ""

    await call(hass, "set_ride", event="piano", side="drop", driver="dad")

    assert google.patches == [
        (FAMILY, "piano", '"0"', {"description": "Bring the music book.\n\n--- Rides ---\nDrop-off: Sam"})
    ]
    # Planned again straight away, from what Google now has.
    assert planned(entry, "piano")["drop"] == "dad"
    assert planned(entry, "piano")["pick"] == ""

    # By name, both ways, and nothing is written when nothing changes.
    await call(hass, "set_ride", event="piano", side="both", driver="Sam")
    assert len(google.patches) == 2
    assert google.event(FAMILY, "piano")["description"].endswith("Drop-off: Sam\nPick-up: Sam")
    await call(hass, "set_ride", event="piano", side="pick", driver="sam")
    assert len(google.patches) == 2

    # A carpool, then nobody.
    await call(hass, "set_ride", event="piano", side="pick", driver="the parkers")
    assert planned(entry, "piano")["pick"] == "the Parkers"
    await call(hass, "set_ride", event="piano", side="both")
    assert google.event(FAMILY, "piano")["description"] == "Bring the music book."
    assert planned(entry, "piano")["drop"] == ""


async def test_the_driver_stays_both_ways_in_one_save(hass: HomeAssistant, google: FakeGoogle) -> None:
    google.event(FAMILY, "piano")["description"] = "Drop-off: Robin\nPick-up: Sam"
    entry = await load(hass)

    await call(hass, "set_ride", event="piano", side="both", driver="mom", stay=True)

    assert len(google.patches) == 1
    assert google.event(FAMILY, "piano")["description"].endswith("Drop-off: Robin\nPick-up: Robin\nStay: yes")
    e = planned(entry, "piano")
    assert (e["drop"], e["pick"], e["stay"]) == ("mom", "mom", True)

    # A carpool on one side can't stay, so it turns staying off in the same save.
    await call(hass, "set_ride", event="piano", side="pick", driver="the parkers", stay=False)
    assert len(google.patches) == 2
    e = planned(entry, "piano")
    assert (e["drop"], e["pick"], e["stay"]) == ("mom", "the Parkers", False)


async def test_stay_and_arrive_by(hass: HomeAssistant, google: FakeGoogle) -> None:
    google.event(FAMILY, "piano")["description"] = "<b>Bring</b> the music book.<br>Drop-off: Robin<br>Pick-up: Robin"
    entry = await load(hass)

    await call(hass, "set_stay", event="piano", stay=True)
    await call(hass, "set_arrive_by", event="piano", time="15:45")

    assert google.event(FAMILY, "piano")["description"] == (
        "<b>Bring</b> the music book.<br><br>--- Rides ---<br>Drop-off: Robin<br>Pick-up: Robin<br>Stay: yes"
        "<br>Arrive: 15 min early"
    )
    event = planned(entry, "piano")
    assert event["stay"] is True
    assert event["arrive_by"] == 15 * 60 + 45

    await call(hass, "set_arrive_by", event="piano")
    assert planned(entry, "piano")["arrive_by"] is None
    assert "Arrive" not in google.event(FAMILY, "piano")["description"]


async def test_leave_by(hass: HomeAssistant, google: FakeGoogle) -> None:
    google.event(FAMILY, "piano")["description"] = "Drop-off: Robin\nPick-up: Robin"
    entry = await load(hass)

    await call(hass, "set_leave_by", event="piano", time="16:30")

    assert google.event(FAMILY, "piano")["description"] == (
        "--- Rides ---\nDrop-off: Robin\nPick-up: Robin\nLeave: 30 min early"
    )
    event = planned(entry, "piano")
    assert event["leave_by"] == 16 * 60 + 30
    # Picked up when Ava has to leave, not at the 5:00 end.
    assert event["lines"][AVA]["pick"]["text"].startswith("Home 4:")

    await call(hass, "set_leave_by", event="piano")
    assert planned(entry, "piano")["leave_by"] is None
    assert "Leave" not in google.event(FAMILY, "piano")["description"]


async def test_apply_a_leave_early_fix(hass: HomeAssistant, google: FakeGoogle) -> None:
    # Robin stays at piano until 5:00, but Ava's swim starts at 4:45: the fix is leaving piano
    # early and going straight there.
    google.event(FAMILY, "piano")["description"] = "Drop-off: Robin\nPick-up: Robin\nStay: yes"
    google.add(
        FAMILY,
        **timed(
            "swim",
            "Ava Swim",
            "2026-11-03T16:45:00-06:00",
            "2026-11-03T17:45:00-06:00",
            location=SWIM,
            description="Drop-off: Robin\nPick-up: Robin\nStay: yes",
        ),
    )
    entry = await load(hass)
    leave = [s for s in suggestions(entry) if s["change"]["field"] == "leave_by"]
    assert leave, suggestions(entry)
    fix = leave[0]
    assert (fix["id"], fix["label"]) == ("2026-11-03|piano|leave_by|980", "Leave Piano at 4:20")

    await call(hass, "apply_suggestion", suggestion=fix["id"])

    assert google.event(FAMILY, "piano")["description"].endswith("Leave: 40 min early")
    assert planned(entry, "piano")["leave_by"] == fix["change"]["value"]
    assert not [x for day in entry.runtime_data.coordinator.data.days for x in day["issues"] if x["level"] == "problem"]


async def test_someone_else_edits_at_the_same_time(hass: HomeAssistant, google: FakeGoogle) -> None:
    entry = await load(hass)
    google.edits_in_between = 1

    await call(hass, "set_ride", event="piano", side="drop", driver="mom")

    # The first save was turned down; the change went on top of the other edit.
    assert google.event(FAMILY, "piano")["description"] == (
        "Bring the music book.\nEdited on a phone\n\n--- Rides ---\nDrop-off: Robin"
    )
    assert planned(entry, "piano")["drop"] == "mom"

    google.edits_in_between = 3
    with pytest.raises(HomeAssistantError) as err:
        await call(hass, "set_ride", event="piano", side="pick", driver="mom")
    assert err.value.translation_key == "write_conflict"


async def test_a_change_shows_while_google_lists_it_as_it_was(
    hass: HomeAssistant, google: FakeGoogle, freezer: FrozenDateTimeFactory
) -> None:
    # Marty, 2026-11-09: a driver typed in for tonight went back to nobody on the board, and
    # only showed up a minute later. Google's list of events can lag a change just saved.
    entry = await load(hass)
    google.lag_lists()

    await call(hass, "set_ride", event="piano", side="pick", driver="Grandma")

    assert google.event(FAMILY, "piano")["description"].endswith("Pick-up: Grandma")
    assert planned(entry, "piano")["pick"] == "Grandma"
    # It stays while the list is behind, then Google's own copy takes over.
    await entry.runtime_data.coordinator.async_refresh()
    assert planned(entry, "piano")["pick"] == "Grandma"
    google.catch_up()
    await entry.runtime_data.coordinator.async_refresh()
    assert planned(entry, "piano")["pick"] == "Grandma"
    assert entry.runtime_data.coordinator._saved == {}


def lessons(google: FakeGoogle) -> None:
    """Swim lessons every day this week. Thursday's was changed by itself."""
    google.add_series(FAMILY, id="swim", summary="Ben Swim", description="Goggles.")
    for day, description in (("03", "Goggles."), ("04", "Goggles."), ("05", "Goggles. Lane 4 on Thursday.")):
        google.add(
            FAMILY,
            **timed(
                f"swim_202611{day}",
                "Ben Swim",
                f"2026-11-{day}T17:00:00-06:00",
                f"2026-11-{day}T18:00:00-06:00",
                location=SWIM,
                description=description,
                recurringEventId="swim",
            ),
        )


async def test_just_this_one(hass: HomeAssistant, google: FakeGoogle) -> None:
    lessons(google)
    entry = await load(hass)
    assert planned(entry, "swim_20261104", 1)["recurring"] is True

    await call(hass, "set_ride", event="swim_20261104", side="drop", driver="mom")

    assert [p[1] for p in google.patches] == ["swim_20261104"]
    assert planned(entry, "swim_20261103", 0)["drop"] == ""
    assert planned(entry, "swim_20261104", 1)["drop"] == "mom"


async def test_every_one(hass: HomeAssistant, google: FakeGoogle) -> None:
    lessons(google)
    entry = await load(hass)

    await call(hass, "set_ride", event="swim_20261104", side="pick", driver="dad", scope="series")

    # The series, then Thursday's, which has its own notes and so doesn't follow the series.
    assert [p[1] for p in google.patches] == ["swim", "swim_20261105"]
    assert google.event(FAMILY, "swim")["description"] == "Goggles.\n\n--- Rides ---\nPick-up: Sam"
    assert google.event(FAMILY, "swim_20261105")["description"] == (
        "Goggles. Lane 4 on Thursday.\n\n--- Rides ---\nPick-up: Sam"
    )
    assert [planned(entry, f"swim_202611{d}", i)["pick"] for i, d in enumerate(("03", "04", "05"))] == ["dad"] * 3


async def test_every_one_keeps_what_one_occurrence_was_given_by_hand(hass: HomeAssistant, google: FakeGoogle) -> None:
    # Marty, 2026-11-09: "Every time" mustn't undo a one-off. Thursday's lesson already has its
    # own driver and arrive-by time, so a new driver for every lesson leaves Thursday's alone.
    lessons(google)
    thursday = next(e for e in google.events[FAMILY] if e["id"] == "swim_20261105")
    thursday["description"] = "Goggles. Lane 4 on Thursday.\n\n--- Rides ---\nDrop-off: Robin\nArrive by: 4:45 PM"
    entry = await load(hass)

    await call(hass, "set_ride", event="swim_20261104", side="drop", driver="dad", scope="series")
    await call(hass, "set_arrive_by", event="swim_20261104", time="16:50:00", scope="series")
    await call(hass, "set_stay", event="swim_20261104", stay=True, scope="series")

    assert google.event(FAMILY, "swim")["description"] == (
        "Goggles.\n\n--- Rides ---\nDrop-off: Sam\nArrive: 10 min early\nStay: yes"
    )
    # Thursday follows the series only on Stay, the one line it hadn't been given by hand.
    assert google.event(FAMILY, "swim_20261105")["description"] == (
        "Goggles. Lane 4 on Thursday.\n\n--- Rides ---\nDrop-off: Robin\nArrive by: 4:45 PM\nStay: yes"
    )
    days = [planned(entry, f"swim_202611{d}", i) for i, d in enumerate(("03", "04", "05"))]
    assert [d["drop"] for d in days] == ["dad", "dad", "mom"]
    assert [d["stay"] for d in days] == [True, True, True]


def test_an_occurrence_moved_to_another_time_keeps_following_an_early_margin() -> None:
    # "15 min early" on a lesson moved from 5:00 to 5:30 reads as 5:15, not the series' 4:45.
    series = _Notes(RideNotes(arrive_by=1005), 1020, skipped=False)
    moved = _Notes(RideNotes(arrive_by=1035), 1050, skipped=False)
    own = _Notes(RideNotes(arrive_by=1040), 1050, skipped=False)
    change = RideChange(arrive_by=990, stay=True)
    assert change.unless_set_by_hand(series, moved) == change
    assert change.unless_set_by_hand(series, own) == RideChange(arrive_by=KEEP, stay=True)
    # Skipping one week by hand, with NO in the title, isn't undone by going every week.
    going = RideChange(attending=True)
    assert going.unless_set_by_hand(series, _Notes(RideNotes(), 1020, skipped=True)).empty


async def test_every_one_of_an_event_that_does_not_repeat(hass: HomeAssistant, google: FakeGoogle) -> None:
    entry = await load(hass)
    await call(hass, "set_ride", event="piano", side="drop", driver="dad", scope="series")
    assert [p[1] for p in google.patches] == ["piano"]
    assert planned(entry, "piano")["drop"] == "dad"


async def test_unknown_event(hass: HomeAssistant, google: FakeGoogle) -> None:
    await load(hass)
    with pytest.raises(ServiceValidationError) as err:
        await call(hass, "set_stay", event="nope", stay=True)
    assert err.value.translation_key == "event_not_found"
    assert err.value.translation_placeholders == {"event": "nope"}


async def test_an_event_at_home_takes_no_ride(hass: HomeAssistant, google: FakeGoogle) -> None:
    google.add(
        FAMILY, **timed("tutor", "Ava Tutor", "2026-11-03T18:00:00-06:00", "2026-11-03T19:00:00-06:00", location="Home")
    )
    await load(hass)
    with pytest.raises(ServiceValidationError) as err:
        await call(hass, "set_ride", event="tutor", side="drop", driver="mom")
    assert err.value.translation_key == "at_home"
    assert err.value.translation_placeholders == {"title": "Tutor"}
    assert google.patches == []


async def test_a_parents_own_event(hass: HomeAssistant, google: FakeGoogle) -> None:
    google.add(
        FAMILY,
        **timed(
            "dentist",
            "Robin Dentist",
            "2026-11-03T14:00:00-06:00",
            "2026-11-03T15:00:00-06:00",
            location="Smile Dental",
        ),
    )
    entry = await load(hass)
    assert planned(entry, "dentist")["own"] == "mom"
    # Robin drives to Robin's own event, so the drivers and Stay can't be changed.
    for service, data in (("set_ride", {"side": "drop", "driver": "dad"}), ("set_stay", {"stay": False})):
        with pytest.raises(ServiceValidationError) as err:
            await call(hass, service, event="dentist", **data)
        assert err.value.translation_key == "own_event"
        assert err.value.translation_placeholders == {"title": "Dentist", "driver": "Robin"}
    assert google.patches == []

    # Ben and Sam can go too.
    await call(hass, "set_take_along", event="dentist", kids=["Ben", "Sam"])
    assert google.patches[-1][3]["description"] == "--- Rides ---\nTake along: Ben, Sam"
    assert planned(entry, "dentist")["along"] == [BEN, "dad"]


@pytest.mark.parametrize(
    ("status", "reason", "key"),
    [
        (403, "forbiddenForNonOrganizer", "cant_change_event"),
        (404, "notFound", "cant_change_event"),
        (500, "backendError", "write_failed"),
        (401, "authError", "auth_failed"),
    ],
)
async def test_google_turns_down_the_change(
    hass: HomeAssistant, google: FakeGoogle, status: int, reason: str, key: str
) -> None:
    await load(hass)
    google.write_errors["piano"] = google_error(status, reason)
    with pytest.raises(HomeAssistantError) as err:
        await call(hass, "set_ride", event="piano", side="drop", driver="dad")
    assert err.value.translation_key == key
    reauth = [f for f in hass.config_entries.flow.async_progress() if f["context"]["source"] == SOURCE_REAUTH]
    assert bool(reauth) is (status == 401)


async def test_not_loaded(hass: HomeAssistant, google: FakeGoogle) -> None:
    entry = await load(hass)
    await hass.config_entries.async_unload(entry.entry_id)
    with pytest.raises(ServiceValidationError) as err:
        await call(hass, "set_ride", event="piano", side="drop", driver="dad")
    assert err.value.translation_key == "not_loaded"


def driven_together(google: FakeGoogle) -> None:
    """Robin drops Ava at piano for 4:00, then Ben at the pool for 4:15."""
    google.event(FAMILY, "piano")["description"] = "Drop-off: Robin\nPick-up: Robin"
    google.add(
        FAMILY,
        **timed(
            "swim",
            "Ben Swim",
            "2026-11-03T16:15:00-06:00",
            "2026-11-03T17:15:00-06:00",
            location=SWIM,
            description="Drop-off: Robin\nPick-up: Robin",
        ),
    )


def first_drive(entry: MockConfigEntry) -> dict[str, Any]:
    days: list[dict[str, Any]] = entry.runtime_data.coordinator.data.days
    return next(g for g in days[0]["drivers"]["mom"]["segments"] if g["type"] == "drive")


async def test_take_along(hass: HomeAssistant, google: FakeGoogle) -> None:
    driven_together(google)
    entry = await load(hass)
    # Robin comes home for Ben between the drop-offs.
    assert first_drive(entry)["kids"] == [AVA]

    await call(hass, "set_take_along", event="piano", kids=["ben"])

    # Riders go after the driver on the line.
    assert google.event(FAMILY, "piano")["description"] == "--- Rides ---\nDrop-off: Robin, Ben\nPick-up: Robin"
    assert planned(entry, "piano")["along"] == [BEN]
    # Now Ben rides along to Ava's drop-off, then on to the pool.
    assert first_drive(entry)["kids"] == [AVA, BEN]

    await call(hass, "set_take_along", event="piano")
    assert planned(entry, "piano")["along"] == []
    assert first_drive(entry)["kids"] == [AVA]
    assert google.event(FAMILY, "piano")["description"] == "--- Rides ---\nDrop-off: Robin\nPick-up: Robin"

    # Ben and Sam ride along on the pick-up instead.
    await call(hass, "set_take_along", event="piano", kids=["Ben", "Sam"], side="pick")
    assert google.event(FAMILY, "piano")["description"] == "--- Rides ---\nDrop-off: Robin\nPick-up: Robin, Ben, Sam"
    assert planned(entry, "piano")["pick_along"] == [BEN, "dad"]


async def test_errand_minutes(hass: HomeAssistant, google: FakeGoogle) -> None:
    google.add(
        FAMILY,
        **timed("jersey", "Robin Jersey", "2026-11-03T14:30:00-06:00", "2026-11-03T17:30:00-06:00", location="Gym"),
    )
    entry = await load(hass)
    await call(hass, "set_takes", event="jersey", minutes=10)
    assert google.event(FAMILY, "jersey")["description"] == "--- Rides ---\nTakes: 10 min"
    assert planned(entry, "jersey")["takes"] == 10
    await call(hass, "set_takes", event="jersey")
    assert planned(entry, "jersey")["takes"] is None
    # A kid's event can't be an errand.
    with pytest.raises(ServiceValidationError) as err:
        await call(hass, "set_takes", event="piano", minutes=10)
    assert err.value.translation_key == "errand_on_kid"


async def test_pick_who_an_event_is_for(hass: HomeAssistant, google: FakeGoogle) -> None:
    google.add(
        FAMILY,
        **timed(
            "party",
            "Patrick's Birthday Party",
            "2026-11-03T12:45:00-06:00",
            "2026-11-03T14:45:00-06:00",
            location="Gym, 5 Oak St",
            description="Bring a gift.",
        ),
    )
    entry = await load(hass)
    data = entry.runtime_data.coordinator.data
    assert [u["id"] for u in data.days[0]["unplaced"]] == ["party"]

    await call(hass, "set_people", event="party", people=["ava", "Ben"])

    # Saved in the notes; the title stays as it is.
    assert google.patches[-1][3] == {"description": "Bring a gift.\n\n--- Rides ---\nFor: Ava & Ben"}
    assert google.event(FAMILY, "party")["summary"] == "Patrick's Birthday Party"
    data = entry.runtime_data.coordinator.data
    assert data.days[0]["unplaced"] == []
    party = planned(entry, "party")
    assert party["title"] == "Patrick's Birthday Party"

    # Now it's on the board, its ride lines go in the same block, and it can be changed again.
    await call(hass, "set_ride", event="party", side="drop", driver="dad")
    assert google.event(FAMILY, "party")["description"] == (
        "Bring a gift.\n\n--- Rides ---\nFor: Ava & Ben\nDrop-off: Sam"
    )
    await call(hass, "set_people", event="party", people=["Ben"])
    assert google.event(FAMILY, "party")["description"] == ("Bring a gift.\n\n--- Rides ---\nFor: Ben\nDrop-off: Sam")

    # Nobody takes the line away, so the title counts again, and nobody it names is flagged.
    await call(hass, "set_people", event="party", people=[])
    assert google.event(FAMILY, "party")["description"] == "Bring a gift.\n\n--- Rides ---\nDrop-off: Sam"
    assert [u["id"] for u in entry.runtime_data.coordinator.data.days[0]["unplaced"]] == ["party"]


async def test_pick_who_is_on_a_stay(hass: HomeAssistant, google: FakeGoogle) -> None:
    # Marty, 2026-11-18: a stay named for one parent, with the rest of the family picked on the board.
    google.add(
        FAMILY,
        **all_day(
            "trip",
            "Robin Stay Marriott",
            "2026-11-03",
            "2026-11-05",
            location="Marriott, 1 Main St, Oak Brook, IL 60523",
        ),
    )
    entry = await load(hass)
    data = entry.runtime_data.coordinator.data
    (item,) = [i for i in data.days[0]["all_day"] if i["id"] == "trip"]
    assert (item["stay"], item["people"], item["from_notes"]) == (True, ["mom"], False)
    assert data.week.days[0].homes == {"mom": "marriott, 1 main st, oak brook, il 60523"}

    await call(hass, "set_people", event="trip", people=["Robin", "Sam", "Ava"])

    assert google.event(FAMILY, "trip")["description"] == "--- Rides ---\nFor: Robin, Sam & Ava"
    data = entry.runtime_data.coordinator.data
    (item,) = [i for i in data.days[0]["all_day"] if i["id"] == "trip"]
    assert (item["people"], item["from_notes"]) == (["mom", "dad", AVA], True)
    assert set(data.week.days[0].homes) == {"mom", "dad"}
    assert (item["driver"], item["riders"]) == ("", [])


async def test_staying_here_and_not_a_stay(hass: HomeAssistant, google: FakeGoogle) -> None:
    # Marty, 2026-11-22: a hotel reservation naming nobody gets "Who's staying?" on the board; a
    # stay the board guessed wrong gets "Not a stay". Both are an Overnight line in the notes.
    google.add(
        FAMILY,
        **all_day(
            "hotel",
            "Reservation at Renaissance Hotel",
            "2026-11-03",
            "2026-11-06",
            location="Renaissance Hotel, 611 Commerce St, Nashville, TN 37203",
        ),
    )
    entry = await load(hass)

    def item() -> dict[str, Any]:
        data = entry.runtime_data.coordinator.data
        return next(i for i in data.days[0]["all_day"] if i["id"] == "hotel")

    assert (item()["stay"], item()["can_stay"]) == (False, True)

    await call(hass, "set_people", event="hotel", people=["Robin", "Sam"], overnight=True)
    assert google.event(FAMILY, "hotel")["description"] == "--- Rides ---\nFor: Robin & Sam\nOvernight: yes"
    assert (item()["stay"], item()["people"]) == (True, ["mom", "dad"])
    assert set(entry.runtime_data.coordinator.data.week.days[0].homes) == {"mom", "dad"}

    # Not a stay: who it's for is kept, and it can be made a stay again from its chip.
    await call(hass, "set_people", event="hotel", overnight=False)
    assert google.event(FAMILY, "hotel")["description"] == "--- Rides ---\nFor: Robin & Sam\nOvernight: no"
    assert (item()["stay"], item()["can_stay"]) == (False, True)
    assert entry.runtime_data.coordinator.data.week.days[0].homes == {}

    # Undo: the line goes, and over days at an address with parents on it, it's a stay again.
    await call(hass, "set_people", event="hotel", overnight=None)
    assert google.event(FAMILY, "hotel")["description"] == "--- Rides ---\nFor: Robin & Sam"
    assert item()["stay"] is True


async def test_pick_who_drives_to_a_stay(hass: HomeAssistant, google: FakeGoogle) -> None:
    # Marty, 2026-11-18: Robin drives the kids up, and Sam is already there.
    google.add(
        FAMILY,
        **timed(
            "trip",
            "Robin Stay Marriott",
            "2026-11-03T12:30:00-06:00",
            "2026-11-05T13:00:00-06:00",
            location="Marriott, 1 Main St, Oak Brook, IL 60523",
        ),
    )
    entry = await load(hass)
    week = entry.runtime_data.coordinator.data.week
    assert [(t.driver, t.riders, t.due) for t in week.days[0].trips] == [("mom", (), 750)]

    await call(hass, "set_people", event="trip", people=["Robin", "Sam", "Ava"], driver="Robin", riders=["Ava"])

    assert google.event(FAMILY, "trip")["description"] == (
        "--- Rides ---\nFor: Robin, Sam & Ava\nDrop-off: Robin, Ava\nPick-up: Robin, Ava"
    )
    data = entry.runtime_data.coordinator.data
    (item,) = [i for i in data.days[0]["all_day"] if i["id"] == "trip"]
    assert (item["driver"], item["riders"]) == ("mom", [AVA])
    assert [(t.driver, t.riders, t.there) for t in data.week.days[0].trips] == [("mom", (AVA,), True)]
    assert [(t.driver, t.riders, t.there) for t in data.week.days[2].trips] == [("mom", (AVA,), False)]
    robin = data.days[0]["drivers"]["mom"]["outings"]
    assert [o["title"] for o in robin] == ["Drive Ava to Marriott"]

    # Sam is there already but rides home with them (Marty, 2026-11-18).
    await call(
        hass,
        "set_people",
        event="trip",
        people=["Robin", "Sam", "Ava"],
        driver="Robin",
        riders=["Ava"],
        back_riders=["Ava", "Sam"],
    )
    assert google.event(FAMILY, "trip")["description"] == (
        "--- Rides ---\nFor: Robin, Sam & Ava\nDrop-off: Robin, Ava\nPick-up: Robin, Ava, Sam"
    )
    data = entry.runtime_data.coordinator.data
    (item,) = [i for i in data.days[0]["all_day"] if i["id"] == "trip"]
    assert (item["riders"], item["back_riders"]) == ([AVA], [AVA, "dad"])
    assert [t.riders for t in data.week.days[2].trips] == [(AVA, "dad")]
    back = data.days[2]["drivers"]["mom"]["outings"]
    assert back[0]["parents"] == {"dad": "Leave Marriott at 1:00 PM with Robin"}

    # No driver goes back to the first parent on the stay, with everyone else along.
    await call(hass, "set_people", event="trip", people=["Robin", "Sam", "Ava"], driver="")
    assert google.event(FAMILY, "trip")["description"] == "--- Rides ---\nFor: Robin, Sam & Ava"
    trips = entry.runtime_data.coordinator.data.week.days[0].trips
    assert [(t.driver, t.riders) for t in trips] == [("mom", ("dad", AVA))]


async def test_pick_who_with_names_that_are_not_anyone(hass: HomeAssistant, google: FakeGoogle) -> None:
    google.add(FAMILY, **timed("bid", "Garage bid", "2026-11-03T16:00:00-06:00", "2026-11-03T17:00:00-06:00"))
    await load(hass)
    with pytest.raises(ServiceValidationError) as err:
        await call(hass, "set_people", event="bid", people=["Zoe"])
    assert err.value.translation_key == "unknown_person"
    with pytest.raises(ServiceValidationError) as err:
        await call(hass, "set_people", event="nope", people=["Ava"])
    assert err.value.translation_key == "event_not_found"
    assert google.patches == []


async def test_pick_who_for_every_time_it_repeats(hass: HomeAssistant, google: FakeGoogle) -> None:
    google.add_series(FAMILY, id="bid", summary="Garage bid", description="")
    for day in ("03", "04"):
        google.add(
            FAMILY,
            **timed(
                f"bid_202611{day}",
                "Garage bid",
                f"2026-11-{day}T16:00:00-06:00",
                f"2026-11-{day}T17:00:00-06:00",
                recurringEventId="bid",
            ),
        )
    entry = await load(hass)
    await call(hass, "set_people", event="bid_20261103", people=["Robin"], scope="series")
    assert google.event(FAMILY, "bid")["description"] == "--- Rides ---\nFor: Robin"
    for day in (0, 1):
        assert entry.runtime_data.coordinator.data.days[day]["unplaced"] == []
        assert planned(entry, f"bid_202611{day + 3:02d}", day)["own"] == "mom"


def suggestions(entry: MockConfigEntry) -> list[dict[str, Any]]:
    return [
        s
        for day in entry.runtime_data.coordinator.data.days
        for issue in day["issues"]
        for s in issue.get("suggestions", ())
    ]


async def test_apply_a_suggested_fix(hass: HomeAssistant, google: FakeGoogle) -> None:
    google.event(FAMILY, "piano")["description"] = "Drop-off: Robin"
    entry = await load(hass)
    ids = [s["id"] for s in suggestions(entry)]
    assert ids == ["2026-11-03|piano|pick|mom", "2026-11-03|piano|pick|dad"]

    await call(hass, "apply_suggestion", suggestion="2026-11-03|piano|pick|dad")

    assert google.event(FAMILY, "piano")["description"] == "--- Rides ---\nDrop-off: Robin\nPick-up: Sam"
    assert planned(entry, "piano")["pick"] == "dad"
    assert suggestions(entry) == []

    with pytest.raises(ServiceValidationError) as err:
        await call(hass, "apply_suggestion", suggestion="2026-11-03|piano|pick|dad")
    assert err.value.translation_key == "suggestion_gone"


async def test_apply_a_take_along_fix(hass: HomeAssistant, google: FakeGoogle) -> None:
    # Robin works until 3:30. Coming home for Ben between the drop-offs means leaving
    # during work; taking him along doesn't.
    driven_together(google)
    google.add(FAMILY, **timed("work", "Robin Work", "2026-11-03T09:00:00-06:00", "2026-11-03T15:30:00-06:00"))
    entry = await load(hass)
    along = [s for s in suggestions(entry) if s["change"]["field"] == "along"]
    assert [(s["id"], s["label"]) for s in along] == [(f"2026-11-03|piano|along|{BEN}", "Take Ben along")]

    await call(hass, "apply_suggestion", suggestion=along[0]["id"])

    assert google.event(FAMILY, "piano")["description"].endswith("Take along: Ben")
    assert planned(entry, "piano")["along"] == [BEN]
    assert first_drive(entry)["kids"] == [AVA, BEN]


def notes_patches(google: FakeGoogle) -> list[tuple[str, str, str, dict[str, Any]]]:
    """Changes to events' notes and titles, leaving out the red for events nobody is going to
    (see test_colors)."""
    return [p for p in google.patches if "colorId" not in p[3]]


async def test_not_attending(hass: HomeAssistant, google: FakeGoogle) -> None:
    google.add(
        FAMILY,
        **timed(
            "tap",
            "NO Ava Tap",
            "2026-11-03T18:00:00-06:00",
            "2026-11-03T19:00:00-06:00",
            location="Home",
            description="--- Rides ---\nAttending: no",
        ),
    )
    entry = await load(hass)
    assert planned(entry, "tap")["attending"] is False

    await call(hass, "set_attending", event="piano", attending=False)
    assert notes_patches(google)[-1][3] == {"description": "Bring the music book.\n\n--- Rides ---\nAttending: no"}
    piano = planned(entry, "piano")
    assert (piano["attending"], piano["drop"], piano["pick"]) == (False, "none", "none")

    # Going again takes the old NO off the title too. Being at home doesn't stop this one.
    await call(hass, "set_attending", event="tap", attending=True)
    assert notes_patches(google)[-1][3] == {"description": "", "summary": "Ava Tap"}
    tap = planned(entry, "tap")
    assert (tap["title"], tap["attending"]) == ("Tap", True)

    # Nothing to write when nothing changes.
    count = len(notes_patches(google))
    await call(hass, "set_attending", event="tap", attending=True)
    assert len(notes_patches(google)) == count
