"""Rides planner: turns a day of kids' activities into each parent's driving plan.

A port of the planner in the ride board mockup (``tests/fixtures/rides/planner-reference.js``).
It is a pure module with no Home Assistant imports: events, the parents' busy times and a
travel-time function go in, and timed routes, issues and suggested fixes come out.

Times are minutes after midnight on the event's day. An evening event that runs past
midnight keeps counting up (an end of 1450 is 12:10 AM the next day).

Each ride side (drop-off or pick-up) holds one of:

* a routed driver id, such as ``"mom"`` or ``"dad"``: the planner works out their route;
* :data:`NOT_NEEDED`: the kid gets there on their own;
* :data:`UNASSIGNED`: nobody is driving yet, which is an issue to fix;
* any other text: a carpool driver by name. They are shown but not routed, since their
  schedules are unknown.
"""

from __future__ import annotations

from collections.abc import Callable, Mapping, Sequence
from dataclasses import dataclass, field, replace
import math
from typing import Final, Literal

HOME = "home"
UNASSIGNED = ""
NOT_NEEDED = "none"
DEFAULT_DRIVERS: tuple[str, ...] = ("mom", "dad")

INF = math.inf
LATE_AFTER = 0.5
"""Getting somewhere less than this many minutes late isn't late: it rounds to the same minute."""

TravelFn = Callable[[str, str], float]
"""Drive minutes from one place to another. Places are opaque keys; :data:`HOME` is home."""

Side = Literal["drop", "pick"]


@dataclass(frozen=True, slots=True)
class RideEvent:
    """An activity, with who drives each way.

    ``kids`` are everyone it's for (Marty, 2026-12-23): one event naming two kids is one event,
    planned once, with both kids dropped off, stayed with and picked up together. A parent's own
    event has none.
    """

    id: str
    kids: tuple[str, ...]
    title: str
    loc: str
    start: int
    end: int
    drop: str = UNASSIGNED
    pick: str = UNASSIGNED
    stay: bool = False
    arrive_by: int | None = None
    along: tuple[str, ...] = ()
    """Kids taken along on this drop-off. They leave home in the same car, so the driver can go
    on to their own drop-offs without coming home for them."""
    attending: bool = True
    """False when the kid isn't going this time. Its rides are then not needed, so the
    planner never routes it, and the board doesn't count it as a clash."""
    own: str | None = None
    """The driver whose own event this is, from their own calendar. They drive themselves
    there and stay, so ``drop`` and ``pick`` are that driver too and ``stay`` is set. The kids in
    ``along`` go too, leaving home in the car."""
    parents: tuple[str, ...] = ()
    """Other drivers riding along: to a parent's own event, or on a kid's drop-off. They're
    busy for the trip."""
    pick_along: tuple[str, ...] = ()
    """Kids riding along on the pick-up. They leave home in the car if they aren't in it."""
    pick_parents: tuple[str, ...] = ()
    """Other drivers riding along on the pick-up."""
    takes: int | None = None
    """A parent's errand: the minutes it takes, any time from ``start`` to ``end``. The planner
    picks the time, fitting it into the parent's other trips where it can."""

    leave_by: int | None = None
    """When the kid is picked up instead of at the end: earlier (they have to leave) or later."""
    actual_start: int | None = None
    """When the activity itself starts, when the calendar's start is really the time to be there.
    Only for the board: the planner goes by ``start`` and ``arrive_by``."""
    actual_end: int | None = None
    """When the activity itself ends, when that isn't the calendar's end. Only for the board."""

    @property
    def out(self) -> int:
        """When the kid is done: the Leave time if it's after the start, or else the end."""
        return self.leave_by if self.leave_by is not None and self.start < self.leave_by else self.end

    def attends(self, kid: str) -> bool:
        """Whether ``kid`` is at this event: their own activity, or a parent's they go along to."""
        return kid in self.kids or (self.own is not None and kid in self.along)

    @property
    def who(self) -> tuple[str, ...]:
        """Whose event it is: its kids, or the parent for their own."""
        return (self.own,) if self.own is not None else self.kids

    def shares(self, other: RideEvent) -> bool:
        """Whether this event and ``other`` are for someone in common."""
        return not set(self.who).isdisjoint(other.who)


@dataclass(frozen=True, slots=True)
class BusyBlock:
    """Time on a parent's own calendar when they can't be on the road."""

    start: int
    end: int
    title: str


@dataclass(frozen=True, slots=True)
class PlannerSettings:
    """Planner thresholds, in minutes. The defaults match the agreed design."""

    fixed_early: int | None = None
    """A margin for traffic that doesn't grow with the drive, for tests and the sample week.
    Unset, it's :func:`early_for_drive`."""
    go_home_margin: int = 15
    """Go home between stops when that frees at least this much more idle time."""
    take_along_window: int = 45
    """Suggest taking a kid along on a drop-off at most this long before theirs."""
    waiting_after: int = 5
    """Reaching a pick-up more than this long after it ends leaves the kid waiting."""
    too_early: int = 15
    """Arriving more than this long before the target is a heads-up."""
    tight_slack: int = 3
    """Less slack than this before the next stop is a heads-up."""


DEFAULT_SETTINGS: Final = PlannerSettings()


@dataclass(frozen=True, slots=True)
class Labels:
    """Display names used in issue text, suggestion labels and card lines."""

    kids: Mapping[str, str] = field(default_factory=dict)
    drivers: Mapping[str, str] = field(default_factory=dict)
    places: Mapping[str, str] = field(default_factory=dict)
    short_places: Mapping[str, str] = field(default_factory=dict)

    def kid(self, kid: str) -> str:
        return self.kids.get(kid, kid)

    def driver(self, driver: str) -> str:
        return self.drivers.get(driver, driver)

    def place(self, loc: str) -> str:
        return self.places.get(loc, loc)

    def short_place(self, loc: str) -> str:
        return self.short_places.get(loc) or self.places.get(loc, loc)


@dataclass(eq=False, slots=True)
class Stop:
    """A place on a driver's route. ``car`` is who is in the car when leaving it."""

    loc: str
    kind: Literal["start", "fetch", "drop", "stay", "pick", "back", "end"]
    car: list[str] = field(default_factory=list)
    event: RideEvent | None = None
    deadline: float | None = None
    """Latest arrival (drop-off and stay)."""
    ready: float | None = None
    """When the kid is ready to be collected (pick-up)."""
    aim: float | None = None
    """When to aim to arrive for a pick-up: the margin for traffic before ``ready``."""
    after: float | None = None
    """When a stay ends."""
    dwell: float = 0
    """Minutes spent there, for an errand: from arriving, or from ``ready`` if that's later."""
    late: bool = False
    """An errand done as late as still works, on the way to the next stop. Otherwise it's done
    as early as it can be: at ``ready``, or straight from the stop before."""
    arrive: float | None = None
    legs: list[Segment] = field(default_factory=list)
    """The drives and waits that serve this stop."""


@dataclass(eq=False, slots=True)
class Segment:
    """A stretch of a driver's day: driving, waiting, staying, or at home."""

    type: Literal["drive", "wait", "stay", "home"]
    start: float
    end: float
    from_loc: str | None = None
    to_loc: str | None = None
    loc: str | None = None
    kids: list[str] = field(default_factory=list)
    from_home: bool = False
    event: RideEvent | None = None
    anchor: Stop | None = None
    """The drop-off or pick-up this segment serves."""
    overlaps_busy: bool = False
    trip: Trip | None = None
    """The drive to a hotel or back that this is, which the board shows as its own outing."""

    @property
    def serves(self) -> RideEvent | None:
        return self.anchor.event if self.anchor else None


IssueKind = Literal["late", "waiting", "busy", "unassigned", "early", "tight", "tightBusy", "alongBusy"]


@dataclass(eq=False, slots=True)
class Issue:
    """A problem to fix (``hard``) or a heads-up (``soft``)."""

    kind: IssueKind
    driver: str | None = None
    event: RideEvent | None = None
    stop: Stop | None = None
    minutes: float | None = None
    side: Side | None = None
    busy: BusyBlock | None = None
    segment: Segment | None = None
    at: float | None = None
    kid: str | None = None
    """The kid taken along while at ``other``, their own activity (``alongBusy``)."""
    other: RideEvent | None = None

    @property
    def key(self) -> str:
        """Stable id for this issue, the same across replans of the same day."""
        parts = [
            self.kind,
            self.driver or "",
            self.event.id if self.event else "",
            self.side or "",
            # Two blocks with one title (Dentist, then Dentist again) are two problems.
            f"{self.busy.title}@{self.busy.start}" if self.busy else "",
        ]
        if self.kid is not None:
            parts.append(self.kid)
        return "|".join(parts)


@dataclass(eq=False, slots=True)
class DriverPlan:
    """One parent's day."""

    driver: str
    segments: list[Segment] = field(default_factory=list)
    stops: list[Stop] = field(default_factory=list)
    issues: list[Issue] = field(default_factory=list)
    soft: list[Issue] = field(default_factory=list)
    overlaps: list[tuple[float, float]] = field(default_factory=list)
    drive: float = 0
    leave: float | None = None
    """When they first leave home, or None when they have no rides."""
    trips: int = 0


@dataclass(frozen=True, slots=True)
class Trip:
    """The drive to a stay away from home on the day it starts, or back home on the day it ends
    (Marty, 2026-11-18: plan the drive to the hotel in Chicago and back)."""

    driver: str
    place: str
    """The hotel's place key."""
    name: str
    """What the board calls the hotel, such as "Westin Chicago"."""
    due: int
    """Going there: when the stay starts, the time to be there by. Coming back: when they leave."""
    there: bool
    """True for the drive there, False for the drive back home."""
    riders: tuple[str, ...] = ()
    """Kids and parents in the car with the driver."""
    other: str = HOME
    """The drive's other end: where the drive there starts, or where the drive back goes. Home,
    or the hotel of another stay that ends or starts right then (Marty, 2026-11-18: Reese's
    stay in Chicago ends as the family's at the Westin begins)."""
    other_name: str = "Home"
    next_due: int | None = None
    """For a drive back that goes on to a stay starting later the same day: when it starts.
    :func:`link_trips` sends the drive home instead when there's time to spare at home."""

    @property
    def title(self) -> str:
        if self.other != HOME:
            ends = (self.other_name, self.name) if self.there else (self.name, self.other_name)
            return f"Drive from {ends[0]} to {ends[1]}"
        return f"Drive to {self.name}" if self.there else f"Drive home from {self.name}"


def trip_times(trip: Trip, travel: TravelFn, settings: PlannerSettings = DEFAULT_SETTINGS) -> tuple[float, float]:
    """When a trip leaves and gets there. The drive there aims to arrive early by the same
    margin for traffic as a drop-off; the drive back leaves when the stay ends."""
    if trip.there:
        drive = travel(trip.other, trip.place)
        if trip.other == HOME:
            early = arrive_early(trip.place, settings, travel)
        else:
            early = settings.fixed_early if settings.fixed_early is not None else early_for_drive(drive)
        arrive = trip.due - early
        return arrive - drive, arrive
    return trip.due, trip.due + travel(trip.place, trip.other)


Span = tuple[float, float, str]
"""A stretch of a day a parent's home is a hotel: from, until, and the hotel's place key."""


def home_windows(
    trips: Sequence[Trip],
    travel: TravelFn,
    settings: PlannerSettings = DEFAULT_SETTINGS,
    homes: Mapping[str, str] | None = None,
    spans: Mapping[str, Sequence[Span]] | None = None,
) -> dict[str, list[Span]]:
    """When a hotel is home, by parent: the one answer every part of the plan asks. From the
    stays' own times (``spans``; a parent in ``homes`` without any has it all day), with the
    hotel home from getting there on a drive there, and until leaving it on a drive back."""
    out: dict[str, list[Span]] = {d: list(v) for d, v in (spans or {}).items()}
    for d, place in (homes or {}).items():
        out.setdefault(d, [(-math.inf, math.inf, place)])
    for t in trips:
        leave, arrive = trip_times(t, travel, settings)
        # Where the car gets to is home from getting there, and where it left is home until then.
        to, start = (t.place, t.other) if t.there else (t.other, t.place)
        for p in (t.driver, *t.riders):
            if p in out:
                out[p] = [
                    (arrive if place == to else lo, leave if place == start else hi, place) for lo, hi, place in out[p]
                ]
    return out


def base_at(windows: Mapping[str, Sequence[Span]] | None, driver: str, t: float) -> str | None:
    """Where ``driver``'s rides start and end at minute ``t``: a hotel, or None for home. When
    two stays meet, the one that started later is home."""
    span = _span_at(windows, driver, t)
    return span[2] if span else None


def _span_at(windows: Mapping[str, Sequence[Span]] | None, driver: str, t: float) -> Span | None:
    best: Span | None = None
    for span in (windows or {}).get(driver, ()):
        if span[0] <= t < span[1] and (best is None or span[0] >= best[0]):
            best = span
    return best


def link_trips(trips: Sequence[Trip], travel: TravelFn, settings: PlannerSettings = DEFAULT_SETTINGS) -> list[Trip]:
    """Stays close together are driven between, the way rides are (Marty, 2026-11-19): the
    car goes home in between only with ``go_home_margin`` to spare there.

    A drive back that could go on to the driver's next stay goes there instead of home. A drive
    home followed by the drive to the next stay is one drive, hotel to hotel, when everyone in
    the second car is in the first. Otherwise someone is waiting at home, so the car goes home.
    """
    out: list[Trip] = []
    for t in trips:
        if t.next_due is not None:
            there = travel(HOME, t.other)
            spare = t.next_due - arrive_early(t.other, settings, travel) - there - (t.due + travel(t.place, HOME))
            t = replace(t, next_due=None)
            if spare >= settings.go_home_margin:
                t = replace(t, other=HOME, other_name="Home")
        out.append(t)
    for x in list(out):
        if x.there or x.other != HOME:
            continue
        nxt = sorted(
            (y for y in out if y.there and y.other == HOME and y.driver == x.driver and y.due >= x.due),
            key=lambda y: y.due,
        )
        if not nxt:
            continue
        y = nxt[0]
        spare = trip_times(y, travel, settings)[0] - trip_times(x, travel, settings)[1]
        if spare < settings.go_home_margin and set(y.riders) <= set(x.riders):
            out[out.index(x)] = replace(x, other=y.place, other_name=y.name)
            out.remove(y)
    return out


@dataclass(eq=False, slots=True)
class DayPlan:
    """Every parent's plan for a day, plus the issues across all of them."""

    drivers: dict[str, DriverPlan]
    hard: list[Issue]
    soft: list[Issue]
    score: float
    busy: Mapping[str, Sequence[BusyBlock]] = field(default_factory=dict)
    """The parents' busy times as planned: their calendars, plus trips they ride along on."""
    windows: Mapping[str, Sequence[Span]] = field(default_factory=dict)
    """When a hotel is home, by parent (see :func:`home_windows`)."""

    def __getitem__(self, driver: str) -> DriverPlan:
        return self.drivers[driver]


@dataclass(frozen=True, slots=True)
class Change:
    """A single edit to try: give one side of an event to a driver, take kids along on it, or
    leave it early (``leave_by``, minutes after midnight)."""

    event_id: str
    field: Literal["drop", "pick", "along", "leave_by"]
    value: str | tuple[str, ...] | int

    def as_dict(self) -> dict[str, str | list[str] | int]:
        value = list(self.value) if isinstance(self.value, tuple) else self.value
        return {"id": self.event_id, "field": self.field, "value": value}


@dataclass(slots=True)
class Suggestion:
    """A fix worth offering for an issue, with what it costs."""

    label: str
    change: Change
    who: str
    note: str
    score: float


@dataclass(frozen=True, slots=True)
class IssueText:
    title: str
    body: str
    note: str | None = None


def arrive_at(event: RideEvent, settings: PlannerSettings, travel: TravelFn) -> int:
    """When the driver aims to have the kid there: a margin for traffic before the time they
    must be there (the Arrive by time, or else the start). Arrive by doesn't replace it, because
    it's a different need: being there earlier than the event says. This is the margin for the
    drive from home; a route coming from another stop gets the margin for that drive instead."""
    due = event.arrive_by if event.arrive_by is not None else event.start
    return due - arrive_early(event.loc, settings, travel)


def late_by(issue: Issue) -> float:
    """How late a "late" issue really is: minutes after the time the event is due (its Arrive by
    time, or else its start), not after the target with its margin for traffic. Zero or less
    when the driver still gets there in time, with only the margin gone. An errand has no
    margin, so its target is the time it's due."""
    s, e = issue.stop, issue.event
    if issue.kind != "late" or s is None or e is None or s.arrive is None or s.deadline is None:
        return issue.minutes or 0
    if e.takes is not None:
        return s.arrive - s.deadline
    return s.arrive - (e.arrive_by if e.arrive_by is not None else e.start)


def only_margin(issue: Issue) -> bool:
    """A "late" issue where the driver still gets there in time, with no margin for traffic left:
    a heads-up for the board, not a problem (Marty, 2026-12-21)."""
    return issue.kind == "late" and late_by(issue) < LATE_AFTER


def arrive_early(loc: str, settings: PlannerSettings, travel: TravelFn) -> int:
    """How long before it's due to aim to be at ``loc``, for a drop-off or a pick-up."""
    if settings.fixed_early is not None:
        return settings.fixed_early
    return early_for_drive(travel(HOME, loc))


def early_for_drive(drive: float) -> int:
    """The margin for traffic, from the drive from home: 3 + 14 ln(1 + drive / 50) minutes,
    rounded down (Marty, 2026-11-12). Each minute of driving adds about 17 seconds at first,
    7.5 at an hour and 5 at two hours, and it keeps growing for gas stops on a long trip:
    3 for no drive, 5 for 10 minutes, 10 for 35, 14 for an hour, 20 for two, 24 for three."""
    # The tiny nudge keeps a value that should be whole from landing just under it.
    return math.floor(3 + 14 * math.log1p(max(drive, 0) / 50) + 1e-9)


def fmt(minutes: float) -> str:
    """Clock time without AM or PM, such as ``4:35``."""
    m = math.floor(minutes + 0.5)
    h, mm = divmod(m, 60)
    return f"{(h + 11) % 12 + 1}:{mm:02d}"


def fmt12(minutes: float) -> str:
    """Clock time with AM or PM, such as ``4:35 PM``."""
    m = math.floor(minutes + 0.5)
    return f"{fmt(m)} {'PM' if (m // 60) % 24 >= 12 else 'AM'}"


@dataclass(slots=True)
class _Task:
    type: Literal["drop", "stay", "pick"]
    event: RideEvent
    t: int
    late: bool = False
    """For an errand: as late as still works, instead of as early as it can be."""
    away: bool = False
    """Arriving at or leaving an event the driver stays at but leaves partway, for another ride."""


def plan_driver(
    driver: str,
    events: Sequence[RideEvent],
    busy: Mapping[str, Sequence[BusyBlock]],
    travel: TravelFn,
    settings: PlannerSettings = DEFAULT_SETTINGS,
) -> DriverPlan:
    """String one parent's drop-offs and pick-ups into a route and time it.

    Errands come last: each goes wherever in the route it costs least, so it's tacked onto a
    trip that's out already when that fits its window.
    """
    tasks: list[_Task] = []
    errands: list[_Task] = []
    for e in events:
        if e.takes is not None:
            if e.own == driver and e.drop == driver:
                errands.append(_Task("stay", e, e.end - e.takes))
        elif e.stay and e.drop == driver and e.pick == driver:
            tasks.append(_Task("stay", e, arrive_at(e, settings, travel)))
        else:
            if e.drop == driver:
                tasks.append(_Task("drop", e, arrive_at(e, settings, travel)))
            if e.pick == driver:
                tasks.append(_Task("pick", e, e.out))
    _leave_partway(tasks)
    tasks.sort(key=lambda k: k.t)
    _same_place_first(tasks, settings)
    _nearby_first(driver, tasks, busy, travel, settings)
    errands.sort(key=lambda k: (k.t, k.event.id))
    for k in errands:
        # The cheapest; on a tie, the least time away from home, so the stop sits right next to
        # the trip it joins instead of stretching it.
        best: tuple[float, float, list[_Task]] | None = None
        for i in range(len(tasks) + 1):
            for late in (False, True):
                trial = [*tasks[:i], replace(k, late=late), *tasks[i:]]
                p = _route(driver, trial, busy, travel, settings)
                cost, away = _cost(p), sum(g.end - g.start for g in p.segments if g.type != "home")
                if best is None or cost < best[0] - 1e-9 or (cost < best[0] + 1e-9 and away < best[1] - 1e-9):
                    best = (cost, away, trial)
        assert best is not None
        tasks = best[2]
    return _route(driver, tasks, busy, travel, settings)


def _leave_partway(tasks: list[_Task]) -> None:
    """Wherever a parent is is where their drives start and end (Marty, 2026-11-22): staying at
    the swim meet, they leave it to drive to fencing and come back. A stay with another kid's
    ride in the middle becomes arriving and leaving, with the time between spent there. A ride
    for a kid at the event itself is a clash instead: they can't be in two places."""
    for k in list(tasks):
        e = k.event
        if k.type != "stay":
            continue
        # Who's there: the people it's for, and anyone at the same place then. Kids along with
        # the parent go where they go.
        there = set(e.who).union(
            *(x.event.who for x in tasks if x.event.loc == e.loc and x.event.start < e.out and e.start < x.event.out)
        )
        if any(o is not k and e.start < _when(o) < e.out and not there.issuperset(o.event.who) for o in tasks):
            i = tasks.index(k)
            tasks[i : i + 1] = [_Task("drop", k.event, k.t, away=True), _Task("pick", k.event, k.event.out, away=True)]


def _when(k: _Task) -> int:
    """When a ride has to happen, by the event's own times: a drop-off as it starts (or by its
    Arrive time), a pick-up as it ends."""
    if k.type == "pick":
        return k.event.out
    return k.event.arrive_by if k.event.arrive_by is not None else k.event.start


def _cost(p: DriverPlan) -> float:
    return len(p.issues) * 1000 + sum(x.minutes or 0 for x in p.issues) * 10 + p.drive


def _route(
    driver: str,
    tasks: list[_Task],
    busy: Mapping[str, Sequence[BusyBlock]],
    travel: TravelFn,
    settings: PlannerSettings,
) -> DriverPlan:
    """Time the tasks in this order."""
    out = DriverPlan(driver)
    if not tasks:
        return out

    stops = _build_stops(tasks)
    n = len(stops)
    # The events this driver stays at but leaves partway: where they go back to in between.
    at_events = [(k.t, k.event.out, k.event) for k in tasks if k.away and k.type == "drop"]
    back: list[Stop] = []
    # A pick-up gets the same margin for traffic as a drop-off (Marty, 2026-11-12), so the kid
    # isn't left waiting when the drive runs slow. The driver waits there if it doesn't. The
    # margin comes from the drive actually made to each stop, so a short hop from one stop to the
    # next gets a short margin (Marty, 2026-12-21); a stop straight from home is as before.
    # Another stop at the same place keeps the margin of the drive that got the car there.
    early = 0
    for i, st in enumerate(stops):
        if i > 0 and (i == 1 or st.loc != stops[i - 1].loc):
            early = (
                settings.fixed_early
                if settings.fixed_early is not None
                else early_for_drive(travel(stops[i - 1].loc, st.loc))
            )
        e = st.event
        if i == 0 or e is None:
            continue
        if st.kind in ("drop", "stay") and st.deadline is not None and e.takes is None:
            st.deadline = (e.arrive_by if e.arrive_by is not None else e.start) - early
        if st.kind == "pick" and st.ready is not None:
            st.aim = st.ready - early

    # Backward pass: the latest arrival and departure at each stop that still make every deadline.
    def backward(due: list[float]) -> list[float]:
        latest_arrive, latest_depart = list(due), [INF] * n
        for i in range(n - 1, 0, -1):
            latest_depart[i - 1] = min(latest_depart[i - 1], latest_arrive[i] - travel(stops[i - 1].loc, stops[i].loc))
            latest_arrive[i - 1] = min(latest_arrive[i - 1], latest_depart[i - 1] - stops[i - 1].dwell)
        return latest_depart

    latest_depart = backward([s.deadline if s.deadline is not None else INF for s in stops])
    # Once the car has been back home partway through, leaving times also get each kid picked
    # up as their activity ends, so a stop at home in between doesn't leave anyone waiting.
    fetched = [any(x.kind == "fetch" for x in stops[:i]) for i in range(n)]
    leave_by = backward(
        [
            s.deadline if s.deadline is not None else s.aim if s.aim is not None and fetched[i] else INF
            for i, s in enumerate(stops)
        ]
    )

    def target(j: int) -> float:
        v = leave_by[j]
        nxt = stops[j + 1] if j + 1 < n else None
        if nxt is not None and nxt.ready is not None and not nxt.late:
            v = min(v, (nxt.aim if nxt.aim is not None else nxt.ready) - travel(stops[j].loc, nxt.loc))
        return v

    def event_stop(q: int, step: int) -> Stop | None:
        while 0 <= q < n:
            if stops[q].event is not None:
                return stops[q]
            q += step
        return None

    def tag(seg: Segment, stop: Stop | None) -> None:
        # Each bit of driving or waiting is tied to the drop-off or pick-up it serves.
        if stop is not None:
            seg.anchor = stop
            stop.legs.append(seg)
        out.segments.append(seg)

    # Forward pass: leave each place as late as still works.
    t = target(0)
    if not math.isfinite(t):
        due = stops[1].aim if stops[1].aim is not None else stops[1].ready
        t = (due if due is not None else 0) - travel(HOME, stops[1].loc)
    out.leave = t
    here = HOME
    car_now = stops[0].car
    dropped_home: list[str] = []
    for j in range(1, n):
        s = stops[j]
        tr = travel(here, s.loc)
        arr = t + tr
        if tr > 0:
            serves: Stop | None
            if s.event is not None:
                serves = s
            elif s.kind == "fetch":
                serves = event_stop(j + 1, 1)
            else:
                serves = event_stop(j - 1, -1)
            tag(
                Segment(
                    "drive",
                    t,
                    arr,
                    from_loc=here,
                    to_loc=s.loc,
                    kids=car_now,
                    from_home=here == HOME,
                ),
                serves,
            )
            out.drive += tr
            if here == HOME:
                out.trips += 1
        s.arrive = arr
        if s.deadline is not None and arr - s.deadline >= LATE_AFTER:
            out.issues.append(Issue("late", driver, s.event, s, arr - s.deadline))
        if s.kind == "pick" and s.ready is not None and arr > s.ready + settings.waiting_after:
            out.issues.append(Issue("waiting", driver, s.event, s, arr - s.ready))
        if (
            s.kind == "drop"
            and s.deadline is not None
            and s.event is not None
            and s.deadline - arr > settings.too_early
        ):
            out.soft.append(Issue("early", driver, s.event, s, s.event.start - arr))
        ready = arr
        if s.ready is not None:
            ready = max(ready, s.ready)
        ready += s.dwell
        if s.after is not None:
            ready = max(ready, s.after)
        if s.kind != "stay" and ready > arr:
            if s.loc == HOME:
                out.segments.append(Segment("home", arr, ready))
            else:
                tag(
                    Segment("wait", arr, ready, loc=s.loc, kids=car_now),
                    s if s.event is not None else event_stop(j + 1, 1),
                )
        dep = ready
        if j < n - 1:
            tg = target(j)
            if math.isfinite(tg):
                if (
                    s.kind in ("stay", "pick")
                    and not s.late
                    and 0 <= tg - ready < settings.tight_slack
                    and math.isfinite(latest_depart[j])
                ):
                    out.soft.append(Issue("tight", driver, s.event, s, at=ready))
                dep = max(ready, tg)
        if s.kind == "stay" and ready > arr and s.event is not None:
            tag(
                Segment(
                    "stay",
                    arr,
                    ready,
                    loc=s.loc,
                    event=s.event,
                    kids=[k for k in s.car if not s.event.attends(k) and k not in dropped_home],
                ),
                s,
            )
        if s.kind == "fetch":
            dropped_home = []
        elif s.kind in ("pick", "stay") and s.event is not None and s.event.own is None:
            # Picked up again after an earlier ride ended at home: back in the car.
            dropped_home = [k for k in dropped_home if k not in s.event.kids]
        car_now = [k for k in s.car if k not in dropped_home]
        here = s.loc
        idle = dep - ready
        at = next((w for w in at_events if w[0] <= ready < w[1]), None) if idle > 0 else None
        if at is not None and j + 1 < n:
            # Staying at an event: the time between rides is spent there, never at home.
            ev, nxt_stop = at[2], stops[j + 1]
            there, on = travel(s.loc, ev.loc), travel(ev.loc, nxt_stop.loc)
            if s.loc == ev.loc:
                tag(Segment("stay", ready, dep, loc=ev.loc, event=ev, kids=car_now), s)
                t = dep
                continue
            if idle + travel(s.loc, nxt_stop.loc) - there - on >= settings.go_home_margin:
                tag(
                    Segment("drive", ready, ready + there, from_loc=s.loc, to_loc=ev.loc, kids=car_now),
                    s if s.event is not None else event_stop(j - 1, -1),
                )
                out.drive += there
                t = dep + travel(s.loc, nxt_stop.loc) - on
                back.append(Stop(ev.loc, "back", list(car_now), event=ev, arrive=ready + there))
                out.segments.append(Segment("stay", ready + there, t, loc=ev.loc, event=ev, kids=car_now))
                here = ev.loc
                continue
        if idle > 0:
            nxt = stops[j + 1] if j + 1 < n else None
            home_in = travel(s.loc, HOME)
            out_again = travel(HOME, nxt.loc) if nxt else 0
            direct = travel(s.loc, nxt.loc) if nxt else 0
            if (
                at is None
                and s.loc != HOME
                and nxt is not None
                and idle + direct - home_in - out_again >= settings.go_home_margin
            ):
                # Enough spare time to go home in between.
                tag(
                    Segment("drive", ready, ready + home_in, from_loc=s.loc, to_loc=HOME, kids=car_now),
                    s if s.event is not None else event_stop(j - 1, -1),
                )
                out.drive += home_in
                leave_home = dep + direct - out_again
                out.segments.append(Segment("home", ready + home_in, leave_home))
                # Kids with somewhere to be later leave home again in the car; the rest stay home.
                needed = _needed_later(stops, j + 1)
                dropped_home = dropped_home + [k for k in car_now if k not in needed]
                t = leave_home
                here = HOME
                car_now = [k for k in car_now if k in needed]
                continue
            if s.loc == HOME:
                out.segments.append(Segment("home", ready, dep))
            else:
                tag(Segment("wait", ready, dep, loc=s.loc, kids=car_now), event_stop(j + 1, 1))
        t = dep
    out.stops = sorted([*stops, *back], key=lambda st: st.arrive if st.arrive is not None else -INF) if back else stops

    # The parent's own calendar: being on the road during a busy block is a conflict.
    for b in busy.get(driver, ()):
        first: Segment | None = None
        for g in out.segments:
            if g.type == "home" or g.start >= b.end or g.end <= b.start:
                continue
            out.overlaps.append((max(g.start, b.start), min(g.end, b.end)))
            if first is None:
                first = g
        if first is not None:
            first.overlaps_busy = True
            next_stop = next(
                (st for st in stops if st.event is not None and st.arrive is not None and st.arrive >= first.end),
                None,
            )
            out.issues.append(
                Issue(
                    "busy",
                    driver,
                    next_stop.event if next_stop else None,
                    minutes=min(first.end, b.end) - max(first.start, b.start),
                    busy=b,
                    segment=first,
                )
            )
        elif 0 <= out.leave - b.end < settings.tight_slack:
            out.soft.append(Issue("tightBusy", driver, busy=b))
    return out


def _needed_later(stops: Sequence[Stop], start: int) -> set[str]:
    """The kids dropped off, staying or taken along at a stop from ``start`` on, up to the next
    time the car is at home."""
    out: set[str] = set()
    for st in stops[start:]:
        if st.kind in ("fetch", "end"):
            break
        if st.event is not None and st.kind in ("drop", "stay"):
            out.update(st.event.kids)
            out.update(st.event.along)
        if st.event is not None and st.kind == "pick":
            out.update(st.event.pick_along)
    return out


def _same_place_first(tasks: list[_Task], settings: PlannerSettings) -> None:
    """Drop the next kid off on arriving for a pick-up at the same place a few minutes before.

    Otherwise they'd be fetched from home after the pick-up and arrive late. Only when the
    drop-off is at most :attr:`PlannerSettings.too_early` after the pick-up, so they don't
    wait long.
    """
    q = 0
    while q + 1 < len(tasks):
        a, b = tasks[q], tasks[q + 1]
        if (
            a.type == "pick"
            and b.type != "pick"
            and a.event.loc == b.event.loc
            and not a.event.shares(b.event)
            and b.t - a.t <= settings.too_early
        ):
            tasks[q], tasks[q + 1] = b, a
            q += 1
        q += 1


def _nearby_first(
    driver: str,
    tasks: list[_Task],
    busy: Mapping[str, Sequence[BusyBlock]],
    travel: TravelFn,
    settings: PlannerSettings,
) -> None:
    """Like :func:`_same_place_first`, for a drop-off at another place a few minutes after a
    pick-up: drop that kid off first when it makes for a better route, which it does when the
    car would otherwise go home for them after the pick-up and get them there late."""
    q = 0
    while q + 1 < len(tasks):
        a, b = tasks[q], tasks[q + 1]
        if (
            a.type == "pick"
            and b.type != "pick"
            and b.event.own is None
            and a.event.loc != b.event.loc
            and not a.event.shares(b.event)
            and b.t - a.t <= settings.too_early
        ):
            swapped = [*tasks[:q], b, a, *tasks[q + 2 :]]
            if (
                _cost(_route(driver, swapped, busy, travel, settings))
                < _cost(_route(driver, tasks, busy, travel, settings)) - 1e-9
            ):
                tasks[q], tasks[q + 1] = b, a
                q += 1
        q += 1


def _build_stops(tasks: list[_Task]) -> list[Stop]:
    """Sort tasks into stops that start and end at home, tracking who is in the car."""
    stops = [Stop(HOME, "start")]
    car: list[str] = []
    # Where each kid dropped off on this route was left, and when their activity there ends.
    left: dict[str, tuple[str, int]] = {}
    for q, k in enumerate(tasks):
        kids = k.event.kids
        nxt = tasks[q + 1] if q + 1 < len(tasks) else None
        if k.event.takes is not None and nxt is not None and nxt.type != "pick" and nxt.event.takes is None:
            # An errand on the way to a drop-off: the kids for it leave home before the errand,
            # instead of the car coming home for them after.
            riders = (
                list(nxt.event.along)
                if nxt.event.own is not None
                else [*nxt.event.kids, *(a for a in dict.fromkeys(nxt.event.along) if a not in nxt.event.kids)]
            )
            if any(r not in car for r in riders):
                if stops[-1].loc != HOME:
                    stops.append(Stop(HOME, "fetch"))
                car = riders
                stops[-1].car = list(car)
        if k.event.own is not None:
            # A parent's own event: the kids going too leave home with them.
            riders = list(k.event.along)
            if any(r not in car for r in riders):
                if stops[-1].loc != HOME:
                    stops.append(Stop(HOME, "fetch"))
                car = riders
                stops[-1].car = list(car)
            if k.away:
                # Left partway for another ride (see _leave_partway): getting there, then leaving.
                stops.append(
                    Stop(k.event.loc, "drop", list(car), event=k.event, deadline=k.t)
                    if k.type == "drop"
                    else Stop(k.event.loc, "pick", list(car), event=k.event, ready=k.event.out)
                )
                continue
            stop = Stop(k.event.loc, "stay", list(car), event=k.event, deadline=k.t)
            if k.event.takes is not None:
                stop.ready = k.event.start
                stop.dwell = k.event.takes
                stop.late = k.late
            else:
                stop.after = k.event.out
            stops.append(stop)
            continue
        if k.type != "pick":
            # A rider dropped off earlier on this route isn't at home, so nobody goes home for them.
            # Dropped off here and done by now, they get in; otherwise they stay where they are.
            here = [a for a in dict.fromkeys(k.event.along) if a in left]
            missing = [a for a in dict.fromkeys(k.event.along) if a not in kids and a not in car and a not in here]
            # The event's kids who aren't in the car are at home: the car goes home for them.
            absent = [x for x in kids if x not in car]
            if not absent and missing:
                # Kids taken along who aren't in the car yet come from home.
                if stops[-1].loc != HOME:
                    stops.append(Stop(HOME, "fetch"))
                car += missing
                stops[-1].car = list(car)
            elif absent and len(absent) == len(kids):
                # Dropping off kids who aren't in the car means collecting them from home first.
                if stops[-1].loc != HOME:
                    stops.append(Stop(HOME, "fetch"))
                car = list(kids)
                # The kids taken along on this drop-off leave home in the same car.
                car += [a for a in dict.fromkeys(k.event.along) if a not in car and a not in here]
                stops[-1].car = list(car)
            elif absent:
                # Some of them are in the car already: the rest, and the kids taken along, join at home.
                if stops[-1].loc != HOME:
                    stops.append(Stop(HOME, "fetch"))
                car += [*absent, *missing]
                stops[-1].car = list(car)
            for a in here:
                if a not in car and left[a][0] == k.event.loc and left[a][1] <= k.t:
                    car.append(a)
                    del left[a]
            car = [x for x in car if x not in kids]
            stop = Stop(k.event.loc, k.type, event=k.event, deadline=k.t)
            if k.type == "drop":
                for x in kids:
                    left[x] = (k.event.loc, k.event.out)
            if k.type == "stay":
                stop.after = k.event.out
                car += [x for x in kids if x not in car]
            stop.car = list(car)
            stops.append(stop)
        else:
            riders = [a for a in dict.fromkeys(k.event.pick_along) if a not in kids and a not in car]
            # A rider dropped off earlier on this route isn't at home, so nobody goes home for them.
            # Dropped off here and done by the pick-up, they get in; otherwise they stay where
            # they are.
            here = [a for a in riders if a in left]
            missing = [a for a in riders if a not in here]
            if missing:
                # Kids riding along on the pick-up leave home in the car.
                if stops[-1].loc != HOME:
                    stops.append(Stop(HOME, "fetch"))
                car += missing
                stops[-1].car = list(car)
            for a in here:
                if left[a][0] == k.event.loc and left[a][1] <= k.event.out:
                    car.append(a)
                    del left[a]
            for x in kids:
                if x not in car:
                    car.append(x)
                left.pop(x, None)
            stops.append(Stop(k.event.loc, "pick", list(car), event=k.event, ready=k.event.out))
    if stops[-1].loc != HOME:
        stops.append(Stop(HOME, "end"))
    return stops


def plan_all(
    events: Sequence[RideEvent],
    busy: Mapping[str, Sequence[BusyBlock]],
    travel: TravelFn,
    settings: PlannerSettings = DEFAULT_SETTINGS,
    drivers: Sequence[str] = DEFAULT_DRIVERS,
    homes: Mapping[str, str] | None = None,
    trips: Sequence[Trip] = (),
    spans: Mapping[str, Sequence[Span]] | None = None,
) -> DayPlan:
    """Plan every routed driver's day and collect the issues across them.

    ``homes`` gives, by driver, where their rides start and end when it isn't home, such as a
    hotel on a trip. Their plan still calls it home. ``spans`` narrows that to the stays' own
    times on a day one starts or ends. ``trips`` are the drives there and back today: the hotel
    is home only after getting there and until leaving, and the drive is busy time for everyone
    in the car.
    """
    events, hard = busy_along(events)
    trips = link_trips(trips, travel, settings)
    windows = home_windows(trips, travel, settings, homes, spans)
    busy = with_rides_along(events, busy, travel, settings, drivers, windows)
    driving = {d: list(busy.get(d, ())) for d in drivers}
    for t in trips:
        leave, arrive = trip_times(t, travel, settings)
        # The driver's own drive is part of their route (see _plan_split); a parent riding along
        # can't drive then.
        for p in t.riders:
            if p in driving:
                driving[p].append(BusyBlock(math.floor(leave), math.ceil(arrive), t.title))
    plans = {
        d: _plan_split(d, events, driving, travel, settings, windows, [t for t in trips if t.driver == d], drivers)
        for d in drivers
    }
    hard += [x for d in drivers for x in plans[d].issues]
    for e in events:
        if e.drop == UNASSIGNED:
            hard.append(Issue("unassigned", event=e, side="drop"))
        if e.pick == UNASSIGNED:
            hard.append(Issue("unassigned", event=e, side="pick"))
    soft = [x for d in drivers for x in plans[d].soft]
    late_minutes = sum(x.minutes or 0 for x in hard)
    score = len(hard) * 1000 + late_minutes * 10 + sum(p.drive for p in plans.values())
    return DayPlan(plans, hard, soft, score, busy, windows)


def _plan_split(
    driver: str,
    events: Sequence[RideEvent],
    busy: Mapping[str, Sequence[BusyBlock]],
    travel: TravelFn,
    settings: PlannerSettings,
    windows: Mapping[str, Sequence[Span]],
    trips: Sequence[Trip] = (),
    drivers: Sequence[str] = DEFAULT_DRIVERS,
) -> DriverPlan:
    """One driver's day. On a day their home changes (driving to a hotel, back, or from one
    hotel to the next), the rides from each home are planned apart and put back together, with
    the drives between the homes in their places."""
    groups: dict[str | None, list[RideEvent]] = {}
    for e in events:
        groups.setdefault(base_at(windows, driver, e.start), []).append(e)
    if not groups:
        groups[base_at(windows, driver, 0)] = []
    parts = [
        plan_driver(driver, mine, busy, from_base(travel, base), settings)
        for base, mine in sorted(groups.items(), key=lambda kv: min((e.start for e in kv[1]), default=0))
    ]
    if len(parts) == 1 and not trips:
        return parts[0]
    out = DriverPlan(driver)
    for p in parts:
        out.segments += p.segments
        out.stops += p.stops
        out.issues += p.issues
        out.soft += p.soft
        out.overlaps += p.overlaps
        out.drive += p.drive
        out.trips += p.trips
        if p.leave is not None and (out.leave is None or p.leave < out.leave):
            out.leave = p.leave
    for t in trips:
        leave, arrive = trip_times(t, travel, settings)
        out.segments.append(
            Segment(
                "drive",
                leave,
                arrive,
                from_loc=t.other if t.there else t.place,
                to_loc=t.place if t.there else t.other,
                kids=[r for r in t.riders if r not in drivers],
                from_home=t.there and t.other == HOME,
                trip=t,
            )
        )
        out.drive += arrive - leave
    out.segments.sort(key=lambda g: g.start)
    _straight_on(out, travel, settings, drivers)
    _trip_problems(out, windows, trips)
    return out


def _straight_on(out: DriverPlan, travel: TravelFn, settings: PlannerSettings, drivers: Sequence[str]) -> None:
    """Rides next to a drive to a hotel or back don't go home in between unless there's
    ``go_home_margin`` to spare there, as between any two stops (Marty, 2026-11-19).

    Picking the kids up and heading on to the hotel works when everyone going is in the car.
    Coming back, the drive goes straight to the next stop when the kids it needs are in the
    car, and the rest ride along until the car gets home.
    """
    segs = out.segments
    for g in [x for x in segs if x.trip is not None]:
        t = g.trip
        assert t is not None
        i = segs.index(g)
        if t.there and g.from_loc == HOME:
            prev = next((x for x in reversed(segs[:i]) if x.type != "home"), None)
            if (
                prev is None
                or prev.trip is not None
                or prev.type != "drive"
                or prev.to_loc != HOME
                or prev.from_loc in (None, HOME)
                or g.start - prev.end >= settings.go_home_margin
                or len(g.kids) != len(t.riders)
                or not set(g.kids) <= set(prev.kids)
            ):
                continue
            # Straight on from the last stop, leaving as soon as it's done.
            here = prev.from_loc
            assert here is not None
            segs.remove(prev)
            out.drive -= prev.end - prev.start
            for st in out.stops:
                if st.kind == "end" and st.arrive == prev.end:
                    st.arrive = None
            drive = travel(here, t.place)
            out.drive += drive - (g.end - g.start)
            g.start, g.end, g.from_loc, g.from_home = prev.start, prev.start + drive, here, False
        elif not t.there and g.to_loc == HOME:
            nxt = next((x for x in segs[i + 1 :] if x.type != "home"), None)
            if (
                nxt is None
                or nxt.trip is not None
                or nxt.type != "drive"
                or nxt.from_loc != HOME
                or nxt.to_loc in (None, HOME)
                or nxt.start - g.end >= settings.go_home_margin
                or not set(nxt.kids) <= set(g.kids)
            ):
                continue
            there = nxt.to_loc
            assert there is not None
            drive = travel(t.place, there)
            out.drive += drive - (g.end - g.start) - (nxt.end - nxt.start)
            g.end, g.to_loc = g.start + drive, there
            # The stop it was driving to keeps its time: wait there for it when early.
            j = segs.index(nxt)
            segs.remove(nxt)
            wait = Segment("wait", g.end, max(g.end, nxt.end), loc=there, kids=list(g.kids), anchor=nxt.anchor)
            segs.insert(j, wait)
            if nxt.anchor is not None:
                nxt.anchor.legs[nxt.anchor.legs.index(nxt)] = wait
                if nxt.anchor.arrive is not None and nxt.anchor.arrive < g.end:
                    nxt.anchor.arrive = g.end
            # Everyone else in the car rides along until it gets home.
            extra = [k for k in g.kids if k not in nxt.kids]
            for x in segs[j:]:
                if x.type == "home" or x.trip is not None:
                    break
                x.kids += [k for k in extra if k not in x.kids]
                if x.type == "drive" and x.to_loc == HOME:
                    break
    segs.sort(key=lambda x: x.start)


def _trip_problems(out: DriverPlan, windows: Mapping[str, Sequence[Span]], trips: Sequence[Trip]) -> None:
    """A drive to a hotel or back that overlaps another stretch of the driver's day, or leaves
    home while they're still away at another stay, is a problem: the car can't do both."""
    names = {t.place: t.name for t in trips}
    for tg in [x for x in out.segments if x.trip is not None]:
        t = tg.trip
        assert t is not None
        block = BusyBlock(math.floor(tg.start), math.ceil(tg.end), t.title)
        away = _span_at(windows, out.driver, tg.start) if tg.from_loc == HOME else None
        if away is not None:
            # Leaving home to drive the kids up while still away at another stay.
            lo, hi, place = away
            stay = BusyBlock(math.floor(max(lo, 0)), math.ceil(min(hi, 1440)), names.get(place, place))
            out.issues.append(Issue("busy", out.driver, minutes=stay.end - tg.start, busy=stay, segment=tg))
            tg.overlaps_busy = True
            continue
        for g in out.segments:
            if g is tg or g.type == "home" or g.start >= tg.end or g.end <= tg.start:
                continue
            if g.trip is not None and g.start < tg.start:
                continue  # Counted once, on the later of the two drives.
            out.overlaps.append((max(g.start, tg.start), min(g.end, tg.end)))
            g.overlaps_busy = True
            out.issues.append(
                Issue(
                    "busy",
                    out.driver,
                    g.serves,
                    minutes=min(g.end, tg.end) - max(g.start, tg.start),
                    busy=block,
                    segment=g,
                )
            )
            break


def busy_along(events: Sequence[RideEvent]) -> tuple[list[RideEvent], list[Issue]]:
    """Take out the kids taken along while they're at an activity of their own somewhere else,
    with a problem for each (Marty, 2026-11-17: a friend's pick-up took Madeline along in the
    middle of her Hip Hop class). The rides are planned without them, so one slip in the notes
    doesn't send the car home for them and make the rest of the evening late.

    A kid is with a parent's own event from its start until it's out, in the car at a drop-off
    as it starts, and in the car at a pick-up as it's out. Kids at the same event, or at the
    same place, are already where the car is.
    """

    def busy_at(e: RideEvent, kid: str, lo: float, hi: float) -> RideEvent | None:
        for a in events:
            if a is e or a.own is not None or kid not in a.kids or not a.attending:
                continue
            if a.loc == e.loc:
                continue
            if a.start < hi and lo < a.out:
                return a
        return None

    out: list[RideEvent] = []
    issues: list[Issue] = []
    for e in events:
        if not e.attending or (not e.along and not e.pick_along):
            out.append(e)
            continue
        along, pick_along = list(e.along), list(e.pick_along)
        sides: tuple[tuple[Side, list[str], float, float], ...] = (
            ("drop", along, e.start, e.out if e.own is not None else e.start),
            ("pick", pick_along, e.out, e.out),
        )
        for side, kids, lo, hi in sides:
            for k in dict.fromkeys(kids):
                a = busy_at(e, k, lo, hi) if k not in e.kids else None
                if a is not None:
                    issues.append(Issue("alongBusy", event=e, side=side, kid=k, other=a))
                    kids[:] = [x for x in kids if x != k]
        if len(along) == len(e.along) and len(pick_along) == len(e.pick_along):
            out.append(e)
        else:
            out.append(replace(e, along=tuple(along), pick_along=tuple(pick_along)))
    return out, issues


def from_base(travel: TravelFn, base: str | None) -> TravelFn:
    """Drive times for someone whose home is ``base`` for now (a hotel on a trip): home in a
    route means there. The same ``travel`` when they're at home."""
    if not base or base == HOME:
        return travel
    where = base

    def moved(a: str, b: str) -> float:
        return travel(where if a == HOME else a, where if b == HOME else b)

    return moved


def with_rides_along(
    events: Sequence[RideEvent],
    busy: Mapping[str, Sequence[BusyBlock]],
    travel: TravelFn,
    settings: PlannerSettings = DEFAULT_SETTINGS,
    drivers: Sequence[str] = DEFAULT_DRIVERS,
    windows: Mapping[str, Sequence[Span]] | None = None,
) -> dict[str, list[BusyBlock]]:
    """The parents' busy times, plus each trip they ride along on, to the other parent's own
    event or on a kid's drop-off or pick-up: from leaving home until back home."""
    out = {d: list(blocks) for d, blocks in busy.items()}

    # One busy block per parent per event where its trips overlap (Marty, 2026-11-18: five blocks
    # for one dinner). Trips that don't overlap, there and later back, stay apart.
    along: dict[tuple[str, str], list[BusyBlock]] = {}

    def add(p: str, driver: str, leave: float, home: float, title: str, event_id: str) -> None:
        if p not in drivers or p == driver:
            return
        group = along.setdefault((p, event_id), [])
        new = BusyBlock(math.floor(leave), math.ceil(home), title)
        while True:
            hit = next((b for b in group if b.start <= new.end and new.start <= b.end), None)
            if hit is None:
                break
            group.remove(hit)
            new = BusyBlock(min(hit.start, new.start), max(hit.end, new.end), title)
        group.append(new)

    def legs(e: RideEvent, driver: str) -> tuple[TravelFn, float, float]:
        # The drive there and back from the driver's home, wherever that is at the time.
        tr = from_base(travel, base_at(windows, driver, e.start))
        return tr, tr(HOME, e.loc), tr(e.loc, HOME)

    for e in events:
        if e.takes is not None or not e.attending:
            continue
        if e.own is not None:
            tr, there, back = legs(e, e.own)
            for p in e.parents:
                add(p, e.own, arrive_at(e, settings, tr) - there, e.out + back, e.title, e.id)
            continue
        # Riding along on a kid's ride: from leaving home until back, staying if the driver does.
        stays = e.stay and e.drop == e.pick
        if e.drop not in (UNASSIGNED, NOT_NEEDED):
            tr, there, back = legs(e, e.drop)
            arrive = arrive_at(e, settings, tr)
            for p in e.parents:
                add(p, e.drop, arrive - there, (e.out if stays else arrive) + back, e.title, e.id)
        if e.pick not in (UNASSIGNED, NOT_NEEDED) and not stays:
            tr, there, back = legs(e, e.pick)
            for p in e.pick_parents:
                add(p, e.pick, e.out - arrive_early(e.loc, settings, tr) - there, e.out + back, e.title, e.id)
    for (p, _event), group in along.items():
        out.setdefault(p, []).extend(group)
    for blocks in out.values():
        blocks.sort(key=lambda b: (b.start, b.end, b.title))
    return out


def who_of(e: RideEvent, labels: Labels) -> str:
    """The names of whoever an event is for: its kids, or the parent for their own event."""
    return labels.driver(e.own) if e.own is not None else kid_names(e.kids, labels)


def kid_names(kids: Sequence[str], labels: Labels) -> str:
    """ "Ava", "Ava and Ben", "Ava, Ben and Cleo"."""
    return and_list([labels.kid(k) for k in kids])


def and_list(names: Sequence[str]) -> str:
    if len(names) < 2:
        return "".join(names)
    return ", ".join(names[:-1]) + " and " + names[-1]


def issue_text(issue: Issue, labels: Labels) -> IssueText:
    """The words shown for an issue. ``note`` is the short form used under a suggestion."""
    e = issue.event
    kid = who_of(e, labels) if e else ""
    who = labels.driver(issue.driver) if issue.driver else ""
    s = issue.stop
    match issue.kind:
        case "busy" if issue.busy and issue.segment:
            b = issue.busy
            what = f" for {kid}’s {e.title.lower()}" if e else ""
            return IssueText(
                f"{who} is still at {b.title}",
                f"Leaving at {fmt(issue.segment.start)}{what} overlaps {b.title} until {fmt(b.end)}.",
            )
        case "late" if e and s and s.arrive is not None and s.deadline is not None:
            if only_margin(issue):
                return IssueText(
                    "No time to spare",
                    f"{who} gets to {e.title} right at {fmt(s.arrive)}, with no time for traffic.",
                    f"{who} gets there right at {fmt(s.arrive)}",
                )
            if e.takes is not None:
                due = f"the {fmt(s.deadline)} latest stop time"
            elif e.arrive_by is not None:
                due = f"the {fmt(e.arrive_by)} arrive-by time"
            else:
                due = f"it starts at {fmt(e.start)}"
            return IssueText(
                f"{kid} will be late to {e.title}",
                f"{who} gets there at {fmt(s.arrive)}, {minutes_text(late_by(issue))} min after {due}.",
            )
        case "waiting" if e and s and s.arrive is not None:
            return IssueText(
                f"{kid} will be waiting",
                f"{who} reaches {e.title} at {fmt(s.arrive)}, {minutes_text(issue.minutes)} min after "
                + (f"the {fmt(e.out)} leave time." if e.out != e.end else "it ends."),
            )
        case "unassigned" if e:
            if issue.side == "drop":
                return IssueText(f"No drop-off for {kid}", f"{e.title} starts at {fmt(e.start)}{_at(e, labels)}.")
            ends = f"has to leave at {fmt(e.out)}" if e.out != e.end else f"ends at {fmt(e.end)}"
            return IssueText(f"No pick-up for {kid}", f"{e.title} {ends}{_at(e, labels)}.")
        case "early" if e and s and s.arrive is not None:
            mins = minutes_text(issue.minutes)
            waits = "wait" if len(e.who) > 1 else "waits"
            return IssueText(
                f"{kid} {waits} {mins} min",
                f"{who} gets {kid} to {e.title} at {fmt(s.arrive)}, well before the {fmt(e.start)} start.",
                f"{kid} {waits} {mins} min at {e.title}",
            )
        case "tight" if e and issue.at is not None:
            return IssueText(
                "No time to spare",
                f"{who} has to leave {e.title} right at {fmt(issue.at)} to make the next stop.",
                f"{who} leaves {e.title} right at {fmt(issue.at)}",
            )
        case "alongBusy" if e and issue.kid and issue.other:
            name, a = labels.kid(issue.kid), issue.other
            whose = e.title if e.own is not None else f"{kid}’s {e.title}"
            what = (
                f"ride along on the {fmt(e.out)} pick-up from {whose}"
                if issue.side == "pick"
                else f"be taken along to {whose} at {fmt(e.start)}"
            )
            return IssueText(
                f"{name} can’t be in two places",
                f"{name} is at {a.title} {fmt(a.start)}–{fmt(a.out)}, so can’t {what}. "
                f"The rides are planned without {name}.",
            )
        case "tightBusy" if issue.busy:
            b = issue.busy
            return IssueText(
                "No time to spare",
                f"{who} has to leave right when {b.title} ends at {fmt(b.end)}.",
                f"{who} leaves right as {b.title} ends",
            )
    return IssueText("", "")


def _at(e: RideEvent, labels: Labels) -> str:
    """ ", Piano studio", or nothing when the event has no address and the place is its title."""
    place = labels.place(e.loc)
    return "" if place == e.title else f", {place}"


_QUARTERS: Final = ("", "¼", "½", "¾")


def driving_text(v: float) -> str:
    """Minutes of driving as people read them: under an hour to the quarter minute ("18¼ min",
    "¾ min"), an hour or more in hours and whole minutes ("1 hr 15 min", "2 hr")."""
    if v >= 59.5:
        total = math.floor(v + 0.5)
        h, m = divmod(total, 60)
        return f"{h} hr {m} min" if m else f"{h} hr"
    q = math.floor(v * 4 + 0.5)
    whole, part = divmod(q, 4)
    return f"{whole if whole or not part else ''}{_QUARTERS[part]} min"


def minutes_text(v: float | None) -> str:
    """A minute count as written in text, rounded to the whole minute: ``16``, not ``15.6``."""
    if v is None:
        return "0"
    return str(math.floor(v + 0.5))


def apply_change(
    events: Sequence[RideEvent],
    change: Change,
    drivers: Sequence[str] = DEFAULT_DRIVERS,
) -> list[RideEvent]:
    """Return the events with one change applied."""
    new_events: list[RideEvent] = []
    for e in events:
        if e.id != change.event_id:
            new_events.append(e)
            continue
        if change.field == "leave_by":
            assert isinstance(change.value, int)
            new_events.append(replace(e, leave_by=change.value))
            continue
        n = e
        if change.field == "along":
            assert isinstance(change.value, tuple)
            n = replace(n, along=change.value)
        elif change.field == "drop":
            n = replace(n, drop=str(change.value) or UNASSIGNED)
        else:
            n = replace(n, pick=str(change.value) or UNASSIGNED)
        # Stay only makes sense when the same routed parent drives both ways.
        if n.drop != n.pick or n.drop not in drivers:
            n = replace(n, stay=False)
        new_events.append(n)
    return new_events


def suggestions_for(
    issue: Issue,
    events: Sequence[RideEvent],
    base: DayPlan,
    busy: Mapping[str, Sequence[BusyBlock]],
    travel: TravelFn,
    labels: Labels,
    settings: PlannerSettings = DEFAULT_SETTINGS,
    drivers: Sequence[str] = DEFAULT_DRIVERS,
    limit: int = 2,
    homes: Mapping[str, str] | None = None,
    trips: Sequence[Trip] = (),
    spans: Mapping[str, Sequence[Span]] | None = None,
) -> list[Suggestion]:
    """Single changes that clear this issue without adding a worse one, best first."""
    cands: list[tuple[str | None, Change, str]] = []
    along_kids: dict[Change, tuple[str, ...]] = {}
    if issue.kind == "unassigned" and issue.event is not None and issue.side is not None:
        verb = " drops off" if issue.side == "drop" else " picks up"
        for drv in drivers:
            cands.append((labels.driver(drv) + verb, Change(issue.event.id, issue.side, drv), drv))
    elif issue.driver is not None:
        d = issue.driver
        others = [o for o in drivers if o != d]
        for e in events:
            if e.own is not None:
                continue  # A parent's own event is always theirs to drive.
            for side in ("drop", "pick"):
                if getattr(e, side) != d:
                    continue
                leg = "drop-off" if side == "drop" else "pick-up"
                for o in others:
                    cands.append(
                        (
                            f"{labels.driver(o)} does {who_of(e, labels)}’s {leg}",
                            Change(e.id, side, o),
                            o,
                        )
                    )
        # Take a kid along on an earlier drop-off by the same driver, if it's close enough.
        for e in events:
            if e.drop != d or e.own is not None:
                continue
            for f in events:
                gap = arrive_at(e, settings, travel) - arrive_at(f, settings, travel)
                if f is e or f.drop != d or f.shares(e) or not 0 <= gap <= settings.take_along_window:
                    continue
                if f.own is not None:
                    continue
                add = tuple(k for k in e.kids if k not in f.along)
                if not add:
                    continue
                change = Change(f.id, "along", (*f.along, *add))
                cands.append((None, change, d))
                along_kids[change] = add
        # Leave an event early for the same kid's next one that starts before it ends, in time
        # to get there straight from it, with a few minutes to spare (Marty, 2026-11-13). On the 5 minutes.
        for f in events:
            if f.own is not None or (f.pick != d and f.drop != d):
                continue
            for g in events:
                if g is f or g.own is not None or not g.shares(f) or g.drop != d or not f.start < g.start < f.out:
                    continue
                t = math.floor((arrive_at(g, settings, travel) - travel(f.loc, g.loc) - settings.tight_slack) / 5) * 5
                if f.start < t < f.out:
                    cands.append((f"Leave {f.title} at {fmt(t)}", Change(f.id, "leave_by", t), d))

    base_soft = {x.key for x in base.soft}
    key = issue.key
    good: list[Suggestion] = []
    for label, change, who in cands:
        p = plan_all(apply_change(events, change, drivers), busy, travel, settings, drivers, homes, trips, spans)
        if key in {x.key for x in p.hard} or len(p.hard) >= len(base.hard):
            continue
        if label is None:
            kids = along_kids[change]
            # Only offer it when the kids really do ride along on someone else's trip.
            if not any(g.type == "drive" and any(k in g.kids[1:] for k in kids) for g in p[who].segments):
                continue
            label = f"Take {kid_names(kids, labels)} along"
        extra = [x for x in p.soft if x.key not in base_soft]
        delta = p[who].drive - base[who].drive
        if extra:
            note = issue_text(extra[0], labels).note or ""
        elif delta > 0 and p[who].trips > base[who].trips:
            # A new trip from home and back. The label already names who drives.
            note = f"+{driving_text(delta)} round trip"
        elif delta > 0:
            note = f"+{driving_text(delta)} of driving"
        elif delta < 0:
            note = f"{driving_text(-delta)} less driving"
        else:
            note = "No new problems"
        good.append(Suggestion(label, change, who, note, p.score))
    good.sort(key=lambda c: c.score)
    return good[:limit]
