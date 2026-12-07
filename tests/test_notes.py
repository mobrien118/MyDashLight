"""Reading and writing ride lines in event notes."""

from __future__ import annotations

import pytest

from custom_components.mydashlight.notes import (
    HUMAN_NOTES_MAX,
    DriverDirectory,
    RideNotes,
    human_notes,
    offset_text,
    parse_clock,
    parse_duration,
    parse_notes,
    parse_offset,
    read_for,
    read_overnight,
    skip_prefix,
    write_notes,
)
from custom_components.mydashlight.planner import NOT_NEEDED, UNASSIGNED

DIRECTORY = DriverDirectory(
    names={"mom": "Robin", "dad": "Sam"},
    aliases={"mom": ["Rae", "Mom"], "dad": ["Dad"]},
    carpools=["the Parkers", "Jordan"],
)


def parse(text: str | None, **kwargs: int) -> RideNotes:
    return parse_notes(text, DIRECTORY, **kwargs)


# Reading


def test_block_at_the_end() -> None:
    notes = parse(
        "Bring shin guards. Field 3.\n\n--- Rides ---\nDrop-off: Sam\nPick-up: the Parkers\n"
        "Stay: yes\nArrive by: 5:15 PM\nTravel: 25 min"
    )
    assert notes == RideNotes(drop="dad", pick="the Parkers", stay=True, arrive_by=17 * 60 + 15, travel=25)


@pytest.mark.parametrize("text", [None, "", "Just a note", "\n\n"])
def test_nothing_to_read(text: str | None) -> None:
    assert parse(text) == RideNotes()


@pytest.mark.parametrize(
    "label", ["Drop-off", "Drop off", "Dropoff", "drop-off", "DROP OFF", "Drop_off", "  Drop - off "]
)
def test_labels_ignore_case_spaces_and_hyphens(label: str) -> None:
    assert parse(f"{label}: Robin").drop == "mom"


@pytest.mark.parametrize("label", ["Pick-up", "Pickup", "pick up"])
def test_pick_up_labels(label: str) -> None:
    assert parse(f"{label}: Robin").pick == "mom"


@pytest.mark.parametrize(
    ("value", "driver"),
    [
        ("Robin", "mom"),
        ("robin", "mom"),
        ("Rae", "mom"),
        ("Mom", "mom"),
        ("Sam", "dad"),
        ("DAD", "dad"),
        ("  Sam  ", "dad"),
        ("Not needed", NOT_NEEDED),
        ("not needed", NOT_NEEDED),
        ("None", NOT_NEEDED),
        ("N/A", NOT_NEEDED),
        ("", UNASSIGNED),
        ("the parkers", "the Parkers"),
        ("the  Parkers", "the Parkers"),
        ("Grandma Jo", "Grandma Jo"),
    ],
)
def test_driver_names(value: str, driver: str) -> None:
    assert parse(f"Drop-off: {value}").drop == driver


def test_driver_ids_are_accepted() -> None:
    """The ids themselves resolve, so a service call with driver "dad" round-trips."""
    assert DIRECTORY.resolve("dad") == "dad"
    assert DIRECTORY.resolve("mom") == "mom"


def test_rides_block_shields_the_notes_above_it() -> None:
    notes = parse("Pick-up: bring cleats\nDrop-off: ask coach\n\n--- Rides ---\nDrop-off: Sam")
    assert notes.drop == "dad"
    assert notes.pick == UNASSIGNED


def test_loose_lines_count_without_a_block() -> None:
    notes = parse("Coach: Ms. Lee\nDrop off: Mom\nBring water")
    assert notes.drop == "mom"


def test_unrelated_colon_lines_are_ignored() -> None:
    notes = parse("--- Rides ---\nCoach: Ms. Lee\nNote: gate code 1234\nDrop-off: Sam")
    assert notes == RideNotes(drop="dad")


def test_last_line_for_a_field_wins() -> None:
    assert parse("--- Rides ---\nDrop-off: Robin\nDrop-off: Sam").drop == "dad"


@pytest.mark.parametrize("header", ["--- Rides ---", "---rides---", "-- RIDES --", "  ----- Rides -----  "])
def test_header_variants(header: str) -> None:
    assert parse(f"Pick-up: soon\n{header}\nDrop-off: Sam") == RideNotes(drop="dad")


@pytest.mark.parametrize(
    ("value", "stay"), [("yes", True), ("Yes", True), ("y", True), ("true", True), ("no", False), ("", False)]
)
def test_stay(value: str, stay: bool) -> None:
    notes = parse(f"Stay: {value}")
    assert notes.stay is stay
    assert notes.problems == ()


KIDS = DriverDirectory(names={"mom": "Robin", "dad": "Sam"}, kids={"k1": "Ava", "k2": "Ben", "k3": "Cleo"})


@pytest.mark.parametrize("label", ["Take along", "Take-along", "Takealong", "Along"])
def test_take_along(label: str) -> None:
    assert parse_notes(f"{label}: Ben", KIDS).along == ("k2",)


@pytest.mark.parametrize(
    ("value", "along"),
    [
        ("Ben, Cleo", ("k2", "k3")),
        ("ben and cleo", ("k2", "k3")),
        ("Cleo & Ben", ("k3", "k2")),
        ("Ben + Ben", ("k2",)),
        ("none", ()),
        ("", ()),
    ],
)
def test_take_along_lists(value: str, along: tuple[str, ...]) -> None:
    notes = parse_notes(f"Take along: {value}", KIDS)
    assert notes.along == along
    assert notes.problems == ()


def test_take_along_names_someone_who_is_not_a_kid() -> None:
    notes = parse_notes("Take along: Ben, Zed", KIDS)
    assert notes.along == ("k2",)
    assert notes.problems == ("Take along: “Zed” isn’t one of the family",)


def test_take_along_a_parent() -> None:
    # A parent can go along to the other parent's own event.
    notes = parse_notes("Take along: Ben, Sam, robin", KIDS)
    assert notes.along == ("k2", "dad", "mom")
    assert notes.problems == ()
    assert write_notes("", KIDS, along=("k2", "dad")) == "--- Rides ---\nTake along: Ben, Sam"


@pytest.mark.parametrize(("value", "takes"), [("10 min", 10), ("15", 15), ("1 hr", 60)])
def test_takes(value: str, takes: int) -> None:
    assert parse(f"Takes: {value}").takes == takes
    assert parse(f"Duration: {value}").takes == takes


def test_takes_needs_minutes() -> None:
    notes = parse("Takes: a while")
    assert notes.takes is None
    assert notes.problems == ("Takes: “a while” isn’t a number of minutes",)


def test_riders_on_driver_lines() -> None:
    notes = parse_notes("Drop-off: Sam, Ben, Robin\nPick-up: TBD, Cleo", KIDS)
    assert (notes.drop, notes.drop_riders) == ("dad", ("k2", "mom"))
    assert (notes.pick, notes.pick_riders) == (UNASSIGNED, ("k3",))
    assert notes.problems == ()
    # A name alone is still just the driver, and a stranger after the driver is a problem.
    assert parse_notes("Drop-off: the Parkers", KIDS).drop == "the Parkers"
    odd = parse_notes("Drop-off: Sam, Zed", KIDS)
    assert (odd.drop, odd.drop_riders, odd.problems) == ("dad", (), ("Drop-off: “Zed” isn’t one of the family",))


def test_write_riders() -> None:
    text = write_notes("--- Rides ---\nDrop-off: Sam\nTake along: Ben", KIDS, drop_riders=["ben", "Robin"], along=())
    assert text == "--- Rides ---\nDrop-off: Sam, Ben, Robin"
    assert write_notes(text, KIDS, drop="mom") == "--- Rides ---\nDrop-off: Robin, Ben"
    assert write_notes("", KIDS, pick_riders=["Cleo"]) == "--- Rides ---\nPick-up: TBD, Cleo"
    assert write_notes(text, KIDS, drop_riders=()) == "--- Rides ---\nDrop-off: Sam"


def test_write_take_along() -> None:
    text = write_notes("Bring water.\n\n--- Rides ---\nDrop-off: Sam", KIDS, along=["ben", "k3"])
    assert text == "Bring water.\n\n--- Rides ---\nDrop-off: Sam\nTake along: Ben, Cleo"
    assert write_notes(text, KIDS, along=("k2", "k3")) == text
    assert write_notes(text, KIDS, along=()) == "Bring water.\n\n--- Rides ---\nDrop-off: Sam"


def test_unreadable_values_are_reported_not_guessed() -> None:
    notes = parse("--- Rides ---\nStay: maybe\nArrive by: soonish\nTravel: a while")
    assert notes.stay is False
    assert notes.arrive_by is None
    assert notes.travel is None
    assert notes.problems == (
        "Stay: “maybe” isn’t yes or no",
        "Arrive: “soonish” isn’t a time, or minutes early or late",
        "Travel: “a while” isn’t a number of minutes",
    )


def test_crlf_notes() -> None:
    assert parse("Note\r\n\r\n--- Rides ---\r\nDrop-off: Sam\r\n").drop == "dad"


# HTML from the Google Calendar web editor


def test_html_with_breaks_and_formatting() -> None:
    notes = parse(
        'Bring <b>cleats</b><br><a href="https://example.com">Map</a><br><br>'
        "--- Rides ---<br><b>Drop-off:</b> Sam<br>Pick-up:&nbsp;the Parkers"
    )
    assert notes == RideNotes(drop="dad", pick="the Parkers")


def test_html_paragraphs_and_divs() -> None:
    notes = parse(
        "<p>Hello</p><div>--- Rides ---</div><div>Stay: yes</div><div>Drop-off: Robin</div><div>Pick-up: Robin</div>"
    )
    assert notes == RideNotes(drop="mom", pick="mom", stay=True)


def test_html_entities() -> None:
    assert parse("--- Rides ---<br>Pick-up: Tom &amp; Jerry").pick == "Tom & Jerry"


# Times and durations


@pytest.mark.parametrize(
    ("value", "minutes"),
    [
        ("5:15 PM", 1035),
        ("5:15pm", 1035),
        ("5:15 p.m.", 1035),
        ("5 PM", 1020),
        ("5pm", 1020),
        ("12:00 PM", 720),
        ("12:30 AM", 30),
        ("17:15", 1035),
        ("07:05", 425),
        ("9:00 am", 540),
    ],
)
def test_clock(value: str, minutes: int) -> None:
    assert parse_clock(value) == minutes


@pytest.mark.parametrize("value", ["", "soon", "13 PM", "5:75", "25:00", "5"])
def test_clock_rejects(value: str) -> None:
    assert parse_clock(value) is None


def test_clock_without_am_pm_uses_the_event() -> None:
    """With no AM or PM, take the reading just before the event starts."""
    assert parse_clock("5:15", event_start=17 * 60 + 30) == 17 * 60 + 15
    assert parse_clock("7:45", event_start=8 * 60) == 7 * 60 + 45
    assert parse_clock("17:15", event_start=18 * 60) == 17 * 60 + 15


def test_minutes_before_the_start() -> None:
    assert parse_clock("15 min early", event_start=1050) == 1035
    assert parse_clock("20 minutes before", event_start=1050) == 1030
    assert parse_clock("15 min early") is None
    assert parse("Arrive by: 15 min early", event_start=1050).arrive_by == 1035


@pytest.mark.parametrize(
    ("value", "minutes"),
    [
        ("25 min", 25),
        ("25", 25),
        ("25 mins", 25),
        ("25 minutes", 25),
        ("1 hr", 60),
        ("1h 10m", 70),
        ("1 hour 5 min", 65),
    ],
)
def test_duration(value: str, minutes: int) -> None:
    assert parse_duration(value) == minutes


@pytest.mark.parametrize("value", ["", "soon", "min", "1.5 hr"])
def test_duration_rejects(value: str) -> None:
    assert parse_duration(value) is None


# Writing


def write(text: str | None, **changes: object) -> str:
    return write_notes(text, DIRECTORY, **changes)  # type: ignore[arg-type]


def test_first_write_adds_a_block_after_one_blank_line() -> None:
    assert write("Bring shin guards.", drop="dad") == "Bring shin guards.\n\n--- Rides ---\nDrop-off: Sam"


def test_first_write_to_empty_notes() -> None:
    assert write(None, pick="the parkers") == "--- Rides ---\nPick-up: the Parkers"
    assert write("", drop=NOT_NEEDED) == "--- Rides ---\nDrop-off: Not needed"


def test_replace_in_place_and_keep_everything_else() -> None:
    text = "Field 3\nCoach: Ms. Lee\n\n--- Rides ---\nDrop-off: Robin\nGate code 1234\nPick-up: Jordan"
    assert write(text, drop="dad") == (
        "Field 3\nCoach: Ms. Lee\n\n--- Rides ---\nDrop-off: Sam\nGate code 1234\nPick-up: Jordan"
    )


def test_new_lines_go_at_the_end_of_the_block() -> None:
    text = "--- Rides ---\nDrop-off: Robin"
    assert write(text, arrive_by=1035, stay=True, pick="mom") == (
        "--- Rides ---\nDrop-off: Robin\nPick-up: Robin\nStay: yes\nArrive by: 5:15 PM"
    )


def test_defaults_remove_lines_then_the_block() -> None:
    text = "Field 3\n\n--- Rides ---\nDrop-off: Robin\nStay: yes\nArrive by: 5:15 PM\nTravel: 25 min"
    assert write(text, stay=False, arrive_by=None) == "Field 3\n\n--- Rides ---\nDrop-off: Robin\nTravel: 25 min"
    assert write(text, drop=UNASSIGNED, stay=False, arrive_by=None, travel=None) == "Field 3"


def test_unchanged_values_leave_the_notes_alone() -> None:
    text = "Field 3\n\n\n--- Rides ---\ndrop off: sam  \nStay: y"
    assert write(text, drop="dad", stay=True) == text
    assert write(text, drop="Sam") == text
    assert write(text) == text
    assert write(None) == ""


def test_duplicate_lines_collapse_into_one() -> None:
    assert write("--- Rides ---\nDrop-off: Robin\nPick-up: Jordan\nDrop-off: Sam", drop="mom") == (
        "--- Rides ---\nDrop-off: Robin\nPick-up: Jordan"
    )


def test_loose_lines_move_into_the_new_block() -> None:
    text = "Coach: Ms. Lee\nDropoff: mom\nBring water\nStay: yes"
    assert write(text, pick="mom") == (
        "Coach: Ms. Lee\nBring water\n\n--- Rides ---\nDrop-off: Robin\nPick-up: Robin\nStay: yes"
    )


def test_loose_lines_go_when_the_change_clears_them() -> None:
    assert write("Bring water\nDrop-off: Sam", drop="") == "Bring water"


def test_crlf_is_kept() -> None:
    assert write("Field 3\r\nBring water", drop="dad") == "Field 3\r\nBring water\r\n\r\n--- Rides ---\r\nDrop-off: Sam"


def test_written_notes_read_back() -> None:
    text = write("Bring water", drop="the parkers", pick="Rae", stay=False, arrive_by=1035, travel=25)
    assert parse(text) == RideNotes(drop="the Parkers", pick="mom", arrive_by=1035, travel=25)


def test_html_stays_html() -> None:
    text = 'Bring <b>cleats</b><br><a href="https://example.com">Map</a>'
    out = write(text, drop="dad", pick="Tom & Jerry")
    assert out == (
        'Bring <b>cleats</b><br><a href="https://example.com">Map</a>'
        "<br><br>--- Rides ---<br>Drop-off: Sam<br>Pick-up: Tom &amp; Jerry"
    )
    assert parse(out).pick == "Tom & Jerry"


def test_html_block_is_rewritten_in_place() -> None:
    text = "Map<br><br>--- Rides ---<br><b>Drop-off:</b> Robin<br>Gate <i>1234</i><br>Pick-up: Jordan"
    assert write(text, pick="mom") == (
        "Map<br><br>--- Rides ---<br><b>Drop-off:</b> Robin<br>Gate <i>1234</i><br>Pick-up: Robin"
    )


def test_html_block_removed_when_empty() -> None:
    text = "<p>Map</p><p>--- Rides ---</p><p>Drop-off: Robin</p>"
    assert write(text, drop="") == "<p>Map</p>"


def test_html_loose_lines_after_breaks() -> None:
    text = "Map<br>Drop-off: Mom<br>Bring water"
    assert write(text, stay=True, pick="mom") == (
        "Map<br>Bring water<br><br>--- Rides ---<br>Drop-off: Robin<br>Pick-up: Robin<br>Stay: yes"
    )


def test_html_loose_paragraph_is_dropped_whole() -> None:
    text = "<p>Notes here</p><p>Drop off: Dad</p><p>More</p>"
    assert write(text, stay=True) == "<p>Notes here</p><p>More</p><br><br>--- Rides ---<br>Drop-off: Sam<br>Stay: yes"


def test_html_loose_paragraph_next_to_bare_text_keeps_lines_apart() -> None:
    text = "intro<p>Drop off: Dad</p>outro"
    out = write(text, drop="mom")
    assert out == "intro<p></p>outro<br><br>--- Rides ---<br>Drop-off: Robin"
    assert parse(out).drop == "mom"


# Not attending


@pytest.mark.parametrize(
    ("value", "attending"),
    [("no", False), ("No", False), ("not going", False), ("skip", False), ("yes", True), ("", True)],
)
def test_attending(value: str, attending: bool) -> None:
    notes = parse(f"--- Rides ---\nAttending: {value}\nDrop-off: Sam")
    assert (notes.attending, notes.drop, notes.problems) == (attending, "dad", ())


def test_attending_that_isnt_yes_or_no() -> None:
    notes = parse("--- Rides ---\nAttending: maybe")
    assert notes.attending is True
    assert notes.problems == ("Attending: “maybe” isn’t yes or no",)


def test_write_not_attending() -> None:
    text = write_notes("Field 3.\n\n--- Rides ---\nDrop-off: Sam", DIRECTORY, attending=False)
    assert text == "Field 3.\n\n--- Rides ---\nDrop-off: Sam\nAttending: no"
    assert write_notes("Field 3.", DIRECTORY, attending=False) == "Field 3.\n\n--- Rides ---\nAttending: no"
    # Going again takes the line away; going is the default.
    assert write_notes(text, DIRECTORY, attending=True) == "Field 3.\n\n--- Rides ---\nDrop-off: Sam"
    assert write_notes("Field 3.", DIRECTORY, attending=True) == "Field 3."


@pytest.mark.parametrize(
    ("title", "result"),
    [
        ("NO Soccer", ("Soccer", True)),
        ("NO - Soccer", ("Soccer", True)),
        ("NO: Hip Hop", ("Hip Hop", True)),
        ("  NO—Tap", ("Tap", True)),
        ("No-bake cookies", ("No-bake cookies", False)),
        ("NORA's party", ("NORA's party", False)),
        ("NO", ("NO", False)),
        ("Soccer", ("Soccer", False)),
    ],
)
def test_skip_prefix(title: str, result: tuple[str, bool]) -> None:
    assert skip_prefix(title) == result


def test_leave_by() -> None:
    # No AM or PM: the reading during the event, after its 12:45 start.
    assert parse("Leave by: 1:15", event_start=765).leave_by == 795
    assert parse("Leave by: 1:15 PM").leave_by == 795
    assert parse("--- Rides ---\nLeave by: whenever").problems == (
        "Leave: “whenever” isn’t a time, or minutes early or late",
    )
    text = write("Bring a gift", leave_by=795)
    assert text == "Bring a gift\n\n--- Rides ---\nLeave by: 1:15 PM"
    assert parse(text, event_start=765).leave_by == 795
    assert write(text, leave_by=None) == "Bring a gift"


# Arrive and Leave, early or late


@pytest.mark.parametrize(
    ("value", "minutes"),
    [
        ("15 min early", -15),
        ("15 MIN EARLY", -15),
        ("  15   minutes   early ", -15),
        ("15m early", -15),
        ("15 early", -15),
        ("20 mins before", -20),
        ("20 min before the start", -20),
        ("10 min late", 10),
        ("10 min after", 10),
        ("1 hr early", -60),
        ("1 hr 10 min late", 70),
        ("1h10m late", 70),
        ("2 hours late", 120),
        ("-15", -15),
        ("- 15 min", -15),
        ("\u221215", -15),
        ("+10", 10),
        ("+1 hr", 60),
        ("on time", 0),
        ("On Time", 0),
        ("0 min", 0),
        ("0", 0),
    ],
)
def test_minutes_early_or_late(value: str, minutes: int) -> None:
    assert parse_offset(value) == minutes


@pytest.mark.parametrize("value", ["soon", "early", "an hour early", "15", "5:15", "5 pm", "15 min", "late 10 min", ""])
def test_not_minutes_early_or_late(value: str) -> None:
    assert parse_offset(value) is None


def test_offsets_read_back_as_written() -> None:
    for n in range(-180, 181, 5):
        assert parse_offset(offset_text(n)) == n
    assert [offset_text(n) for n in (-15, 10, -60, 70, 0)] == [
        "15 min early",
        "10 min late",
        "1 hr early",
        "1 hr 10 min late",
        "on time",
    ]


def test_arrive_and_leave_go_early_or_late() -> None:
    # Marty, 2026-11-17: sometimes they get there late, or are picked up late. One line each,
    # against the event's own start (4:00) and end (5:00).
    at = {"event_start": 960, "event_end": 1020}
    notes = parse("--- Rides ---\nArrive: 10 min late\nLeave: 15 min late", **at)
    assert (notes.arrive_by, notes.leave_by, notes.problems) == (970, 1035, ())
    notes = parse("--- Rides ---\nArrive: 15 min early\nLeave: 30 min early", **at)
    assert (notes.arrive_by, notes.leave_by) == (945, 990)
    # Marty's own names for them read the same.
    notes = parse("--- Rides ---\nArrive adjust: -15\nPick-up adjust: +10", **at)
    assert (notes.arrive_by, notes.leave_by, notes.drop) == (945, 1030, UNASSIGNED)
    # On time is the event's own time.
    assert parse("--- Rides ---\nArrive: on time", **at).arrive_by == 960
    # Written against the event, and the line goes when it's back to the event's own time.
    text = write_notes("", DIRECTORY, arrive_by=970, leave_by=1035, **at)
    assert text == "--- Rides ---\nArrive: 10 min late\nLeave: 15 min late"
    assert write_notes(text, DIRECTORY, arrive_by=900, **at).endswith("Arrive: 1 hr early\nLeave: 15 min late")
    assert write_notes(text, DIRECTORY, arrive_by=960, leave_by=1020, **at) == ""


def test_actual_start_and_end() -> None:
    # Marty, 2026-12-07: a game at 4:15 put in as 4:00, the time to be there. Its own lines,
    # against the event's start and end so they carry when it moves, and apart from Arrive.
    at = {"event_start": 960, "event_end": 1020}
    notes = parse("--- Rides ---\nArrive: 10 min early\nActual start: 15 min later\nActual end: 5 min earlier", **at)
    assert (notes.arrive_by, notes.actual_start, notes.actual_end, notes.problems) == (950, 975, 1015, ())
    assert parse("--- Rides ---\nActual start: +20", **at).actual_start == 980
    assert parse("--- Rides ---\nActual start: soon", **at).problems
    text = write_notes("Field 3", DIRECTORY, actual_start=975, **at)
    assert text == "Field 3\n\n--- Rides ---\nActual start: 15 min later"
    # Moved an hour later, it still reads 15 minutes after the start.
    assert parse(text, event_start=1020, event_end=1080).actual_start == 1035
    assert write_notes(text, DIRECTORY, actual_start=960, **at) == "Field 3"
    assert write_notes("", DIRECTORY, actual_end=1010, **at) == "--- Rides ---\nActual end: 10 min earlier"


def test_old_clock_times_still_work_and_switch_when_changed() -> None:
    at = {"event_start": 960, "event_end": 1020}
    old = "--- Rides ---\nDrop-off: Sam\nArrive by: 3:45 PM\nLeave by: 4:30"
    notes = parse(old, **at)
    assert (notes.arrive_by, notes.leave_by) == (945, 990)
    # Changing something else leaves them as they were.
    assert write_notes(old, DIRECTORY, stay=True, **at) == old + "\nStay: yes"
    # Changing one writes it the new way, in its place.
    assert write_notes(old, DIRECTORY, arrive_by=950, **at) == (
        "--- Rides ---\nDrop-off: Sam\nArrive: 10 min early\nLeave by: 4:30"
    )
    # A clock time typed by hand after the start or end is late, and works too.
    assert parse("--- Rides ---\nArrive by: 4:10 PM\nLeave by: 5:20 PM", **at).leave_by == 1040


def test_an_old_and_a_new_line_for_the_same_time() -> None:
    # Both on one event: the last line wins, as for every line, and a change leaves just one.
    at = {"event_start": 960, "event_end": 1020}
    both = "--- Rides ---\nArrive by: 3:45 PM\nArrive: 5 min late"
    assert parse(both, **at).arrive_by == 965
    assert write_notes(both, DIRECTORY, arrive_by=950, **at) == "--- Rides ---\nArrive: 10 min early"


def test_minutes_early_need_the_event_time() -> None:
    # Without the event's time, minutes early can't become a time: it's reported, not guessed.
    notes = parse("--- Rides ---\nArrive: 15 min early")
    assert notes.arrive_by is None
    assert notes.problems
    # And a time is written as a clock time.
    assert write_notes("", DIRECTORY, arrive_by=945) == "--- Rides ---\nArrive by: 3:45 PM"


# Who it's for


def test_for_line_in_the_block() -> None:
    text = "Party at the Lees.\n\n--- Rides ---\nFor: Ava &  Ben\nDrop-off: Sam"
    assert parse(text).people == "Ava & Ben"
    assert read_for(text) == "Ava & Ben"
    assert parse(text).drop == "dad"
    assert read_for("--- Rides ---\nWho for: Cleo") == "Cleo"
    assert read_for("--- Rides ---\nFor:") is None


def test_for_line_only_counts_inside_the_block() -> None:
    # Copied event details say things like this; they're not who the event is for.
    assert read_for("For: ages 6 to 10\nDrop-off: Sam") is None
    assert parse("For: ages 6 to 10\nDrop-off: Sam").people is None
    assert read_for("For: ages 6 to 10\n\n--- Rides ---\nDrop-off: Sam") is None
    assert read_for(None) is None


def test_write_for_line() -> None:
    # A new block, with the ride lines that were loose moved in. Loose "For:" text stays put.
    assert write("For: ages 6 to 10\nDrop-off: Sam", people="Ava") == (
        "For: ages 6 to 10\n\n--- Rides ---\nFor: Ava\nDrop-off: Sam"
    )
    # Added to a block, it goes first.
    assert write("--- Rides ---\nDrop-off: Robin", people="Ava & Ben") == (
        "--- Rides ---\nFor: Ava & Ben\nDrop-off: Robin"
    )
    # Changed in place, then taken away (and the empty block with it).
    text = "Gym.\n\n--- Rides ---\nFor: Ava"
    assert write(text, people="Ben") == "Gym.\n\n--- Rides ---\nFor: Ben"
    assert write(text, people=None) == "Gym."
    assert write(text, people="Ava") == text
    assert write("Gym.", people=None) == "Gym."


def test_write_for_line_in_html_notes() -> None:
    text = "<p>Party at the Lees.</p>"
    assert write(text, people="Ava & Ben") == "<p>Party at the Lees.</p><br><br>--- Rides ---<br>For: Ava &amp; Ben"
    assert read_for(write(text, people="Ava & Ben")) == "Ava & Ben"


# What people wrote, for the board's notes bubble


def test_human_notes_stop_at_the_rides_block() -> None:
    text = "Bring shin guards.\nField 3.\n\n--- Rides ---\nFor: Ava\nDrop-off: Sam\nNotes after the block"
    assert human_notes(text) == "Bring shin guards.\nField 3."


def test_human_notes_stop_at_any_mydashlight_block() -> None:
    assert human_notes("Or: chef salad. Fruit, milk.\n\n--- Lunch ---\nPick: Bring") == "Or: chef salad. Fruit, milk."
    assert human_notes("Wipe the counters too.\n--- Chore ---\nRepeats: daily") == "Wipe the counters too."
    # The first block ends them, whichever it is.
    assert human_notes("Menu\n--- Lunch ---\nPick: Buy\n--- Rides ---\nDrop-off: Sam") == "Menu"


def test_human_notes_leave_out_loose_ride_lines() -> None:
    # With no block, ride lines anywhere are read as rides, so they aren't people's notes.
    text = "Bring water.\nDrop-off: Sam\nPickup: Robin, Ben\nGate code 4512\nFor: ages 6 to 10"
    assert human_notes(text) == "Bring water.\nGate code 4512\nFor: ages 6 to 10"
    # With a block, a line above it that looks like one is just notes.
    assert human_notes("Pick-up: bring cleats\n\n--- Rides ---\nPick-up: Sam") == "Pick-up: bring cleats"


def test_human_notes_tidy_blank_lines() -> None:
    assert human_notes("\n\n  \nFirst\n\n\n\nSecond  \n\n") == "First\n\nSecond"


def test_human_notes_none_or_only_ours() -> None:
    assert human_notes(None) == ""
    assert human_notes("") == ""
    assert human_notes("--- Rides ---\nDrop-off: Sam\nStay: yes") == ""
    assert human_notes("Drop-off: Sam") == ""
    assert human_notes("<br><br>--- Rides ---<br>Drop-off: Sam") == ""


def test_human_notes_from_html() -> None:
    text = (
        "<b>Bring</b> shin guards &amp; water.<br>Field&nbsp;3, "
        '<a href="https://example.com/map">map</a><br><br>--- Rides ---<br>Drop-off: Sam'
    )
    assert human_notes(text) == "Bring shin guards & water.\nField 3, map"
    assert human_notes("<p>One</p><p>Two</p><p>--- Rides ---</p><p>Drop-off: Sam</p>") == "One\nTwo"
    assert human_notes("<p>One</p><p><br></p><p>Two</p>") == "One\n\nTwo"


def test_human_notes_long_ones_are_cut_at_a_word() -> None:
    text = "word " * 400
    out = human_notes(text)
    assert len(out) <= HUMAN_NOTES_MAX
    assert out.endswith("word…")


def test_overnight_line() -> None:
    # The board's "Not a stay" and "Who's staying?" (Marty, 2026-11-22); only read in the block.
    assert read_overnight("--- Rides ---\nOvernight: yes") is True
    assert read_overnight("--- Rides ---\nOvernight: No") is False
    assert read_overnight("Overnight: no") is None
    assert read_overnight("--- Rides ---\nOvernight: maybe") is None
    assert parse("--- Rides ---\nOvernight: maybe").problems == ("Overnight: “maybe” isn’t yes or no",)
    said = write_notes("Book early.", DIRECTORY, overnight=False)
    assert said == "Book early.\n\n--- Rides ---\nOvernight: no"
    assert write_notes(said, DIRECTORY, overnight=True) == "Book early.\n\n--- Rides ---\nOvernight: yes"
    assert "Overnight" not in write_notes(said, DIRECTORY, overnight=None)
