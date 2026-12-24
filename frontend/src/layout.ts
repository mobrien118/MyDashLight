// Lays out a week of plans as the ride board: a column per kid, then one per driver.
//
// Two ways to read it. Timeline keeps true spacing within each day. Compact has no time scale:
// everything sits in start order, each card saying its own time, and a column only skips down
// to stay in order with the others. Pure module: plain data in, boxes with positions and text out. The board element
// only draws them.

import { DRIVER_DOT, DRIVER_RGB, kidColor, type KidColor } from "./colors.ts";
import {
  clock,
  clockAmPm,
  dayLabel,
  daysBetween,
  duration,
  hourLabel,
  shortDay,
} from "./format.ts";
import { copyFlag, copyOf, feedName, offerText, outsideCards, outsideChips } from "./outside.ts";
import type {
  BusyBlock,
  CardLine,
  CardLines,
  KidItem,
  Plan,
  PlanDay,
  PlanEvent,
  Segment,
  UnplacedEvent,
} from "./types.ts";

export type Mode = "timeline" | "compact";

/** Pixels per minute in Timeline. */
export const PPM = 3;
export const DAY_HEAD = 36;
const PAD = 12;
const GAP = 8;
/** A car box is joined to what comes next in the kid's column when that starts within this many minutes. */
const JOIN_MINUTES = 30;
/** How far an add-on runs behind the piece in front of it, so its rounded corners show behind. */
const LINK_TUCK = 16;
/** The stacking layer of an activity card; the add-ons around it sit below this. */
const MAIN_LAYER = 100;
/** Left gutter for the hour labels. */
export const GUTTER = 60;
/** Timeline folds away a stretch of a day at least this long where nothing starts or ends. */
export const FOLD_MIN = 120;
/** The height of a folded stretch: a torn strip saying how much time it hides. */
export const FOLD_H = 44;
/** How much of something's start and end stays in view, so its labels and edges still read. */
const HOLD_BEFORE = 20;
const HOLD_START = 45;
const HOLD_END = 30;
const HOLD_AFTER = 20;
const KID_GAP = 10;
const SEP = 30;
const DRIVER_GAP = 10;
const MIN_KID = 150;
const MIN_DRIVER = 150;
/** A parent's column next to a kid's. The same width: a kid's column holds as much. */
const DRIVER_SHARE = 1;

export interface Target {
  day: string;
  event: string;
  /** The column it was opened from, when the event is in several: whose card it is. */
  who?: string;
}

export interface Column {
  id: string;
  kind: "kid" | "driver";
  x: number;
  w: number;
  name: string;
  dot: string;
  /** "18,135,122", for tinting the column. */
  rgb: string;
  sub: string;
  subWarn: boolean;
}

interface Box {
  key: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CardBox extends Box {
  target: Target;
  event: PlanEvent;
  color: KidColor;
  kidName: string;
  /** The title without the kid's name in front: "Tap", not "Ava Tap", in Ava's column. */
  title: string;
  clash: boolean;
  /** The driver stays: the card is striped. */
  stayed: boolean;
  /** Not attending: it stays on the board, faded and struck through. */
  skipped: boolean;
  time: string;
  drop: CardLine | null;
  pick: CardLine | null;
  showDrop: boolean;
  showPick: boolean;
  /** Lines wrap (Compact) instead of being cut off. */
  wrap: boolean;
  /** Compact: the drop line goes on the end of the time line ("4:00–5:00 · No ride needed"). */
  inline?: boolean;
  /** Under way at the top of today: it started before the time shown, which is over. */
  cut?: boolean;
  /** An added event its outside calendar changed, said under the rest. */
  flag?: CardLine | null;
  /** An outside calendar's event not added yet: dashed, grey, no rides. */
  outside?: boolean;
  aria: string;
  layer?: number;
}

export interface RideBox extends Box {
  target: Target | null;
  l1: string;
  l2: string;
  show2: boolean;
  /** How many lines of l2 fit in the box. */
  lines2: number;
  dashed: boolean;
  clash: boolean;
  aria: string;
  /** Stacking within its kid's column: higher is drawn in front. Add-ons sit behind their event. */
  layer?: number;
  /** Pixels at the top or bottom tucked behind the piece it's built onto. */
  tuckTop?: number;
  tuckBottom?: number;
}

export interface BandBox extends Box {
  color: KidColor;
}

export interface TripStop {
  text: string;
  warn: boolean;
  /** The event this stop is about, when it isn't the one the whole trip opens. */
  target?: Target | null;
}

export interface TripBox extends Box {
  target: Target | null;
  l1: string;
  l2: string;
  show2: boolean;
  l3: string;
  show3: boolean;
  stops: TripStop[] | null;
  kids: string[];
  bad: boolean;
  aria: string;
}

export interface StayBox extends Box {
  target: Target | null;
  /** Under way at the top of today, as on a card. */
  cut?: boolean;
  color: KidColor;
  l1: string;
  l2: string;
}

export interface BusyBox extends Box {
  label: string;
  labelY: number;
}

/** The time an errand can be done in, drawn faintly behind the driver's trips. */
export interface WindowBox extends Box {
  label: string;
}

export interface PrepBox extends Box {
  color: KidColor;
  label: string;
  layer?: number;
}

/** The time between a car box and its event, built on like the arrive-by strip: no label. */
export interface LinkBox extends Box {
  color: KidColor;
  layer?: number;
}

export interface Mark {
  key: string;
  x: number;
  y: number;
  text: string;
  /** Anchored at its right edge. */
  right: boolean;
}

/** A folded stretch in Timeline: the time between ``from`` and ``to`` drawn as a short torn strip. */
export interface Fold {
  key: string;
  y: number;
  h: number;
  from: number;
  to: number;
  /** "4 hrs", "2½ hrs". */
  label: string;
}

export interface DayHead {
  date: string;
  y: number;
  /** "Tuesday, November 3". */
  label: string;
  /** "Today", "Tomorrow" or "". */
  tag: string;
  sub: string;
  warn: boolean;
  /** The whole heading's height: the date line, then the all-day row glued under it. */
  h: number;
  /** The all-day row: all-day events, and timed ones for nobody. Floats with the date line. */
  allDay: AllDayChip[];
  /** How many of ``allDay`` fit on the date line itself; the rest wrap onto lines under it. */
  inline: number;
}

/** The heading's height for the day at ``t`` minutes into the week. */
export function headAt(board: Board, t: number): number {
  return board.dayHeads[Math.max(0, Math.floor(t / 1440))]?.h ?? DAY_HEAD;
}

/** One piece of the thin row across the top of a day: an all-day event, or a timed one for nobody. */
export interface AllDayChip {
  key: string;
  title: string;
  /** "Day 2 of 4", or what's wrong with an event for nobody. */
  note: string;
  /** The colour of the first person its title names, or null for nobody's. */
  color: KidColor | null;
  cancelled: boolean;
  /** A timed event whose title doesn't say who it's for. */
  warn: boolean;
  /** For such an event, its id: tapping the chip picks who it's for. */
  pick: string | null;
  /** For a hotel stay, its id: tapping the chip picks who's staying. */
  stay: string | null;
  /** For an all-day event that could be a stay, its id: tapping it picks who's staying there. */
  canStay: string | null;
  /** What people wrote in its notes, shown on hover or a held finger: "" for none. */
  notes: string;
  /** An outside calendar's event not added yet: tapping it offers to add it. */
  outside?: { feed: string; key: string } | null;
}

export interface AllDayRow {
  key: string;
  /** The height of the chips' lines under the date line, without the space under them: 0 when
   * they all fit on the date line. */
  h: number;
  chips: AllDayChip[];
  /** How many chips, from the start, sit on the date line. */
  inline: number;
}

/**
 * About how wide a day's date line is before any chips: the date, the Today or Tomorrow tag,
 * the count, and the gaps after each. It errs wide, so a chip that's put on the line fits.
 */
export function headWidth(label: string, tag: string, sub: string): number {
  const date =
    4 + 6 + 10.2 * label.length + (tag ? 12 + 18 + 8 * tag.length : 0) + 8;
  return date + 12 + 6.8 * sub.length + 12 + 4;
}

export const ALL_DAY_LINE = 26;
/** Between wrapped lines of chips, and under the last line. */
export const ALL_DAY_GAP = 4;

export interface Board {
  mode: Mode;
  width: number;
  height: number;
  columns: Column[];
  /** Between the kids' columns and the drivers'. */
  sepX: number;
  dayHeads: DayHead[];
  /** Each day's all-day row, under its heading. Days with nothing all day have none. */
  empties: { key: string; y: number; text: string }[];
  grid: { key: string; y: number; strong: boolean }[];
  hours: { key: string; y: number; label: string }[];
  /** Timeline's folded stretches: long quiet parts of a day, drawn short. */
  folds: Fold[];
  cards: CardBox[];
  rides: RideBox[];
  bands: BandBox[];
  trips: TripBox[];
  stays: StayBox[];
  busy: BusyBox[];
  windows: WindowBox[];
  links: LinkBox[];
  preps: PrepBox[];
  overlaps: Box[];
  marks: Mark[];
  now: { y: number; label: string } | null;
  /** Maps between absolute time (day index * 1440 + minutes) and y, for keeping the place on a mode switch. */
  anchors: { t: number; y: number }[];
}

export interface Today {
  date: string;
  minutes: number;
}

/** The narrowest the board gets before it scrolls sideways. */
export function minWidth(kids: number, drivers: number): number {
  const unit = Math.max(MIN_KID, MIN_DRIVER / DRIVER_SHARE);
  return Math.ceil(
    GUTTER +
      Math.max(0, kids - 1) * KID_GAP +
      SEP +
      Math.max(0, drivers - 1) * DRIVER_GAP +
      unit * (kids + DRIVER_SHARE * drivers),
  );
}

export function kidIds(plan: Plan): string[] {
  if (plan.people) return plan.people.kids.map((k) => k.id);
  return plan.days.length ? Object.keys(plan.days[0]!.kids) : [];
}

export function driverIds(plan: Plan): string[] {
  if (plan.people) return plan.people.drivers.map((d) => d.id);
  return plan.days.length ? Object.keys(plan.days[0]!.drivers) : [];
}

/**
 * Who an event is still for once its owner here isn't going (Marty, 2026-11-20: one kid wasn't
 * going to a family dinner, and "isn't going" called the whole dinner off). The others on
 * it, or null when nobody else is going without them: their "isn't going" is the whole event's.
 * A kid's event goes on without them only when another kid is still going, since the parents
 * named on it are going with the kids.
 */
export function goingWithout(plan: Plan, e: PlanEvent, me: string): string[] | null {
  const people = plan.who?.[e.event_id]?.people ?? [];
  if (!people.includes(me)) return null;
  const rest = people.filter((p) => p !== me);
  const kids = kidIds(plan);
  return rest.length && (e.own != null || rest.some((p) => kids.includes(p)))
    ? rest
    : null;
}

export function kidColors(plan: Plan): Map<string, KidColor> {
  return new Map(kidIds(plan).map((k, i) => [k, kidColor(i)]));
}

export function kidName(plan: Plan, kid: string): string {
  const p = plan.people?.kids.find((k) => k.id === kid);
  if (p) return p.name;
  for (const d of plan.days) if (d.kids[kid]) return d.kids[kid]!.name;
  return kid;
}

export function driverName(plan: Plan, driver: string): string {
  const p = plan.people?.drivers.find((d) => d.id === driver);
  if (p) return p.name;
  for (const d of plan.days)
    if (d.drivers[driver]) return d.drivers[driver]!.name;
  return driver;
}

/** A name for any driver value: a routed driver's name, or the carpool name as written. */
export function whoName(plan: Plan, value: string): string {
  if (value === "none") return "Not needed";
  return driverIds(plan).includes(value) ? driverName(plan, value) : value;
}

/** Whose event it is: the kid's name, or the parent's on their own event. */
/** When an event is on this day. Busy time over more than a day says only this day's part. */
/**
 * When the activity itself runs, and when the kid has to be there and is picked up when that's
 * not the same. The calendar's times, moved by the event's Actual start and end lines: a game at
 * 10:30 put in as 10:15 to be there in time runs from 10:30, with "be there" at 10:15
 * (0.32 and later). So a padded game and one with Arrive early look the same.
 */
export function activityTimes(e: PlanEvent): {
  start: number;
  end: number;
  there: number | null;
  leave: number | null;
} {
  const start = Math.min(e.actual_start ?? e.start, e.end);
  const end = Math.max(start, e.actual_end ?? e.end);
  const there = e.arrive_by ?? e.start;
  const leave = e.leave_by ?? e.end;
  return { start, end, there: there !== start ? there : null, leave: leave !== end && leave > start ? leave : null };
}

/** " · arrive 10:15" when the kid has to be there at another time than the start, or nothing. */
export function arriveText(e: PlanEvent): string {
  const there = activityTimes(e).there;
  return there != null ? ` · arrive ${clock(there)}` : "";
}

/** " · leave 1:15" when the kid leaves at another time than the end, or nothing. */
export function leaveText(e: PlanEvent): string {
  const leave = activityTimes(e).leave;
  return leave != null ? ` · leave ${clock(leave)}` : "";
}

export function spanText(e: PlanEvent): string {
  if (e.busy_why === "days") {
    if (e.start <= 0 && e.end >= 1440) return "All day";
    if (e.start <= 0) return `Until ${clock(e.end)}`;
    if (e.end >= 1440) return `From ${clock(e.start)}`;
  }
  const t = activityTimes(e);
  return `${clock(t.start)}–${clock(t.end)}`;
}

/** Whose event it is: the one in the column it was opened from, or everyone it's for. */
export function ownerName(plan: Plan, e: PlanEvent, who?: string): string {
  if (e.own) return driverName(plan, who && who !== e.own ? who : e.own);
  return who ? kidName(plan, who) : andList(e.kids.map((k) => kidName(plan, k)));
}

/** A parent's own event is drawn in the drivers' dark ink, not a kid's color. */
export const OWN_COLOR: KidColor = {
  color: "var(--own)",
  rgb: DRIVER_RGB,
  ink: "var(--own)",
};

/** The color for an event: its kid's (the one in the column it was opened from), or the drivers' ink on a parent's own event. */
export function eventColor(plan: Plan, e: PlanEvent, who?: string): KidColor {
  return e.own ? OWN_COLOR : (kidColors(plan).get(who ?? e.kids[0] ?? "") ?? kidColor(0));
}

/** "Golf with Ben and Robin": everyone going along to a parent's own event. */
function alongNames(plan: Plan, e: PlanEvent): string[] {
  const kids = kidIds(plan);
  return e.along.map((a) =>
    kids.includes(a) ? kidName(plan, a) : driverName(plan, a),
  );
}

/** "Ben and Robin", "Ava, Ben and Robin". */
export function andList(names: string[]): string {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/**
 * Who's on a hotel stay, kept short for a chip: "Robin & Sam", "Robin & the kids", "Everyone".
 * The kids go where their driver goes, so a stay naming just the parents takes them too.
 */
export function stayingNames(plan: Plan, people: string[]): string {
  const kids = kidIds(plan);
  const parents = driverIds(plan).filter((d) => people.includes(d));
  const named = kids.filter((k) => people.includes(k));
  const allKids = kids.length > 1 && named.length === kids.length;
  if (allKids && parents.length === driverIds(plan).length) return "Everyone";
  const names = [
    ...parents.map((d) => driverName(plan, d)),
    ...(allKids ? ["the kids"] : named.map((k) => kidName(plan, k))),
  ];
  return names.length < 2
    ? names.join("")
    : `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`;
}

/** Short names for every place in the plan, by place key. */
export function placeNames(plan: Plan): Map<string, string> {
  const names = new Map<string, string>([["home", "Home"]]);
  for (const d of plan.days)
    for (const e of d.events)
      names.set(e.place, e.short_place || e.place_name || e.place);
  return names;
}

function shortOf(names: Map<string, string>, loc: string | null): string {
  if (!loc) return "";
  return names.get(loc) ?? (loc.split(",")[0]?.trim() || loc);
}

/** "Home → Piano → Soccer (wait)". */
export function routeOf(legs: Segment[], names: Map<string, string>): string[] {
  const places: string[] = [];
  for (const g of legs) {
    if (g.type === "drive") {
      if (!places.length) places.push(shortOf(names, g.from));
      places.push(shortOf(names, g.to));
    } else if (g.type === "wait" || g.type === "stay") {
      if (!places.length) places.push(shortOf(names, g.place));
      if (g.type === "wait" && !places[places.length - 1]!.endsWith("(wait)"))
        places[places.length - 1] += " (wait)";
    }
  }
  return places;
}

interface Packed<T> {
  item: T;
  s: number;
  en: number;
  col: number;
  cols: number;
}

/** Calendar-style packing: overlapping items in one column sit side by side. */
export function pack<T>(
  items: { item: T; s: number; en: number }[],
): Packed<T>[] {
  const sorted = items
    .map((x) => ({ ...x, col: 0, cols: 1 }))
    .sort((a, b) => a.s - b.s || b.en - a.en);
  let cluster: Packed<T>[] = [];
  let colsEnd: number[] = [];
  let clusterEnd = -Infinity;
  const flush = (): void => {
    for (const it of cluster) it.cols = colsEnd.length;
    cluster = [];
    colsEnd = [];
  };
  for (const it of sorted) {
    if (it.s >= clusterEnd) {
      flush();
      clusterEnd = -Infinity;
    }
    let c = colsEnd.findIndex((end) => end <= it.s);
    if (c < 0) {
      c = colsEnd.length;
      colsEnd.push(it.en);
    } else colsEnd[c] = it.en;
    it.col = c;
    cluster.push(it);
    clusterEnd = Math.max(clusterEnd, it.en);
  }
  flush();
  return sorted;
}

function anchorY(anchors: { t: number; y: number }[], t: number): number {
  if (!anchors.length) return 0;
  if (t <= anchors[0]!.t) return anchors[0]!.y;
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i]!;
    const b = anchors[i + 1]!;
    if (t <= b.t)
      return b.t === a.t
        ? a.y
        : Math.round(a.y + ((t - a.t) / (b.t - a.t)) * (b.y - a.y));
  }
  return anchors[anchors.length - 1]!.y;
}

function anchorT(anchors: { t: number; y: number }[], y: number): number {
  if (!anchors.length) return 0;
  if (y <= anchors[0]!.y) return anchors[0]!.t;
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i]!;
    const b = anchors[i + 1]!;
    if (y <= b.y)
      return b.y === a.y ? a.t : a.t + ((y - a.y) / (b.y - a.y)) * (b.t - a.t);
  }
  return anchors[anchors.length - 1]!.t;
}

/** The y of a moment on the board (day index * 1440 + minutes). */
export function yAt(board: Board, t: number): number {
  return anchorY(board.anchors, t);
}

/** The moment at a y on the board. */
export function tAt(board: Board, y: number): number {
  return anchorT(board.anchors, y);
}

export function columnsFor(
  plan: Plan,
  width: number,
): { columns: Column[]; sepX: number; width: number } {
  const kids = kidIds(plan);
  const drivers = driverIds(plan);
  const w = Math.max(width, minWidth(kids.length, drivers.length));
  const avail =
    w -
    GUTTER -
    Math.max(0, kids.length - 1) * KID_GAP -
    SEP -
    Math.max(0, drivers.length - 1) * DRIVER_GAP;
  const unit = avail / (kids.length + DRIVER_SHARE * drivers.length || 1);
  const kidW = Math.floor(unit);
  const driverW = Math.floor(unit * DRIVER_SHARE);

  // The week's totals count what's over too; only "Needs a ride" is about what's still to come.
  // Both are about this week, the plan's first seven days, even while the board shows more.
  const week = thisWeek(plan.whole_week ?? plan.days);
  const inWeek = new Set(week.map((d) => d.date));
  const weekEvents = new Map<string, PlanEvent[]>();
  for (const d of week) {
    for (const e of d.events) {
      for (const who of e.own ? e.along : e.kids) {
        const list = weekEvents.get(who) ?? [];
        // A long event shows on two days: count it once.
        if (
          !list.some(
            (x) => x.event_id === e.event_id && x.calendar_id === e.calendar_id,
          )
        )
          list.push(e);
        weekEvents.set(who, list);
      }
    }
  }
  const colors = kidColors(plan);
  const columns: Column[] = [];
  let x = GUTTER;
  kids.forEach((k, i) => {
    const evs = weekEvents.get(k) ?? [];
    const missing = plan.days.some((d) =>
      inWeek.has(d.date) &&
      d.events.some(
        (e) =>
          e.kids.includes(k) &&
          ((e.sides.includes("drop") && e.drop === "") ||
            (e.sides.includes("pick") && e.pick === "")),
      ),
    );
    columns.push({
      id: k,
      kind: "kid",
      x,
      w: kidW,
      name: kidName(plan, k),
      dot: colors.get(k)!.color,
      rgb: colors.get(k)!.rgb,
      // A missing ride is the one thing worth the room, so it takes the line on its own.
      sub: missing ? "Needs a ride" : `${evs.length} this week`,
      subWarn: missing,
    });
    x += kidW + (i < kids.length - 1 ? KID_GAP : 0);
  });
  const sepX = x + SEP / 2;
  x += SEP;
  drivers.forEach((d, i) => {
    let trips = 0;
    let mins = 0;
    for (const day of week) {
      const dd = day.drivers[d];
      if (!dd) continue;
      trips += dd.outings.length;
      mins += dd.drive ?? 0;
    }
    columns.push({
      id: d,
      kind: "driver",
      x,
      w: driverW,
      name: driverName(plan, d),
      dot: DRIVER_DOT,
      rgb: DRIVER_RGB,
      sub: `${trips} ${trips === 1 ? "trip" : "trips"} this week · ${duration(mins)} driving`,
      subWarn: false,
    });
    x += driverW + (i < drivers.length - 1 ? DRIVER_GAP : 0);
  });
  return { columns, sepX, width: w };
}

/** "Ava Tap" in Ava's column is just "Tap". Leaves the title alone when that's all there is. */
export function shortTitle(title: string, kid: string): string {
  const t = title.trim();
  if (!kid || t.length <= kid.length) return t;
  const head = t.slice(0, kid.length);
  if (head.localeCompare(kid, undefined, { sensitivity: "accent" }) !== 0)
    return t;
  const rest = t.slice(kid.length);
  const m = /^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(rest);
  if (!m) return t;
  const out = rest.slice(m[0].length);
  return out ? out[0]!.toUpperCase() + out.slice(1) : t;
}

/**
 * A busy block's label. A trip away spans days: the middle days are "all day", the first says
 * when it starts, the last when it ends. Otherwise Timeline gives the end ("Work until 4:40",
 * the start is on the clock) and Compact the whole range.
 */
export function busyLabel(
  b: { start: number; end: number; title: string },
  range: boolean,
): string {
  const fromBefore = b.start <= 0;
  const pastMidnight = b.end >= 1440;
  if (fromBefore && pastMidnight) return `${b.title} · all day`;
  if (pastMidnight) return `${b.title} from ${clock(b.start)}`;
  if (fromBefore || !range) return `${b.title} until ${clock(b.end)}`;
  return `${b.title} ${clock(b.start)}–${clock(b.end)}`;
}

/** How many problems a day has: issues to fix plus double-bookings. */
export function problemCount(day: PlanDay): number {
  return (
    day.issues.filter((i) => i.level === "problem").length +
    day.clashes.length +
    (day.unplaced?.length ?? 0)
  );
}

export function dayTag(date: string, today: string): string {
  const n = daysBetween(today, date);
  if (n === 0) return "Today";
  if (n === 1) return "Tomorrow";
  return "";
}

function n(v: number | null | undefined, fallback = 0): number {
  return v == null || !Number.isFinite(v) ? fallback : v;
}

/** Measures a text's width in pixels in a CSS font, or null when it can't. */
export type Measure = (text: string, font: string) => number | null;

let measurer: Measure | null = null;

/**
 * The board's own text measuring, so wrapped text gets exactly the lines it needs on this
 * screen's fonts. Without one (tests, or a browser that can't), widths are guessed per character.
 */
export function useMeasure(m: Measure | null): void {
  measurer = m;
}

const FAMILY =
  'Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif';
/** The fonts of what wraps in Compact, as in the styles. */
export const FONTS = {
  title: `800 14.5px ${FAMILY}`,
  time: `400 12px ${FAMILY}`,
  line: `600 12px ${FAMILY}`,
  stop: `400 12px ${FAMILY}`,
  lead: `700 13px ${FAMILY}`,
} as const;

/** How many lines a text takes when it wraps at spaces, at about `charW` pixels a character. */
function guessRows(text: string, width: number, charW: number): number {
  const per = Math.max(8, Math.floor(width / charW));
  let rows = 1;
  let used = 0;
  for (const word of text.split(/[ \t\n]+/).filter(Boolean)) {
    const len = word.length;
    if (used === 0) used = len;
    else if (used + 1 + len <= per) used += 1 + len;
    else {
      rows++;
      used = len;
    }
    while (used > per) {
      rows++;
      used -= per;
    }
  }
  return rows;
}

/** The same, measured: lines break where the browser breaks them, at spaces, then anywhere in a word too long for a line. */
function measuredRows(
  text: string,
  width: number,
  font: string,
  m: Measure,
): number | null {
  const words = text.split(/[ \t\n]+/).filter(Boolean);
  let rows = 1;
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    const w = m(next, font);
    if (w == null) return null;
    if (w <= width) {
      line = next;
      continue;
    }
    if (line) rows++;
    const ww = m(word, font);
    if (ww == null) return null;
    // A word wider than the line breaks inside it.
    if (ww > width) rows += Math.ceil(ww / width) - 1;
    line = word;
  }
  return rows;
}

/**
 * How many lines a text takes when it wraps. Measured in `font` when the board can measure,
 * else guessed at about `charW` pixels a character.
 */
export function wrapRows(
  text: string,
  width: number,
  charW = 7,
  font?: string,
): number {
  if (font && measurer) {
    // Half a pixel spare: the browser rounds widths its own way.
    const rows = measuredRows(text, width - 0.5, font, measurer);
    if (rows != null) return rows;
  }
  return guessRows(text, width, charW);
}

/** A car box: 3px padding and 1.5px border top and bottom, a 15px first line, 1px gap, 15px lines. */
const RIDE_CHROME = 9 + 15 + 1;
const RIDE_LINE = 15;
const RIDE_MAX_LINES = 3;

/** Lines of route that fit in a car box this tall, so none is cut in half. */
export function rideLines(h: number): number {
  return Math.max(
    0,
    Math.min(RIDE_MAX_LINES, Math.floor((h - RIDE_CHROME) / RIDE_LINE)),
  );
}

/** A Compact "along with" box: one line, on its driver's trip's row. */
const ALONG_H = RIDE_CHROME + 2;
/** How much lower each later start time's row begins, at least: enough to see which is first. */
const ROW_STEP = 5;
/** How far below a row's top its start time sits, to line up with the cards' first line. */
const START_DROP = 6;
/** One line of the start times in the margin: how far apart two of them sit, at least. */
const START_LINE = 14;

/** The time a trip's last stop line says it's home ("6:01  Home", or the hotel's name on a trip), or null. */
function homeAt(lines: string[], home = "Home"): string | null {
  const m = /^(\d+:\d\d)\s+(.+)$/.exec(lines.at(-1) ?? "");
  return m && m[2] === home ? m[1]! : null;
}

/**
 * A Compact trip's stop lines. Home goes up beside the leave time, so it's left off, and so is
 * leaving the last place on the way straight home ("1:30  Leave Piano studio"): the home time
 * already says it.
 */
export function tripStops(o: { lines: string[]; home?: string | null }): string[] {
  const home = o.home ?? "Home";
  if (!homeAt(o.lines, home)) return o.lines;
  const stops = o.lines.slice(0, -1);
  return stops.length > 1 && /^\S+\s+Leave /u.test(stops.at(-1)!) ? stops.slice(0, -1) : stops;
}

/** Place names as a driver's trips say them: home is the hotel while they stay there. */
function namesFor(
  names: Map<string, string>,
  day: PlanDay,
  driver: string,
  at?: number,
): Map<string, string> {
  const dd = day.drivers[driver];
  const away = dd?.home;
  if (!away) return names;
  // The outing under way then says what it calls home: on the drive to the hotel or back, that's
  // still Home (MyDashLight 0.27 and later).
  const o =
    at == null
      ? undefined
      : dd.outings.find(
          (x) => (x.start ?? Infinity) <= at && at < (x.end ?? -Infinity),
        );
  return new Map(names)
    .set(away.place, away.name)
    .set("home", o?.home ?? away.name);
}

const CAR = "🚗";

type RideBit = { who: string; at: string; stays: boolean; extra: string };

/** A card's ride line, read back into its parts, or null when it isn't one we can shorten. */
function rideBit(
  text: string,
  side: "drop" | "pick",
): RideBit | "needed" | null {
  if (text === (side === "drop" ? "No ride there yet" : "No ride home yet"))
    return "needed";
  const bit = (
    at: string,
    who: string,
    extra: string | undefined,
    stays = false,
  ): RideBit => ({
    at,
    who,
    stays,
    extra: extra ? ` ·${extra.slice(1)}` : "",
  });
  let m: RegExpExecArray | null;
  if (side === "drop") {
    if ((m = /^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(text)))
      return bit(m[1]!, m[2]!, m[3]);
    if ((m = /^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(text)))
      return bit(m[2]!, m[1]!, m[3], true);
    if ((m = /^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(text)))
      return bit("", m[1]!, m[2]);
  } else {
    if (
      (m =
        /^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(
          text,
        ))
    )
      return bit(m[1] ?? m[2]!, m[3]!, m[4]);
    if ((m = /^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(text)))
      return bit("", m[1]!, m[2]);
  }
  return null;
}

const TONE_RANK: Record<string, number> = {
  muted: 0,
  normal: 1,
  pending: 2,
  problem: 3,
};

/**
 * A card's ride lines, shortened for Compact into one line: a car, then ↓ for the drop-off and
 * ↑ for the pick-up, each with its time and driver ("🚗 Sam ↓4:25 ↑6:10" when it's the same
 * driver both ways). Two rides still needed are "🚗 No rides yet". Lines that aren't rides stay
 * as they are.
 */
export function compactLines(lines: CardLines): CardLines {
  const { drop, pick } = lines;
  const d = drop ? rideBit(drop.text, "drop") : null;
  const p = pick ? rideBit(pick.text, "pick") : null;
  // Something that isn't a ride line (no ride needed, at home) stays as it is.
  if ((drop && !d) || (pick && !p) || (!d && !p)) return lines;
  const tone = [drop, pick].reduce<CardLine["tone"]>(
    (t, l) =>
      l && (TONE_RANK[l.tone] ?? 1) > (TONE_RANK[t] ?? 1) ? l.tone : t,
    (drop ?? pick)!.tone,
  );
  if (d === "needed" && p === "needed")
    return { drop: { text: `${CAR} No rides yet`, tone }, pick: null };
  if (
    d &&
    p &&
    d !== "needed" &&
    p !== "needed" &&
    d.who === p.who &&
    !d.extra &&
    !p.extra
  ) {
    const who = `${CAR} ${d.who}${d.stays ? " stays" : ""}`;
    if (!d.at && !p.at)
      return { drop: { text: `${who} both ways`, tone }, pick: null };
    // Only one side has a time yet: no bare arrow with nothing after it.
    if (!d.at || !p.at)
      return {
        drop: {
          text: `${who} both ways · ${d.at ? `↓${d.at}` : `↑${p.at}`}`,
          tone,
        },
        pick: null,
      };
    return {
      drop: { text: `${who} ↓${d.at} ↑${p.at}`.trimEnd(), tone },
      pick: null,
    };
  }
  const part = (b: RideBit | "needed", arrow: string): string =>
    b === "needed"
      ? `${arrow} needed`
      : `${arrow}${b.at ? `${b.at} ` : " "}${b.who}${b.stays ? " stays" : ""}${b.extra}`;
  const parts = [d ? part(d, "↓") : null, p ? part(p, "↑") : null].filter(
    Boolean,
  );
  return { drop: { text: `${CAR} ${parts.join(" · ")}`, tone }, pick: null };
}

/** What a card says. */
export interface CardText {
  title: string;
  time: string;
  drop: CardLine | null;
  pick: CardLine | null;
  /** Compact: the drop line is short and not about a ride, so it goes on the end of the time line. */
  inline: boolean;
  /** An added event its outside calendar changed: "Moved by Westside Rec · was 4:30". */
  flag?: CardLine | null;
}

/**
 * Compact: a line that isn't about a ride ("No ride needed", "At home") goes on the end of the
 * time line, " · No ride needed", rather than taking a line of its own.
 */
export function foldsIntoTime(
  lines: CardLines,
  skipped: boolean,
): boolean {
  return !skipped && !!lines.drop && !lines.pick && lines.drop.tone === "muted";
}

/** The card's padding top and bottom in Compact, as in the styles. */
const WRAP_PAD = 5;
/** The note mark's room at the end of the title. */
const NOTE_ROOM = 13;

/**
 * A Compact card's height: everything on it shows, wrapped, and nothing more. The parts add up
 * as the styles draw them: border, padding, an 18px line per title line, then 16px lines with a
 * pixel between them, and 2px before the pick-up line.
 */
export function compactHeight(
  t: CardText,
  w: number,
  opts: { noted?: boolean; clash?: boolean } = {},
): number {
  const border = opts.clash ? 4 : 2;
  const inner = w - border - 13 - 9; // the color stripe's side and the other side's padding
  let h = border + 2 * WRAP_PAD;
  h +=
    wrapRows(t.title, inner - (opts.noted ? NOTE_ROOM : 0), 9, FONTS.title) *
    18;
  const time = t.inline && t.drop ? `${t.time} · ${t.drop.text}` : t.time;
  h += 1 + wrapRows(time, inner, 6.6, t.inline ? FONTS.line : FONTS.time) * 16;
  if (t.drop && !t.inline)
    h += 1 + wrapRows(t.drop.text, inner, 7, FONTS.line) * 16;
  if (t.pick) h += 2 + wrapRows(t.pick.text, inner, 7, FONTS.line) * 16;
  if (t.flag) h += 2 + wrapRows(t.flag.text, inner, 7, FONTS.line) * 16;
  return Math.ceil(h) + 1;
}

/**
 * Compact: a trip's stop said shortly, with the card's arrows. "4:35  Soccer fields, drop off
 * Cleo" is "4:35  Soccer fields ↓ Cleo", a pick-up is ↑, and "Home, get Ben" is "Home ↑ Ben".
 * The arrow is held to the name, so a line never ends on an arrow.
 */
export function terseStop(text: string, home = "Home"): string {
  const fetch = /^(\S+\s+)(.+?), get (.+)$/u.exec(text);
  if (fetch && fetch[2] === home)
    return `${fetch[1]}${home} ↑\u00a0${fetch[3]}`;
  return text
    .replace(/, drop off (.+)$/u, " ↓\u00a0$1")
    .replace(/, pick up (.+)$/u, " ↑\u00a0$1");
}

/**
 * A Compact trip's top line: the leave time, then home's. It breaks only between the two, so a
 * narrow column never cuts off "home 2:04" or the dots for who's in the car.
 */
export function compactLead(lead: string, homeTime: string | null, home = "Home"): string {
  const glue = (t: string): string => t.replace(/ /gu, "\u00a0");
  if (!homeTime) return glue(lead);
  return `${glue(lead)} · ${glue(`${home !== "Home" ? home : "home"} ${homeTime}`)}`;
}

/** A dot for each kid in the car after the top line: 10px, 5px apart. */
const KID_DOT_W = 15;

/**
 * A Compact trip box: 6px padding top and bottom, the top line (16px a line, wrapping beside
 * the kids' dots), then a 16px line per stop line, a pixel apart.
 */
export function compactTripHeight(
  stops: string[],
  boxW: number,
  lead = "",
  dots = 0,
): number {
  const rows = stops.reduce(
    (n, t) => n + wrapRows(t, boxW - 20, 7, FONTS.stop),
    0,
  );
  const leadRows = lead ? wrapRows(lead, boxW - 20 - dots * KID_DOT_W, 7.5, FONTS.lead) : 1;
  return 12 + leadRows * 16 + stops.length + rows * 16 + 1;
}

export function layout(
  plan: Plan,
  mode: Mode,
  width: number,
  today: Today,
): Board {
  const compact = mode === "compact";
  const { columns, sepX, width: w } = columnsFor(plan, width);
  const col = new Map(columns.map((c) => [c.id, c]));
  const kids = kidIds(plan);
  const drivers = driverIds(plan);
  const order = [...kids, ...drivers];
  const colors = kidColors(plan);
  const names = placeNames(plan);
  const nameOfKid = (k: string): string => kidName(plan, k);
  const nameOfDriver = (d: string): string => driverName(plan, d);

  const board: Board = {
    mode,
    width: w,
    height: 0,
    columns,
    sepX,
    dayHeads: [],
    empties: [],
    grid: [],
    hours: [],
    folds: [],
    cards: [],
    rides: [],
    bands: [],
    trips: [],
    stays: [],
    busy: [],
    windows: [],
    links: [],
    preps: [],
    overlaps: [],
    marks: [],
    now: null,
    anchors: [],
  };

  let y = 0;
  plan.days.forEach((day, di) => {
    const base = di * 1440;
    // Outside calendars' events for the kids go in their columns like activities, with no rides.
    const extra = outsideCards(plan, day, kids);
    const full: PlanDay = extra.events.length
      ? {
          ...day,
          events: [...day.events, ...extra.events],
          kids: Object.fromEntries(
            [...new Set([...Object.keys(day.kids), ...Object.keys(extra.items)])].map((k) => [
              k,
              {
                name: day.kids[k]?.name ?? kidName(plan, k),
                items: [...(day.kids[k]?.items ?? []), ...(extra.items[k] ?? [])],
              },
            ]),
          ),
        }
      : day;
    const events = new Map(full.events.map((e) => [e.id, e]));
    const target = (id: string | null | undefined): Target | null =>
      id && events.has(id) ? { day: day.date, event: id } : null;
    const problems = problemCount(day);
    const count = day.events.length;
    const tag = dayTag(day.date, today.date);
    const label = dayLabel(day.date);
    const sub =
      (count
        ? `${count} ${count === 1 ? "activity" : "activities"}${day.done ? " left" : ""}`
        : day.done
          ? "All done for today"
          : "Nothing scheduled") +
      (problems ? ` · ${problems} to sort out` : "");
    // All-day chips go up on the date line while they fit (Marty, 2026-11-17), then wrap under it.
    const strip = allDayRow(
      plan,
      day,
      colors,
      w,
      w - headWidth(label, tag, sub),
    );
    board.dayHeads.push({
      date: day.date,
      y,
      label,
      tag,
      sub,
      warn: problems > 0,
      h: DAY_HEAD + (strip && strip.h ? strip.h + ALL_DAY_GAP + 2 : 0),
      allDay: strip?.chips ?? [],
      inline: strip?.inline ?? 0,
    });
    board.anchors.push({ t: base, y });
    const head = board.dayHeads[board.dayHeads.length - 1]!;
    const top = y + head.h + PAD;

    const outings = drivers.flatMap((d) => day.drivers[d]?.outings ?? []);
    if (!count && !outings.length && !extra.events.length) {
      board.empties.push({
        key: day.date,
        y: top,
        text: day.done ? "Nothing else today" : "Nothing planned",
      });
      y = top + 40;
      board.anchors.push({ t: base + 1439, y });
      return;
    }

    // What a card in one column says: a kid's activity in the column of each kid it's for, a
    // parent's own event in their column, or that event again in the column of each kid who
    // goes along.
    const cardText = (
      e: PlanEvent,
      wrap: boolean,
      colId: string,
    ): CardText & { who: string; mine: boolean } => {
      const mine = !!e.own && colId === e.own;
      const along = !!e.own && colId !== e.own;
      const who = mine ? nameOfDriver(colId) : nameOfKid(colId);
      const own = e.lines[colId] ?? { drop: null, pick: null };
      const ln: CardLines = along
        ? {
            drop: {
              text: `${wrap ? `${CAR} ` : ""}With ${nameOfDriver(e.own!)}`,
              tone: e.attending === false ? "muted" : "normal",
            },
            pick: null,
          }
        : wrap && !e.own && !e.outside
          ? compactLines(own)
          : own;
      const going = mine ? alongNames(plan, e) : [];
      const time =
        (e.takes != null
          ? `${e.takes} min, any time ${clock(e.start)}–${clock(e.end)}`
          : spanText(e) + arriveText(e) + leaveText(e)) + (going.length ? ` · with ${andList(going)}` : "");
      const copy = copyOf(plan, e);
      return {
        who,
        mine,
        title: e.outside ? e.title : shortTitle(e.title, who),
        time,
        drop: ln.drop,
        pick: ln.pick,
        inline: wrap && foldsIntoTime(ln, e.attending === false),
        flag: copy ? copyFlag(copy) : null,
      };
    };
    const cardHeight = (
      e: PlanEvent,
      w: number,
      colId: string,
      clash: boolean,
    ): number =>
      compactHeight(cardText(e, true, colId), w, { noted: !!e.notes, clash });

    const cardFor = (
      e: PlanEvent,
      x: number,
      cy: number,
      cw: number,
      h: number,
      clash: boolean,
      wrap: boolean,
      colId: string,
    ): CardBox => {
      const t = cardText(e, wrap, colId);
      const c = t.mine ? OWN_COLOR : (colors.get(colId) ?? kidColor(0));
      const who = t.who;
      const ln = { drop: t.drop, pick: t.pick };
      return {
        key: `${day.date}|card|${e.id}|${colId}`,
        x,
        y: cy,
        w: cw,
        h,
        target: { day: day.date, event: e.id, who: colId },
        event: e,
        color: c,
        kidName: who,
        clash,
        stayed: !e.own && e.stay && drivers.includes(e.drop),
        skipped: e.attending === false,
        title: t.title,
        time: t.time,
        drop: ln.drop,
        pick: ln.pick,
        showDrop: !!ln.drop && (wrap || h >= 56),
        showPick: !!ln.pick && (wrap || h >= 74),
        wrap,
        inline: t.inline,
        flag: t.flag ?? null,
        outside: !!e.outside,
        aria:
          `${who}, ${e.title} ${e.takes != null ? `any time from ${clock(e.start)} to ${clock(e.end)}` : spanText(e).replace("–", " to ")}. ` +
          (e.attending === false && !ln.drop ? "Not attending. " : "") +
          [ln.drop, ln.pick]
            .filter((l): l is CardLine => !!l)
            .map((l) => l.text)
            .join(". "),
      };
    };

    // Each ride's legs: the driver's segments while the kid is in the car.
    const legsOf = (rideIndex: number): Segment[] => {
      const r = day.rides[rideIndex];
      if (!r) return [];
      const segs = day.drivers[r.driver]?.segments ?? [];
      return segs.filter(
        (g) =>
          g.type !== "home" &&
          g.kids.includes(r.kid) &&
          n(g.start) >= n(r.start) &&
          n(g.end) <= n(r.end),
      );
    };
    const rideTarget = (rideIndex: number): Target | null => {
      const r = day.rides[rideIndex];
      if (!r) return null;
      // The kid's own event, when the ride also serves another kid's on the way.
      const own = r.serves.find((id) => events.get(id)?.kids.includes(r.kid));
      const t = target(own ?? r.serves[0]);
      return t && { ...t, who: r.kid };
    };

    // A busy block that's a ride along to the other parent's own event says whose it is.
    const busyOf = (d: string, b: BusyBlock): BusyBlock => {
      if (b.event) return b;
      const host = day.events.find(
        (e) =>
          e.own && e.own !== d && e.along.includes(d) && e.title === b.title,
      );
      return host
        ? { ...b, title: `${b.title} with ${nameOfDriver(host.own!)}` }
        : b;
    };
    // A parent's own event: a card in their column. An errand sits at the time it was fitted in.
    const ownSpan = (e: PlanEvent): [number, number] => {
      if (e.takes == null) return [e.start, e.end];
      const at = e.planned ?? e.start;
      return [at, at + e.takes];
    };

    const issueMarks = new Map<string, string>();
    for (const x of day.issues) {
      if (x.level !== "problem" || !x.event) continue;
      if (x.kind === "late")
        issueMarks.set(x.event, `${Math.round(n(x.minutes))} min late`);
      if (x.kind === "waiting")
        issueMarks.set(
          `${x.event}|pick`,
          `Waits ${Math.round(n(x.minutes))} min`,
        );
    }

    if (!compact) {
      let lo = Infinity;
      let hi = -Infinity;
      for (const e of full.events) {
        // Something running in from the day before or on past midnight (a sleepover, say) only
        // shows its edge inside the day, so the hours shown don't stretch to midnight for it.
        if (e.start <= 0 && e.end >= 1440) continue;
        if (e.start > 0)
          lo = Math.min(
            lo,
            e.start - 20,
            e.arrive_by != null ? e.arrive_by - 10 : Infinity,
          );
        else lo = Math.min(lo, e.end - 30);
        if (e.end < 1440) hi = Math.max(hi, e.end + 20);
        else hi = Math.max(hi, e.start + 30);
      }
      for (const o of outings) {
        if (o.start != null) lo = Math.min(lo, o.start);
        if (o.end != null) hi = Math.max(hi, o.end);
      }
      // With what's over left off, today starts just before now: whatever is under way runs in
      // from the top, cut off where the time before is over.
      const from = day.from;
      if (from != null && Number.isFinite(lo) && lo < from + 60) lo = from - 15;
      else if (
        day.date === today.date &&
        Number.isFinite(lo) &&
        today.minutes > lo - 60 &&
        today.minutes < hi
      ) {
        lo = Math.min(lo, today.minutes - 15);
      }
      const r0 = Number.isFinite(lo) ? Math.floor((lo - 5) / 30) * 30 : 900;
      const r1 = Math.max(
        Number.isFinite(hi) ? Math.ceil((hi + 5) / 30) * 30 : 960,
        r0 + 60,
      );
      // Still on the board but over before the top (an event whose trip home is still going).
      const above = (end: number | null | undefined): boolean =>
        from != null && n(end) <= r0;
      const cut = (start: number | null | undefined): boolean =>
        from != null && n(start) < r0;
      // Long quiet stretches fold down to a short torn strip, so a day with a gap in the middle
      // doesn't take a screenful of empty rows. Everything else keeps its true spacing.
      const folds = foldsFor(
        heldSpans(
          full,
          drivers,
          ownSpan,
          day.date === today.date ? today.minutes : null,
        ),
        r0,
        r1,
      );
      const Y = (t: number): number =>
        Math.round(
          top + foldedOffset(Math.max(r0, Math.min(r1, t)) - r0, folds, r0),
        );
      board.anchors.push({ t: base + r0, y: Y(r0) });
      for (const f of folds) {
        board.anchors.push(
          { t: base + f.from, y: Y(f.from) },
          { t: base + f.to, y: Y(f.to) },
        );
        board.folds.push({
          key: `${day.date}|fold|${f.from}`,
          y: Y(f.from),
          h: Y(f.to) - Y(f.from),
          from: f.from,
          to: f.to,
          label: foldLabel(f.to - f.from),
        });
      }
      board.anchors.push({ t: base + r1, y: Y(r1) });
      const folded = (t: number, edges: boolean): boolean =>
        folds.some((f) =>
          edges ? t >= f.from && t <= f.to : t > f.from && t < f.to,
        );

      for (const kid of kids) {
        const c = col.get(kid)!;
        const color = colors.get(kid)!;
        const items: { item: KidItem; s: number; en: number }[] = (
          full.kids[kid]?.items ?? []
        )
          .filter((it) => it.start != null && it.end != null && !above(it.end))
          .map((it) => ({ item: it, s: n(it.start), en: n(it.end) }));
        // What's drawn in this column, to join each car box to whatever it's going to.
        type Piece = {
          s: number;
          en: number;
          top: number;
          bottom: number;
          x: number;
          w: number;
          ride?: RideBox;
          band?: BandBox | null;
          prep?: PrepBox;
          card?: CardBox;
        };
        const pieces: Piece[] = [];
        for (const p of pack(items)) {
          const cw = c.w / p.cols;
          const ix = Math.round(c.x + p.col * cw);
          const iw = Math.round(cw - (p.cols > 1 ? 4 : 0));
          const y0 = Y(p.s);
          const it = p.item;
          if (it.type === "act") {
            const e = events.get(it.event ?? "");
            if (!e) continue;
            // The card is the activity itself; time before it to be there is the strip in front.
            const t = activityTimes(e);
            const cs = e.takes != null ? p.s : Math.min(Math.max(p.s, t.start), p.en);
            const ce = e.takes != null ? p.en : Math.max(cs, Math.min(p.en, t.end));
            const cy = Y(cs);
            const h = Math.max(30, Y(ce) - cy);
            const card = cardFor(e, ix, cy, iw, h, it.clash, false, kid);
            card.layer = MAIN_LAYER;
            card.cut = cut(p.s);
            board.cards.push(card);
            const there = t.there ?? cs;
            if (cs - there >= 5 && !card.cut) {
              const py = Y(there);
              const prep: PrepBox = {
                key: `${day.date}|prep|${e.id}`,
                x: ix,
                y: py,
                w: iw,
                h: cy - py + LINK_TUCK,
                color,
                label: `Arrive by ${clock(there)}`,
                layer: MAIN_LAYER - 1,
              };
              board.preps.push(prep);
              pieces.push({
                s: there,
                en: p.en,
                top: py,
                bottom: cy + h,
                x: ix,
                w: iw,
                prep,
                card,
              });
            } else {
              pieces.push({
                s: p.s,
                en: p.en,
                top: cy,
                bottom: cy + h,
                x: ix,
                w: iw,
                card,
              });
            }
            const late = issueMarks.get(e.id);
            if (late)
              board.marks.push({
                key: `${day.date}|late|${e.id}`,
                x: ix + iw - 4,
                y: cy + 4,
                text: late,
                right: true,
              });
            const waits = issueMarks.get(`${e.id}|pick`);
            if (waits)
              board.marks.push({
                key: `${day.date}|wait|${e.id}`,
                x: ix + 4,
                y: cy + h + 2,
                text: waits,
                right: false,
              });
            continue;
          }
          const ride = day.rides[it.ride ?? -1];
          if (!ride) continue;
          const rh = Math.max(22, Y(p.en) - y0);
          const route = routeOf(
            legsOf(ride.index),
            namesFor(names, day, ride.driver, ride.start ?? undefined),
          );
          const who = nameOfDriver(ride.driver);
          const rideBox: RideBox = {
            key: `${day.date}|ride|${ride.index}`,
            x: ix,
            y: y0,
            w: iw,
            h: rh,
            target: rideTarget(ride.index),
            l1: `${ride.own ? "In" : "Along in"} ${who}’s car`,
            l2: route.join(" → "),
            show2: rideLines(rh) > 0,
            lines2: rideLines(rh),
            dashed: !ride.own,
            clash: it.clash,
            aria: `${nameOfKid(kid)} ${ride.own ? "in" : "riding along in"} ${who}’s car, ${clock(n(ride.start))} to ${clock(n(ride.end))}: ${route.join(" to ")}`,
          };
          board.rides.push(rideBox);
          const dc = col.get(ride.driver);
          let band: BandBox | null = null;
          if (dc) {
            band = {
              key: `${day.date}|band|${ride.index}`,
              x: ix + iw,
              y: y0,
              w: Math.max(0, dc.x + 8 - (ix + iw)),
              h: rh,
              color,
            };
            board.bands.push(band);
          }
          pieces.push({
            s: p.s,
            en: p.en,
            top: y0,
            bottom: y0 + rh,
            x: ix,
            w: iw,
            ride: rideBox,
            band,
          });
        }
        // Car boxes are add-ons to the activity they're for, stacked like cards: the drive there
        // (and any ride before it) tucks behind what comes next, the drive home tucks behind the
        // activity, and the time between is an unlabeled block built on the same way, like the
        // arrive-by strip. Each piece keeps its own size; only its tucked edge hides behind.
        const front = (q: Piece): number =>
          q.ride?.layer ?? (q.prep ? MAIN_LAYER - 1 : MAIN_LAYER);
        const link = (
          ride: RideBox,
          y: number,
          h: number,
          layer: number,
        ): void => {
          if (h > LINK_TUCK)
            board.links.push({
              key: `${ride.key}|link`,
              x: ride.x,
              y,
              w: ride.w,
              h,
              color,
              layer,
            });
        };
        // A built-on piece is as wide as what it's built onto; its link to the driver follows its edge.
        // It only ever narrows into its own lane, so it can't spread over a box beside it.
        const fit = (r: Piece, to: Piece): void => {
          if (to.x < r.x || to.x + to.w > r.x + r.w) return;
          r.x = to.x;
          r.w = to.w;
          r.ride!.x = to.x;
          r.ride!.w = to.w;
          if (r.band) {
            const right = r.band.x + r.band.w;
            r.band.x = to.x + to.w;
            r.band.w = Math.max(0, right - r.band.x);
          }
        };
        const going = new Set<Piece>();
        // Latest first, so each piece's own place in its stack is known before what's behind it.
        for (const r of [...pieces].sort((a, b) => b.s - a.s)) {
          const ride = r.ride;
          if (!ride) continue;
          const next = pieces
            .filter(
              (q) =>
                q !== r &&
                q.s >= r.en &&
                q.s - r.en <= JOIN_MINUTES &&
                q.top >= r.bottom,
            )
            .sort((a, b) => a.s - b.s || a.top - b.top)[0];
          if (!next) continue;
          going.add(r);
          fit(r, next);
          const layer = front(next);
          const gap = next.top - r.bottom;
          link(ride, r.bottom, gap + LINK_TUCK, layer - 1);
          ride.layer = layer - (gap > 0 ? 2 : 1);
          ride.h += LINK_TUCK;
          ride.tuckBottom = LINK_TUCK;
        }
        for (const r of [...pieces].sort((a, b) => a.s - b.s)) {
          const ride = r.ride;
          if (!ride || going.has(r)) continue;
          const prev = pieces
            .filter(
              (q) =>
                q !== r &&
                q.en <= r.s &&
                r.s - q.en <= JOIN_MINUTES &&
                q.bottom <= r.top &&
                (q.card || q.ride?.layer != null),
            )
            .sort((a, b) => b.en - a.en || b.bottom - a.bottom)[0];
          if (!prev) continue;
          fit(r, prev);
          const layer = prev.ride?.layer ?? MAIN_LAYER;
          const gap = r.top - prev.bottom;
          link(ride, prev.bottom - LINK_TUCK, gap + LINK_TUCK, layer - 1);
          ride.layer = layer - (gap > 0 ? 2 : 1);
          ride.y -= LINK_TUCK;
          ride.h += LINK_TUCK;
          ride.tuckTop = LINK_TUCK;
        }
      }

      for (const d of drivers) {
        const c = col.get(d)!;
        const dd = day.drivers[d];
        if (!dd) continue;
        // A stay is its own box, so it breaks the trip there.
        type Piece =
          | { type: "trip"; s: number; en: number; legs: Segment[] }
          | { type: "stay"; g: Segment; s: number; en: number };
        const pieces: Piece[] = [];
        let cur: Extract<Piece, { type: "trip" }> | null = null;
        for (const g of dd.segments) {
          if (g.start == null || g.end == null) continue;
          if (g.type === "home") {
            cur = null;
            continue;
          }
          if (g.type === "stay") {
            cur = null;
            pieces.push({ type: "stay", g, s: g.start, en: g.end });
            continue;
          }
          if (cur && cur.en === g.start) {
            cur.en = g.end;
            cur.legs.push(g);
          } else {
            cur = { type: "trip", s: g.start, en: g.end, legs: [g] };
            pieces.push(cur);
          }
        }
        const drawn = new Set<string>();
        const ownCard = (
          e: PlanEvent,
          s: number,
          en: number,
          onTrip: boolean,
        ): void => {
          drawn.add(e.id);
          const y0 = Y(s);
          const card = cardFor(
            e,
            c.x + 8,
            y0,
            c.w - 16,
            Math.max(30, Y(en) - y0),
            false,
            false,
            d,
          );
          card.cut = cut(s);
          // The trip box just above already says when they leave.
          if (onTrip && card.drop?.tone === "normal") {
            card.drop = null;
            card.showDrop = false;
          }
          board.cards.push(card);
        };
        for (const piece of pieces) {
          if (above(piece.en)) continue;
          const y0 = Y(piece.s);
          const h = Math.max(24, Y(piece.en) - y0);
          if (piece.type === "stay") {
            const e = events.get(piece.g.event ?? piece.g.serves ?? "");
            if (e?.own === d) {
              // Their own event: the trip there and back attach to its card.
              ownCard(e, piece.s, piece.en, true);
              continue;
            }
            const color = e ? eventColor(plan, e) : kidColor(0);
            const others = piece.g.kids.map(nameOfKid);
            board.stays.push({
              cut: cut(piece.s),
              key: `${day.date}|stay|${d}|${piece.s}`,
              x: c.x + 8,
              y: y0,
              w: c.w - 16,
              h,
              target: target(e?.id),
              color,
              l1: e ? `At ${e.title} with ${andList(e.kids.map(nameOfKid))}` : "Staying",
              l2:
                `until ${clock(piece.en)}` +
                (others.length ? ` · ${others.join(" and ")} too` : ""),
            });
            continue;
          }
          const first = piece.legs[0]!;
          const last = piece.legs[piece.legs.length - 1]!;
          const kidsIn: string[] = [];
          for (const g of piece.legs)
            for (const k of g.kids) if (!kidsIn.includes(k)) kidsIn.push(k);
          const home = last.type === "drive" && last.to === "home";
          const here = namesFor(names, day, d, piece.s);
          const route = routeOf(piece.legs, here);
          board.trips.push({
            key: `${day.date}|trip|${d}|${piece.s}`,
            x: c.x + 8,
            y: y0,
            w: c.w - 16,
            h,
            target: target(piece.legs.find((g) => g.serves)?.serves),
            l1:
              first.type === "drive" && first.from === "home"
                ? `Leave ${clock(piece.s)}`
                : `From ${shortOf(names, first.from ?? first.place)} ${clock(piece.s)}`,
            l2: route.join(" → "),
            show2: h >= 36,
            l3: home ? `${here.get("home") ?? "Home"} ${clock(piece.en)}` : "",
            show3: home && h >= 62,
            stops: null,
            kids: kidsIn.map((k) => (colors.get(k) ?? kidColor(0)).color),
            bad: piece.legs.some((g) => g.overlaps_busy),
            aria: `${nameOfDriver(d)} drives ${route.join(" to ")}, ${clock(piece.s)} to ${clock(piece.en)}`,
          });
        }
        for (const g of dd.segments) {
          if (!g.overlaps_busy || g.start == null || g.end == null) continue;
          for (const b of dd.busy) {
            const s = Math.max(g.start, b.start);
            const en = Math.min(g.end, b.end);
            if (en <= s || above(en)) continue;
            board.overlaps.push({
              key: `${day.date}|overlap|${d}|${s}`,
              x: c.x + 6,
              y: Y(s) - 2,
              w: c.w - 12,
              h: Math.max(8, Y(en) - Y(s) + 4),
            });
          }
        }
        for (const e of day.events) {
          if (e.own !== d) continue;
          // Not going, or an errand that didn't fit: still on the board, to change it.
          if (!drawn.has(e.id) && !above(ownSpan(e)[1]))
            ownCard(e, ...ownSpan(e), false);
          if (e.takes != null && e.attending !== false && !above(e.end)) {
            const wy = Y(e.start);
            board.windows.push({
              key: `${day.date}|window|${e.id}`,
              x: c.x + 4,
              y: wy,
              w: c.w - 8,
              h: Math.max(24, Y(e.end) - wy),
              label: `${e.title} · any time ${clock(e.start)}–${clock(e.end)}`,
            });
          }
        }
        for (const raw of dd.busy) {
          // A parent's own event is drawn as its trip and card.
          if (raw.event || raw.end <= r0 || raw.start >= r1) continue;
          const b = busyOf(d, raw);
          const y0 = Y(b.start);
          const y1 = Y(b.end);
          board.busy.push({
            key: `${day.date}|busy|${d}|${b.start}`,
            x: c.x + 1,
            y: y0,
            w: c.w - 2,
            h: y1 - y0,
            labelY: 8,
            label: busyLabel(b, false),
          });
        }
      }

      let lastLabel = -Infinity;
      for (let t = r0; t <= r1; t += 30) {
        // A fold's torn edges stand in for the lines there. Its edges are labeled even on the
        // half hour, so the time on each side of it reads.
        if (!folded(t, true))
          board.grid.push({
            key: `${day.date}|grid|${t}`,
            y: Y(t),
            strong: t % 60 === 0,
          });
        const edge = folds.some((f) => f.from === t || f.to === t);
        if (
          (edge || (t % 60 === 0 && !folded(t, false))) &&
          Y(t) - lastLabel >= 22
        ) {
          board.hours.push({
            key: `${day.date}|hour|${t}`,
            y: Y(t) - 8,
            label: t % 60 === 0 ? hourLabel(t) : clockAmPm(t),
          });
          lastLabel = Y(t);
        }
      }
      if (day.date === today.date && today.minutes > r0 && today.minutes < r1) {
        board.now = {
          y: Y(today.minutes),
          label: `Now ${clock(today.minutes)}`,
        };
      }
      y = Y(r1) + PAD;
      return;
    }

    // Compact: no time scale, but it reads in time order. Things that start together share a
    // row, and anything later starts a little lower, in any column. Each card and trip says its
    // own time, so the margin has none. A kid's activity, and a kid riding along, sit level with
    // the driver's trip that takes them.
    type Item =
      | { col: string; s: number; h: number; kind: "act"; item: KidItem }
      | { col: string; s: number; h: number; kind: "along"; item: KidItem }
      | { col: string; s: number; h: number; kind: "busy"; busy: BusyBlock }
      | { col: string; s: number; h: number; kind: "own"; event: PlanEvent }
      | {
          col: string;
          s: number;
          h: number;
          kind: "out";
          out: (typeof outings)[number];
        };
    // When the trip that takes a kid to ``ev`` leaves, if one does before it starts.
    const tripStart = (kid: string, ev: string, start: number): number => {
      const r = day.rides.find(
        (x) => x.kid === kid && x.serves.includes(ev) && n(x.start) <= start,
      );
      const o = r
        ? day.drivers[r.driver]?.outings.find(
            (o) => o.start != null && o.start <= n(r.start) && n(r.start) <= n(o.end, o.start),
          )
        : undefined;
      return Math.min(start, o?.start ?? start);
    };
    const items: Item[] = [];
    for (const kid of kids) {
      const c = col.get(kid)!;
      for (const it of full.kids[kid]?.items ?? []) {
        if (it.start == null) continue;
        if (it.type === "act") {
          const e = events.get(it.event ?? "");
          if (!e) continue;
          items.push({
            col: kid,
            s: tripStart(kid, e.id, it.start),
            h: cardHeight(e, c.w, kid, it.clash),
            kind: "act",
            item: it,
          });
        } else if (!day.rides[it.ride ?? -1]?.own) {
          const along = day.rides[it.ride ?? -1];
          const trip = along
            ? day.drivers[along.driver]?.outings.find(
                (o) =>
                  o.start != null &&
                  o.start <= n(along.start) &&
                  n(along.start) <= n(o.end, o.start),
              )
            : undefined;
          items.push({
            col: kid,
            s: trip?.start ?? it.start,
            h: ALONG_H,
            kind: "along",
            item: it,
          });
        }
      }
    }
    for (const d of drivers) {
      const dd = day.drivers[d];
      if (!dd) continue;
      for (const b of dd.busy)
        if (!b.event)
          items.push({
            col: d,
            s: b.start,
            h: 32,
            kind: "busy",
            busy: busyOf(d, b),
          });
      // A parent's own event shows in their trip's stops. One with no trip (not going, or an
      // errand that didn't fit) gets a card, so it can still be changed.
      const cw = col.get(d)!.w;
      for (const e of day.events) {
        if (
          e.own !== d ||
          (!e.busy_only &&
            e.attending !== false &&
            (e.takes == null || e.planned != null))
        )
          continue;
        items.push({
          col: d,
          s: ownSpan(e)[0],
          h: cardHeight(e, cw - 16, d, false),
          kind: "own",
          event: e,
        });
      }
      for (const o of dd.outings) {
        if (o.start == null) continue;
        // Each stop wraps rather than getting cut off: the box is the column less its margins and padding.
        const lines = tripStops(o).map((t) => terseStop(t, o.home));
        items.push({
          col: d,
          s: o.start,
          h: compactTripHeight(
            [...lines, ...(o.warn ? [o.warn] : [])],
            cw - 16,
            compactLead(o.lead, homeAt(o.lines, o.home), o.home),
            o.kids.length,
          ),
          kind: "out",
          out: o,
        });
      }
    }
    items.sort(
      (a, b) => a.s - b.s || order.indexOf(a.col) - order.indexOf(b.col),
    );
    const bottom = new Map<string, number>();
    // Each start time's row: below the row before, and below whatever is above in its columns.
    // Rows that only follow the one before (nothing above them in their columns pushes them down)
    // are spread down the tallest card of the last row that was pushed: halfway for one, thirds
    // for two, and so on, a step apart at least, so a later start never sits level with an
    // earlier one. Spreading never makes the day taller: where it would, the run spreads only
    // as far as fits (a row that would end past the card it follows ends with it instead).
    type Row = { s: number; pushed: boolean; tall: number };
    const placeRows = (
      spread: Map<number, { anchor: number; at: number }> | null,
    ): { rows: Row[]; tops: Map<number, number>; end: number } => {
      bottom.clear();
      const rows: Row[] = [];
      const tops = new Map<number, number>();
      let prevRow = top - ROW_STEP;
      for (let i = 0; i < items.length; ) {
        let j = i;
        let t = prevRow + ROW_STEP;
        let col = -Infinity;
        for (; j < items.length && items[j]!.s === items[i]!.s; j++) {
          const below = bottom.get(items[j]!.col);
          if (below != null) col = Math.max(col, below + GAP);
        }
        const sp = spread?.get(items[i]!.s);
        if (sp) t = Math.max(t, tops.get(sp.anchor)! + sp.at);
        const pushed = col > t || !rows.length;
        t = Math.max(t, col);
        const used = new Set<string>();
        let tall = 0;
        for (let k = i; k < j; k++) {
          const m = items[k]!;
          // Two things in one column at the same time still stack.
          const iy = used.has(m.col) ? bottom.get(m.col)! + GAP : t;
          used.add(m.col);
          bottom.set(m.col, iy + m.h);
          tall = Math.max(tall, iy + m.h - t);
        }
        rows.push({ s: items[i]!.s, pushed, tall });
        tops.set(items[i]!.s, t);
        prevRow = t;
        i = j;
      }
      return { rows, tops, end: Math.max(top, ...bottom.values()) };
    };
    // First with plain steps, to find the runs; then again, spread.
    const { rows, end } = placeRows(null);
    const spread = new Map<number, { anchor: number; at: number }>();
    for (let a = 0; a < rows.length; ) {
      let b = a + 1;
      while (b < rows.length && !rows[b]!.pushed) b++;
      const k = b - a - 1;
      const run = (share: number): void => {
        for (let q = 1; q <= k; q++)
          spread.set(rows[a + q]!.s, {
            anchor: rows[a]!.s,
            at: Math.max(ROW_STEP * q, (share * rows[a]!.tall * q) / (k + 1)),
          });
      };
      run(1);
      if (k && placeRows(spread).end > end + 0.01) {
        // The most of the spread that keeps the day as it was.
        let lo = 0;
        let hi = 1;
        for (let n = 0; n < 8; n++) {
          const mid = (lo + hi) / 2;
          run(mid);
          if (placeRows(spread).end > end + 0.01) hi = mid;
          else lo = mid;
        }
        run(lo);
      }
      a = b;
    }
    const rowTop = placeRows(spread).tops;
    // Each start time in the margin, level with the first line of its cards. Rows closer than a
    // line of text pile their times up, a line apart and centered on where those rows sit.
    const piles: { s: number[]; want: number; y: number }[] = [];
    for (const [s, t] of [...rowTop].sort((a, b) => a[1] - b[1])) {
      let pile = { s: [s], want: t + START_DROP, y: t + START_DROP };
      for (let prev = piles.at(-1); prev && prev.y + prev.s.length * START_LINE > pile.y; prev = piles.at(-1)) {
        piles.pop();
        const n = prev.s.length;
        const want = (prev.want * n + pile.want * pile.s.length) / (n + pile.s.length);
        pile = { s: [...prev.s, ...pile.s], want, y: 0 };
        pile.y = Math.max(top + START_DROP, want - ((pile.s.length - 1) * START_LINE) / 2);
      }
      piles.push(pile);
    }
    for (const pile of piles)
      pile.s.forEach((s, i) =>
        board.hours.push({ key: `${day.date}|start|${s}`, y: pile.y + i * START_LINE, label: clockAmPm(s) }),
      );
    bottom.clear();
    // What runs to the end of the day (a conference, a trip away), to fill its column below.
    const allDay: { col: string; box: { y: number; h: number } }[] = [];
    const untilNight = (m: Item): boolean =>
      (m.kind === "busy" ? m.busy.end : m.kind === "own" ? ownSpan(m.event)[1] : m.kind === "act" ? (events.get(m.item.event ?? "")?.end ?? 0) : 0) >= 1439;
    items.forEach((m, i) => {
      const below = bottom.get(m.col);
      const iy = Math.max(below != null ? below + GAP : top, rowTop.get(m.s)!);
      bottom.set(m.col, iy + m.h);
      board.anchors.push({ t: base + m.s, y: rowTop.get(m.s)! });
      const c = col.get(m.col)!;
      if (m.kind === "busy") {
        const box: BusyBox = {
          key: `${day.date}|busy|${m.col}|${i}`,
          x: c.x + 1,
          y: iy,
          w: c.w - 2,
          h: m.h,
          labelY: 8,
          label: busyLabel(m.busy, true),
        };
        board.busy.push(box);
        if (untilNight(m)) allDay.push({ col: m.col, box });
      } else if (m.kind === "out") {
        const o = m.out;
        // Home goes up beside the leave time, a line shorter.
        const home = homeAt(o.lines, o.home);
        const stopLines = tripStops(o);
        board.trips.push({
          key: `${day.date}|trip|${m.col}|${i}`,
          x: c.x + 8,
          y: iy,
          w: c.w - 16,
          h: m.h,
          target: target(o.target),
          l1: compactLead(o.lead, home, o.home),
          l2: "",
          show2: false,
          l3: "",
          show3: false,
          stops: [
            // Each stop opens its own event, so every errand on a trip can be seen and changed.
            ...stopLines.map((text, si) => {
              const t = target(o.line_events?.[si]);
              return {
                text: terseStop(text, o.home),
                warn: false,
                ...(t && t.event !== o.target ? { target: t } : {}),
              };
            }),
            ...(o.warn ? [{ text: o.warn, warn: true }] : []),
          ],
          kids: o.kids.map((k) => (colors.get(k) ?? kidColor(0)).color),
          bad: !!o.warn,
          aria: `${nameOfDriver(m.col)}: ${o.lead}. ${o.lines.join(". ")}${o.warn ? `. ${o.warn}` : ""}`,
        });
      } else if (m.kind === "own") {
        const card = cardFor(
          m.event,
          c.x + 8,
          iy,
          c.w - 16,
          m.h,
          false,
          true,
          m.col,
        );
        board.cards.push(card);
        if (untilNight(m)) allDay.push({ col: m.col, box: card });
      } else if (m.kind === "act") {
        const e = events.get(m.item.event ?? "")!;
        const card = cardFor(e, c.x, iy, c.w, m.h, m.item.clash, true, m.col);
        board.cards.push(card);
        if (untilNight(m)) allDay.push({ col: m.col, box: card });
      } else {
        const ride = day.rides[m.item.ride ?? -1]!;
        const route = routeOf(
          legsOf(ride.index),
          namesFor(names, day, ride.driver, ride.start ?? undefined),
        );
        const who = nameOfDriver(ride.driver);
        board.rides.push({
          key: `${day.date}|ride|${ride.index}`,
          x: c.x,
          y: iy,
          w: c.w,
          h: m.h,
          target: rideTarget(ride.index),
          l1: `${CAR} with ${who}`,
          l2: route.join(" → "),
          show2: false,
          lines2: RIDE_MAX_LINES,
          dashed: true,
          clash: m.item.clash,
          aria: `${nameOfKid(m.col)} riding along with ${who}, ${clock(n(ride.start))} to ${clock(n(ride.end))}: ${route.join(" to ")}`,
        });
      }
    });
    let maxB = top;
    for (const b of bottom.values()) maxB = Math.max(maxB, b);
    // The last thing in a column that runs till night fills the rest of the day, without making it taller.
    for (const { col: c, box } of allDay)
      if (bottom.get(c) === box.y + box.h) box.h = Math.max(box.h, maxB - box.y);
    y = maxB + PAD + 6;
    board.anchors.push({ t: base + 1439, y });
  });

  board.height = y;
  return board;
}

/**
 * The parts of a Timeline day that have to stay at true scale: everything drawn, near its start
 * and its end. Something long (a parent's all-day rental, a day at work, a tournament) keeps
 * only its edges, so the time it covers can fold if nothing else happens then. ``now`` keeps
 * the time around it, so the now line never sits in a fold.
 */
export function heldSpans(
  day: PlanDay,
  drivers: string[],
  ownSpan: (e: PlanEvent) => [number, number],
  now: number | null,
): [number, number][] {
  const spans: [number, number][] = [];
  const add = (
    s: number | null | undefined,
    e: number | null | undefined,
  ): void => {
    if (s == null || e == null) return;
    spans.push(
      [s - HOLD_BEFORE, Math.min(e, s + HOLD_START) + HOLD_AFTER],
      [Math.max(s, e - HOLD_END) - HOLD_BEFORE, e + HOLD_AFTER],
    );
  };
  for (const e of day.events) {
    if (e.own) {
      add(...ownSpan(e));
      if (e.takes != null) add(e.start, e.end);
    } else add(e.arrive_by ?? e.start, e.end);
  }
  for (const k of Object.values(day.kids))
    for (const it of k.items ?? []) add(it.start, it.end);
  for (const d of drivers) {
    const dd = day.drivers[d];
    if (!dd) continue;
    for (const g of dd.segments) if (g.type !== "home") add(g.start, g.end);
    for (const o of dd.outings) add(o.start, o.end);
    for (const b of dd.busy) add(b.start, b.end);
  }
  if (now != null) spans.push([now - 30, now + 30]);
  return spans;
}

/**
 * The stretches between ``r0`` and ``r1`` that nothing holds, on the half hour, of at least
 * ``FOLD_MIN`` minutes.
 */
export function foldsFor(
  held: [number, number][],
  r0: number,
  r1: number,
): { from: number; to: number }[] {
  const spans = held
    .map(([s, e]): [number, number] => [Math.max(r0, s), Math.min(r1, e)])
    .filter(([s, e]) => e > s)
    .sort((a, b) => a[0] - b[0]);
  const folds: { from: number; to: number }[] = [];
  let edge = r0;
  const gap = (s: number, e: number): void => {
    const from = Math.ceil(s / 30) * 30;
    const to = Math.floor(e / 30) * 30;
    if (to - from >= FOLD_MIN) folds.push({ from, to });
  };
  // The ends of the day are already trimmed to what's on, so only gaps between held parts fold.
  let started = false;
  for (const [s, e] of spans) {
    if (started && s > edge) gap(edge, s);
    edge = started ? Math.max(edge, e) : e;
    started = true;
  }
  return folds;
}

/** Pixels from the top of a Timeline day for ``m`` minutes after its first row, with folds drawn short. */
function foldedOffset(
  m: number,
  folds: { from: number; to: number }[],
  r0: number,
): number {
  let y = m * PPM;
  const t = r0 + m;
  for (const f of folds) {
    const len = f.to - f.from;
    if (t >= f.to) y -= len * PPM - FOLD_H;
    else if (t > f.from)
      y -= (t - f.from) * PPM - ((t - f.from) / len) * FOLD_H;
  }
  return y;
}

/** "2 hrs", "2½ hrs", "4 hrs": how long a fold hides. */
export function foldLabel(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const half = minutes % 60 >= 30;
  return `${h}${half ? "½" : ""} hrs`;
}

// The "Needs attention" list, across the week.

export type IssueTone = "unassigned" | "problem" | "heads_up";

/** A piece of an attention item's text: plain, or a link that opens an event. */
export type BodyPart = string | { text: string; target: Target };

export interface AttentionItem {
  key: string;
  tone: IssueTone;
  title: string;
  body: string;
  /** The body with links in it. When set, it's drawn instead of `body`. */
  parts?: BodyPart[];
  target: Target | null;
  suggestions: { id: string; label: string; note: string }[];
  /** An event for nobody: tapping the title picks who it's for (`id` in that day's `unplaced`). */
  pick?: { day: string; id: string };
}

const QUARTERS = ["", "¼", "½", "¾"];

/**
 * Driving minutes in the planner's text, the way the board writes them: under an hour to the
 * nearest quarter ("+18¼ min"), an hour or more in hours and whole minutes ("+1 hr 15 min").
 */
export function tidyMinutes(text: string): string {
  return text.replace(/(\d+(?:\.\d+)?)\s*min\b/g, (_m, num: string) => {
    const v = Number(num);
    if (v >= 59.5) return duration(v);
    const q = Math.round(v * 4);
    const whole = Math.floor(q / 4);
    const part = QUARTERS[q % 4]!;
    return `${whole || !part ? whole : ""}${part} min`;
  });
}

/**
 * The plan with every bit of the planner's text run through {@link tidyMinutes}: card lines,
 * trip stops and warnings, and problem and suggestion text. Older planners wrote raw floats
 * such as "15.200000000000003 min".
 */
export function tidyPlan(plan: Plan): Plan {
  const line = (l: CardLine | null): CardLine | null =>
    l ? { ...l, text: tidyMinutes(l.text) } : null;
  return {
    ...plan,
    days: plan.days.map((d) => ({
      ...d,
      events: d.events.map((e) => ({
        ...e,
        lines: Object.fromEntries(
          Object.entries(e.lines).map(([col, l]) => [col, { drop: line(l.drop), pick: line(l.pick) }]),
        ),
      })),
      drivers: Object.fromEntries(
        Object.entries(d.drivers).map(([id, dd]) => [
          id,
          {
            ...dd,
            outings: dd.outings.map((o) => ({
              ...o,
              lines: o.lines.map(tidyMinutes),
              warn: o.warn == null ? o.warn : tidyMinutes(o.warn),
            })),
          },
        ]),
      ),
      issues: d.issues.map((x) => ({
        ...x,
        title: tidyMinutes(x.title),
        body: tidyMinutes(x.body),
        note: x.note == null ? x.note : tidyMinutes(x.note),
        ...(x.suggestions
          ? {
              suggestions: x.suggestions.map((g) => ({
                ...g,
                note: tidyMinutes(g.note),
              })),
            }
          : {}),
      })),
    })),
  };
}

/** The days of a plan's first week: what the column headings and Needs attention count. */
export const WEEK_DAYS = 7;

/** The plan's first {@link WEEK_DAYS} days, from its first day. */
export function thisWeek(days: PlanDay[]): PlanDay[] {
  return days.slice(0, WEEK_DAYS);
}

/** Heads-ups are only worth reading for today and tomorrow. */
const HEADS_UP_DAYS = 2;

/** How far ahead Needs attention looks. Later problems still show on the week's day tiles. */
export const ATTENTION_HOURS = 48;

export interface Attention {
  items: AttentionItem[];
  /** Problems within the window. */
  problems: number;
  /** Rides with no driver within the window. */
  unassigned: number;
  /** Problems later this week, past the window. */
  later: number;
  /** Of those, rides with no driver. */
  laterUnassigned: number;
}

/** What needs fixing from earlier today up to {@link ATTENTION_HOURS} from now. */
export function attention(
  plan: Plan,
  now: Today,
  hours = ATTENTION_HOURS,
): Attention {
  const items: AttentionItem[] = [];
  const drivers = new Set(driverIds(plan));
  const kidNames = kidIds(plan).map((k) => kidName(plan, k));
  const example =
    kidNames.length > 1 ? kidNames.slice(0, 2) : [kidNames[0] ?? "Ava", "Ben"];
  let problems = 0;
  let unassigned = 0;
  let later = 0;
  let laterUnassigned = 0;
  const limit = now.minutes + hours * 60;
  // An outside calendar that adds by itself wanted to add more than it does at once.
  for (const f of plan.outside?.feeds ?? []) {
    if (!f.waiting) continue;
    problems++;
    const first = f.waiting_first;
    items.push({
      key: `outside-waiting|${f.id}`,
      tone: "unassigned",
      title: `${f.name} wants to add ${f.waiting} events`,
      body: `That’s more than it adds at once, so none are on your calendar yet${first ? `. The first is ${first.title}, ${shortDay(first.date)}` : ""}.`,
      target: null,
      suggestions: [
        { id: `outside|add|${f.id}`, label: "Add them", note: `All ${f.waiting} go on your calendar` },
        { id: `outside|notnow|${f.id}`, label: "Not now", note: "Stops asking about these" },
      ],
    });
  }
  for (const day of plan.days) {
    const ahead = daysBetween(now.date, day.date);
    // Problems past this week wait for it: they still show on their days and in the day picker.
    if (ahead >= WEEK_DAYS) break;
    const pre = ahead === 0 ? "" : `${shortDay(day.date)} · `;
    const events = new Map(day.events.map((e) => [e.id, e]));
    const target = (id: string | null | undefined): Target | null =>
      id && events.has(id) ? { day: day.date, event: id } : null;
    // Measured from midnight today, so the rest of today always counts.
    const soon = (
      at: number | null | undefined,
      event?: string | null,
    ): boolean =>
      ahead * 1440 + (at ?? events.get(event ?? "")?.start ?? 0) < limit;
    for (const x of day.issues) {
      if (x.level !== "problem") continue;
      if (!soon(x.at, x.event)) {
        later++;
        if (x.kind === "unassigned") laterUnassigned++;
        continue;
      }
      problems++;
      if (x.kind === "unassigned") unassigned++;
      items.push({
        key: `${day.date}|${x.key}`,
        tone: x.kind === "unassigned" ? "unassigned" : "problem",
        title: pre + x.title,
        body: x.body,
        target: target(x.event),
        suggestions: (x.suggestions ?? []).map((s) => ({
          id: s.id,
          label: s.label,
          note: s.note,
        })),
      });
    }
    day.clashes.forEach((c, i) => {
      if (!soon(c.a.start, c.a.event)) {
        later++;
        return;
      }
      problems++;
      const a = events.get(c.a.event ?? "");
      const name = kidName(plan, c.kid);
      // Each event in the text opens its own details, where it can be marked not attending.
      const link = (text: string, id: string | null | undefined): BodyPart => {
        const t = target(id);
        return t ? { text, target: t } : text;
      };
      let parts: BodyPart[] = [];
      if (c.b.type === "act") {
        const b = events.get(c.b.event ?? "");
        if (a && b) {
          parts = [
            link(a.title, a.id),
            ` ${clock(a.start)}–${clock(a.end)} and `,
            link(b.title, b.id),
            ` ${clock(b.start)}–${clock(b.end)} overlap.`,
          ];
        }
      } else {
        const r = day.rides[c.b.ride ?? -1];
        if (a && r) {
          parts = [
            `${name} is in `,
            link(`${driverName(plan, r.driver)}’s car`, r.serves[0]),
            ` ${clock(n(c.b.start))}–${clock(n(c.b.end))}, during `,
            link(a.title, a.id),
            ".",
          ];
        }
      }
      items.push({
        key: `${day.date}|clash|${i}`,
        tone: "problem",
        title: `${pre}${name} is double-booked`,
        body: parts.map((p) => (typeof p === "string" ? p : p.text)).join(""),
        parts,
        // The headline covers both events, so it opens neither.
        target: null,
        suggestions: [],
      });
    });
    if (ahead >= 0 && ahead < HEADS_UP_DAYS) {
      for (const x of day.issues) {
        if (x.level !== "heads_up" || !soon(x.at, x.event)) continue;
        items.push({
          key: `${day.date}|${x.key}`,
          tone: "heads_up",
          title: pre + x.title,
          body: x.body,
          target: target(x.event),
          suggestions: [],
        });
      }
    }
    for (const u of day.unplaced ?? []) {
      if (!soon(u.at)) {
        later++;
        continue;
      }
      problems++;
      const named = u.people.map((p) =>
        drivers.has(p) ? driverName(plan, p) : kidName(plan, p),
      );
      const where = u.from_notes ? "The For line in its notes" : "Its title";
      items.push({
        key: `${day.date}|unplaced|${u.id}`,
        tone: "problem",
        title: `${pre}${clock(u.at)} ${u.title}: ${unplacedNote(u).toLowerCase()}`,
        body:
          u.reason === "unknown" && u.word
            ? `${where} names “${u.word}”, who isn’t anyone in the family, so ${named.length ? `it’s only in ${andList(named)}’s lane` : "it isn’t on the board"}. Tap to pick who it’s for.`
            : `Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${example[0]} Piano”.`,
        target: null,
        suggestions: [],
        pick: { day: day.date, id: u.id },
      });
    }
    // Events added from an outside calendar that it dropped, or that both sides changed.
    const asked = new Set<string>();
    for (const e of day.events) {
      const copy = copyOf(plan, e);
      if (!copy || (!copy.gone && !copy.offer) || asked.has(e.event_id) || !soon(e.start)) continue;
      asked.add(e.event_id);
      problems++;
      const what = `${ownerName(plan, e)}’s ${e.title}`;
      const id = (choice: string): string => `outside|${choice}|${e.event_id}`;
      if (copy.gone) {
        items.push({
          key: `${day.date}|outside-gone|${e.event_id}`,
          tone: "unassigned",
          title: `${pre}${copy.feed_name} dropped ${what}`,
          body: "It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",
          target: target(e.id),
          suggestions: [
            { id: id("remove"), label: "Remove it from ours", note: "Its rides go too" },
            { id: id("keep"), label: "Keep it", note: "Stops asking" },
          ],
        });
      } else if (copy.offer) {
        const theirs = offerText(copy.offer);
        items.push({
          key: `${day.date}|outside-offer|${e.event_id}`,
          tone: "unassigned",
          title: `${pre}${copy.feed_name} changed ${what}`,
          body: `They have it ${theirs || "somewhere new"}, but yours was changed too, so it was left as you had it.`,
          target: target(e.id),
          suggestions: [
            { id: id("theirs"), label: "Use theirs", note: theirs ? `Moves it to ${theirs}` : "Takes their change" },
            { id: id("ours"), label: "Keep ours", note: `Stays at ${clock(e.start)}` },
          ],
        });
      }
    }
    for (const e of day.events) {
      if (!e.problems.length || !soon(e.start)) continue;
      items.push({
        key: `${day.date}|notes|${e.id}`,
        tone: "heads_up",
        title: `${pre}Check the notes on ${ownerName(plan, e)}’s ${e.title}`,
        body: `These lines couldn’t be read: ${e.problems.join("; ")}`,
        target: target(e.id),
        suggestions: [],
      });
    }
  }
  return { items, problems, unassigned, later, laterUnassigned };
}

/** What a timed event for nobody needs, in a few words. */
export function unplacedNote(u: UnplacedEvent): string {
  return u.reason === "unknown" && u.word
    ? `Who is “${u.word}”?`
    : "Who is this for?";
}

/**
 * The thin row across the top of a day: its all-day events, for nobody, then any timed events
 * whose titles don't say who they're for. Null when there are none. Chips that don't fit on one
 * line go on the next, so the row's height is worked out from a rough width for each chip.
 */
export function allDayRow(
  plan: Plan,
  day: PlanDay,
  colors: Map<string, KidColor>,
  width: number,
  /** Room left on the date line, in px. */
  first = 0,
): Omit<AllDayRow, "y"> | null {
  const drivers = new Set(driverIds(plan));
  const colorOf = (people: string[]): KidColor | null => {
    const first = people[0];
    if (first == null) return null;
    return drivers.has(first) ? OWN_COLOR : (colors.get(first) ?? null);
  };
  const chips: AllDayChip[] = [
    ...(day.all_day ?? []).map((i) => {
      const days = i.days > 1 ? `Day ${i.day_number} of ${i.days}` : "";
      return {
        key: `${day.date}|allday|${i.id}`,
        // A stay says where and who: "🏨 Westin Chicago", "Robin & Sam · Day 1 of 3".
        title: i.stay ? `🏨 ${i.title}` : i.title,
        note: i.stay
          ? [stayingNames(plan, i.people), days].filter(Boolean).join(" · ")
          : days,
        color: colorOf(i.people),
        cancelled: i.cancelled,
        warn: false,
        pick: null,
        stay: i.stay && !i.cancelled ? i.id : null,
        canStay: !i.stay && i.can_stay ? i.id : null,
        notes: i.notes ?? "",
      };
    }),
    ...(day.unplaced ?? []).map((u) => ({
      key: `${day.date}|unplaced|${u.id}`,
      title: `${clock(u.at)} ${u.title}`,
      note: unplacedNote(u),
      color: null,
      cancelled: false,
      warn: true,
      pick: u.id,
      stay: null,
      canStay: null,
      notes: u.notes ?? "",
    })),
    // Outside calendars' events for nobody's column, or all day: dashed, last.
    ...outsideChips(plan, day, kidIds(plan)).map((o) => ({
      key: `${day.date}|outside|${o.feed}|${o.key}`,
      title: o.all_day ? o.title : `${clock(o.start)} ${o.title}`,
      note: feedName(plan, o.feed),
      color: colorOf(o.people),
      cancelled: false,
      warn: false,
      pick: null,
      stay: null,
      canStay: null,
      notes: "",
      outside: { feed: o.feed, key: o.key },
    })),
  ];
  if (!chips.length) return null;
  const room = Math.max(120, width - GUTTER);
  // About 6 px a character at 12 px (the smaller note less), plus the chip's padding and the gap after it. Lines under
  // the date reckon 7, so they never wrap more than planned; up on the date line a chip that
  // runs a little wide is cut short with an ellipsis instead.
  const size = (c: AllDayChip, px = 7): number =>
    30 +
    px * c.title.length +
    (c.note ? Math.min(px, 5.6) * (c.note.length + 2) : 0) +
    (c.notes ? 16 : 0) +
    (c.stay ? 12 : 0);
  // Up on the date line, in order, while they fit; the first that doesn't starts the lines under it.
  let inline = 0;
  let used = 0;
  while (inline < chips.length && used + size(chips[inline]!, 6.4) <= first)
    used += size(chips[inline++]!, 6.4);
  let lines = 0;
  used = 0;
  for (const c of chips.slice(inline)) {
    const chip = Math.min(room, size(c));
    if (!lines || used + chip > room) {
      lines++;
      used = 0;
    }
    used += chip;
  }
  const h = lines ? lines * ALL_DAY_LINE + (lines - 1) * ALL_DAY_GAP : 0;
  return { key: `${day.date}|allday`, h, chips, inline };
}

// What's coming up next, for the top of the board.

export interface NextUp {
  driver: string;
  name: string;
  date: string;
  /** Days from today: 0 is today. */
  ahead: number;
  start: number;
  /** Minutes from now until it starts; 0 or less once it has. */
  inMinutes: number;
  /** The driver is out on it right now. */
  ongoing: boolean;
  /** "Leave 4:35" or "From Soccer 4:50". */
  lead: string;
  /** The first stop: "4:50 Soccer fields, drop off Cleo". */
  stop: string;
  kids: KidColor[];
  warn: string | null;
  target: Target | null;
  /** The driver's phone says they haven't left, past time to go. */
  late: boolean;
}

/**
 * The trip to show at the top: the next one to leave today, else one under way now, else the first
 * on a later day. Null when there are none left this week.
 */
export function nextUp(plan: Plan, today: Today): NextUp | null {
  const colors = kidColors(plan);
  let best: NextUp | null = null;
  // A driver late to leave comes first. Then leaving later today beats under way now, which
  // beats a later day.
  const rank = (x: NextUp): number => (x.late ? -1 : x.ahead > 0 ? 2 : x.ongoing ? 1 : 0);
  for (const day of plan.days) {
    const ahead = daysBetween(today.date, day.date);
    if (ahead < 0) continue;
    for (const d of driverIds(plan)) {
      for (const o of day.drivers[d]?.outings ?? []) {
        if (o.start == null) continue;
        const start = ahead * 1440 + o.start;
        const end = ahead * 1440 + n(o.end, o.start);
        if (end <= today.minutes) continue;
        const inMinutes = start - today.minutes;
        const x: NextUp = {
          driver: d,
          name: driverName(plan, d),
          date: day.date,
          ahead,
          start: o.start,
          inMinutes,
          ongoing: inMinutes <= 0,
          lead: o.lead,
          stop: (o.lines[0] ?? "").replace(/\s+/g, " ").trim(),
          kids: o.kids.map((k) => colors.get(k) ?? kidColor(0)),
          warn: o.warn,
          late: !!plan.not_left?.some((l) => l.driver === d && l.date === day.date && l.start === o.start),
          target:
            o.target && day.events.some((e) => e.id === o.target)
              ? { day: day.date, event: o.target }
              : null,
        };
        if (
          !best ||
          rank(x) < rank(best) ||
          (rank(x) === rank(best) && x.inMinutes < best.inMinutes)
        )
          best = x;
      }
    }
  }
  return best;
}
