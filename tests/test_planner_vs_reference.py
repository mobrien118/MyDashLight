"""The planner port against the reference planner on random days.

The golden scenarios cover ten hand-picked days. This feeds a few hundred random ones
(seeded, so a failure always reproduces) through both the Python port and the original
JavaScript, and checks that routes, issues, suggestions, rides, outings and card lines
all match. Needs Node; skipped when it isn't installed.
"""

from __future__ import annotations

import json
from pathlib import Path
import random
import shutil
import subprocess
from typing import Any

import pytest

from custom_components.mydashlight.board import build_day

from .reference import KIDS, LABELS, PLACES, board_json, busy_from_json, event_from_json, travel

CLI = Path(__file__).parent / "rides_reference" / "cli.js"
NODE = shutil.which("node")
DAYS = 1000
SEED = 20261028

pytestmark = pytest.mark.skipif(NODE is None, reason="Node is needed to run the reference planner")

DRIVER_CHOICES = ["mom", "mom", "dad", "dad", "", "none", "Jordan"]


def random_day(rng: random.Random, n: int) -> dict[str, Any]:
    events = []
    # Most days are a busy after-school window, where the interesting interactions happen.
    lo, hi = (15 * 60, 19 * 60) if rng.random() < 0.7 else (7 * 60, 20 * 60)
    for i in range(rng.randint(0, 6)):
        start = rng.randrange(lo, hi, 5)
        end = start + rng.choice([30, 45, 60, 75, 90, 120, 240])
        drop = rng.choice(DRIVER_CHOICES)
        pick = drop if rng.random() < 0.4 else rng.choice(DRIVER_CHOICES)
        # Most events are for one kid; some name two or all three (Marty, 2026-12-23).
        kids = [rng.choice(KIDS)] if rng.random() < 0.7 else sorted(rng.sample(KIDS, rng.randint(2, 3)), key=KIDS.index)
        others = [k for k in KIDS if k not in kids]
        along = rng.sample(others, rng.randint(1, len(others))) if others and rng.random() < 0.3 else []
        # Sometimes kids ride along on the pick-up, or a parent rides along on either side.
        pick_along = rng.sample(others, 1) if others and rng.random() < 0.2 else []
        parents = [rng.choice(["mom", "dad"])] if rng.random() < 0.15 else []
        pick_parents = [rng.choice(["mom", "dad"])] if rng.random() < 0.15 else []
        events.append(
            {
                "id": f"d{n}e{i}",
                "day": 0,
                "kids": kids,
                "title": rng.choice(["Piano", "Soccer", "Football", "Volleyball", "Dance"]),
                "loc": rng.choice(PLACES[1:]),
                "start": start,
                "end": end,
                "drop": drop,
                "pick": pick,
                "stay": drop == pick and drop in ("mom", "dad") and rng.random() < 0.5,
                "arriveBy": start - rng.choice([10, 15, 20, 30]) if rng.random() < 0.3 else None,
                "leaveBy": end - rng.choice([15, 30, 45]) if rng.random() < 0.2 else None,
                "along": along,
                "pickAlong": pick_along,
                "parents": parents,
                "pickParents": pick_parents,
            }
        )
    if rng.random() < 0.3:
        # A parent's own event, sometimes with kids or the other parent along.
        own = rng.choice(["mom", "dad"])
        start = rng.randrange(lo, hi, 5)
        along = rng.sample(list(KIDS), rng.randint(0, 2))
        parents = ["dad" if own == "mom" else "mom"] if rng.random() < 0.3 else []
        # Sometimes an errand: a few minutes any time in a window of an hour or more.
        takes = rng.choice([5, 10, 15]) if rng.random() < 0.4 else None
        if takes is not None:
            along, parents = [], []
        events.append(
            {
                "id": f"d{n}own",
                "day": 0,
                "own": own,
                "title": rng.choice(["Errand", "Book club", "Soccer league"]),
                "loc": rng.choice(PLACES[1:]),
                "start": start,
                "end": start + (rng.choice([60, 120, 180]) if takes else rng.choice([30, 60, 90])),
                "drop": own,
                "pick": own,
                "stay": True,
                "arriveBy": None,
                "along": along,
                "parents": parents,
                "takes": takes,
            }
        )
    busy: dict[str, list[dict[str, Any]]] = {}
    for d in ("mom", "dad"):
        if rng.random() < 0.5:
            end = rng.randrange(14 * 60, 18 * 60, 5)
            busy[d] = [{"start": end - rng.choice([60, 120, 240, 480]), "end": end, "title": "Work"}]
    return {"events": events, "busy": busy}


def handoff_day() -> dict[str, Any]:
    """Cleo's dance ends as Ava has to be at the same studio: Robin drops one off, picks the other up."""

    def event(i: str, kid: str, start: int, end: int, pick: str, arrive_by: int | None) -> dict[str, Any]:
        return {
            "id": i,
            "day": 0,
            "kids": [kid],
            "title": "Dance",
            "loc": "dance",
            "start": start,
            "end": end,
            "drop": "mom",
            "pick": pick,
            "stay": False,
            "arriveBy": arrive_by,
            "along": [],
        }

    return {
        "events": [event("hiphop", "cleo", 1080, 1125, "mom", None), event("tap", "ava", 1155, 1200, "dad", 1125)],
        "busy": {},
    }


def swim_meet_day(along: list[str]) -> dict[str, Any]:
    """Sam stays at Ben's swim meet and leaves it partway to take Cleo to dance and back."""

    def event(i: str, kid: str, title: str, loc: str, start: int, end: int, stay: bool) -> dict[str, Any]:
        return {
            "id": i,
            "day": 0,
            "kids": [kid],
            "title": title,
            "loc": loc,
            "start": start,
            "end": end,
            "drop": "dad",
            "pick": "dad",
            "stay": stay,
            "arriveBy": None,
            "along": along if stay else [],
        }

    return {
        "events": [
            event("meet", "ben", "Swim meet", "gym", 600, 960, True),
            event("dance", "cleo", "Dance", "dance", 780, 840, False),
        ],
        "busy": {},
    }


def test_a_parent_at_an_event_leaves_it_partway_and_comes_back() -> None:
    # Marty, 2026-11-22: wherever a parent is is where their drives start and end.
    days = [swim_meet_day([]), swim_meet_day(["cleo"])]
    result = subprocess.run(
        [NODE or "node", str(CLI), "board"], input=json.dumps(days), capture_output=True, text=True, check=True
    )
    reference = json.loads(result.stdout)
    for day, want in zip(days, reference, strict=True):
        got = board_json(day)
        for part in ("expected", "score", "issue_texts", "rides", "outings", "lines"):
            assert got[part] == want[part], part
    home, along = (board_json(d)["outings"]["dad"] for d in days)
    # Cleo at home: fetched on the way. Along at the meet already: straight from there.
    assert home[0]["lines"] == [
        "9:55  Gym, stay with Ben",
        "12:36  Leave Gym",
        "12:44  Home, get Cleo",
        "12:55  Dance, drop off Cleo",
        "1:10  Back at Gym",
        "1:40  Leave Gym",
        "2:00  Dance, pick up Cleo",
        "2:15  Back at Gym",
        "4:00  Gym, pick up Ben",
        "4:08  Home",
    ]
    # The margin for traffic is from the drive actually made, gym to dance (Marty, 2026-12-21).
    assert along[0]["lines"][1:3] == ["12:39  Leave Gym", "12:54  Dance, drop off Cleo"]
    assert not board_json(days[1])["expected"]["issues"]


def test_each_trip_line_names_the_event_it_is_about() -> None:
    # Marty, 2026-12-20: a trip with two stops opened only the first, so the second couldn't be
    # seen or changed from the board. Each stop line now says which event it's about.
    day = swim_meet_day([])
    board = build_day(
        [event_from_json(e) for e in day["events"]], busy_from_json(day["busy"]), travel, LABELS, kids=KIDS
    )
    o = board.outings["dad"][0]
    assert len(o.line_events) == len(o.lines)
    ids = dict(zip(o.lines, (e.id if e else None for e in o.line_events), strict=True))
    assert ids["9:55  Gym, stay with Ben"] == "meet"
    assert ids["12:44  Home, get Cleo"] is None
    assert ids["12:55  Dance, drop off Cleo"] == "dance"
    assert ids["2:00  Dance, pick up Cleo"] == "dance"
    assert ids["4:08  Home"] is None


def test_matches_reference_on_random_days() -> None:
    assert NODE is not None
    rng = random.Random(SEED)
    days = [handoff_day()] + [random_day(rng, n) for n in range(DAYS)]
    result = subprocess.run(
        [NODE, str(CLI), "board"],
        input=json.dumps(days),
        capture_output=True,
        text=True,
        check=True,
        timeout=120,
    )
    reference = json.loads(result.stdout)

    for n, (day, want) in enumerate(zip(days, reference, strict=True)):
        got = board_json(day)
        for part in ("expected", "score", "issue_texts", "rides", "outings", "lines"):
            assert got[part] == want[part], f"day {n}, {part}: {json.dumps(day)}"
