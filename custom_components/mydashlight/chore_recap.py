"""The monthly chore recap, and each kid's no-miss streak.

The recap covers the last full month, worked out fresh from the chores in Google Tasks with the
same points rules as the board (:mod:`.chore_points`), so changing a chore's points changes past
months too. Points count in the week and month they were checked off, as on the board's 7-day
score.

* **Weeks** start on the 1st: days 1-7, 8-14, 15-21 and 22-28. Days 29 to the end of the month are
  a **bonus round** with its own winner. Every day counts toward the month.
* **Winners** are kids. Ties share a win, and 0 never wins. Parents' points count only toward
  the family total.
* **Longest in the lead**: the longest time a kid held the ★ on the board's 7-day score (ties
  hold it together), to the minute, within the month. A check-off leaves the score exactly 7
  days after it was made.
* **Best 7 days**: the highest a kid's 7-day score got during the month.
* **Biggest thief**: the most chores done that were up for grabs from another kid, for points.
* **No-miss streak**: a kid's own chores in a row, by due day, without a miss. A chore that went
  late (missed, done late, or taken by someone else once it was up for grabs) or was skipped
  ends it. Excused chores, and favors (someone else did it before it was late), don't count
  either way. Chores still open and not late yet wait their turn.
* **Missed opportunities**: kids' chores a parent did once they were up for grabs, at what the
  kid would have earned on time.
* **Personal bests**: a kid's best month, week (1-7, 8-14, ...), 7 days or streak, once there's an
  earlier month to beat.

Pure module, no Home Assistant imports.
"""

from __future__ import annotations

from collections.abc import Collection, Iterable, Mapping
from dataclasses import dataclass
from datetime import date, datetime, time, timedelta, tzinfo
from typing import Any, Final

from .chore_points import SCORE_DAYS, PointsSettings, doer, earned, late_after, worth
from .chores import Chore

NEW_DAYS: Final = 5
"""The recap is marked new for the first few days of the month."""
WEEK_DAYS: Final = 7
WEEKS: Final = 4
"""Full weeks in a month; the days after them are the bonus round."""


@dataclass(frozen=True, slots=True)
class Done:
    """A check-off that earned points."""

    chore: Chore
    by: str
    at: datetime
    points: float


def done_list(
    chores: Iterable[Chore],
    settings: PointsSettings,
    tz: tzinfo,
    people: Mapping[str, str],
    values: Mapping[str, int | None],
    own: Collection[str] = frozenset(),
) -> list[Done]:
    """Every check-off that earned points, oldest first."""
    out: list[Done] = []
    for chore in chores:
        at = chore.task.completed
        if at is None or chore.closed or chore.skipped:
            continue
        points = earned(chore, settings, tz, people, values, own) or 0.0
        if points > 0:
            out.append(Done(chore, doer(chore, people), at, points))
    out.sort(key=lambda d: d.at)
    return out


def last_month(today: date) -> tuple[date, date]:
    """The first and last day of the month before ``today``'s."""
    end = today.replace(day=1) - timedelta(days=1)
    return end.replace(day=1), end


def weeks(first: date, last: date) -> list[tuple[date, date, bool]]:
    """The month's weeks from the 1st, as (first day, last day, bonus round)."""
    out = []
    for n in range(WEEKS):
        start = first + timedelta(days=n * WEEK_DAYS)
        out.append((start, start + timedelta(days=WEEK_DAYS - 1), False))
    bonus = first + timedelta(days=WEEKS * WEEK_DAYS)
    if bonus <= last:
        out.append((bonus, last, True))
    return out


def _start(day: date, tz: tzinfo) -> datetime:
    return datetime.combine(day, time(0), tz)


def _totals(done: Iterable[Done], start: datetime, end: datetime, people: Iterable[str]) -> dict[str, float]:
    out = dict.fromkeys(people, 0.0)
    for d in done:
        if start <= d.at < end and d.by in out:
            out[d.by] = round(out[d.by] + d.points, 1)
    return out


def _top(totals: Mapping[str, float], kids: Iterable[str]) -> list[str]:
    best = max((totals.get(k, 0.0) for k in kids), default=0.0)
    return [k for k in kids if best > 0 and totals.get(k, 0.0) == best]


@dataclass(slots=True)
class _Sweep:
    """Each kid's 7-day score over time: their best, and their runs holding the lead."""

    best: dict[str, tuple[float, datetime | None]]
    runs: dict[str, list[tuple[datetime, datetime]]]


def _sweep(done: list[Done], kids: list[str], start: datetime, end: datetime) -> _Sweep:
    """Walks the 7-day score from ``start`` to ``end``: check-offs join it when made and leave it
    exactly :data:`SCORE_DAYS` days later."""
    window = timedelta(days=SCORE_DAYS)
    changes: list[tuple[datetime, str, float]] = []
    for d in done:
        if d.by not in kids or d.at >= end or d.at + window <= start:
            continue
        changes.append((d.at, d.by, d.points))
        changes.append((d.at + window, d.by, -d.points))
    changes.sort(key=lambda c: c[0])
    score = dict.fromkeys(kids, 0.0)
    best: dict[str, tuple[float, datetime | None]] = {k: (0.0, None) for k in kids}
    runs: dict[str, list[tuple[datetime, datetime]]] = {k: [] for k in kids}
    holding: dict[str, datetime] = {}

    def settle(moment: datetime) -> None:
        top = max(score.values(), default=0.0)
        leaders = {k for k, v in score.items() if top > 0 and round(v, 1) == round(top, 1)}
        for k in list(holding):
            if k not in leaders:
                runs[k].append((holding.pop(k), moment))
        for k in leaders:
            holding.setdefault(k, moment)
        if moment >= start:
            for k, v in score.items():
                if round(v, 1) > best[k][0]:
                    best[k] = (round(v, 1), moment)

    i = 0
    while i < len(changes) and changes[i][0] < start:
        _at, kid, points = changes[i]
        score[kid] += points
        i += 1
    settle(start)
    while i < len(changes) and changes[i][0] < end:
        moment = changes[i][0]
        while i < len(changes) and changes[i][0] == moment:
            score[changes[i][1]] += changes[i][2]
            i += 1
        settle(moment)
    for k, since in holding.items():
        runs[k].append((since, end))
    return _Sweep(best, runs)


def _longest(runs: list[tuple[datetime, datetime]]) -> tuple[timedelta, datetime | None, datetime | None]:
    best: tuple[timedelta, datetime | None, datetime | None] = (timedelta(0), None, None)
    for a, b in runs:
        if b - a > best[0]:
            best = (b - a, a, b)
    return best


@dataclass(frozen=True, slots=True)
class StreakStep:
    """A kid's streak right after one of their chores settled: done, or missed."""

    kid: str
    due: date
    streak: int


def streak_steps(
    chores: Iterable[Chore],
    tz: tzinfo,
    people: Mapping[str, str],
    now: datetime,
) -> tuple[list[StreakStep], dict[str, int]]:
    """Each kid's no-miss streak after each of their chores, oldest first, and where each
    streak stands ``now``, by kid id."""
    settled: list[tuple[date, datetime, str, bool]] = []
    for chore in chores:
        due = chore.task.due
        if due is None or chore.skipped == "excused":
            continue
        cutoff = late_after(chore, tz)
        assert cutoff is not None
        at = chore.task.completed
        if at is None:
            if now < cutoff:
                continue  # not late yet
            settled.append((due, cutoff, chore.kid, False))
            continue
        if chore.closed or chore.skipped or chore.missed:
            settled.append((due, min(at, cutoff), chore.kid, False))
            continue
        late = at >= cutoff
        if doer(chore, people) != chore.kid:
            if late:
                settled.append((due, cutoff, chore.kid, False))
            continue  # a favor
        settled.append((due, at, chore.kid, not late))
    settled.sort(key=lambda s: (s[0], s[1]))
    streaks: dict[str, int] = {}
    steps: list[StreakStep] = []
    for due, _at, kid, kept in settled:
        streaks[kid] = streaks.get(kid, 0) + 1 if kept else 0
        steps.append(StreakStep(kid, due, streaks[kid]))
    return steps, streaks


def streaks_now(
    chores: Iterable[Chore],
    tz: tzinfo,
    people: Mapping[str, str],
    kids: Iterable[str],
    now: datetime,
) -> dict[str, int]:
    """Each kid's no-miss streak now, by kid id."""
    _steps, now_streaks = streak_steps(chores, tz, people, now)
    return {k: now_streaks.get(k, 0) for k in kids}


def recap(
    chores: list[Chore],
    settings: PointsSettings,
    tz: tzinfo,
    kids: Mapping[str, str],
    parents: Mapping[str, str],
    values: Mapping[str, int | None],
    now: datetime,
    own: Collection[str] = frozenset(),
) -> dict[str, Any] | None:
    """The recap of the last full month for the board, or None when nobody earned anything."""
    people = {**kids, **parents}
    kid_ids = list(kids)
    today = now.astimezone(tz).date()
    first, last = last_month(today)
    start, end = _start(first, tz), _start(last + timedelta(days=1), tz)
    done = done_list(chores, settings, tz, people, values, own)
    month = _totals(done, start, end, people)
    if not any(month.values()):
        return None

    week_list = []
    for a, b, bonus in weeks(first, last):
        totals = _totals(done, _start(a, tz), _start(b + timedelta(days=1), tz), kid_ids)
        week_list.append(
            {
                "start": a.isoformat(),
                "end": b.isoformat(),
                "bonus": bonus,
                "scores": totals,
                "winners": _top(totals, kid_ids),
            }
        )

    sweep = _sweep(done, kid_ids, start, end)
    lead = {k: _longest(sweep.runs[k]) for k in kid_ids}
    longest = max((v[0] for v in lead.values()), default=timedelta(0))
    seven_best = max((v[0] for v in sweep.best.values()), default=0.0)

    steals: dict[str, list[float]] = {k: [] for k in kid_ids}
    scooped: dict[str, int] = {}
    scooped_points = 0
    for d in done:
        if start <= d.at < end and d.by != d.chore.kid and d.by in steals:
            steals[d.by].append(d.points)
    # Every kid's chore a parent checked off, early favors too: each one cost the kid its points.
    for chore in chores:
        at = chore.task.completed
        if at is None or chore.closed or chore.skipped or chore.kid not in kids or not start <= at < end:
            continue
        by = doer(chore, people)
        points = worth(chore, settings, values)
        if by in parents and points > 0:
            scooped[by] = scooped.get(by, 0) + 1
            scooped_points += points
    most_steals = max((len(v) for v in steals.values()), default=0)

    steps, _now = streak_steps(chores, tz, people, now)
    run_best = dict.fromkeys(kid_ids, 0)
    run_before = dict.fromkeys(kid_ids, 0)
    for s in steps:
        if s.kid not in run_best:
            continue
        if first <= s.due <= last:
            run_best[s.kid] = max(run_best[s.kid], s.streak)
        elif s.due < first:
            run_before[s.kid] = max(run_before[s.kid], s.streak)
    top_run = max(run_best.values(), default=0)

    return {
        "month": first.isoformat()[:7],
        "start": first.isoformat(),
        "end": last.isoformat(),
        "new": today.day <= NEW_DAYS,
        "scores": month,
        "winners": _top(month, kid_ids),
        "family": round(sum(month.values()), 1),
        "weeks": week_list,
        "lead": [
            {"kid": k, "minutes": int(v[0].total_seconds() // 60), "from": _iso(v[1]), "to": _iso(v[2])}
            for k, v in lead.items()
            if longest > timedelta(0) and v[0] == longest
        ],
        "best_7_days": [
            {"kid": k, "points": v[0], "at": _iso(v[1])}
            for k, v in sweep.best.items()
            if seven_best > 0 and v[0] == seven_best
        ],
        "thief": [
            {"kid": k, "chores": len(v), "points": round(sum(v), 1)}
            for k, v in steals.items()
            if most_steals > 0 and len(v) == most_steals
        ],
        "no_miss": [{"kid": k, "streak": v} for k, v in run_best.items() if top_run > 0 and v == top_run],
        "bests": _bests(done, kid_ids, first, tz, month, week_list, sweep, run_best, run_before),
        "parents": {"who": list(scooped), "chores": sum(scooped.values()), "points": scooped_points}
        if scooped
        else None,
    }


def _bests(
    done: list[Done],
    kids: list[str],
    first: date,
    tz: tzinfo,
    month: Mapping[str, float],
    week_list: list[dict[str, Any]],
    sweep: _Sweep,
    run_best: Mapping[str, int],
    run_before: Mapping[str, int],
) -> list[dict[str, Any]]:
    """New personal bests this month: only once there's an earlier month with points to beat."""
    earlier = [d for d in done if d.at < _start(first, tz)]
    if not earlier:
        return []
    months: list[tuple[date, date]] = []
    m = earlier[0].at.astimezone(tz).date().replace(day=1)
    while m < first:
        nxt = (m + timedelta(days=32)).replace(day=1)
        months.append((m, nxt - timedelta(days=1)))
        m = nxt
    best_month = dict.fromkeys(kids, 0.0)
    best_week = dict.fromkeys(kids, 0.0)
    for a, b in months:
        totals = _totals(earlier, _start(a, tz), _start(b + timedelta(days=1), tz), kids)
        for k in kids:
            best_month[k] = max(best_month[k], totals[k])
        for wa, wb, bonus in weeks(a, b):
            if bonus:
                continue
            wt = _totals(earlier, _start(wa, tz), _start(wb + timedelta(days=1), tz), kids)
            for k in kids:
                best_week[k] = max(best_week[k], wt[k])
    before = _sweep(done, kids, _start(months[0][0], tz), _start(first, tz)).best if months else {}
    out = []
    for k in kids:
        week_now = max((w["scores"][k] for w in week_list if not w["bonus"]), default=0.0)
        if month.get(k, 0.0) > best_month[k]:
            out.append({"kid": k, "kind": "month", "value": month[k]})
        if week_now > best_week[k]:
            out.append({"kid": k, "kind": "week", "value": week_now})
        if sweep.best[k][0] > before.get(k, (0.0, None))[0]:
            out.append({"kid": k, "kind": "7_days", "value": sweep.best[k][0]})
        if run_best[k] > run_before[k]:
            out.append({"kid": k, "kind": "streak", "value": run_best[k]})
    return out


def _iso(moment: datetime | None) -> str | None:
    return moment.isoformat() if moment else None
