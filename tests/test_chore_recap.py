"""The monthly chore recap and the no-miss streaks."""

from __future__ import annotations

from datetime import date, datetime
from itertools import count
from zoneinfo import ZoneInfo

from custom_components.mydashlight.chore_points import PointsSettings
from custom_components.mydashlight.chore_recap import last_month, recap, streak_steps, streaks_now, weeks
from custom_components.mydashlight.chore_rules import write_block
from custom_components.mydashlight.chores import Chore, TaskItem, read_chore

CENTRAL = ZoneInfo("America/Chicago")
KIDS = {"ava": "Ava", "ben": "Ben"}
PARENTS = {"mom": "Robin", "dad": "Sam"}
PEOPLE = {**KIDS, **PARENTS}
SETTINGS = PointsSettings()
VALUES = {"t1": 2, "lunch": 0}
NOW = datetime(2026, 12, 2, 15, 0, tzinfo=CENTRAL)
_ids = count()


def at(month: int, day: int, hour: int = 18, minute: int = 0) -> datetime:
    return datetime(2026, month, day, hour, minute, tzinfo=CENTRAL)


def chore(
    due: date,
    done_at: datetime | None = None,
    *,
    kid: str = "ava",
    by: str | None = None,
    closed: str | None = None,
    missed: bool = False,
    template: str = "t1",
) -> Chore:
    lines = [("From", template), ("For", due.isoformat())]
    if missed:
        lines.append(("Missed", due.isoformat()))
    if by:
        lines.append(("Done by", by))
    if closed:
        lines.append(("Closed", closed))
    item = TaskItem(f"c{next(_ids)}", "Vacuum", write_block("", lines), due, done_at)
    return read_chore(item, kid, f"list-{kid}")


def done(month: int, day: int, hour: int = 18, **kw: object) -> Chore:
    """A chore due that day, done then."""
    return chore(date(2026, month, day), at(month, day, hour), **kw)  # type: ignore[arg-type]


def make(chores: list[Chore], now: datetime = NOW) -> dict | None:
    return recap(chores, SETTINGS, CENTRAL, KIDS, PARENTS, VALUES, now)


def test_last_month_and_its_weeks() -> None:
    assert last_month(date(2026, 12, 2)) == (date(2026, 11, 1), date(2026, 11, 30))
    assert last_month(date(2027, 1, 31)) == (date(2026, 12, 1), date(2026, 12, 31))
    nov = weeks(date(2026, 11, 1), date(2026, 11, 30))
    assert [(a.day, b.day, bonus) for a, b, bonus in nov] == [
        (1, 7, False),
        (8, 14, False),
        (15, 21, False),
        (22, 28, False),
        (29, 30, True),
    ]
    # A February with 28 days has no bonus round.
    assert len(weeks(date(2027, 2, 1), date(2027, 2, 28))) == 4


def test_no_recap_when_nobody_earned_anything_last_month() -> None:
    assert make([]) is None
    assert make([done(12, 1)]) is None  # this month doesn't count yet


def test_month_and_weekly_winners() -> None:
    chores = [
        done(11, 2),  # Ava 2 in week 1
        done(11, 3),
        done(11, 3, kid="ben"),  # Ben 2
        done(11, 9, kid="ben"),  # week 2: Ben
        done(11, 16),
        done(11, 16, kid="ben"),  # week 3: a tie
        done(11, 29, kid="ben"),  # bonus round: Ben
        done(11, 20, by="Robin", kid="mom", template="p1"),  # a parent's own chore
    ]
    r = make(chores)
    assert r is not None
    assert r["month"] == "2026-11"
    assert r["new"] is True
    assert r["scores"] == {"ava": 6.0, "ben": 8.0, "mom": 1.0, "dad": 0.0}
    assert r["winners"] == ["ben"]
    assert r["family"] == 15.0  # parents count toward the family total only
    assert [w["winners"] for w in r["weeks"]] == [["ava"], ["ben"], ["ava", "ben"], [], ["ben"]]
    assert r["weeks"][-1]["bonus"] is True


def test_recap_is_new_for_the_first_five_days() -> None:
    chores = [done(11, 2)]
    assert make(chores, at(12, 5, 23))["new"] is True  # type: ignore[index]
    assert make(chores, at(12, 6, 0))["new"] is False  # type: ignore[index]


def test_points_follow_the_seeds_value_now() -> None:
    r = recap([done(11, 2)], SETTINGS, CENTRAL, KIDS, PARENTS, {"t1": 5}, NOW)
    assert r is not None
    assert r["scores"]["ava"] == 5.0


def test_longest_in_the_lead_to_the_minute() -> None:
    # Ava leads from Nov 2, 6 PM; Ben ties on Nov 4, 6 PM and then pulls ahead on Nov 5, 6 PM.
    # Ava's check-off leaves the 7-day score on Nov 9 at 6 PM, Ben's too, one day apart.
    chores = [
        done(11, 2),
        done(11, 4, kid="ben"),
        done(11, 5, kid="ben"),
    ]
    r = make(chores)
    assert r is not None
    [lead] = r["lead"]
    assert lead["kid"] == "ben"
    # Ben holds the ★ from Nov 4, 6 PM (tied) until his last point leaves on Nov 12, 6 PM.
    assert lead["from"] == at(11, 4).isoformat()
    assert lead["to"] == at(11, 12).isoformat()
    assert lead["minutes"] == 8 * 24 * 60


def test_lead_counts_only_inside_the_month() -> None:
    # A lead that started in October counts from Nov 1, and one still going at the end of the
    # month stops there.
    r = make([chore(date(2026, 10, 30), at(10, 30)), done(11, 28)])
    assert r is not None
    assert r["lead"] == [
        {"kid": "ava", "minutes": (5 * 24 + 18) * 60, "from": at(11, 1, 0).isoformat(), "to": at(11, 6).isoformat()}
    ]


def test_best_seven_days() -> None:
    chores = [done(11, 2), done(11, 3), done(11, 8), done(11, 10, kid="ben")]
    r = make(chores)
    assert r is not None
    # Nov 2, 3 and 8 are all inside 7 days of each other: 6 points at Nov 8, 6 PM.
    assert r["best_7_days"] == [{"kid": "ava", "points": 6.0, "at": at(11, 8).isoformat()}]


def test_biggest_thief_and_missed_opportunities() -> None:
    chores = [
        chore(date(2026, 11, 2), at(11, 3, 8), kid="ben", by="Ava"),  # stolen from Ben: 1 point
        chore(date(2026, 11, 5), at(11, 6, 8), kid="ben", by="Ava"),
        chore(date(2026, 11, 7), at(11, 7, 8), kid="ben", by="Ava"),  # a favor: no points, no steal
        chore(date(2026, 11, 9), at(11, 10, 8), kid="ava", by="Ben"),
        chore(date(2026, 11, 12), at(11, 13, 8), kid="ava", by="Robin"),  # a parent scooped it
        chore(date(2026, 11, 14), at(11, 14, 8), kid="ava", by="Sam"),  # a parent's favor counts too
        chore(date(2026, 11, 16), at(11, 16, 8), kid="ava", by="Sam", template="lunch"),  # worth 0
    ]
    r = make(chores)
    assert r is not None
    assert r["thief"] == [{"kid": "ava", "chores": 2, "points": 2.0}]
    assert r["parents"] == {"who": ["mom", "dad"], "chores": 2, "points": 4}
    assert r["scores"]["mom"] == 1.0


def test_no_parents_line_when_they_took_nothing() -> None:
    r = make([done(11, 2)])
    assert r is not None
    assert r["parents"] is None
    assert r["thief"] == []


def test_streak_rules() -> None:
    chores = [
        done(11, 2),  # 1
        done(11, 3),  # 2
        chore(date(2026, 11, 4), None, closed="excused"),  # doesn't count either way
        chore(date(2026, 11, 5), at(11, 5, 9), by="Ben"),  # a favor: doesn't count
        done(11, 6),  # 3
        chore(date(2026, 11, 7), at(11, 8, 9)),  # done late: ends it
        done(11, 8),  # 1
        chore(date(2026, 11, 9), at(11, 10, 9), closed="missed", missed=True),  # missed: ends it
        done(11, 10),  # 1
        done(11, 11),  # 2
    ]
    steps, now = streak_steps(chores, CENTRAL, PEOPLE, NOW)
    assert [s.streak for s in steps] == [1, 2, 3, 0, 1, 0, 1, 2]
    assert now == {"ava": 2}


def test_streak_breaks_on_skips_steals_and_late_open_chores() -> None:
    base = [done(11, 2), done(11, 3)]
    assert streaks_now([*base, chore(date(2026, 11, 4), at(11, 4), closed="skipped")], CENTRAL, PEOPLE, KIDS, NOW) == {
        "ava": 0,
        "ben": 0,
    }
    stolen = chore(date(2026, 11, 4), at(11, 5, 9), by="Ben")
    assert streaks_now([*base, stolen], CENTRAL, PEOPLE, KIDS, NOW)["ava"] == 0
    # Still open after its day: a miss, even before MyDashLight marks it.
    assert streaks_now([*base, chore(date(2026, 12, 1))], CENTRAL, PEOPLE, KIDS, NOW)["ava"] == 0
    # Open and due today: not yet.
    assert streaks_now([*base, chore(date(2026, 12, 2))], CENTRAL, PEOPLE, KIDS, NOW)["ava"] == 2


def test_no_miss_award_is_the_highest_streak_in_the_month() -> None:
    chores = [chore(date(2026, 10, 30), at(10, 30)), done(11, 2), done(11, 3), done(11, 4, kid="ben")]
    r = make(chores)
    assert r is not None
    # Ava's streak carried in from October: 3 by Nov 3.
    assert r["no_miss"] == [{"kid": "ava", "streak": 3}]


def test_personal_bests_wait_for_an_earlier_month() -> None:
    r = make([done(11, 2)])
    assert r is not None
    assert r["bests"] == []


def test_personal_bests() -> None:
    october = [chore(date(2026, 10, d), at(10, d)) for d in (5, 6, 7)]  # Ava: 6 in a week and a month
    october.append(chore(date(2026, 10, 5), at(10, 5), kid="ben"))
    november = [done(11, d) for d in (2, 3, 4, 5)]  # Ava: 8 in week 1
    november.append(done(11, 2, kid="ben"))
    r = make([*october, *november])
    assert r is not None
    bests = {(b["kid"], b["kind"]): b["value"] for b in r["bests"]}
    assert bests[("ava", "month")] == 8.0
    assert bests[("ava", "week")] == 8.0
    assert bests[("ava", "7_days")] == 8.0
    assert bests[("ava", "streak")] == 7
    # Ben did the same as before: no new best.
    assert ("ben", "month") not in bests
    assert ("ben", "week") not in bests


def test_streak_counts_days_in_order_of_due_day() -> None:
    # A chore checked off out of order still counts by its due day.
    chores = [done(11, 3), chore(date(2026, 11, 2), at(11, 2, 23)), chore(date(2026, 11, 4), None)]
    steps, _now = streak_steps(chores, CENTRAL, PEOPLE, at(11, 4, 12))
    assert [(s.due.day, s.streak) for s in steps] == [(2, 1), (3, 2)]
