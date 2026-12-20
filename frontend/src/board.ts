// <mydashlight-board>: everyone's week of rides, a column per person.
//
// It draws what layout.ts works out and sends every change to the backend, which saves it in
// the event's notes on Google. It keeps no ride data of its own.

import { LitElement, html, nothing, svg, type PropertyValues, type TemplateResult } from "lit";
import { cache } from "lit/directives/cache.js";
import { repeat } from "lit/directives/repeat.js";
import { BackendError, calendarProblem, DAYS, MAX_DAYS, MORE_DAYS, problemLine, type Backend, type StayDrive } from "./backend.ts";
import { kidColor, type KidColor } from "./colors.ts";
import { ago, clock, clockAmPm, dayLabel, dayWithin, duration, laterText, nowIn, offsetText, shortDay, shortMonthDay } from "./format.ts";
import {
  DAY_HEAD,
  headAt,
  GUTTER,
  OWN_COLOR,
  andList,
  attention,
  eventColor,
  goingWithout,
  ownerName,
  dayTag,
  driverIds,
  driverName,
  kidColors,
  kidIds,
  kidName,
  layout,
  minWidth,
  nextUp,
  problemCount,
  thisWeek,
  WEEK_DAYS,
  spanText,
  arriveText,
  tAt,
  tidyPlan,
  useMeasure,
  whoName,
  yAt,
  type AllDayChip,
  type Attention,
  type Board,
  type DayHead,
  type Mode,
  type NextUp,
  type Target,
  type Today,
} from "./layout.ts";
import {
  NO_DAYS,
  WEEKDAYS,
  choreColumns,
  choreNote,
  parsePoints,
  pointsText,
  weeklyPoints,
  worthNow,
  choresNeedingAttention,
  defaultDays,
  draftFields,
  draftOf,
  draftProblem,
  newDraft,
  ordinal,
  problemText,
  scheduleText,
  weekdaysLabel,
  weekdaysOf,
  whoText,
  type ChoreDraft,
  type ChoreTemplate,
  type Person,
  type Repeats,
  isDone,
  isLeader,
  pointsLog,
  pointsNote,
  type ChoreColumn,
  isSkip,
  isDoable,
  noChoresYet,
  type Chore,
  type Skip,
  type ChoresPayload,
  upForGrabs,
} from "./chores.ts";
import {
  addDays,
  draftKey,
  lunchChip,
  lunchMonths,
  lunchOn,
  menuOn,
  monthCounts,
  monthGrid,
  monthOf,
  monthTitle,
  nextMonth,
  offLabel,
  weekday,
  type KidLunches,
  type Lunch,
  type LunchCell,
  type LunchPayload,
} from "./lunch.ts";
import { pageOptions, type Page } from "./options.ts";
import { withoutPast } from "./past.ts";
import { styles } from "./styles.ts";
import type { OutsideChoice, OutsideItem, Plan, PlanDay, PlanEvent, Scope, Side, UnplacedEvent } from "./types.ts";
import { copyOf, feedName, findOutside } from "./outside.ts";
import { NoteTip } from "./notetip.ts";
import { bestText, leadText, listNames, momentText, monthName, runnersUp, monthSpan, standings, winnerLine, type ChoreRecap } from "./recap.ts";

// Compact wraps text: it's measured in the screen's own fonts, so each box is just tall enough.
// A hidden span rather than a canvas: a canvas can't draw the board's even-width digits.
(() => {
  if (typeof document === "undefined") return;
  let probe: HTMLSpanElement | null = null;
  const widths = new Map<string, number | null>();
  useMeasure((text, font) => {
    const key = `${font}|${text}`;
    let w = widths.get(key);
    if (w !== undefined) return w;
    if (!probe) {
      if (!document.body) return null;
      probe = document.createElement("span");
      probe.setAttribute("aria-hidden", "true");
      probe.style.cssText =
        "position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style";
      document.body.appendChild(probe);
    }
    probe.style.font = font;
    // A font this browser can't read is left unset: say so, and the width is guessed instead.
    if (!probe.style.font) return null;
    probe.style.fontVariantNumeric = "tabular-nums";
    probe.textContent = text;
    w = probe.getBoundingClientRect().width;
    if (widths.size > 20_000) widths.clear();
    widths.set(key, w);
    return w;
  });
})();

/** How often the points leader's name shines, and how long the sweep takes. */
const SHINE_EVERY_MS = 6_000;
const SHINE_MS = 1_800;

// Renamed when Compact became the default, so every screen starts there once, then remembers.
const MODE_KEY = "mydashlight.rides.view";
const THEME_KEY = "mydashlight.theme";
/** Light, dark, or whatever this device (or Home Assistant, in its sidebar) is set to. */
type Theme = "light" | "dark" | "auto";
const THEME_NEXT: Record<Theme, Theme> = { light: "dark", dark: "auto", auto: "light" };
const THEME_NAME: Record<Theme, string> = { light: "Light", dark: "Dark", auto: "Follow this device" };
/** Below this width the side panel becomes a sheet over the board. */
const WIDE = 1100;
/** What the side panel takes from the board: its width, the gap and the page's padding. */
const PANEL_SPACE = 360 + 24 + 56;
/** Below this width the panel slides up from the bottom instead of in from the side. */
const PHONE = 700;
/** On the kitchen screen, go back to now after this long without a touch. */
const IDLE_MS = 3 * 60_000;
/** How long "Show next week" waits for the extra days before giving up. */
const MORE_WAIT_MS = 20_000;
/** Arrive-by and leave-by taps are saved together once they stop. */
const ARRIVE_SAVE_MS = 1200;
/** Holding a time stepper's button repeats it after this long, then this often. */
const HOLD_MS = 450;
const REPEAT_MS = 110;

function localZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

/** "S" for Sam: the first letter of a name, for its round badge. */
const PLUS = svg`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`;
/** A note: the event has notes people wrote, shown on hover or a held finger. */
const NOTE = svg`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`;
const STAR = svg`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`;
const PENCIL = svg`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`;
/** Pictures for a chore; a kitchen screen has no emoji keyboard. */
/** Every emoji, for the chore picture's More button: served with the app, so it works offline. */
const EMOJI_DATA = new URL("emoji.json", import.meta.url).href;
const ICONS = ["🛏️", "🍽️", "🧺", "👕", "🧹", "🧽", "🗑️", "♻️", "🐕", "🐈", "🐟", "🌱", "🪥", "🛁", "🧸", "📚", "🎒", "🎻", "🎹", "🚗", "🥪", "💊"];

/** A lunch bag, for Bring. */
const BAG = svg`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`;
/** A fork and knife, for Buy. */
const TRAY = svg`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`;
/** Arrows out, to make a kid's lunch month fill the tab; arrows in, to go back to everyone. */
const EXPAND = svg`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`;
const COLLAPSE = svg`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`;
const LUNCH_WORD: Record<Lunch, string> = { bring: "Bring", buy: "Buy" };

/** The unit after "Every [2]": "weeks", "day", "months (quarterly)". */
function everyUnit(repeats: Repeats, every: number): string {
  const unit = { daily: "day", weekly: "week", monthly: "month", school: "school day" }[repeats];
  if (every <= 1) return unit;
  return `${unit}s${repeats === "monthly" && every === 3 ? " (quarterly)" : repeats === "monthly" && every === 12 ? " (yearly)" : ""}`;
}

function initial(name: string): string {
  const m = /\p{L}|\p{N}/u.exec(name);
  return m ? m[0].toUpperCase() : "?";
}

/** "Nov 25". */
function shortDate(date: string): string {
  return shortMonthDay(date);
}

/** "Tomorrow", or "Sat" for a day later this week. */
function dayTagOr(date: string, today: string): string {
  const tag = dayTag(date, today);
  return tag || dayLabel(date).split(",")[0]!;
}

/** "Ava’s, Ben’s or Cleo’s". */
function possessives(names: string[]): string {
  const p = names.map((n) => `${n}’s`);
  return p.length < 2 ? (p[0] ?? "") : `${p.slice(0, -1).join(", ")} or ${p[p.length - 1]}`;
}

function readMode(): Mode {
  try {
    const v = localStorage.getItem(MODE_KEY);
    return v === "timeline" ? "timeline" : "compact";
  } catch {
    return "compact";
  }
}

function readTheme(): Theme {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === "dark" || v === "auto" ? v : "light";
  } catch {
    return "light";
  }
}

function saveTheme(t: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, t);
  } catch {
    // Private windows can refuse storage; the choice lasts until the page reloads.
  }
}

function saveMode(m: Mode): void {
  try {
    localStorage.setItem(MODE_KEY, m);
  } catch {
    // Private windows can refuse storage; the board still works.
  }
}

interface Pending {
  key: string;
  value: unknown;
}

/** A day's lunch menu being added or changed. */
interface MenuEdit {
  /** The kid whose day was tapped. */
  kid: string;
  date: string;
  dish: string;
  details: string;
  /** The kids it's saved for: the tapped kid, and others who had the same menu that day. */
  kids: string[];
  /** The day had a menu: it can be removed. */
  had: boolean;
  busy: boolean;
}

/** A kid's or a parent's name, by their id. */
function personName(plan: Plan, id: string): string {
  return driverIds(plan).includes(id) ? driverName(plan, id) : kidName(plan, id);
}

/** Picking who an event is for: one for nobody, or one on the board already. */
interface ForPick {
  day: string;
  /** Its id in the day's `unplaced`, or in the plan's events when `placed`. */
  id: string;
  placed: boolean;
  /** "4:00 Garage floor bid" */
  label: string;
  recurring: boolean;
  /** A name it gives that isn't anyone in the family. */
  word: string | null;
  /** Who it's for comes from a For line in its notes, which can be taken away. */
  fromNotes: boolean;
  /** Who's picked so far: kid ids and driver ids. */
  people: string[];
  scope: Scope;
  busy: boolean;
  /** A hotel stay, from the day's all-day items: who's staying there. */
  stay?: boolean;
  /** A stay with times, so its drive there and back is planned. */
  timed?: boolean;
  /** Who drives there and back: a parent's id, "none", or "" for the first parent picked. */
  driver?: string;
  /** Who's on the stay but not in the car there: they get there on their own. */
  ownWay?: string[];
  /** Who's on the stay but not in the car back home (Marty, 2026-11-18: Reese got there first but rides back with us). */
  ownBack?: string[];
  /** A stay with no address on its event. */
  noAddress?: boolean;
  /** Not a stay yet, but it could be one: saving makes it one. */
  maybe?: boolean;
}

/** An outside calendar's event being added to the family calendar. */
interface OutsideAdd {
  day: string;
  feed: string;
  key: string;
  /** Who it's for: kid ids and driver ids. */
  people: string[];
  /** The name typed for it on the family calendar; null for the one made from who it's for. */
  name: string | null;
  /** Every one from today on with the same title, not just this one. */
  every: boolean;
  /** Minutes early to be there: its Arrive line. Starts at the outside calendar's setting. */
  early: number;
  /** Minutes after its start the activity itself starts: its Actual start line. Starts at the outside calendar's setting. */
  later: number;
  busy: boolean;
}

/** "Ben Soccer": who it's for, then the outside calendar's title, unless that starts with them already. */
function outsideName(plan: Plan, people: string[], title: string): string {
  const names = people.map((p) => personName(plan, p));
  const line = names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`;
  if (!line || title.toLowerCase().startsWith(`${line.toLowerCase()} `)) return title;
  return `${line} ${title}`;
}

/** "Sat Dec 6 · 5:00–5:50", "Sat Dec 6 · all day" or "Sat Dec 6 to Mon Dec 8". */
function outsideWhen(o: OutsideItem): string {
  const first = `${shortDay(o.first)} ${shortMonthDay(o.first)}`;
  if (!o.all_day) return `${first} · ${clock(o.start)}–${clock(o.end)}`;
  return o.last !== o.first ? `${first} to ${shortDay(o.last)} ${shortMonthDay(o.last)}` : `${first} · all day`;
}

/** What to save for a stay's drive: nothing in the notes when it's the first parent with everyone along. */
function stayDrive(plan: Plan, f: ForPick): StayDrive {
  if (f.driver === "none") return { driver: "none", riders: [], backRiders: [] };
  const driver = stayDriver(plan, f);
  const mine = (list: string[] | undefined): string[] => (list ?? []).filter((p) => f.people.includes(p) && p !== driver);
  const own = mine(f.ownWay);
  const back = mine(f.ownBack);
  const first = f.people.find((p) => driverIds(plan).includes(p));
  if (!driver || (driver === first && !own.length && !back.length)) return { driver: "", riders: [], backRiders: [] };
  const car = (out: string[]): string[] => f.people.filter((p) => p !== driver && !out.includes(p));
  return { driver, riders: car(own), backRiders: car(back) };
}

/** Who drives to a stay: the one picked, or else the first parent on it. Null for no drive. */
function stayDriver(plan: Plan, f: ForPick): string | null {
  if (f.driver === "none") return null;
  const parents = driverIds(plan).filter((d) => f.people.includes(d));
  const order = f.people.filter((p) => parents.includes(p));
  if (f.driver && order.includes(f.driver)) return f.driver;
  return order[0] ?? null;
}

/** Nothing on any kid's calendar all week. */
function quietWeek(plan: Plan): boolean {
  return plan.days.every((d) => !d.events.length);
}

export class MyDashLightBoard extends LitElement {
  static override styles = styles;

  static override properties = {
    backend: { attribute: false },
    pinDay: { state: true },
    railShown: { state: true },
    daysWanted: { state: true },
    away: { state: true },
    kiosk: { type: Boolean },
    showMenu: { type: Boolean, attribute: "show-menu" },
    plan: { state: true },
    error: { state: true },
    problemOpen: { state: true },
    mode: { state: true },
    theme: { state: true },
    hostDark: { attribute: false },
    sel: { state: true },
    sheet: { state: true },
    width: { state: true },
    boardWidth: { state: true },
    pending: { state: true },
    toast: { state: true },
    scope: { state: true },
    arriveDraft: { state: true },
    leaveDraft: { state: true },
    startsDraft: { state: true },
    timesOpen: { state: true },
    otherOpen: { state: true },
    stayDraft: { state: true },
    tick: { state: true },
    page: { state: true },
    chores: { state: true },
    choreDraft: { state: true },
    pointsFlash: { state: true },
    manage: { state: true },
    totals: { state: true },
    recapOpen: { state: true },
    choreEdit: { state: true },
    choreBusy: { state: true },
    removeArmed: { state: true },
    whoFor: { state: true },
    whoOthers: { state: true },
    iconMore: { state: true },
    lunch: { state: true },
    lunchDraft: { state: true },
    lunchMonth: { state: true },
    lunchKid: { state: true },
    menuMode: { state: true },
    menuEdit: { state: true },
    forPick: { state: true },
    outsideAdd: { state: true },
    removeAllArmed: { state: true },
  };

  declare backend: Backend | null;
  /** The shared kitchen screen: returns to now when nobody's touching it. */
  declare kiosk: boolean;
  /** Show a button that opens Home Assistant's sidebar (in the HA app on a phone). */
  declare showMenu: boolean;
  declare plan: Plan | null;
  /** The day whose heading is pinned at the top while scrolling. */
  declare pinDay: string | null;
  /** The row of days at the board's edge is out, while scrolling or just after. */
  declare railShown: boolean;
  /** How many days the board asks for: two weeks, or more after "Show next week". */
  declare daysWanted: number;
  /** Scrolled away from today (or from now, in Timeline): "up|Today", "down|Now", or null. */
  declare away: string | null;
  declare error: BackendError | null;
  /** The problem line under the header is open to its full detail. */
  declare problemOpen: boolean;
  declare mode: Mode;
  /** This screen's choice of colors. */
  declare theme: Theme;
  /** Home Assistant's own dark mode, when the board is in its sidebar; what "Follow" follows there. */
  declare hostDark: boolean | undefined;
  private systemDark = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null;
  private shownDark: boolean | null = null;
  declare sel: Target | null;
  declare sheet: boolean;
  declare width: number;
  declare boardWidth: number;
  declare pending: Pending | null;
  declare toast: string | null;
  declare scope: Scope;
  /** An arrive-by time being tapped in, not saved yet. Undefined when there's none. */
  declare arriveDraft: number | null | undefined;
  /** A leave-by time being tapped in, not saved yet. Undefined when there's none. */
  declare leaveDraft: number | null | undefined;
  /** An Actual start time being tapped in, not saved yet. Undefined when there's none. */
  declare startsDraft: number | null | undefined;
  /** Arrive, Leave and Actual start steppers opened from their chips, still at "on time". */
  declare timesOpen: { arrive: boolean; leave: boolean; starts: boolean };
  /** The ride side ("event|drop") whose "Other" driver choices are open. */
  declare otherOpen: string | null;
  /** The event whose "Stays" is picked but has no parent to stay yet. */
  declare stayDraft: string | null;
  declare tick: number;
  /** Rides or chores. */
  declare page: Page;
  /** Undefined until the first read; null when chores can't be read. */
  declare chores: ChoresPayload | null | undefined;
  /** Check-offs tapped but not confirmed yet: chore id to done, or to skipped or excused. */
  declare choreDraft: ReadonlyMap<string, ChoreDraftState>;
  /** A check-off's points, shown as "+N" on its row for a moment once MyDashLight confirms it. */
  declare pointsFlash: ReadonlyMap<string, number>;
  /** The chores page shows the list of chores to change instead of each kid's chores. */
  declare manage: boolean;
  /** The chores page shows the cards flipped over: what each kid's points this week came from. */
  declare totals: boolean;
  /** The monthly chore recap is showing. */
  declare recapOpen: boolean;
  /** The cards turn over until then (ms), when the points view is opened or closed. */
  private flipUntil = 0;
  /** A chore being added or changed in the panel. */
  declare choreEdit: ChoreDraft | null;
  declare choreBusy: boolean;
  /** Remove was tapped once; a second tap removes. */
  declare removeArmed: boolean;
  /** A chore being checked off: the panel asks who did it. */
  declare whoFor: Chore | null;
  /** "Someone else did" was tapped: everyone is listed. */
  declare whoOthers: boolean;
  /** The full emoji picker is open under the chore's picture chips. */
  declare iconMore: boolean;
  /** Undefined until the first read; null when lunches can't be read (or MyDashLight has none). */
  declare lunch: LunchPayload | null | undefined;
  /** Lunch picks tapped but not seen back from Google yet. */
  declare lunchDraft: ReadonlyMap<string, Lunch | null>;
  /** The month the Lunch tab shows, "2026-11"; null for this month. */
  declare lunchMonth: string | null;
  /** The one kid whose month fills the Lunch tab, with each day's whole menu; null for everyone. */
  declare lunchKid: string | null;
  /** The Lunch tab's days open the menu editor instead of switching Buy and Bring. */
  declare menuMode: boolean;
  /** A day's menu being added or changed in the panel. */
  declare menuEdit: MenuEdit | null;
  /** An event for nobody whose people are being picked in the panel. */
  declare forPick: ForPick | null;
  /** An outside calendar's event being added to the family calendar, in the panel. */
  declare outsideAdd: OutsideAdd | null;
  /** The outside calendar whose added events are a second tap from being removed. */
  declare removeAllArmed: string | null;

  private stopWatching: (() => void) | null = null;
  private resize: ResizeObserver | null = null;
  private clockTimer: ReturnType<typeof setInterval> | null = null;
  private shineTimer: ReturnType<typeof setInterval> | null = null;
  private idleTimer: ReturnType<typeof setTimeout> | null = null;
  /** Gives up on more days that haven't come, so "Show next week" can be tapped again. */
  private moreTimer: ReturnType<typeof setTimeout> | null = null;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  /** What the toast's Undo button does, while the toast is up. */
  private toastUndo: (() => void) | null = null;
  private arriveTimer: ReturnType<typeof setTimeout> | null = null;
  private leaveTimer: ReturnType<typeof setTimeout> | null = null;
  private startsTimer: ReturnType<typeof setTimeout> | null = null;
  /** A held time-stepper button: the wait before repeating, then the repeat. */
  private holdTimer: ReturnType<typeof setTimeout> | null = null;
  private holdRepeat: ReturnType<typeof setInterval> | null = null;
  /** Set once a hold has repeated, so the click that ends it isn't one more step. */
  private held = false;
  private railTimer: ReturnType<typeof setTimeout> | null = null;
  /** When a finger, mouse or wheel last moved the board, so a scroll the app makes doesn't bring out the days. */
  private touchedAt = -Infinity;
  /** The pointer is over the row of days, so it stays out. */
  private railHeld = false;
  private drag: { el: HTMLElement; x: number; y: number; top: number; left: number; moved: boolean; id: number } | null = null;
  private eatClick = false;
  /** The bubble with an event's notes, on hover or a held finger. */
  private noteTip: NoteTip | null = null;
  private board: Board | null = null;
  private minuteKey = "";
  /** The board's scroll area, watched for size: it only exists once a plan has loaded. */
  private watchedScroller: HTMLElement | null = null;
  private boardPlan: Plan | null = null;
  private boardKey = "";
  /** Where to scroll after the next render: a moment on the board. */
  private keepAt: number | null = null;
  /** The view this screen's address asks for, if any. */
  private readonly urlView = pageOptions(location.search).view;
  /** The page this screen's address asks for, if any. */
  private readonly urlPage = pageOptions(location.search).page;
  /** `?past=show` keeps what's over on the board. */
  private readonly urlPast = pageOptions(location.search).past;
  /** `?daypicker=off` leaves out the row of days at the board's edge. */
  private readonly urlDayPicker = pageOptions(location.search).daypicker;
  private shownFor: { plan: Plan; key: string; shown: Plan } | null = null;
  /**
   * The rides page draws its first week, then the rest a moment later, once that's on screen. The
   * days after are out of sight below, and drawing them all at once made opening the page slower
   * on the kitchen's Raspberry Pi.
   */
  private firstWeekOnly = true;
  private stopChores: (() => void) | null = null;
  private stopLunch: (() => void) | null = null;
  private scrolledOnce = false;

  constructor() {
    super();
    this.backend = null;
    this.kiosk = false;
    this.showMenu = false;
    this.plan = null;
    this.pinDay = null;
    this.railShown = false;
    this.daysWanted = DAYS;
    this.away = null;
    this.error = null;
    this.problemOpen = false;
    this.mode = this.urlView ?? readMode();
    this.theme = readTheme();
    this.hostDark = undefined;
    this.sel = null;
    this.sheet = false;
    this.width = 1600;
    this.boardWidth = 1160;
    this.pending = null;
    this.toast = null;
    this.scope = "this";
    this.arriveDraft = undefined;
    this.leaveDraft = undefined;
    this.startsDraft = undefined;
    this.timesOpen = { arrive: false, leave: false, starts: false };
    this.tick = 0;
    this.page = this.urlPage ?? "rides";
    this.chores = undefined;
    this.choreDraft = new Map();
    this.pointsFlash = new Map();
    this.manage = false;
    this.totals = false;
    this.recapOpen = false;
    this.choreEdit = null;
    this.choreBusy = false;
    this.iconMore = false;
    this.removeArmed = false;
    this.whoFor = null;
    this.whoOthers = false;
    this.lunch = undefined;
    this.lunchDraft = new Map();
    this.lunchMonth = null;
    this.lunchKid = null;
    this.menuMode = false;
    this.menuEdit = null;
    this.forPick = null;
    this.outsideAdd = null;
    this.removeAllArmed = null;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // The clock on screen changes on the minute; check often, draw only then.
    this.clockTimer = setInterval(() => {
      const t = this.today();
      const key = `${t.date}|${t.minutes}`;
      if (key !== this.minuteKey) {
        this.minuteKey = key;
        this.tick++;
      }
    }, 5_000);
    this.shineTimer = setInterval(() => this.shineLeaders(), SHINE_EVERY_MS);
    this.addEventListener("pointerdown", this.onActivity, { capture: true });
    this.addEventListener("keydown", this.onKey);
    this.noteTip ??= new NoteTip(this, this.renderRoot as ShadowRoot);
    this.noteTip.connect();
    this.watchBackend();
    this.systemDark?.addEventListener("change", this.applyTheme);
    this.applyTheme();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopWatching?.();
    this.stopWatching = null;
    this.stopChores?.();
    this.stopChores = null;
    this.stopLunch?.();
    this.stopLunch = null;
    this.resize?.disconnect();
    this.resize = null;
    for (const t of [this.idleTimer, this.toastTimer, this.arriveTimer, this.leaveTimer, this.startsTimer, this.railTimer, this.moreTimer]) if (t) clearTimeout(t);
    this.stopHold();
    if (this.clockTimer) clearInterval(this.clockTimer);
    if (this.shineTimer) clearInterval(this.shineTimer);
    this.removeEventListener("pointerdown", this.onActivity, { capture: true });
    this.removeEventListener("keydown", this.onKey);
    this.noteTip?.disconnect();
    this.systemDark?.removeEventListener("change", this.applyTheme);
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("backend") && this.isConnected) this.watchBackend();
    if (changed.has("theme") || changed.has("hostDark")) this.applyTheme();
  }

  /**
   * Dark is one attribute on the board: the colors are all CSS variables, and the dark set
   * swaps them, so nothing on the board is drawn again. The kitchen page hears about it too,
   * for its keyboard and its edges.
   */
  private readonly applyTheme = (): void => {
    const dark = this.theme === "dark" || (this.theme === "auto" && (this.hostDark ?? this.systemDark?.matches ?? false));
    this.toggleAttribute("dark", dark);
    if (dark === this.shownDark) return;
    this.shownDark = dark;
    this.dispatchEvent(new CustomEvent("mydashlight-theme", { detail: { dark }, bubbles: true, composed: true }));
  };

  private setTheme(t: Theme): void {
    this.theme = t;
    saveTheme(t);
  }

  /** Sun, moon, or a circle half filled: what the board is set to now. A tap moves on to the next. */
  private renderThemeButton(): TemplateResult {
    const next = THEME_NEXT[this.theme];
    const hint = `Colors: ${THEME_NAME[this.theme]}. Tap for ${THEME_NAME[next].replace(/^F/, "f")}.`;
    const icon =
      this.theme === "light"
        ? svg`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>`
        : this.theme === "dark"
          ? svg`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z"/></svg>`
          : svg`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path fill="currentColor" d="M18.08 5.92A8.6 8.6 0 0 1 5.92 18.08z"/></svg>`;
    return html`<div class="seg theme">
      <button type="button" class="seg-btn" title=${hint} aria-label=${hint} @click=${() => this.setTheme(next)}>${icon}</button>
    </div>`;
  }

  protected override firstUpdated(): void {
    this.resize = new ResizeObserver(() => this.measure());
    this.resize.observe(this);
    this.measure();
  }

  protected override updated(): void {
    this.noteTip?.sync();
    const el = this.scroller;
    if (el !== this.watchedScroller && this.resize) {
      // The columns are laid out for the scroll area's width, so measure it when it appears.
      if (this.watchedScroller) this.resize.unobserve(this.watchedScroller);
      if (el) this.resize.observe(el);
      this.watchedScroller = el;
    }
    if (!el || !this.board) return;
    if (this.firstWeekOnly && this.plan) {
      // The first week is drawn: the rest once the screen has a moment.
      const rest = (): void => {
        this.firstWeekOnly = false;
        this.requestUpdate();
      };
      if (typeof requestIdleCallback === "function") requestIdleCallback(rest, { timeout: 500 });
      else setTimeout(rest, 50);
    }
    if (!this.scrolledOnce && this.plan) {
      this.scrolledOnce = true;
      this.scrollToNow();
      return;
    }
    if (this.keepAt != null) {
      const t = this.keepAt;
      this.keepAt = null;
      this.scrollToTime(t);
    } else this.syncDay();
  }

  private watchBackend(): void {
    this.stopWatching?.();
    this.stopWatching = null;
    this.stopChores?.();
    this.stopChores = null;
    this.stopLunch?.();
    this.stopLunch = null;
    if (!this.backend) return;
    this.stopLunch = this.backend.watchLunch((lunch) => {
      this.lunch = lunch;
      // A pick is confirmed once it comes back that way.
      if (lunch && this.lunchDraft.size) {
        const left = new Map(this.lunchDraft);
        for (const [key, want] of this.lunchDraft) {
          const [kid, date] = key.split("|") as [string, string];
          const k = lunch.kids.find((x) => x.id === kid);
          if (!k || (k.picks[date] ?? null) === want || !lunchOn(k, date)) left.delete(key);
        }
        this.lunchDraft = left;
      }
      if (lunch === null && this.page === "lunch") this.setPage("rides");
    });
    this.stopChores = this.backend.watchChores((chores) => {
      this.chores = chores;
      // A check-off is confirmed once the chore comes back that way.
      if (chores && this.choreDraft.size) {
        const left = new Map(this.choreDraft);
        for (const c of chores.chores) {
          const want = left.get(c.id);
          if (want === undefined || !draftMatches(c, want)) continue;
          left.delete(c.id);
          if (want === true && c.earned) this.flashPoints(c.id, c.earned);
        }
        for (const id of left.keys()) if (!chores.chores.some((c) => c.id === id)) left.delete(id);
        this.choreDraft = left;
      }
    });
    this.stopWatching = this.backend.watch(
      (plan) => {
        this.plan = tidyPlan(plan);
        this.error = null;
        if (this.moreTimer && plan.days.length >= this.daysWanted) {
          clearTimeout(this.moreTimer);
          this.moreTimer = null;
        }
        // The selected event can disappear (moved or deleted in Google).
        if (this.sel && !this.findEvent(this.sel)) this.closeEditor();
      },
      (err) => {
        this.error = err;
      },
    );
  }

  /**
   * The points leader's gold name: one shine sweeps across it. Run from here, not as an endless
   * CSS animation, because Chromium redraws every frame of one, even while it holds still, and
   * that alone kept the kitchen's Raspberry Pi busy.
   */
  private shineLeaders(): void {
    if (document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (const el of this.renderRoot.querySelectorAll<HTMLElement>(".leader .name")) {
      el.animate?.([{ backgroundPosition: "100% 0" }, { backgroundPosition: "0 0" }], { duration: SHINE_MS, easing: "ease-in-out" });
    }
  }

  private measure(): void {
    this.width = this.clientWidth || window.innerWidth;
    const el = this.scroller;
    if (el) this.boardWidth = el.clientWidth;
  }

  private get scroller(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>(".scroller");
  }

  /** Room for the side panel without squeezing the board until it scrolls sideways. */
  private get wide(): boolean {
    if (this.width < WIDE) return false;
    const p = this.plan;
    return !p || this.width - PANEL_SPACE >= minWidth(kidIds(p).length, driverIds(p).length);
  }

  private today(): Today {
    return nowIn(this.plan?.time_zone ?? localZone());
  }

  /** The plan as the board shows it: what's over left off, unless the address says to keep it. */
  private shownPlan(): Plan | null {
    const plan = this.plan;
    if (!plan || this.urlPast === "show") return plan;
    const today = this.today();
    const firstWeek = this.firstWeekOnly && plan.days.length > WEEK_DAYS;
    const key = `${today.date}|${today.minutes}|${firstWeek}`;
    if (this.shownFor?.plan !== plan || this.shownFor.key !== key) {
      const shown = withoutPast(plan, today);
      this.shownFor = { plan, key, shown: firstWeek ? { ...shown, days: thisWeek(shown.days) } : shown };
    }
    return this.shownFor.shown;
  }

  private currentBoard(): Board | null {
    const plan = this.shownPlan();
    if (!plan) return null;
    const today = this.today();
    const key = `${this.mode}|${this.boardWidth}|${today.date}|${today.minutes}`;
    if (this.board == null || plan !== this.boardPlan || key !== this.boardKey) {
      const old = this.board;
      const oldPlan = this.boardPlan;
      this.board = layout(plan, this.mode, this.boardWidth, today);
      this.boardPlan = plan;
      this.boardKey = key;
      if (old && oldPlan) this.keepPlace(old, oldPlan, plan);
    }
    return this.board;
  }

  /**
   * Keeps the same moment on screen when the board is drawn again: something over dropping off
   * above it, or a new plan coming in, would otherwise move everything under the viewer's eyes.
   */
  private keepPlace(old: Board, oldPlan: Plan, plan: Plan): void {
    const el = this.scroller;
    if (!el || !this.scrolledOnce || this.keepAt != null || old.mode !== this.mode || el.scrollTop <= 0) return;
    const pinned = old.dayHeads.find((h) => h.date === this.pinDay)?.h ?? DAY_HEAD;
    const t = tAt(old, el.scrollTop + pinned + 4);
    const date = oldPlan.days[Math.floor(t / 1440)]?.date;
    const i = date ? plan.days.findIndex((d) => d.date === date) : -1;
    if (i >= 0) this.keepAt = i * 1440 + (t - Math.floor(t / 1440) * 1440);
  }

  // Scrolling

  private dayIndexOf(date: string): number {
    return this.boardPlan ? this.boardPlan.days.findIndex((d) => d.date === date) : -1;
  }

  /**
   * Scrolls a moment to just under the pinned day heading. Given its day, it never stops above
   * that day's heading, or the day before would stay pinned at the top. That happens when
   * jumping to a day's start, and when the day before runs past midnight.
   */
  private scrollToTime(t: number, date?: string, smooth = false): void {
    const el = this.scroller;
    if (!el || !this.board) return;
    const top = this.topFor(t, date);
    // Left alone when it's already there, so a redraw doesn't stop a scroll that's under way.
    if (Math.abs(el.scrollTop - top) >= 2) {
      if (smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches) el.scrollTo({ top, behavior: "smooth" });
      else el.scrollTop = top;
    }
    this.syncDay();
  }

  /** Where the board scrolls to for a moment, given its day (see scrollToTime). */
  private topFor(t: number, date?: string): number {
    const b = this.board!;
    const head = b.dayHeads.find((h) => h.date === date)?.y ?? 0;
    return Math.max(head, yAt(b, t) - headAt(b, t) - 4);
  }

  /** Now on the board: today's start, or just before now in Timeline. */
  private nowSpot(): { t: number; date: string | undefined } | null {
    const plan = this.boardPlan;
    if (!plan) return null;
    const today = this.today();
    const i = Math.max(0, this.dayIndexOf(today.date));
    return {
      t: i * 1440 + (this.mode === "timeline" && i === this.dayIndexOf(today.date) ? today.minutes - 45 : 0),
      date: plan.days[i]?.date,
    };
  }

  private scrollToNow(smooth = false): void {
    const spot = this.nowSpot();
    if (spot) this.scrollToTime(spot.t, spot.date, smooth);
  }

  /** Jumps to a day: to now if it's today, else to its first activity or trip. */
  private goToDay(date: string, smooth = false): void {
    const plan = this.boardPlan;
    if (!plan) return;
    const today = this.today();
    if (date === today.date) {
      this.scrollToNow(smooth);
      return;
    }
    const i = this.dayIndexOf(date);
    const day = plan.days[i];
    if (!day) return;
    let first = Infinity;
    if (this.mode === "timeline") {
      for (const e of day.events) first = Math.min(first, e.arrive_by ?? e.start);
      for (const d of Object.values(day.drivers)) for (const o of d.outings) if (o.start != null) first = Math.min(first, o.start);
    }
    this.scrollToTime(i * 1440 + (Number.isFinite(first) ? Math.max(0, first - 30) : 0), date, smooth);
  }

  private syncDay(): void {
    const el = this.scroller;
    if (!el || !this.board || !this.board.dayHeads.length) return;
    const top = el.scrollTop;
    let cur = this.board.dayHeads[0]!;
    for (const h of this.board.dayHeads) if (h.y <= top + 1) cur = h;
    // The pinned heading redraws only when the day changes, not on every scroll.
    if (this.pinDay !== cur.date) this.pinDay = cur.date;
    // The next day's heading pushes the pinned one up and out, rather than sliding in under it.
    const next = this.board.dayHeads[this.board.dayHeads.indexOf(cur) + 1];
    const push = next ? Math.min(0, next.y - top - cur.h) : 0;
    // Set on the pinned heading alone, and only when it moves: set on the scroller, every scroll
    // made the browser restyle the whole board, which is what made scrolling crawl on the Pi.
    const pin = this.renderRoot.querySelector<HTMLElement>(".pinned");
    const shift = `${push}px`;
    if (pin && pin.style.getPropertyValue("--pin-push") !== shift) pin.style.setProperty("--pin-push", shift);
    // The way back to today shows once it's scrolled away: off today, or in Timeline, well off now.
    let away: string | null = null;
    const spot = this.nowSpot();
    const today = this.today().date;
    if (spot) {
      const off = top - Math.min(this.topFor(spot.t, spot.date), el.scrollHeight - el.clientHeight);
      const dir = off > 0 ? "up" : "down";
      if (this.board.dayHeads.some((h) => h.date === today) && cur.date !== today) away = `${dir}|Today`;
      else if (this.mode === "timeline" && Math.abs(off) > el.clientHeight * 0.6) away = `${dir}|${cur.date === today ? "Now" : "Today"}`;
    }
    if (this.away !== away) this.away = away;
  }

  /** The board scrolled: keep the pinned day in step, and bring out the row of days if someone scrolled it. */
  private onScroll = (): void => {
    this.noteTip?.hide();
    this.syncDay();
    if (this.railShown || performance.now() - this.touchedAt < 800) this.showRail();
  };

  /** A finger, the mouse or the wheel is on the board. */
  private onTouched = (): void => {
    this.touchedAt = performance.now();
  };

  /** The same, as a passive listener, so it never holds up scrolling. */
  private readonly touchListener = { handleEvent: this.onTouched, passive: true };

  /** Brings out the row of days at the board's edge, and puts it away a moment after the last scroll. */
  private showRail(ms = 2500): void {
    if (this.urlDayPicker === false) return;
    if (!this.railShown) this.railShown = true;
    if (this.railTimer) clearTimeout(this.railTimer);
    this.railTimer = setTimeout(() => {
      this.railTimer = null;
      if (this.railHeld) this.showRail(ms);
      else this.railShown = false;
    }, ms);
  }

  /** A day's heading was tapped: go to that day, and bring out the others to pick from. */
  private tapHead(date: string): void {
    this.goToDay(date, true);
    this.showRail(4000);
  }

  private setPage(p: Page): void {
    if (p === this.page) return;
    this.closeEditor();
    this.closeChorePanels();
    this.manage = false;
    this.totals = false;
    this.recapOpen = false;
    this.lunchMonth = null;
    this.lunchKid = null;
    this.menuMode = false;
    this.page = p;
    // Back on rides, start at now again, with the first week drawn first.
    if (p === "rides") {
      this.scrolledOnce = false;
      this.firstWeekOnly = true;
    }
  }

  /**
   * A chore was tapped. A done one opens a panel that asks before marking it not done, so a stray
   * tap never undoes it. Otherwise the panel asks who did it, when MyDashLight can record that;
   * without it, the chore is checked off for its kid.
   */
  private tapChore(c: Chore): void {
    if (!this.choreDone(c) && !this.chores?.people?.length) {
      void this.toggleChore(c);
      return;
    }
    this.closeEditor();
    this.closeChorePanels();
    this.whoFor = c;
  }

  /** Checks a chore off, or opens it again. Shown straight away; undone if saving fails. */
  private async toggleChore(c: Chore, by?: string, skip?: Skip): Promise<void> {
    if (!this.backend) return;
    this.whoFor = null;
    this.whoOthers = false;
    const done = skip !== undefined || !this.choreDone(c);
    const draft = new Map(this.choreDraft);
    draft.set(c.id, skip ?? done);
    this.choreDraft = draft;
    try {
      await this.backend.setChoreDone(c.id, done, by && by !== c.kid ? by : undefined, skip);
    } catch (err) {
      const back = new Map(this.choreDraft);
      back.delete(c.id);
      this.choreDraft = back;
      const e = err instanceof BackendError ? err : new BackendError("error", String(err));
      this.showToast(e.code === "preview" ? e.message : `Couldn’t save that. ${e.message}`);
    }
  }

  /** Shows "+N" on a chore's row for a few seconds. */
  private flashPoints(id: string, points: number): void {
    this.pointsFlash = new Map(this.pointsFlash).set(id, points);
    window.setTimeout(() => {
      if (this.pointsFlash.get(id) !== points) return;
      const left = new Map(this.pointsFlash);
      left.delete(id);
      this.pointsFlash = left;
    }, 2600);
  }

  /** Someone's points for the last few days, small beside their name. Nothing without chore points. */
  /** A person's points beside their name; with ``outOf``, out of what their own chores were worth ("12½/15"). */
  private renderScore(id: string, outOf = false): TemplateResult | typeof nothing {
    const p = this.chores?.points;
    const score = p?.scores[id];
    if (!p || score === undefined) return nothing;
    const lead = p.leaders.includes(id);
    const text = pointsText(score);
    const of = outOf ? p.possible?.[id] : undefined;
    const label = `${text} ${score === 1 ? "point" : "points"}${of !== undefined ? ` out of ${pointsText(of)}` : ""} in the last ${p.days} days${lead ? ", the most" : ""}`;
    return html`<span class="score ${lead ? "lead" : ""}" role="img" aria-label=${label} title=${label}
      >${lead ? "★ " : ""}${text}${of !== undefined ? html`<span class="out-of">/${pointsText(of)}</span>` : nothing}</span
    >`;
  }


  /** A kid's no-miss streak beside their name, "🔥12": nothing at 0. */
  private renderStreak(kid: string): TemplateResult | typeof nothing {
    const n = this.chores?.points?.streaks?.[kid] ?? 0;
    if (!n) return nothing;
    const label = `${n} ${n === 1 ? "chore" : "chores"} in a row, none missed`;
    return html`<span class="streak" role="img" aria-label=${label} title=${label}>🔥${n}</span>`;
  }

  private choreDone(c: Chore): boolean {
    const want = this.choreDraft.get(c.id);
    return want === undefined ? isDone(c) : want !== false;
  }

  /** Opens the menu editor on a kid's day, with the other kids who have the same menu that day. */
  private editMenu(k: KidLunches, date: string): void {
    const kids = this.lunch?.kids ?? [];
    const menu = menuOn(k, date);
    const same = kids.filter((o) => o.id === k.id || (menu && menuOn(o, date)?.dish === menu.dish)).map((o) => o.id);
    this.closePanel();
    this.menuEdit = { kid: k.id, date, dish: menu?.dish ?? "", details: menu?.details ?? "", kids: same, had: !!menu, busy: false };
  }

  private async saveMenu(remove = false): Promise<void> {
    const m = this.menuEdit;
    if (!m || !this.backend || !m.kids.length) return;
    this.menuEdit = { ...m, busy: true };
    try {
      await this.backend.setLunchMenu(m.kids, m.date, remove ? "" : m.dish.trim(), remove ? "" : m.details.trim());
      this.menuEdit = null;
    } catch (err) {
      this.menuEdit = { ...m, busy: false };
      const e = err instanceof BackendError ? err : new BackendError("error", String(err));
      this.showToast(e.code === "preview" ? e.message : `Couldn’t save that. ${e.message}`);
    }
  }

  /** Saves lunch picks. Shown straight away; undone if saving fails. */
  private async saveLunch(kid: string, dates: string[], lunch: Lunch | null): Promise<void> {
    if (!this.backend || !dates.length) return;
    const draft = new Map(this.lunchDraft);
    for (const d of dates) draft.set(draftKey(kid, d), lunch);
    this.lunchDraft = draft;
    try {
      await this.backend.setLunch(kid, dates, lunch);
    } catch (err) {
      const back = new Map(this.lunchDraft);
      for (const d of dates) back.delete(draftKey(kid, d));
      this.lunchDraft = back;
      const e = err instanceof BackendError ? err : new BackendError("error", String(err));
      this.showToast(e.code === "preview" ? e.message : `Couldn’t save that. ${e.message}`);
    }
  }

  /** Opens the chore editor in the panel: a template to change, or a new chore. */
  private editChore(t: ChoreTemplate | null): void {
    this.closeEditor();
    this.closeChorePanels();
    const first = this.chores?.kids[0]?.id;
    this.choreEdit = t ? draftOf(t) : newDraft(this.chores?.kids.length === 1 && first ? [first] : []);
  }

  private closeChorePanels(): void {
    this.forPick = null;
    this.outsideAdd = null;
    this.menuEdit = null;
    this.choreEdit = null;
    this.choreBusy = false;
    this.removeArmed = false;
    this.whoFor = null;
    this.whoOthers = false;
    this.iconMore = false;
  }

  /** Opens the full emoji picker, loading it the first time. */
  private toggleIconMore(): void {
    this.iconMore = !this.iconMore;
    if (this.iconMore) void import("emoji-picker-element");
  }

  private changeDraft(change: Partial<ChoreDraft>): void {
    if (!this.choreEdit) return;
    this.choreEdit = { ...this.choreEdit, ...change };
    this.removeArmed = false;
  }

  private async saveChoreEdit(): Promise<void> {
    const d = this.choreEdit;
    if (!d || !this.backend || draftProblem(d)) return;
    this.choreBusy = true;
    try {
      await this.backend.saveChoreTemplate(draftFields(d));
      this.closeChorePanels();
      this.showToast(d.template ? "Saved." : `Added. ${d.title.trim()} shows on the board in a moment.`);
    } catch (err) {
      this.choreBusy = false;
      const e = err instanceof BackendError ? err : new BackendError("error", String(err));
      this.showToast(e.code === "preview" ? e.message : `Couldn’t save that. ${e.message}`);
    }
  }

  private async removeChoreEdit(): Promise<void> {
    const d = this.choreEdit;
    if (!d?.template || !this.backend) return;
    if (!this.removeArmed) {
      this.removeArmed = true;
      return;
    }
    this.choreBusy = true;
    try {
      await this.backend.removeChoreTemplate(d.template);
      this.closeChorePanels();
      this.showToast(`Removed ${d.title.trim() || "the chore"}.`);
    } catch (err) {
      this.choreBusy = false;
      this.removeArmed = false;
      const e = err instanceof BackendError ? err : new BackendError("error", String(err));
      this.showToast(e.code === "preview" ? e.message : `Couldn’t remove that. ${e.message}`);
    }
  }

  private setMode(m: Mode): void {
    if (m === this.mode) return;
    const el = this.scroller;
    const pinned = this.board?.dayHeads.find((h) => h.date === this.pinDay)?.h ?? DAY_HEAD;
    this.keepAt = el && this.board ? tAt(this.board, el.scrollTop + pinned + 4) : null;
    this.mode = m;
    // A screen whose address picks the view keeps it, and leaves this browser's choice alone.
    if (!this.urlView) saveMode(m);
  }

  // Fingers scroll natively; a mouse or pen drags the board the same way.
  private onDown = (e: PointerEvent): void => {
    this.onTouched();
    if (e.pointerType === "touch" || e.button !== 0) return;
    const el = e.currentTarget as HTMLElement;
    this.drag = { el, x: e.clientX, y: e.clientY, top: el.scrollTop, left: el.scrollLeft, moved: false, id: e.pointerId };
  };

  private onMove = (e: PointerEvent): void => {
    const d = this.drag;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.abs(dx) + Math.abs(dy) < 6) return;
      d.moved = true;
      try {
        d.el.setPointerCapture(d.id);
      } catch {
        // The pointer may already be gone.
      }
      d.el.classList.add("dragging");
      this.noteTip?.hide();
    }
    this.onTouched();
    d.el.scrollTop = d.top - dy;
    d.el.scrollLeft = d.left - dx;
  };

  private onUp = (): void => {
    const d = this.drag;
    this.drag = null;
    if (!d) return;
    d.el.classList.remove("dragging");
    if (d.moved) {
      this.eatClick = true;
      setTimeout(() => {
        this.eatClick = false;
      }, 0);
    }
  };

  /** A drag that ends over a box shouldn't also open it. */
  private onClickCapture = (e: Event): void => {
    if (!this.eatClick) return;
    e.stopPropagation();
    e.preventDefault();
    this.eatClick = false;
  };

  private onActivity = (): void => {
    if (!this.kiosk) return;
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.idleTimer = setTimeout(() => {
      this.noteTip?.hide();
      this.closeEditor();
      this.sheet = false;
      this.recapOpen = false;
      if (this.page !== (this.urlPage ?? "rides")) this.setPage(this.urlPage ?? "rides");
      // Back to two weeks: more is for a look ahead, not for the kitchen screen to keep.
      if (this.daysWanted !== DAYS) this.showDays(DAYS);
      if (this.urlView && this.mode !== this.urlView) {
        // Back to the view the address asks for, then to now once it's drawn.
        this.mode = this.urlView;
        this.scrolledOnce = false;
      } else this.scrollToNow();
    }, IDLE_MS);
  };

  private onKey = (e: KeyboardEvent): void => {
    if (e.key !== "Escape") return;
    if (this.recapOpen) this.recapOpen = false;
    else if (this.choreEdit || this.whoFor || this.forPick || this.outsideAdd) this.closeChorePanels();
    else if (this.sel) this.closeEditor();
    else this.sheet = false;
  };

  // Who an event is for

  private findUnplaced(day: string, id: string): UnplacedEvent | null {
    return this.plan?.days.find((d) => d.date === day)?.unplaced?.find((u) => u.id === id) ?? null;
  }

  /** Opens the panel to pick who an event for nobody is for, starting from whoever it does name. */
  private openForPick(day: string, id: string): void {
    const u = this.findUnplaced(day, id);
    const plan = this.plan;
    if (!u || !plan) return;
    this.closeEditor();
    this.closeChorePanels();
    this.sheet = false;
    const known = new Set([...kidIds(plan), ...driverIds(plan)]);
    this.forPick = {
      day,
      id,
      placed: false,
      label: `${clock(u.at)} ${u.title}`,
      recurring: !!u.recurring,
      word: u.reason === "unknown" ? u.word : null,
      fromNotes: !!u.from_notes,
      people: u.people.filter((p) => known.has(p)),
      scope: "this",
      busy: false,
    };
  }

  /** Opens the same panel from a hotel stay's chip, or one that could be a stay, to pick who's staying. */
  private openStayPick(day: string, id: string): void {
    const plan = this.plan;
    const item = plan?.days.find((d) => d.date === day)?.all_day?.find((i) => i.id === id);
    if (!plan || !item) return;
    this.closeEditor();
    this.closeChorePanels();
    this.sheet = false;
    const known = new Set([...kidIds(plan), ...driverIds(plan)]);
    const notInCar = (riders: string[] | undefined): string[] =>
      item.driver && item.driver !== "none" ? item.people.filter((p) => known.has(p) && p !== item.driver && !(riders ?? []).includes(p)) : [];
    this.forPick = {
      day,
      id,
      placed: false,
      label: `🏨 ${item.title}`,
      recurring: false,
      word: null,
      fromNotes: !!item.from_notes,
      people: item.people.filter((p) => known.has(p)),
      scope: "this",
      busy: false,
      stay: true,
      timed: !!item.timed,
      driver: item.driver === "none" || driverIds(plan).includes(item.driver ?? "") ? (item.driver ?? "") : "",
      // With a driver in the notes, whoever on the stay isn't in the car gets there on their own.
      ownWay: notInCar(item.riders),
      ownBack: notInCar(item.back_riders ?? item.riders),
      noAddress: !!item.no_address,
      maybe: !item.stay,
    };
  }

  /** Opens the same panel from the ride editor, to change who an event on the board is for. */
  private changeForPick(plan: Plan, day: PlanDay, e: PlanEvent): void {
    const who = plan.who?.[e.event_id];
    const people = who?.people ?? [e.own ?? e.kid];
    this.closeEditor();
    this.forPick = {
      day: day.date,
      id: e.id,
      placed: true,
      label: `${clock(e.start)} ${e.title}`,
      recurring: e.recurring,
      word: null,
      fromNotes: !!who?.from_notes,
      people,
      scope: "this",
      busy: false,
    };
  }

  // Outside calendars

  /** Opens the panel to add an outside calendar's event to the family calendar. */
  private openOutside(day: string, feed: string, key: string): void {
    const plan = this.plan;
    const o = findOutside(plan, day, feed, key);
    if (!plan || !o) return;
    this.closeEditor();
    this.closeChorePanels();
    this.sheet = false;
    const known = new Set([...kidIds(plan), ...driverIds(plan)]);
    // Who it's for comes from the outside calendar's settings: none picked means it's for whoever's tapping to choose.
    // So do how early to be there and when the game itself starts, which can be changed here.
    this.outsideAdd = {
      day,
      feed,
      key,
      people: o.people.filter((p) => known.has(p)),
      name: null,
      every: false,
      early: o.arrive_early ?? 0,
      later: o.built_in ?? 0,
      busy: false,
    };
  }

  private async saveOutsideAdd(): Promise<void> {
    const a = this.outsideAdd;
    const plan = this.plan;
    const b = this.backend;
    const o = a && findOutside(plan, a.day, a.feed, a.key);
    if (!a || !plan || !b || !o) return;
    const name = (a.name ?? outsideName(plan, a.people, o.title)).trim() || o.title;
    this.outsideAdd = { ...a, busy: true };
    try {
      const n = await b.addOutside(a.feed, a.key, a.people, name, a.every && o.alike > 1, a.early, a.later);
      this.outsideAdd = null;
      this.showToast(n > 1 ? `Added ${n} to your calendar. They show on the board in a moment.` : `Added. ${name} is on your calendar now.`);
    } catch (err) {
      if (this.outsideAdd) this.outsideAdd = { ...this.outsideAdd, busy: false };
      const e = err instanceof BackendError ? err : new BackendError("error", String(err));
      this.showToast(e.code === "preview" ? e.message : `Couldn’t add it. ${e.message}`);
    }
  }

  /** Removes every event added from one outside calendar, from today on, on the second tap. */
  private removeAllOutside(feed: string): void {
    const b = this.backend;
    const plan = this.plan;
    if (!b || !plan) return;
    if (this.removeAllArmed !== feed) {
      this.removeAllArmed = feed;
      return;
    }
    this.removeAllArmed = null;
    const name = feedName(plan, feed);
    void this.save("removeAll", feed, async () => {
      const n = await b.removeOutside(feed);
      this.closeEditor();
      this.showToast(`Removed ${n === 1 ? "1 event" : `${n} events`} added from ${name}. They show dashed again, so you can add any back.`);
    });
  }

  /** Add to our calendar: who it's for, the name it gets, and just this one or all like it. */
  private renderOutsideAdd(a: OutsideAdd): TemplateResult {
    const plan = this.plan;
    const o = findOutside(plan, a.day, a.feed, a.key);
    const cancel = html`<button type="button" class="btn" ?disabled=${a.busy} @click=${() => this.closeChorePanels()}>Cancel</button>`;
    if (!plan || !o) {
      return html`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${cancel}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;
    }
    const busy = a.busy;
    const change = (c: Partial<OutsideAdd>): void => {
      if (this.outsideAdd) this.outsideAdd = { ...this.outsideAdd, ...c };
    };
    const toggle = (id: string): void => change({ people: a.people.includes(id) ? a.people.filter((x) => x !== id) : [...a.people, id] });
    const colors = kidColors(plan);
    const kids = kidIds(plan);
    const source = feedName(plan, o.feed);
    const name = a.name ?? outsideName(plan, a.people, o.title);
    const chip = (id: string, label: string, color: { color: string; rgb: string }, parent: boolean): TemplateResult => html`<button
      type="button"
      class="who-chip"
      style="--c:${color.color};--rgb:${color.rgb}"
      aria-pressed=${a.people.includes(id) ? "true" : "false"}
      ?disabled=${busy}
      @click=${() => toggle(id)}
    >
      <span class="avatar ${parent ? "driver" : ""}" aria-hidden="true">${initial(label)}</span>${label}
    </button>`;
    return html`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${outsideWhen(o)}${o.place ? ` · ${o.place}` : ""}</span>
          <span class="ed-meta">From ${source} · not on your calendar</span>
        </div>
        ${cancel}
      </div>
      ${o.notes ? html`<p class="field-hint outside-notes">${o.notes}</p>` : nothing}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${kids.map((k) => chip(k, kidName(plan, k), colors.get(k) ?? kidColor(0), false))}
          ${driverIds(plan).map((d) => chip(d, driverName(plan, d), OWN_COLOR, true))}
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="outside-name">Name on your calendar</label>
        <input
          id="outside-name"
          class="text-input"
          type="text"
          autocomplete="off"
          .value=${name}
          ?disabled=${busy}
          @input=${(ev: Event) => change({ name: (ev.target as HTMLInputElement).value })}
        />
      </div>
      ${o.all_day ? nothing : this.outsideTimes(o, a, change)}
      ${o.alike > 1
        ? html`<div class="field">
            <span class="field-label">Add</span>
            <div role="group" aria-label="Which ones to add" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${a.every ? "false" : "true"} ?disabled=${busy} @click=${() => change({ every: false })}>
                Just this one
              </button>
              <button type="button" class="choice" aria-pressed=${a.every ? "true" : "false"} ?disabled=${busy} @click=${() => change({ every: true })}>
                All ${o.alike} like it
              </button>
            </div>
          </div>`
        : nothing}
      <p class="field-hint">
        It goes on your calendar like any event${!o.all_day && a.people.some((p) => kids.includes(p)) ? ", with rides planned" : ""}. If ${source} moves
        it, yours moves too. Its notes say <strong>From: ${source}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${busy || !name.trim()} @click=${() => void this.saveOutsideAdd()}>
          ${busy ? "Adding to Google Calendar…" : a.every && o.alike > 1 ? `Add all ${o.alike} to our calendar` : "Add to our calendar"}
        </button>
      </div>
    `;
  }

  /**
   * How early to be there, and when the game itself starts when the outside calendar's times are
   * already when to be there. Both start at that calendar's settings and can be changed for this
   * one; Actual start shows only when the calendar has it, or once it's changed from here.
   */
  private outsideTimes(o: OutsideItem, a: OutsideAdd, change: (c: Partial<OutsideAdd>) => void): TemplateResult {
    const row = (label: string, hint: string, at: number, value: number, key: "early" | "later", max: number): TemplateResult => html`<div
      class="field arrive"
    >
      <span class="arrive-text">
        <span class="field-label">${label}</span>
        <span class="field-hint">${hint}</span>
      </span>
      <span class="stepper">
        <button type="button" class="step" aria-label="Five minutes less" ?disabled=${a.busy || value <= 0} @click=${() => change({ [key]: Math.max(0, value - 5) })}>
          −
        </button>
        <span class="arrive-value">${clock(at)}</span>
        <button type="button" class="step" aria-label="Five minutes more" ?disabled=${a.busy || value + 5 > max} @click=${() => change({ [key]: value + 5 })}>
          +
        </button>
      </span>
    </div>`;
    const span = Math.max(0, o.end - o.start);
    return html`${row("Arrive", a.early ? `${a.early} min early` : "on time", o.start - a.early, a.early, "early", 180)}
    ${a.later || (o.built_in ?? 0)
      ? row("Actual start", a.later ? laterText(a.later) : "on time", o.start + a.later, a.later, "later", span)
      : nothing}`;
  }

  /** Saves who it's for. "clear" takes the For line away, back to the names in the title;
   * "notStay" keeps who it's for and says it isn't a stay, with Undo to let the board guess again. */
  private async saveForPick(mode: "save" | "clear" | "notStay" = "save"): Promise<void> {
    const f = this.forPick;
    const plan = this.plan;
    const b = this.backend;
    if (!f || !plan || !b || (mode === "save" && !f.people.length)) return;
    const people = mode === "clear" ? [] : f.people;
    this.forPick = { ...f, busy: true };
    try {
      if (mode === "notStay") await b.setPeople(f.id, null, "this", undefined, false);
      else
        await b.setPeople(
          f.id,
          people,
          f.scope,
          f.stay && f.timed && mode === "save" ? stayDrive(plan, f) : undefined,
          f.maybe && mode === "save" ? true : undefined,
        );
      this.forPick = null;
      const title = f.label.replace(/^\S+ /, "");
      const names = people.map((p) => personName(plan, p));
      const parents = driverIds(plan).filter((d) => people.includes(d));
      this.showToast(
        mode === "notStay"
          ? `Saved. ${title} isn’t a stay now.`
          : mode === "clear"
            ? `Saved. ${title} goes by the names in its title again.`
            : f.stay
              ? `Saved. ${andList(parents.map((d) => driverName(plan, d)))}’s rides start from ${title} now.`
              : `Saved. ${title} is in ${andList(names)}’s ${names.length > 1 ? "lanes" : "lane"} now.`,
        mode === "notStay" ? () => void b.setPeople(f.id, null, "this", undefined, null).catch((err) => this.showToast(`Couldn’t undo that. ${String(err)}`)) : null,
      );
    } catch (err) {
      if (this.forPick) this.forPick = { ...this.forPick, busy: false };
      const e = err instanceof BackendError ? err : new BackendError("error", String(err));
      this.showToast(e.code === "preview" ? e.message : `Couldn’t save that. ${e.message}`);
    }
  }

  /** Who is this for? Everyone in the family to pick from, kids first, saved as a For line in the notes. */
  private renderForPick(f: ForPick): TemplateResult {
    const plan = this.plan;
    const there = f.stay
      ? plan?.days.some((d) => d.date === f.day && d.all_day?.some((i) => i.id === f.id && (i.stay || i.can_stay)))
      : f.placed
        ? plan?.days.some((d) => d.date === f.day && d.events.some((e) => e.id === f.id))
        : !!this.findUnplaced(f.day, f.id);
    const ask = f.stay ? "Who’s staying?" : "Who is this for?";
    const cancel = html`<button type="button" class="btn" ?disabled=${f.busy} @click=${() => this.closeChorePanels()}>Cancel</button>`;
    if (!plan || (!there && !f.busy)) {
      return html`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${ask}</span></div>
          ${cancel}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;
    }
    const busy = f.busy;
    const change = (c: Partial<ForPick>): void => {
      if (this.forPick) this.forPick = { ...this.forPick, ...c };
    };
    const toggle = (id: string): void =>
      change({ people: f.people.includes(id) ? f.people.filter((x) => x !== id) : [...f.people, id] });
    const colors = kidColors(plan);
    const kids = kidIds(plan);
    const allKids = kids.length > 1 && kids.every((k) => f.people.includes(k));
    const order = [...kids, ...driverIds(plan)];
    const picked = order.filter((p) => f.people.includes(p));
    const names = picked.map((p) => personName(plan, p));
    // A stay has to name a parent: it moves where the parents' rides start, and the kids go with them.
    const noParent = !!f.stay && !picked.some((p) => driverIds(plan).includes(p));
    const line = names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`;
    const chip = (id: string, name: string, color: { color: string; rgb: string }, parent: boolean): TemplateResult => html`<button
      type="button"
      class="who-chip"
      style="--c:${color.color};--rgb:${color.rgb}"
      aria-pressed=${f.people.includes(id) ? "true" : "false"}
      ?disabled=${busy}
      @click=${() => toggle(id)}
    >
      <span class="avatar ${parent ? "driver" : ""}" aria-hidden="true">${initial(name)}</span>${name}
    </button>`;
    return html`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${ask}</span>
          <span class="ed-meta">${dayLabel(f.day)} · ${f.label}</span>
        </div>
        ${cancel}
      </div>
      ${f.word
        ? html`<p class="field-hint">“${f.word}” isn’t anyone in the family. Pick who it’s for instead.</p>`
        : !f.stay && !f.fromNotes && f.people.length
          ? html`<p class="field-hint">Guessed from the names at the start of the title.</p>`
          : nothing}
      ${f.recurring
        ? html`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${f.scope === "this" ? "true" : "false"} ?disabled=${busy} @click=${() => change({ scope: "this" })}>
                Just ${shortDay(f.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${f.scope === "series" ? "true" : "false"} ?disabled=${busy} @click=${() => change({ scope: "series" })}>
                Every time
              </button>
            </div>
          </div>`
        : nothing}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${kids.map((k) => chip(k, kidName(plan, k), colors.get(k) ?? kidColor(0), false))}
        </div>
        ${kids.length > 1
          ? html`<button
              type="button"
              class="chip all-kids"
              aria-pressed=${allKids ? "true" : "false"}
              ?disabled=${busy}
              @click=${() =>
                change({ people: allKids ? f.people.filter((p) => !kids.includes(p)) : [...kids, ...f.people.filter((p) => !kids.includes(p))] })}
            >
              All the kids
            </button>`
          : nothing}
      </div>
      <div class="field">
        <span class="field-label">Parents</span>
        <div role="group" aria-label="Parents it’s for" class="who-chips">
          ${driverIds(plan).map((d) => chip(d, driverName(plan, d), OWN_COLOR, true))}
        </div>
      </div>
      ${f.stay && f.timed && !noParent ? this.renderStayDrive(plan, f, change) : nothing}
      <p class="field-hint">
        ${f.stay
          ? html`${f.timed
              ? html`Rides for the parents you pick start and end at ${f.label.replace(/^\S+ /, "")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`
              : html`Rides for the parents you pick start and end at ${f.label.replace(/^\S+ /, "")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${picked.length
                ? html` Saved in the event’s notes as <strong>For: ${line}</strong>.`
                : nothing}`
          : picked.length
          ? html`Saved in the event’s notes as <strong>For: ${line}</strong>, so its title stays as it is. It shows in ${picked.length > 1 ? "their lanes" : `${names[0]}’s lane`}${picked.some((p) => kids.includes(p)) ? ", and rides are planned for the kids" : ""}.`
          : "Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${f.fromNotes
        ? html`<button type="button" class="chip clear" ?disabled=${busy} @click=${() => void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`
        : nothing}
      ${f.stay && !f.maybe
        ? html`<button type="button" class="chip clear" ?disabled=${busy} @click=${() => void this.saveForPick("notStay")}>Not a stay</button>`
        : nothing}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${busy || !picked.length || noParent} @click=${() => void this.saveForPick()}>
          ${busy ? "Saving to Google Calendar…" : noParent ? "Pick a parent too" : picked.length ? "Save" : "Pick who it’s for"}
        </button>
      </div>
    `;
  }

  /** For a stay with times: who drives there and back, and who's in the car. */
  private renderStayDrive(plan: Plan, f: ForPick, change: (c: Partial<ForPick>) => void): TemplateResult {
    const parents = f.people.filter((p) => driverIds(plan).includes(p));
    const driver = stayDriver(plan, f);
    const others = f.people.filter((p) => p !== driver);
    const colors = kidColors(plan);
    const kids = kidIds(plan);
    const rider = (id: string, side: "ownWay" | "ownBack"): TemplateResult => {
      const own = f[side] ?? [];
      const parent = !kids.includes(id);
      const color = parent ? OWN_COLOR : (colors.get(id) ?? kidColor(0));
      const name = personName(plan, id);
      return html`<button
        type="button"
        class="who-chip"
        style="--c:${color.color};--rgb:${color.rgb}"
        aria-pressed=${own.includes(id) ? "false" : "true"}
        ?disabled=${f.busy}
        @click=${() => change({ [side]: own.includes(id) ? own.filter((x) => x !== id) : [...own, id] })}
      >
        <span class="avatar ${parent ? "driver" : ""}" aria-hidden="true">${initial(name)}</span>${name}
      </button>`;
    };
    return html`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${parents.length + 1},1fr)">
          ${parents.map(
            (d) => html`<button type="button" class="choice" aria-pressed=${driver === d ? "true" : "false"} ?disabled=${f.busy} @click=${() => change({ driver: d })}>
              ${driverName(plan, d)}
            </button>`,
          )}
          <button type="button" class="choice" aria-pressed=${driver === null ? "true" : "false"} ?disabled=${f.busy} @click=${() => change({ driver: "none" })}>
            No drive
          </button>
        </div>
      </div>
      ${driver && others.length
        ? html`<div class="field">
              <span class="field-label">In the car there with ${driverName(plan, driver)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${others.map((p) => rider(p, "ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${others.map((p) => rider(p, "ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`
        : nothing}
      ${f.noAddress ? html`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>` : nothing}`;
  }

  /** In the ride editor: who the event is for, with a button to change it. Only once MyDashLight says. */
  private renderForLine(plan: Plan, day: PlanDay, e: PlanEvent): TemplateResult | typeof nothing {
    const who = plan.who?.[e.event_id];
    if (!who) return nothing;
    const colors = kidColors(plan);
    return html`<span class="ed-for"
      >${who.people.map((p) => {
        const c = colors.get(p) ?? OWN_COLOR;
        const name = personName(plan, p);
        return html`<span class="for-who" style="--c:${c.color};--rgb:${c.rgb}"
          ><span class="avatar ${colors.has(p) ? "" : "driver"}" aria-hidden="true">${initial(name)}</span>${name}</span
        >`;
      })}${who.from_notes ? "" : html`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${() => this.changeForPick(plan, day, e)}
      >
        Change
      </button></span
    >`;
  }

  // Selecting and changing an event

  private findEvent(t: Target): { day: PlanDay; event: PlanEvent } | null {
    const day = this.plan?.days.find((d) => d.date === t.day);
    const event = day?.events.find((e) => e.id === t.event);
    return day && event ? { day, event } : null;
  }

  private open(t: Target | null, reveal = false): void {
    if (!t) return;
    this.flushArrive();
    this.flushLeave();
    this.flushStarts();
    this.closeChorePanels();
    this.sel = t;
    this.scope = "this";
    this.removeAllArmed = null;
    this.arriveDraft = undefined;
    this.leaveDraft = undefined;
    this.startsDraft = undefined;
    this.timesOpen = { arrive: false, leave: false, starts: false };
    if (reveal) this.reveal(t);
  }

  /** Scrolls the board to an event opened from the panel, so it's in view beside its details. */
  private reveal(t: Target): void {
    const found = this.findEvent(t);
    const i = this.dayIndexOf(t.day);
    if (!found || i < 0) return;
    this.scrollToTime(i * 1440 + Math.max(0, (found.event.arrive_by ?? found.event.start) - 30), t.day);
  }

  private closeEditor(): void {
    this.flushArrive();
    this.flushLeave();
    this.flushStarts();
    this.sel = null;
    this.arriveDraft = undefined;
    this.leaveDraft = undefined;
    this.startsDraft = undefined;
    this.timesOpen = { arrive: false, leave: false, starts: false };
  }

  private showToast(text: string, undo: (() => void) | null = null): void {
    this.toast = text;
    this.toastUndo = undo;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toast = null;
      this.toastUndo = null;
    }, undo ? 10000 : 7000);
  }

  private undoToast(): void {
    const undo = this.toastUndo;
    this.toast = null;
    this.toastUndo = null;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    undo?.();
  }

  private async save(key: string, value: unknown, run: () => Promise<void>): Promise<void> {
    if (this.pending) return;
    this.pending = { key, value };
    try {
      await run();
    } catch (err) {
      const e = err instanceof BackendError ? err : new BackendError("error", String(err));
      this.showToast(e.code === "preview" ? e.message : `Couldn’t save that. ${e.message}`);
    } finally {
      this.pending = null;
    }
  }

  /** While the driver stays, the drop-off and pick-up go together: a parent picked for one is
   * picked for both. Anyone else on one side can't stay, so staying turns off with it. */
  private setRide(e: PlanEvent, side: Side, driver: string, drivers: string[]): void {
    if (!this.backend) return;
    const b = this.backend;
    if (e.stay && e.drop === e.pick && drivers.includes(e.drop)) {
      if (drivers.includes(driver)) {
        void this.save("both", driver, () => b.setRide(e.id, "both", driver, this.scope));
      } else {
        void this.save(`${side}`, driver, () => b.setRide(e.id, side, driver, this.scope, false));
      }
      return;
    }
    void this.save(`${side}`, driver, () => b.setRide(e.id, side, driver, this.scope));
  }

  /** "Isn't going this time" and "is going after all": always just this time, whatever the
   * editor's scope says for the other settings, as the button reads. */
  private setAttending(e: PlanEvent, attending: boolean): void {
    if (!this.backend || (e.attending !== false) === attending) return;
    const b = this.backend;
    const plan = this.plan;
    const rest = !attending && plan ? goingWithout(plan, e) : null;
    if (rest && plan) {
      // Others are still going: take just this one off, so it isn't called off for everyone.
      const name = ownerName(plan, e);
      const all = plan.who?.[e.event_id]?.people ?? [];
      // Their copy is gone once they're off, so putting them back goes through someone else's.
      const other = this.findAnyCopy(e, rest);
      void this.save("attending", attending, async () => {
        await b.setPeople(e.id, rest, "this");
        this.closeEditor();
        this.showToast(
          `Saved. ${name} is off ${e.title} now.`,
          other ? () => void this.save("attending", true, () => b.setPeople(other, all, "this")) : null,
        );
      });
      return;
    }
    // The editor stays open on it, with "is going after all" to take it back.
    void this.save("attending", attending, () => b.setAttending(e.id, attending, "this"));
  }

  /** Another person's copy of the same event on the same day, for a change after this one's is gone. */
  private findAnyCopy(e: PlanEvent, people: string[]): string | null {
    const day = this.plan?.days.find((d) => d.events.some((x) => x.id === e.id));
    const copy = day?.events.find((x) => x.event_id === e.event_id && x.id !== e.id && people.includes(x.own ?? x.kid));
    return copy?.id ?? null;
  }

  /** Staying means the same parent both ways, so turning it on puts `driver` on both sides too. */
  private toggleStay(e: PlanEvent, on: boolean, driver: string): void {
    if (!this.backend) return;
    const b = this.backend;
    if (on && (e.drop !== driver || e.pick !== driver)) {
      void this.save("stay", true, () => b.setRide(e.id, "both", driver, this.scope, true));
      return;
    }
    void this.save("stay", on, () => b.setStay(e.id, on, this.scope));
  }

  /** Who rides along: on the drop-off, the pick-up, or both when the driver stays. */
  private toggleAlong(e: PlanEvent, kid: string, side: Side | "both" = "drop"): void {
    if (!this.backend) return;
    const b = this.backend;
    const cur = side === "pick" ? (e.pick_along ?? []) : e.along;
    const next = cur.includes(kid) ? cur.filter((k) => k !== kid) : [...cur, kid];
    void this.save(`along-${side}`, next, () => b.setTakeAlong(e.id, next, this.scope, side));
  }

  /** Errand minutes for a parent's own event, or null to put it back at its set time. */
  private setTakes(e: PlanEvent, minutes: number | null): void {
    if (!this.backend || (e.takes ?? null) === minutes) return;
    const b = this.backend;
    void this.save("takes", minutes, () => b.setTakes(e.id, minutes, this.scope));
  }

  /**
   * Arrive earlier or later than the start, five minutes a tap (Marty, 2026-11-17: sometimes
   * they get there late). Back at the start it's "on time", and the line comes out of the notes.
   */
  private nudgeArrive(e: PlanEvent, by: number): void {
    const cur = this.arriveDraft !== undefined ? this.arriveDraft : e.arrive_by;
    const next = (cur ?? e.start) + by;
    this.arriveDraft = next === e.start ? null : next;
    this.timesOpen = { ...this.timesOpen, arrive: true };
    if (this.arriveTimer) clearTimeout(this.arriveTimer);
    this.arriveTimer = setTimeout(() => this.flushArrive(), ARRIVE_SAVE_MS);
  }

  private clearArrive(): void {
    this.arriveDraft = null;
    this.timesOpen = { ...this.timesOpen, arrive: false };
    this.flushArrive();
  }

  private flushArrive(): void {
    if (this.arriveTimer) clearTimeout(this.arriveTimer);
    this.arriveTimer = null;
    const draft = this.arriveDraft;
    const t = this.sel;
    if (draft === undefined || !t || !this.backend) return;
    const found = this.findEvent(t);
    if (!found || found.event.arrive_by === draft) {
      this.arriveDraft = undefined;
      return;
    }
    const b = this.backend;
    const id = found.event.id;
    const scope = this.scope;
    void this.save("arrive", draft, () => b.setArriveBy(id, draft, scope)).then(() => {
      this.arriveDraft = undefined;
    });
  }

  /** Picked up earlier or later than the end, five minutes a tap, never back to the start. */
  private nudgeLeave(e: PlanEvent, by: number): void {
    const cur = this.leaveDraft !== undefined ? this.leaveDraft : (e.leave_by ?? null);
    const next = Math.max(e.start + 5, (cur ?? e.end) + by);
    this.leaveDraft = next === e.end ? null : next;
    this.timesOpen = { ...this.timesOpen, leave: true };
    if (this.leaveTimer) clearTimeout(this.leaveTimer);
    this.leaveTimer = setTimeout(() => this.flushLeave(), ARRIVE_SAVE_MS);
  }

  private clearLeave(): void {
    this.leaveDraft = null;
    this.timesOpen = { ...this.timesOpen, leave: false };
    this.flushLeave();
  }

  private flushLeave(): void {
    if (this.leaveTimer) clearTimeout(this.leaveTimer);
    this.leaveTimer = null;
    const draft = this.leaveDraft;
    const t = this.sel;
    if (draft === undefined || !t || !this.backend) return;
    const found = this.findEvent(t);
    if (!found || (found.event.leave_by ?? null) === draft) {
      this.leaveDraft = undefined;
      return;
    }
    const b = this.backend;
    const id = found.event.id;
    const scope = this.scope;
    void this.save("leave", draft, () => b.setLeaveBy(id, draft, scope)).then(() => {
      this.leaveDraft = undefined;
    });
  }

  /**
   * When the activity itself starts, later or earlier than the calendar's start, five minutes a
   * tap: a game at 10:30 put in as 10:15, the time to be there (Marty, 2026-12-07). Only what
   * the board shows changes; rides still go by the calendar's start and Arrive.
   */
  private nudgeStarts(e: PlanEvent, by: number): void {
    const cur = this.startsDraft !== undefined ? this.startsDraft : (e.actual_start ?? null);
    const next = Math.min(e.end, (cur ?? e.start) + by);
    this.startsDraft = next === e.start ? null : next;
    this.timesOpen = { ...this.timesOpen, starts: true };
    if (this.startsTimer) clearTimeout(this.startsTimer);
    this.startsTimer = setTimeout(() => this.flushStarts(), ARRIVE_SAVE_MS);
  }

  private clearStarts(): void {
    this.startsDraft = null;
    this.timesOpen = { ...this.timesOpen, starts: false };
    this.flushStarts();
  }

  private flushStarts(): void {
    if (this.startsTimer) clearTimeout(this.startsTimer);
    this.startsTimer = null;
    const draft = this.startsDraft;
    const t = this.sel;
    if (draft === undefined || !t || !this.backend) return;
    const found = this.findEvent(t);
    if (!found || (found.event.actual_start ?? null) === draft) {
      this.startsDraft = undefined;
      return;
    }
    const b = this.backend;
    const id = found.event.id;
    const scope = this.scope;
    void this.save("starts", draft, () => b.setActualStart(id, draft, scope)).then(() => {
      this.startsDraft = undefined;
    });
  }

  /** Holding a time stepper's button keeps stepping, so an hour earlier is one press. */
  private startHold(step: () => void): void {
    this.stopHold();
    this.held = false;
    this.holdTimer = setTimeout(() => {
      this.held = true;
      step();
      this.holdRepeat = setInterval(step, REPEAT_MS);
    }, HOLD_MS);
  }

  private stopHold(): void {
    if (this.holdTimer) clearTimeout(this.holdTimer);
    if (this.holdRepeat) clearInterval(this.holdRepeat);
    this.holdTimer = this.holdRepeat = null;
  }

  /** A click on a time stepper's button: one step, unless it ends a hold that already stepped. */
  private tapStep(step: () => void): void {
    if (this.held) this.held = false;
    else step();
  }

  private apply(id: string): void {
    if (!this.backend) return;
    const b = this.backend;
    // An outside calendar waiting to add a lot at once: "outside|add|<feed>" or "outside|notnow|<feed>".
    const waiting = /^outside\|(add|notnow)\|(.+)$/.exec(id);
    if (waiting) {
      const [, choice, feed] = waiting;
      void this.save(`fix|${id}`, id, async () => {
        const n = await b.answerOutside(feed!, choice === "add");
        this.showToast(choice === "add" ? `Added ${n} to your calendar.` : "OK. Those stay off your calendar.");
      });
      return;
    }
    // An added event's outside calendar dropped or changed it: "outside|<choice>|<event id>".
    const outside = /^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(id);
    if (outside) {
      const [, choice, event] = outside;
      void this.save(`fix|${id}`, id, async () => {
        await b.settleOutside(event!, choice as OutsideChoice);
        if (choice === "remove") this.showToast("Removed from your calendar.");
      });
      return;
    }
    void this.save(`fix|${id}`, id, () => b.applySuggestion(id));
  }

  // Drawing

  override render(): TemplateResult {
    const plan = this.plan;
    const board = this.currentBoard();
    // Without what's over, so nothing that's already done asks for attention.
    const shown = this.shownPlan();
    const att: Attention = shown
      ? attention(shown, this.today())
      : { items: [], problems: 0, unassigned: 0, later: 0, laterUnassigned: 0 };
    const wide = this.wide;
    const todo = this.chores ? choresNeedingAttention(this.chores, this.today().minutes).filter((c) => !this.choreDone(c)) : [];
    const chorePanel = this.forPick
      ? this.renderForPick(this.forPick)
      : this.outsideAdd
        ? this.renderOutsideAdd(this.outsideAdd)
      : this.menuEdit
        ? this.renderMenuEditor(this.menuEdit)
        : this.choreEdit
          ? this.renderChoreEditor(this.choreEdit)
          : this.whoFor
            ? this.renderWhoDidIt(this.whoFor)
            : null;
    const label = this.forPick
      ? "Who is this for?"
      : this.outsideAdd
        ? "Add to our calendar"
      : this.menuEdit
        ? "Lunch menu"
        : this.choreEdit
          ? this.choreEdit.template
            ? "Change a chore"
            : "Add a chore"
          : this.whoFor
            ? this.choreDone(this.whoFor)
              ? "Done chore"
              : "Who did it"
            : this.sel
              ? "Change this ride"
              : "Needs attention";
    const panel = html`<aside class="panel" aria-label=${label}>
      ${chorePanel ?? (this.sel && plan ? this.renderEditor(plan) : this.renderAttention(att, todo))}
    </aside>`;
    const rides = this.page === "rides";
    // Wide, the panel runs the full height on the right, beside everything else. Narrower, it
    // slides over the board when opened.
    return html`
      <div class="app ${wide ? "wide" : this.width < PHONE ? "narrow phone" : "narrow"}">
        <div class="col">
          ${this.renderHeader(plan, att, todo.length)} ${rides ? this.renderBanner(plan) : nothing}
          <main>
            ${/* Each tab's page is kept when another is shown, so going back to it doesn't build it
               all again: on the kitchen's Raspberry Pi that's what made switching tabs lag. */ ""}
            ${cache(rides
              ? html`<section class="board-area" aria-label="Everyone’s week">
                  ${board && plan ? (quietWeek(plan) ? this.renderQuiet(plan) : this.renderBoard(board)) : this.renderEmpty()}
                  ${board && shown && !quietWeek(shown) ? this.renderDayRail(shown) : nothing}
                  ${board && this.away ? this.renderBackToToday(this.away) : nothing}
                </section>`
              : this.page === "lunch"
                ? html`<section class="board-area chores-area" aria-label="Lunch">${this.renderLunch()}</section>`
                : html`<section class="board-area chores-area" aria-label="Chores">${this.renderChores()}</section>`)}
            ${!wide && (this.sheet || this.sel || this.choreEdit || this.whoFor || this.menuEdit || this.forPick || this.outsideAdd)
              ? html`<div class="backdrop" @click=${() => this.closePanel()}></div>
                  ${panel}`
              : nothing}
          </main>
        </div>
        ${wide ? panel : nothing}
        ${this.recapOpen && this.page === "chores" && this.chores?.recap ? this.renderRecap(this.chores, this.chores.recap) : nothing}
        ${this.toast
          ? html`<div class="toast" role="status">
              ${this.toast}${this.toastUndo
                ? html`<button type="button" class="toast-undo" @click=${() => this.undoToast()}>Undo</button>`
                : nothing}
            </div>`
          : nothing}
      </div>
    `;
  }

  private closePanel(): void {
    this.closeEditor();
    this.closeChorePanels();
    this.sheet = false;
  }

  private renderHeader(plan: Plan | null, att: Attention, choresDue: number): TemplateResult {
    const problems = att.problems + choresDue;
    void this.tick;
    const now = this.today();
    let status = "";
    let problem: { short: string; detail: string | null; age: string } | null = null;
    if (plan) {
      const tz = plan.time_zone;
      const age = `Plan from ${ago(new Date(plan.updated), new Date(), tz)}`;
      if (this.error) {
        const plain = ["connection_lost", "timeout", "not_running"].includes(this.error.code);
        problem = { short: problemLine(this.error), detail: plain ? null : this.error.message, age };
      } else if (plan.status && !plan.status.ok) {
        problem = { ...calendarProblem(plan.status.error), age };
      } else if (!this.backend?.live) {
        // Live plans are only sent when something changes, so their time isn't when they were checked.
        status = `Updated ${ago(new Date(plan.updated), new Date(), tz)}`;
      }
    }
    const page = (p: Page, label: string, icon: TemplateResult): TemplateResult => html`
      <button type="button" class="seg-btn" aria-pressed=${this.page === p ? "true" : "false"} @click=${() => this.setPage(p)}>
        ${icon}<span class="seg-label">${label}</span>${p === "chores" && this.chores?.recap?.new
          ? html`<span class="new-pill" title=${`${monthName(this.chores.recap)}’s chore recap is ready`}>New</span>`
          : nothing}
      </button>
    `;
    const time = clockAmPm(now.minutes);
    const quiet = !!plan && quietWeek(plan);
    return html`
      <header>
        ${this.showMenu
          ? html`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${svg`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`
          : nothing}
        <div class="titles">
          <h1 class="clock" aria-label=${`${dayLabel(now.date)}, ${time}`}>
            <span class="hm">${time.slice(0, -3)}</span><span class="ampm">${time.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${dayLabel(now.date)}${status ? html`<span class="status"> · ${status}</span>` : nothing}
          </p>
        </div>
        ${plan && !quiet ? this.renderNext(plan, nextUp(plan, now), att) : nothing}
        <div class="controls">
          ${this.wide || (quiet && !choresDue)
            ? nothing
            : html`<button type="button" class="attn-btn ${problems ? "has" : ""}" @click=${() => {
                this.sheet = true;
              }}>
                <span class="attn-label">Needs attention</span> <span class="count">${problems}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${page("rides", "Rides", svg`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${page("chores", "Chores", svg`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch === null ? nothing : page("lunch", "Lunch", svg`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
          ${this.renderThemeButton()}
        </div>
      </header>
      ${problem ? this.renderProblem(problem) : nothing}
    `;
  }

  /**
   * The one switch between the views, in the empty corner above the times it changes. It shows
   * what a tap does: arrows apart to spread the day out by the clock, arrows together to close it up.
   */
  private renderViewToggle(): TemplateResult {
    const expand = this.mode === "compact";
    const label = expand ? "Expand" : "Condense";
    const hint = expand ? "Expand to Timeline: spacing matches the clock" : "Condense to Compact: everything in order, no time scale";
    const arrows = expand
      ? svg`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`
      : svg`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;
    return html`<div class="corner">
      <button type="button" class="view-toggle" title=${hint} aria-label=${hint} @click=${() => this.setMode(expand ? "timeline" : "compact")}>
        ${svg`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${arrows}</svg>`}
        <span class="vt-label">${label}</span>
      </button>
    </div>`;
  }

  /**
   * What's wrong, on one line across the bottom of the header, so it never squeezes what's beside
   * the clock. Tapping it shows the full detail, when there is more to say.
   */
  private renderProblem(p: { short: string; detail: string | null; age: string }): TemplateResult {
    const text = html`<span class="problem-what">${p.short}</span><span class="problem-age"> · ${p.age}</span>`;
    if (!p.detail) return html`<p class="problem-row" role="status">${text}</p>`;
    const open = this.problemOpen;
    return html`<button
      type="button"
      class="problem-row ${open ? "open" : ""}"
      role="status"
      title=${p.detail}
      aria-expanded=${open ? "true" : "false"}
      @click=${() => (this.problemOpen = !open)}
    >
      ${text}${open ? html`<span class="problem-detail">${p.detail}</span>` : html`<span class="problem-more"> · <span class="problem-link">Details</span></span>`}
    </button>`;
  }

  /** The next trip out of the house, big enough to read across the kitchen. */
  private renderNext(plan: Plan, next: NextUp | null, att: Attention): TemplateResult {
    if (!next) {
      const today = this.today().date;
      const open = att.unassigned;
      const later = att.laterUnassigned;
      if (open) {
        const body = html`<span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">${open} ${open === 1 ? "ride needs" : "rides need"} a driver</span>
            <span class="next-stop">${this.wide ? "Pick who drives under Needs attention." : "Tap to pick who drives."}</span>
          </span>`;
        return this.wide
          ? html`<div class="next idle needs">${body}</div>`
          : html`<button type="button" class="next idle needs" @click=${() => (this.sheet = true)}>${body}</button>`;
      }
      if (later) {
        return html`<div class="next idle">
          <span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">All set for the next two days</span>
            <span class="next-stop">${later} ${later === 1 ? "ride needs" : "rides need"} a driver later this week.</span>
          </span>
        </div>`;
      }
      const any = plan.days.some((d) => d.date >= today && d.events.length);
      return html`<div class="next idle">
        <span class="next-eyebrow">All set</span>
        <span class="next-main">
          <span class="next-lead">${any ? "No more trips this week" : "No trips this week"}</span>
          <span class="next-stop">${any ? "Nobody else needs driving anywhere." : "Nobody needs a ride yet."}</span>
        </span>
      </div>`;
    }
    let when: string;
    if (next.late) when = `Should have left at ${clockAmPm(next.start)}`;
    else if (next.ongoing) when = "On the road now";
    else if (next.ahead === 0) when = next.inMinutes < 180 ? `Next trip · in ${duration(next.inMinutes)}` : "Next trip · later today";
    else if (next.ahead === 1) when = "Next trip · tomorrow";
    else when = `Next trip · ${dayWithin(next.date, this.today().date)}`;
    const soon = !next.ongoing && next.ahead === 0 && next.inMinutes <= 30;
    const body = html`
      <span class="next-eyebrow">${when}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${initial(next.name)}</span>
        <span class="next-lead">${next.name} · ${next.lead}</span>
        <span class="next-kids">${next.kids.map((c) => html`<span class="kid-dot" style="background:${c.color}"></span>`)}</span>
        ${next.warn
          ? html`<span class="next-stop warn">${next.warn}</span>`
          : next.stop
            ? html`<span class="next-stop">${next.stop}</span>`
            : nothing}
      </span>
    `;
    const cls = `next ${next.late ? "late" : next.ongoing ? "ongoing" : soon ? "soon" : ""}`;
    return next.target
      ? html`<button type="button" class=${cls} @click=${() => this.open(next.target)}>${body}</button>`
      : html`<div class=${cls}>${body}</div>`;
  }

  /**
   * The week's days down the board's edge: what's on, and what needs sorting out. It slides out
   * while the board scrolls (or a day's heading is tapped) and tucks away a moment later, leaving a
   * small tab to pull it out with. Tapping a day goes to it.
   */
  private renderDayRail(plan: Plan): TemplateResult | typeof nothing {
    if (this.urlDayPicker === false || plan.days.length < 2) return nothing;
    const today = this.today().date;
    const colors = kidColors(plan);
    const shown = this.railShown;
    return html`<div
      class="rail-wrap ${shown ? "out" : ""}"
      @pointerenter=${() => {
        this.railHeld = true;
      }}
      @pointerleave=${() => {
        this.railHeld = false;
      }}
    >
      <button
        type="button"
        class="rail-tab"
        aria-label="Show the days of the week"
        aria-expanded=${shown ? "true" : "false"}
        tabindex=${shown ? -1 : 0}
        @click=${() => this.showRail(4000)}
      >
        <span aria-hidden="true"></span>
      </button>
      <nav class="rail ${plan.days.length > 7 ? "weeks" : ""}" aria-label="Days" ?inert=${!shown}>
        ${plan.days.map((d) => {
          const problems = problemCount(d);
          const n = d.events.length;
          const dots = d.events.slice(0, 4).map((e) => (e.own ? OWN_COLOR.color : (colors.get(e.kid)?.color ?? kidColor(0).color)));
          const label = `${dayLabel(d.date)}: ${n ? `${n} ${n === 1 ? "activity" : "activities"}` : "nothing planned"}${problems ? `, ${problems} to sort out` : ""}`;
          return html`<button
            type="button"
            class="rail-day ${d.date === today ? "today" : ""} ${d.date === this.pinDay ? "here" : ""}"
            aria-label=${label}
            aria-current=${d.date === this.pinDay ? "date" : "false"}
            @click=${() => {
              this.goToDay(d.date, true);
              this.showRail();
            }}
          >
            <span class="rd-wd">${d.date === today ? "Today" : shortDay(d.date)}</span>
            <span class="rd-num">${Number(d.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${dots.length ? dots.map((c) => html`<span class="rd-dot" style="background:${c}"></span>`) : html`<span class="rd-free">free</span>`}
            </span>
            ${problems ? html`<span class="rd-badge" aria-hidden="true">${problems}</span>` : nothing}
          </button>`;
        })}
      </nav>
    </div>`;
  }

  /**
   * Under the last day: where the board ends, and a quiet button for the week after, up to four
   * weeks. Asking for more takes a moment, while Home Assistant plans those days.
   */
  private renderBoardEnd(label: string, colH: number): TemplateResult {
    const have = this.plan?.days.length ?? 0;
    const loading = have < this.daysWanted && this.moreTimer !== null;
    const more = have < MAX_DAYS && this.backend !== null;
    return html`<div class="board-end" style="top:${colH + 14}px">
      <span class="empty">That’s everything through ${label}.</span>
      ${more
        ? html`<button type="button" class="more-days" ?disabled=${loading} @click=${() => this.showDays(have + MORE_DAYS)}>
            ${loading ? "Getting next week…" : "Show next week"}
          </button>`
        : nothing}
    </div>`;
  }

  /** Asks for `days` days from today: another week, or back to two. */
  private showDays(days: number): void {
    const want = Math.min(MAX_DAYS, Math.max(DAYS, days));
    if (this.moreTimer) clearTimeout(this.moreTimer);
    this.moreTimer = null;
    this.daysWanted = want;
    this.backend?.showDays(want);
    if ((this.plan?.days.length ?? 0) >= want) return;
    this.moreTimer = setTimeout(() => {
      // Never came (no live updates, say): settle for what's there, so the button works again.
      this.moreTimer = null;
      this.daysWanted = Math.max(DAYS, this.plan?.days.length ?? DAYS);
    }, MORE_WAIT_MS);
  }

  /** A small button back to today, or to now, once the board has scrolled away from it. */
  private renderBackToToday(away: string): TemplateResult {
    const [dir, what] = away.split("|") as ["up" | "down", string];
    return html`<button type="button" class="back-today" @click=${() => this.scrollToNow(true)}>
      ${svg`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${dir === "down" ? "transform:rotate(180deg)" : ""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${what === "Now" ? "Back to now" : "Today"}</span>
    </button>`;
  }

  /** Nothing on any kid's calendar all week: say so, and how things get here. */
  private renderQuiet(plan: Plan): TemplateResult {
    const kids = kidIds(plan);
    const drivers = driverIds(plan);
    const colors = kidColors(plan);
    const kidNames = kids.map((k) => kidName(plan, k));
    return html`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${kids.slice(0, 3).map(
            (k, i) => svg`<circle cx=${50 + i * 30} cy="80" r="11" fill=${colors.get(k)!.color} opacity="0.9" />`,
          )}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${possessives(kidNames)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${kids.map((k) => {
          const c = colors.get(k)!;
          return html`<div class="qw-person" style="--c:${c.color};--rgb:${c.rgb}">
            <span class="avatar" aria-hidden="true">${initial(kidName(plan, k))}</span>
            <span class="qw-name">${kidName(plan, k)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`;
        })}
        ${drivers.map(
          (d) => html`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${initial(driverName(plan, d))}</span>
            <span class="qw-name">${driverName(plan, d)}</span>
            <span class="qw-sub">No trips</span>
          </div>`,
        )}
      </div>
      <ol class="qw-steps">
        <li>
          <span class="qw-num">1</span>
          <span><strong>Add it to the family calendar</strong>Start the title with who it’s for, and put the address in the event’s location so drive times come out right.</span>
        </li>
        <li>
          <span class="qw-num">2</span>
          <span><strong>MyDashLight plans the rides</strong>Leave times, clashes, and who’s free to drive, worked out for you.</span>
        </li>
        <li>
          <span class="qw-num">3</span>
          <span><strong>Tap a ride to change it</strong>Changes are saved in the event’s notes in Google Calendar.</span>
        </li>
      </ol>
    </div>`;
  }

  private toggleMenu = (): void => {
    this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }));
  };

  private renderBanner(plan: Plan | null): TemplateResult | typeof nothing {
    if (plan?.needs_setup === "events_calendar") {
      return html`<div class="notice-bar" role="status">
        Pick your family calendar to see the week: in Home Assistant, open Settings &gt; Devices &amp; services &gt; MyDashLight &gt;
        Configure &gt; Calendars.
      </div>`;
    }
    const n = plan?.unavailable_calendars.length ?? 0;
    if (!n) return nothing;
    return html`<div class="notice-bar" role="status">
      Couldn’t read ${n === 1 ? "one calendar" : `${n} calendars`} just now, so some activities may be missing. MyDashLight tries again every
      minute.
    </div>`;
  }

  private renderEmpty(): TemplateResult {
    if (this.error) {
      return html`<div class="empty-state">
        <p class="big">Can’t load the rides</p>
        <p>${this.error.message}</p>
        <button type="button" class="btn dark" @click=${() => void this.backend?.refresh()}>Try again</button>
      </div>`;
    }
    return html`<div class="empty-state"><p class="big">Loading the week…</p></div>`;
  }

  /**
   * A day's heading: the date line, with its all-day row glued under it. Tapping the date goes to
   * that day and brings out the others. The pinned copy is a stand-in for the real heading, so it
   * isn't a stop for the keyboard.
   */
  private renderHead(d: DayHead, pinned = false): TemplateResult {
    return html`<div class="dh-line">
        <button
          type="button"
          class="dh-jump"
          tabindex=${pinned ? -1 : 0}
          aria-label=${`${d.label}: go to this day`}
          @click=${() => this.tapHead(d.date)}
        >
          <span class="label">${d.label}</span>${d.tag ? html`<span class="tag">${d.tag}</span>` : nothing}
        </button>
        <span class="sub ${d.warn ? "warn" : ""}">${d.sub}</span>
        ${d.inline ? html`<div class="dh-chips">${d.allDay.slice(0, d.inline).map((c) => this.renderStripChip(d, c, pinned))}</div>` : nothing}
      </div>
      ${d.allDay.length > d.inline
        ? html`<div class="day-strip" style="padding-left:${GUTTER}px">
            ${d.allDay.slice(d.inline).map((c) => this.renderStripChip(d, c, pinned))}
          </div>`
        : nothing}`;
  }

  /** One all-day chip, up on the date line or on a line under it. */
  private renderStripChip(d: DayHead, c: AllDayChip, pinned: boolean): TemplateResult {
    const inside = html`<span class="strip-title">${c.title}</span>${c.note ? html`<span class="strip-note">${c.note}</span>` : nothing}${c.notes ? NOTE : nothing}`;
    const pick = c.pick;
    const stay = c.stay ?? c.canStay;
    const outside = c.outside;
    if (outside) {
      return html`<button
        type="button"
        class="strip-chip outside ${c.color ? "" : "plain"}"
        style=${c.color ? `--c:${c.color.color};--rgb:${c.color.rgb};--ink:${c.color.ink}` : ""}
        tabindex=${pinned ? -1 : 0}
        aria-label=${`${c.title}, from ${c.note}. Not on your calendar. Tap to add it`}
        @click=${() => this.openOutside(d.date, outside.feed, outside.key)}
      >
        ${inside}
      </button>`;
    }
    if (stay) {
      return html`<button
        type="button"
        class="strip-chip ${c.stay ? "hotel" : "maybe"} ${c.cancelled ? "skipped" : ""} ${c.color ? "" : "plain"} ${c.notes ? "noted" : ""}"
        style=${c.color ? `--c:${c.color.color};--rgb:${c.color.rgb};--ink:${c.color.ink}` : ""}
        tabindex=${pinned ? -1 : 0}
        data-note=${c.notes || nothing}
        aria-label=${`${c.title}: ${c.note}. ${c.stay ? "Pick who’s staying" : "Staying here? Pick who"}`}
        @click=${() => this.openStayPick(d.date, stay)}
      >
        ${inside}
      </button>`;
    }
    return pick
      ? html`<button
          type="button"
          class="strip-chip warn plain pick"
          tabindex=${pinned ? -1 : 0}
          data-note=${c.notes || nothing}
          aria-label=${`${c.title}: ${c.note} Pick who it’s for`}
          @click=${() => this.openForPick(d.date, pick)}
        >
          ${inside}
        </button>`
      : html`<span
          class="strip-chip ${c.warn ? "warn" : ""} ${c.cancelled ? "skipped" : ""} ${c.color ? "" : "plain"} ${c.notes ? "noted" : ""}"
          style=${c.color ? `--c:${c.color.color};--rgb:${c.color.rgb};--ink:${c.color.ink}` : ""}
          tabindex=${c.notes && !pinned ? 0 : nothing}
          data-note=${c.notes || nothing}
          >${inside}</span
        >`;
  }

  private renderBoard(b: Board): TemplateResult {
    const sel = this.sel;
    // Each kid's copy of one calendar event lights up together: it's one event to change.
    const found = sel ? this.findEvent(sel) : null;
    const selIds = new Set(
      !found
        ? []
        : found.event.own
          ? [found.event.id]
          : found.day.events.filter((x) => !x.own && x.event_id === found.event.event_id).map((x) => x.id),
    );
    const isSel = (t: Target | null): boolean => !!t && !!sel && t.day === sel.day && selIds.has(t.event);
    const pinned = b.dayHeads.find((h) => h.date === this.pinDay) ?? b.dayHeads[0];
    const W = b.width;
    // The columns end with the last day. The room under them only lets that day scroll up to the
    // top, so a line there says the board ends rather than leaving empty columns running on.
    const last = b.dayHeads[b.dayHeads.length - 1];
    const colH = Math.max(b.height + 8, 192);
    // Cards and the add-ons built onto them, drawn back to front so each add-on tucks behind.
    type Piece =
      | { t: "link"; x: Board["links"][number]; z: number }
      | { t: "prep"; x: Board["preps"][number]; z: number }
      | { t: "card"; x: Board["cards"][number]; z: number }
      | { t: "ride"; x: Board["rides"][number]; z: number };
    const MAIN = 100;
    const stack: Piece[] = [
      ...b.links.map((x): Piece => ({ t: "link", x, z: x.layer ?? 0 })),
      ...b.preps.map((x): Piece => ({ t: "prep", x, z: x.layer ?? MAIN - 1 })),
      ...b.cards.map((x): Piece => ({ t: "card", x, z: x.layer ?? MAIN })),
      ...b.rides.map((x): Piece => ({ t: "ride", x, z: x.layer ?? MAIN + 1 })),
    ].sort((p, q) => p.z - q.z);
    return html`
      <div
        class="scroller"
        @pointerdown=${this.onDown}
        @pointermove=${this.onMove}
        @pointerup=${this.onUp}
        @pointercancel=${this.onUp}
        @click=${this.onClickCapture}
        @scroll=${this.onScroll}
        @wheel=${this.touchListener}
        @touchstart=${this.touchListener}
      >
        <div class="heads" style="width:${W}px">
          ${this.renderViewToggle()}
          ${b.columns.map(
            (c) => html`<div class="col-head ${c.kind} ${isLeader(this.chores, c.id) ? "leader" : ""}" style="left:${c.x}px;width:${c.w}px;--c:${c.dot};--rgb:${c.rgb}">
              <span class="avatar ${c.kind}" aria-hidden="true">${initial(c.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${c.name}</span>${this.renderScore(c.id)}</span>
                <span class="sub-row"
                  ><span class="sub ${c.subWarn ? "warn" : ""}">${c.sub}</span>${c.kind === "kid" ? this.renderLunchChip(c.id, true) : nothing}</span
                >
              </span>
            </div>`,
          )}
        </div>
        ${pinned
          ? html`<div class="pinned" aria-hidden="true" style="width:${W}px;height:${pinned.h}px;margin-bottom:${-pinned.h}px">
              ${this.renderHead(pinned, true)}
            </div>`
          : nothing}
        <div class="canvas" style="width:${W}px;height:${Math.max(b.height + 400, 600)}px">
          ${b.columns.map(
            (c) =>
              html`<div
                class="col-bg ${c.kind}"
                style="left:${c.x}px;width:${c.w}px;height:${colH}px;--rgb:${c.rgb}"
              ></div>`,
          )}
          <span class="sep" style="left:${b.sepX}px;height:${colH}px"></span>
          ${last ? this.renderBoardEnd(last.label, colH) : nothing}
          ${b.dayHeads.map(
            (d) => html`<div class="day-head" style="top:${d.y}px;width:${W}px;height:${d.h}px">${this.renderHead(d)}</div>`,
          )}
          ${b.empties.map((x) => html`<span class="empty" style="top:${x.y}px">${x.text}</span>`)}
          ${b.grid.map((g) => html`<div class="grid ${g.strong ? "strong" : ""}" style="top:${g.y}px;width:${W - 60}px"></div>`)}
          ${b.hours.map((h) => html`<span class="hour" style="top:${h.y}px">${h.label}</span>`)}
          ${repeat(
            b.bands,
            (x) => x.key,
            (x) =>
              html`<div
                class="band"
                aria-hidden="true"
                style="left:${x.x}px;top:${x.y}px;width:${x.w}px;height:${x.h}px;background:rgba(${x.color.rgb},0.10);border-color:rgba(${x.color.rgb},0.45)"
              ></div>`,
          )}
          ${repeat(
            b.busy,
            (x) => x.key,
            (x) =>
              html`<div class="busy" style="left:${x.x}px;top:${x.y}px;width:${x.w}px;height:${x.h}px">
                <span style="top:${x.labelY}px">${x.label}</span>
              </div>`,
          )}
          ${repeat(
            b.windows,
            (x) => x.key,
            (x) =>
              html`<div class="window" aria-hidden="true" style="left:${x.x}px;top:${x.y}px;width:${x.w}px;height:${x.h}px">
                <span>${x.label}</span>
              </div>`,
          )}
          ${repeat(
            stack,
            (p) => p.x.key,
            (p) => {
              if (p.t === "link") {
                const x = p.x;
                return html`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${x.x}px;top:${x.y}px;width:${x.w}px;height:${x.h}px;border-color:${x.color.color};background:linear-gradient(rgba(${x.color.rgb},0.11), rgba(${x.color.rgb},0.11)), var(--surface)"
                ></div>`;
              }
              if (p.t === "prep") {
                const x = p.x;
                return html`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${x.x}px;top:${x.y}px;width:${x.w}px;height:${x.h}px;border-color:${x.color.color};background:linear-gradient(rgba(${x.color.rgb},0.11), rgba(${x.color.rgb},0.11)), var(--surface);color:${x.color.ink}"
                >
                  ${x.label}
                </div>`;
              }
              if (p.t === "ride") {
                const x = p.x;
                return html`<button
                  type="button"
                  class="ride ${x.dashed ? "dashed" : ""} ${x.clash ? "clash" : ""} ${x.h >= 120 ? "tall" : ""}"
                  aria-label=${x.aria}
                  style="left:${x.x}px;top:${x.y}px;width:${x.w}px;height:${x.h}px;padding-top:${3 + (x.tuckTop ?? 0)}px;padding-bottom:${3 + (x.tuckBottom ?? 0)}px"
                  @click=${() => this.open(x.target)}
                >
                  <span class="l1">${x.l1}</span>${x.show2
                    ? html`<span class="l2" style="-webkit-line-clamp:${x.lines2}">${x.l2}</span>`
                    : nothing}
                </button>`;
              }
              const x = p.x;
              const k = x.color;
              const bg = x.skipped
                ? `repeating-linear-gradient(135deg, rgba(${k.rgb},0.10) 0px, rgba(${k.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`
                : x.stayed
                ? `repeating-linear-gradient(135deg, rgba(${k.rgb},0.24) 0px, rgba(${k.rgb},0.24) 6px, rgba(${k.rgb},0.08) 6px, rgba(${k.rgb},0.08) 12px), var(--surface)`
                : `linear-gradient(rgba(${k.rgb},0.15), rgba(${k.rgb},0.15)), var(--surface)`;
              const out = x.outside ? x.event.outside : undefined;
              return html`<button
                type="button"
                class="card ${x.wrap ? "wrap" : ""} ${isSel(x.target) ? "sel" : ""} ${x.clash ? "clash" : ""} ${x.skipped ? "skipped" : ""} ${x.cut ? "cut" : ""} ${x.event.notes ? "noted" : ""} ${out ? "outside" : ""}"
                aria-label=${out ? `${x.aria}. From ${out.name}, not on your calendar. Tap to add it` : x.aria}
                data-note=${x.event.notes || nothing}
                style="left:${x.x}px;top:${x.y}px;width:${x.w}px;height:${x.h}px;${out ? "" : `background:${bg};`}border-color:${x.clash ? "var(--bad)" : `rgba(${k.rgb},${out ? 0.6 : 0.45})`};--c:${k.color};--rgb:${k.rgb};--ring:${k.color}"
                @click=${() => (out ? this.openOutside(x.target.day, out.feed, out.key) : this.open(x.target))}
              >
                ${x.event.notes ? NOTE : nothing}
                <span class="top">
                  <span class="title">${x.title}</span>
                  <span class="time">${x.time}${x.inline && x.drop
                    ? html`<span class="line tone-${x.drop.tone} inline"> · ${x.drop.text}</span>`
                    : nothing}</span>
                  ${x.showDrop && x.drop && !x.inline ? html`<span class="line tone-${x.drop.tone}">${x.drop.text}</span>` : nothing}
                </span>
                ${x.showPick && x.pick ? html`<span class="line tone-${x.pick.tone}">${x.pick.text}</span>` : nothing}
                ${x.flag ? html`<span class="line flag tone-${x.flag.tone}">${x.flag.text}</span>` : nothing}
              </button>`;
            },
          )}
          ${repeat(
            b.stays,
            (x) => x.key,
            (x) =>
              html`<button
                type="button"
                class="stay ${x.cut ? "cut" : ""}"
                style="left:${x.x}px;top:${x.y}px;width:${x.w}px;height:${x.h}px;border-color:${x.color.color};background:repeating-linear-gradient(135deg, rgba(${x.color.rgb},0.28) 0px, rgba(${x.color.rgb},0.28) 5px, var(--surface) 5px, var(--surface) 10px)"
                @click=${() => this.open(x.target)}
              >
                <span class="l1" style="color:${x.color.ink}">${x.l1}</span><span class="l2">${x.l2}</span>
              </button>`,
          )}
          ${repeat(
            b.trips,
            (x) => x.key,
            (x) =>
              html`<button
                type="button"
                class="trip ${x.bad ? "bad" : ""} ${x.stops ? "list" : ""} ${x.h >= 120 ? "tall" : ""}"
                aria-label=${x.aria}
                style="left:${x.x}px;top:${x.y}px;width:${x.w}px;height:${x.h}px"
                @click=${() => this.open(x.target)}
              >
                <span class="l1">${x.l1}${x.kids.map((c) => html`<span class="kid-dot" style="background:${c}"></span>`)}</span>
                ${x.show2 ? html`<span class="l2">${x.l2}</span>` : nothing}
                ${x.stops
                  ? x.stops.map((s) =>
                      s.target
                        ? html`<span
                            class="stop link ${s.warn ? "warn" : ""} ${isSel(s.target!) ? "sel" : ""}"
                            @click=${(ev: Event) => {
                              ev.stopPropagation();
                              this.open(s.target!);
                            }}
                            >${s.text}</span
                          >`
                        : html`<span class="stop ${s.warn ? "warn" : ""}">${s.text}</span>`,
                    )
                  : nothing}
                ${x.show3 ? html`<span class="l3">${x.l3}</span>` : nothing}
              </button>`,
          )}
          ${repeat(
            b.overlaps,
            (x) => x.key,
            (x) => html`<div class="overlap" aria-hidden="true" style="left:${x.x}px;top:${x.y}px;width:${x.w}px;height:${x.h}px"></div>`,
          )}
          ${repeat(
            b.marks,
            (x) => x.key,
            (x) =>
              html`<span class="mark" style="left:${x.x}px;top:${x.y}px;${x.right ? "transform:translateX(-100%)" : ""}">${x.text}</span>`,
          )}
          ${repeat(
            b.folds,
            (x) => x.key,
            (x) => html`<div class="fold" style="top:${x.y}px;width:${W - 60}px;height:${x.h}px" aria-hidden="true">
                ${foldEdges(W - 60, x.h)}
              </div>
              <span class="fold-label" style="top:${x.y + x.h / 2 - 9}px" title="${clockAmPm(x.from)} to ${clockAmPm(x.to)}">${x.label}</span>`,
          )}
          ${b.now
            ? html`<div class="now-line" aria-hidden="true" style="top:${b.now.y - 1.5}px;width:${W - 56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${b.now.y - 9}px">${b.now.label}</span>`
            : nothing}
        </div>
      </div>
    `;
  }

  private renderAttention(att: Attention, todo: Chore[]): TemplateResult {
    const { items, problems, later } = att;
    const plan = this.plan;
    const total = problems + todo.length;
    const chores = this.chores;
    const showChores = !!chores && !noChoresYet(chores);
    return html`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${total ? "bad" : "ok"}">${total}</span>
        ${this.wide ? nothing : html`<button type="button" class="btn dark" @click=${() => (this.sheet = false)}>Done</button>`}
      </div>
      ${showChores
        ? html`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${todo.length
              ? html`<div class="attn-chores">${todo.map((c) => this.renderChoreRow(c, true))}</div>`
              : html`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`
        : html`<p class="panel-sub">Rides in the next two days</p>`}
      ${plan && !problems
        ? html`<div class="all-clear">
            <span class="check" aria-hidden="true">${svg`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${quietWeek(plan)
              ? "Nothing needs you this week."
              : later
                ? `Nothing for the next two days. ${later} more later this week, marked on the days above.`
                : "Every ride is covered and nobody is double-booked."}</span>
          </div>`
        : nothing}
      ${items.map(
        (it) => html`<div class="issue ${it.tone}">
          <div class="issue-main">
            <span class="glyph" aria-hidden="true">${it.tone === "heads_up" ? "i" : "!"}</span>
            <div class="issue-text">
              ${it.pick
                ? html`<button type="button" class="issue-title" @click=${() => it.pick && this.openForPick(it.pick.day, it.pick.id)}>${it.title}</button>`
                : it.target
                  ? html`<button type="button" class="issue-title" @click=${() => this.open(it.target, true)}>${it.title}</button>`
                  : html`<strong class="issue-title">${it.title}</strong>`}
              <span class="issue-body"
                >${it.parts
                  ? it.parts.map((part) =>
                      typeof part === "string"
                        ? part
                        : html`<button type="button" class="issue-link" @click=${() => this.open(part.target, true)}>${part.text}</button>`,
                    )
                  : it.body}</span
              >
            </div>
          </div>
          ${it.suggestions.length
            ? html`<div class="fixes">
                ${it.suggestions.map(
                  (s) => html`<button
                    type="button"
                    class="fix"
                    ?disabled=${!!this.pending}
                    @click=${() => this.apply(s.id)}
                  >
                    <span class="fix-label">${this.pending?.key === `fix|${s.id}` ? "Saving…" : s.label}</span>
                    <span class="fix-note">${s.note}</span>
                  </button>`,
                )}
              </div>`
            : nothing}
        </div>`,
      )}
      ${this.wide && plan && !quietWeek(plan) && this.page === "rides" ? this.renderLegend() : nothing}
    `;
  }

  // Lunch

  private kidColorOf(kid: string): { color: string; rgb: string; ink: string } {
    const fromPlan = this.plan ? kidColors(this.plan).get(kid) : undefined;
    if (fromPlan) return fromPlan;
    const i = this.lunch?.kids.findIndex((k) => k.id === kid) ?? -1;
    return kidColor(Math.max(0, i));
  }

  /** "Buy today" or "Bring tomorrow" on a kid's column: what to pack for, glanceable. The small one
   * in a column's heading always shows the whole word; the line beside it gives way instead. */
  private renderLunchChip(kid: string, small = false): TemplateResult | typeof nothing {
    const data = this.lunch;
    const k = data?.kids.find((x) => x.id === kid);
    if (!data || !k) return nothing;
    void this.tick;
    const now = this.today();
    const chip = lunchChip(k, now.date, now.minutes, this.lunchDraft);
    if (!chip) return nothing;
    const word = LUNCH_WORD[chip.lunch];
    const title = `${word} lunch ${chip.when}${chip.menu ? `: ${chip.menu}` : ""}`;
    return html`<span class="lunch-chip ${chip.lunch} ${small ? "small" : ""}" title=${title}
      >${chip.lunch === "bring" ? BAG : TRAY}<span class="lunch-chip-text"
        >${word}${small ? nothing : ` ${chip.when}`}${!small && chip.menu ? html`<span class="lunch-chip-menu"> · ${chip.menu}</span>` : nothing}</span
      ></span
    >`;
  }

  /** The Lunch tab: each kid's month, Monday to Friday like the printed menu. Tap a day to switch. */
  private renderLunch(): TemplateResult {
    const data = this.lunch;
    if (data === undefined) return html`<div class="chores-message"><p>Loading lunches…</p></div>`;
    if (data === null) {
      return html`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;
    }
    const months = lunchMonths(data);
    const month = this.lunchMonth && months.includes(this.lunchMonth) ? this.lunchMonth : monthOf(data.today);
    const at = months.indexOf(month);
    const go = (by: number): void => {
      const m = months[at + by];
      if (m) this.lunchMonth = m;
    };
    // One kid's month can fill the tab, with room for each day's whole menu.
    const shown = data.kids.some((k) => k.id === this.lunchKid) ? this.lunchKid : null;
    const kids = shown ? data.kids.filter((k) => k.id === shown) : data.kids;
    // Every card stays, the others just hidden while one is expanded: expanding and going back
    // to everyone then only redraws, instead of building the cards again.
    const status =
      data.status && !data.status.ok
        ? html`<p class="field-hint bad">Couldn’t read the calendars just now${data.status.error ? `: ${data.status.error}` : ""}. Showing the last read.</p>`
        : nothing;
    return html`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${at <= 0} @click=${() => go(-1)}>
            ${svg`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${monthTitle(month)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${at < 0 || at >= months.length - 1} @click=${() => go(1)}>
            ${svg`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
          </button>
        </div>
        <span class="chores-hint"
          >${this.menuMode
            ? "Tap a day to add or change what’s served."
            : month < monthOf(data.today)
              ? "This month is over, so its lunches can’t be changed."
              : "Tap a day to switch between Buy and Bring. Tap a weekday to set the whole month."}</span
        >
        <button
          type="button"
          class="btn ${this.menuMode ? "dark" : ""}"
          aria-pressed=${this.menuMode ? "true" : "false"}
          @click=${() => {
            this.menuMode = !this.menuMode;
            this.menuEdit = null;
          }}
        >
          ${this.menuMode ? "Done" : html`${PENCIL} Edit menus`}
        </button>
      </div>
      ${status}
      <div class="chore-cols lunch-cols ${shown ? "wide" : ""}" style="--n:${kids.length}">
        ${repeat(
          data.kids,
          (k) => k.id,
          (k) => this.renderLunchCard(data, k, month, k.id === shown, shown !== null && k.id !== shown),
        )}
      </div>
      <p class="message-aside">
        Each day’s lunch is an all-day event on the lunch calendar that starts with the kid’s name, like
        <strong>${data.kids[0]?.name ?? "Ava"} Lunch: Pizza</strong>, with the rest of the menu in its notes and the Bring
        or Buy pick at the end. Menus can
        come from the school’s menu feed (set in Home Assistant under MyDashLight’s options, Lunch), a calendar file
        imported once a month, or <strong>Edit menus</strong> here.
        Days off come from <strong>No School</strong> all-day events on the family calendar. A day nobody picked gets the kid’s default, set in
        Home Assistant under MyDashLight’s options. For a Pack lunch reminder, add a School days chore set to
        <strong>Only on Bring lunch days</strong>.
      </p>
    </div>`;
  }

  private renderLunchCard(data: LunchPayload, k: KidLunches, month: string, wide: boolean, hidden = false): TemplateResult {
    const color = this.kidColorOf(k.id);
    const weeks = monthGrid(data, k, month, this.lunchDraft);
    // A month that's over counts all its school days, to check against the school's lunch bill.
    const over = month < monthOf(data.today);
    const counts = monthCounts(weeks, over);
    const cells = weeks.flat();
    const days = cells.filter((c) => !c.outside && !c.past && c.lunch);
    const offs = k.days_off.filter((d) => monthOf(d.first) <= month && month <= monthOf(d.last));
    const column = (wd: number): LunchCell[] => days.filter((c) => weekday(c.date) === wd);
    const setColumn = (wd: number): void => {
      const col = column(wd);
      if (!col.length) return;
      const to: Lunch = col.every((c) => c.lunch === "bring") ? "buy" : "bring";
      void this.saveLunch(
        k.id,
        col.map((c) => c.date),
        to,
      );
    };
    const sub =
      counts.bring + counts.buy
        ? `${counts.bring} Bring · ${counts.buy} Buy${month === monthOf(data.today) ? " left this month" : ""}`
        : over
          ? "No school days this month"
          : "No school days left this month";
    return html`<section ?hidden=${hidden} class="chore-col lunch-card ${wide ? "wide" : ""}" style="--c:${color.color};--rgb:${color.rgb};--k:${color.ink}" aria-label=${`${k.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${initial(k.name)}</span>
        <span class="ch-text">
          <span class="name">${k.name}</span>
          <span class="sub">${sub}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${LUNCH_WORD[k.default]} unless picked</span>
          ${data.kids.length < 2
            ? nothing
            : html`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${wide ? "Show everyone’s lunches" : `Expand ${k.name}’s lunches to show each day’s whole menu`}
                @click=${() => (this.lunchKid = wide ? null : k.id)}
              >
                ${wide ? COLLAPSE : EXPAND}${wide ? "Show everyone" : "Expand to pick"}
              </button>`}
        </span>
      </div>
      ${k.menu_feed && !k.menu_feed.ok
        ? html`<p class="field-hint bad">Couldn’t read the school menu feed${k.menu_feed.error ? `: ${k.menu_feed.error}` : ""}.</p>`
        : nothing}
      <div class="lunch-grid ${over ? "over" : ""}" role="grid" aria-label=${`${k.name}, ${monthTitle(month)}`}>
        ${["Mon", "Tue", "Wed", "Thu", "Fri"].map(
          (w, i) => html`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!column(i).length}
            aria-label=${`${column(i).every((c) => c.lunch === "bring") ? "Buy" : "Bring"} every ${w} left in ${monthTitle(month)} for ${k.name}`}
            @click=${() => setColumn(i)}
          >
            ${w}
          </button>`,
        )}
        ${cells.map((c) => this.renderLunchCell(k, c, wide))}
      </div>
      ${offs.length
        ? html`<p class="lunch-offs">
            No school:
            ${offs
              .map((d) => {
                const a = d.first < `${month}-01` ? `${month}-01` : d.first;
                const b = monthOf(d.last) > month ? addDays(`${nextMonth(month)}-01`, -1) : d.last;
                const range = a === b ? shortDate(a) : `${shortDate(a)}–${shortDate(b)}`;
                return `${range} ${offLabel(d.title)}`;
              })
              .join(" · ")}
          </p>`
        : nothing}
    </section>`;
  }

  private renderLunchCell(k: KidLunches, c: LunchCell, wide = false): TemplateResult {
    if (c.outside) return html`<span class="lunch-day outside" aria-hidden="true"></span>`;
    if (c.off !== null || !c.lunch) {
      return html`<span class="lunch-day off ${c.today ? "today" : ""}" title=${c.off ?? ""}>
        <span class="lunch-num">${c.day}</span><span class="lunch-word">No school</span>
      </span>`;
    }
    const lunch = c.lunch;
    const to: Lunch = lunch === "buy" ? "bring" : "buy";
    const menu = c.menu ? `, ${c.menu}` : "";
    const editing = this.menuMode;
    const sel = this.menuEdit?.date === c.date && this.menuEdit.kids.includes(k.id);
    const label = editing
      ? `${k.name}, ${dayLabel(c.date)}${menu || ", no menu yet"}. Tap to ${c.menu ? "change" : "add"} the menu.`
      : `${k.name}, ${dayLabel(c.date)}: ${LUNCH_WORD[lunch]}${c.picked ? "" : " (not picked yet)"}${menu}. Tap to ${LUNCH_WORD[to]}.`;
    return html`<button
      type="button"
      class="lunch-day ${lunch} ${c.picked ? "picked" : "unpicked"} ${c.past ? "past" : ""} ${c.today ? "today" : ""} ${editing ? "editing" : ""} ${sel ? "sel" : ""}"
      ?disabled=${c.past && !editing}
      aria-label=${label}
      @click=${() => (editing ? this.editMenu(k, c.date) : void this.saveLunch(k.id, [c.date], to))}
    >
      <span class="lunch-num">${c.day}</span>
      <span class="lunch-word">${lunch === "bring" ? BAG : TRAY}${LUNCH_WORD[lunch]}</span>
      ${c.menu
        ? html`<span class="lunch-menu">${c.menu}</span>${wide && c.sides ? html`<span class="lunch-sides">${c.sides}</span>` : nothing}`
        : editing
          ? html`<span class="lunch-menu add">${PLUS} Menu</span>`
          : nothing}
    </button>`;
  }

  // Chores

  /** One chore: tap anywhere on it to check it off, or to open it again. In Needs attention
   * (``panel``) it says whose it is, and what doing it would earn now as a quiet "+2". */
  private renderChoreRow(c: Chore, panel = false): TemplateResult {
    const data = this.chores!;
    const done = this.choreDone(c);
    const kid = data.kids.findIndex((k) => k.id === c.kid);
    const color = (this.plan ? kidColors(this.plan).get(c.kid) : undefined) ?? kidColor(Math.max(0, kid));
    const name = data.kids[kid]?.name ?? "";
    const want = this.choreDraft.get(c.id);
    const shown: Chore =
      want === undefined || draftMatches(c, want)
        ? c
        : { ...c, state: want === false ? "open" : want === true ? "done" : want, done_at: want === false ? null : new Date().toISOString() };
    const by = done && shown.done_by && shown.done_by !== c.kid ? (data.people?.find((p) => p.id === shown.done_by)?.name ?? shown.done_by_name ?? null) : null;
    const note = `${choreNote(shown, data.today, data.time_zone)}${by ? ` · by ${by}` : ""}`;
    const canTap = done || isDoable(c);
    const flash = done ? this.pointsFlash.get(c.id) : undefined;
    // Quiet on purpose: a word beside the note, not a badge.
    const grabs = !done && upForGrabs(c, Date.now());
    const worth = panel && !done ? worthNow(c, data) : null;
    const label = `${panel ? `${name}: ` : ""}${c.title}. ${note ? `${note}. ` : ""}${grabs ? "Up for grabs. " : ""}${worth ? `Worth ${pointsText(worth)}. ` : ""}${flash ? `Earned ${pointsText(flash)}. ` : ""}${done ? "Done." : "Tap when it’s done."}`;
    const body = html`<span class="box" aria-hidden="true"
        >${done
          ? svg`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${isSkip(shown.state) ? "M6 12h12" : "M5 12.5l4.5 4.5L19 7.5"}/></svg>`
          : nothing}</span
      >
      ${c.icon ? html`<span class="chore-icon" aria-hidden="true">${c.icon}</span>` : nothing}
      <span class="chore-text">
        <span class="chore-title">${panel ? html`<span class="chore-kid">${name}</span> · ` : nothing}${c.title}</span>
        ${note || grabs
          ? html`<span class="chore-note">${note}${grabs ? html`<span class="grabs">${note ? " · " : ""}up for grabs</span>` : nothing}</span>`
          : nothing}
      </span>
      ${flash
        ? html`<span class="pts-flash" aria-hidden="true">+${pointsText(flash)}</span>`
        : worth
          ? html`<span class="chore-worth" aria-hidden="true">+${pointsText(worth)}</span>`
          : nothing}`;
    const cls = `chore ${done ? "done" : ""} ${isSkip(shown.state) ? "skipped" : ""} ${c.state === "overdue" && !done ? "overdue" : ""} ${canTap ? "" : "later"}`;
    const style = `--c:${color.color};--rgb:${color.rgb};--k:${color.ink}`;
    return canTap
      ? html`<button type="button" class=${cls} style=${style} aria-pressed=${done ? "true" : "false"} aria-label=${label} @click=${() => this.tapChore(c)}>
          ${body}
        </button>`
      : html`<div class=${cls} style=${style}>${body}</div>`;
  }

  /** Last month's chore recap, over the whole screen: winners, weeks, awards, bests and the family total. */
  private renderRecap(data: ChoresPayload, r: ChoreRecap): TemplateResult {
    const kids = data.kids.map((k) => k.id);
    const names = new Map((data.people ?? data.kids).map((p) => [p.id, p.name]));
    const plan = this.plan ? kidColors(this.plan) : undefined;
    const color = (kid: string): KidColor => plan?.get(kid) ?? kidColor(Math.max(0, kids.indexOf(kid)));
    const tint = (kid: string): string => {
      const c = color(kid);
      return `--c:${c.color};--rgb:${c.rgb};--k:${c.ink}`;
    };
    const who = (kid: string, size = "sm"): TemplateResult =>
      html`<span class="rc-who ${size}" style=${tint(kid)}
        ><span class="avatar" aria-hidden="true">${initial(names.get(kid) ?? "?")}</span><span class="rc-name">${names.get(kid) ?? "?"}</span></span
      >`;
    const month = monthName(r);
    const table = standings(r, kids);
    const top = Math.max(1, table[0]?.points ?? 0);
    const close = (): void => {
      this.recapOpen = false;
    };
    const award = (
      icon: string,
      title: string,
      list: { kid: string }[],
      big: (i: number) => string,
      note: (i: number) => string,
    ): TemplateResult =>
      html`<div class="rc-card rc-award">
        <span class="rc-icon" aria-hidden="true">${icon}</span>
        <span class="rc-award-title">${title}</span>
        ${list.length
          ? html`<span class="rc-award-who">${list.map((x) => who(x.kid))}</span>
              <span class="rc-big">${big(0)}</span>
              <span class="rc-note">${note(0)}</span>`
          : html`<span class="rc-note">Nobody this month.</span>`}
      </div>`;
    const tz = data.time_zone;
    const lead = r.lead[0];
    const best = r.best_7_days[0];
    const thief = r.thief[0];
    const run = r.no_miss[0];
    return html`<div class="rc-back" @click=${close}></div>
      <div class="recap" role="dialog" aria-modal="true" aria-label=${`${month} chore recap`}>
        <div class="rc-top">
          <span class="rc-trophy" aria-hidden="true">🏆</span>
          <div class="rc-titles">
            <h2>${month} recap</h2>
            <span class="rc-sub">Points from chores checked off ${monthSpan(r.start, r.end)}</span>
          </div>
          <button type="button" class="btn dark" @click=${close}>Done</button>
        </div>
        <div class="rc-body">
          <section class="rc-card rc-hero" aria-label="Month winner">
            <span class="rc-label">Month winner</span>
            ${r.winners.length
              ? html`<div class="rc-crown">
                  <span class="rc-crown-av">
                    ${r.winners.map((k) => html`<span class="avatar big" style=${tint(k)} aria-hidden="true">${initial(names.get(k) ?? "?")}</span>`)}
                    <span class="rc-crown-icon" aria-hidden="true">👑</span>
                  </span>
                  <div class="rc-winner">
                    ${listNames(r.winners, names)} ${r.winners.length > 1 ? "win" : "wins"} ${month}!
                    <small>${winnerLine(r, kids, names)}</small>
                  </div>
                </div>`
              : html`<div class="rc-winner">No kid scored in ${month}.</div>`}
            <div class="rc-rows">
              ${table.map(
                (row) => html`<div class="rc-row" style=${tint(row.kid)}>
                  ${who(row.kid, "md")}
                  <span class="rc-bar"><i style=${`width:${(row.points / top) * 100}%`}></i></span>
                  <span class="rc-pts">${pointsText(row.points)}</span>
                </div>`,
              )}
            </div>
            ${r.bests.length
              ? html`<div class="rc-bests">
                  <span class="rc-label">New personal bests</span>
                  ${r.bests.map((b) => html`<span class="rc-best" style=${tint(b.kid)}>${who(b.kid)}<span>${bestText(b)}</span></span>`)}
                </div>`
              : nothing}
          </section>
          <div class="rc-right">
            <section aria-label="Weekly winners">
              <h3 class="rc-label">Weekly winners</h3>
              <div class="rc-weeks" style=${`--w:${r.weeks.length}`}>
                ${r.weeks.map(
                  (w, i) => html`<div class="rc-card rc-week ${w.bonus ? "bonus" : ""}">
                    <span class="rc-week-head"><b>${w.bonus ? "Bonus round" : `Week ${i + 1}`}</b><span>${monthSpan(w.start, w.end)}</span></span>
                    ${w.winners.length
                      ? html`<span class="rc-week-who">${w.winners.map((k) => who(k))}<span class="rc-pts">${pointsText(w.scores[w.winners[0]!] ?? 0)}</span></span>`
                      : html`<span class="rc-note">No points</span>`}
                    <span class="rc-rest">${runnersUp(w, names)}</span>
                  </div>`,
                )}
              </div>
            </section>
            <section aria-label="Awards">
              <h3 class="rc-label">Awards</h3>
              <div class="rc-awards">
                ${award(
                  "👑",
                  "Longest in the lead",
                  r.lead,
                  () => (lead ? leadText(lead.minutes) : ""),
                  () => (lead?.from && lead.to ? `Held the ★ from ${momentText(lead.from, tz)} to ${momentText(lead.to, tz)}` : ""),
                )}
                ${award(
                  "📈",
                  "Best 7 days",
                  r.best_7_days,
                  () => (best ? pointsText(best.points) : ""),
                  () => (best?.at ? `The highest the 7-day points got, on ${momentText(best.at, tz)}` : ""),
                )}
                ${award(
                  "🦝",
                  "Biggest thief",
                  r.thief,
                  () => (thief ? `${thief.chores} ${thief.chores === 1 ? "chore" : "chores"}` : ""),
                  () => (thief ? `Grabbed ${thief.chores === 1 ? "a chore" : `${thief.chores} chores`} that were up for grabs, for ${pointsText(thief.points)} ${thief.points === 1 ? "point" : "points"}` : ""),
                )}
                ${award(
                  "🔥",
                  "Longest no-miss run",
                  r.no_miss,
                  () => (run ? `${run.streak} in a row` : ""),
                  () => "Chores done without missing one. Excused ones don’t break it.",
                )}
              </div>
            </section>
            <div class="rc-family">
              <div class="rc-card">
                <span class="rc-label">Family total</span>
                <span class="rc-fam"><b>${pointsText(r.family)}</b> points, all of us</span>
              </div>
              ${r.parents
                ? html`<div class="rc-card">
                    <span class="rc-label">Missed opportunities</span>
                    <span class="rc-tease"><span class="rc-tease-icon" aria-hidden="true">😏</span><span
                        ><b>${listNames(r.parents.who, names)}</b> swooped in on <b>${r.parents.chores}</b> of your chores, worth
                        <b>${pointsText(r.parents.points)} ${r.parents.points === 1 ? "point" : "points"}</b>. Those could have been yours.</span
                      ></span>
                  </div>`
                : nothing}
            </div>
          </div>
        </div>
      </div>`;
  }

  private renderChores(): TemplateResult {
    const data = this.chores;
    if (data === undefined) return html`<div class="chores-message"><p>Loading chores…</p></div>`;
    if (data === null) {
      return html`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;
    }
    if (data.status.needs === "sign_in") {
      return html`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;
    }
    if (data.status.needs === "tasks_api") {
      return html`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;
    }
    if (this.manage) return this.renderManage(data);
    if (noChoresYet(data)) {
      return html`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${() => this.editChore(null)}>${PLUS} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;
    }
    const setup = data.templates.filter((t) => t.problems.length);
    const problems = setup.length
      ? html`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${setup.length === 1 ? "1 chore needs setting up" : `${setup.length} chores need setting up`}</h3>
          <div class="setup-list">${setup.map((t) => this.renderTemplateRow(t))}</div>
        </section>`
      : nothing;
    void this.tick;
    const cols = choreColumns(data, this.plan ? kidColors(this.plan) : undefined, this.today().minutes);
    return html`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals ? `Points from the last ${data.points?.days ?? 7} days, out of what each kid’s own chores were worth.` : "Tap a chore when it’s done."}</span>
        ${data.recap
          ? html`<button type="button" class="btn recap-btn" @click=${() => {
              this.closeChorePanels();
              this.recapOpen = true;
            }}><span aria-hidden="true">🏆</span> ${monthName(data.recap)} recap${data.recap.new ? html`<span class="new-pill">New</span>` : nothing}</button>`
          : nothing}
        ${data.points
          ? html`<button type="button" class="btn ${this.totals ? "dark" : ""}" aria-pressed=${this.totals ? "true" : "false"} @click=${() => {
              this.closeChorePanels();
              this.flipUntil = Date.now() + 400;
              this.totals = !this.totals;
            }}>${this.totals ? "Back to chores" : html`${STAR} Points this week`}</button>`
          : nothing}
        <button type="button" class="btn" @click=${() => this.editChore(null)}>${PLUS} Add a chore</button>
        <button type="button" class="btn" @click=${() => {
          this.closeChorePanels();
          this.manage = true;
        }}>${PENCIL} Manage chores</button>
      </div>
      ${problems}
      <div class="chore-cols ${Date.now() < this.flipUntil ? "flip" : ""}" style="--n:${cols.length}">
        ${cols.map((col) => {
          const left = col.overdue.filter((c) => !this.choreDone(c)).length + col.now.filter((c) => !this.choreDone(c)).length;
          return html`<section class="chore-col ${isLeader(data, col.kid) ? "leader" : ""}" style="--c:${col.color.color};--rgb:${col.color.rgb};--k:${col.color.ink}" aria-label=${`${col.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${initial(col.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${col.name}</span>${this.renderScore(col.kid, this.totals)}${this.renderStreak(col.kid)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals ? doneCount(pointsLog(data, col.kid).length) : left ? `${left} to do` : col.done.length ? "All done for now" : "Nothing to do now"}</span
                  >${this.renderLunchChip(col.kid)}</span
                >
              </span>
            </div>
            ${this.totals ? this.renderPointsLog(data, col.kid) : this.renderChoreList(data, col)}
          </section>`;
        })}
      </div>
    </div>`;
  }

  /** One kid's chores: missed, to do, done, and coming up. */
  private renderChoreList(data: ChoresPayload, col: ChoreColumn): TemplateResult {
    return html`<div class="chore-list">
            ${col.overdue.length
              ? html`<h3 class="chore-group overdue">Missed</h3>
                  ${col.overdue.map((c) => this.renderChoreRow(c))}`
              : nothing}
            ${col.now.length
              ? html`<h3 class="chore-group">To do</h3>
                  ${col.now.map((c) => this.renderChoreRow(c))}`
              : nothing}
            ${col.done.length
              ? html`<h3 class="chore-group">Done</h3>
                  ${col.done.map((c) => this.renderChoreRow(c))}`
              : nothing}
            ${col.later.map(
              (g) => html`<h3 class="chore-group">${g.date === data.today ? "Later today" : dayTagOr(g.date, data.today)}</h3>
                ${g.chores.map((c) => this.renderChoreRow(c))}`,
            )}
            ${!col.overdue.length && !col.now.length && !col.done.length && !col.later.length
              ? html`<p class="chore-none">No chores this week.</p>`
              : nothing}
          </div>`;
  }

  /** The back of a kid's card: each chore they did in the last few days and what it earned. */
  private renderPointsLog(data: ChoresPayload, kid: string): TemplateResult {
    const log = pointsLog(data, kid);
    return html`<div class="points-log">
      ${log.length
        ? log.map(
            (e) => html`<div class="log-row ${e.points ? "" : "nothing"}">
              ${e.icon ? html`<span class="chore-icon" aria-hidden="true">${e.icon}</span>` : html`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${e.title}</span>
                <span class="chore-note">${pointsNote(e, data)}</span>
              </span>
              <span class="log-pts">${e.points ? `+${pointsText(e.points)}` : "0"}</span>
            </div>`,
          )
        : html`<p class="chore-none">No chores done in the last ${data.points?.days ?? 7} days.</p>`}
    </div>`;
  }

  /** What each kid can earn in a week, so the chores can be shared out fairly. */
  private renderWeeklyPoints(data: ChoresPayload): TemplateResult {
    const week = weeklyPoints(data.templates, data.kids.map((k) => k.id), data.points?.default ?? 1);
    const colors = this.plan ? kidColors(this.plan) : undefined;
    return html`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${data.kids.map((k, i) => {
        const c = colors?.get(k.id) ?? kidColor(i);
        return html`<span class="week-kid" style="--c:${c.color};--rgb:${c.rgb}"
          ><span class="avatar" aria-hidden="true">${initial(k.name)}</span>${k.name} <strong>${pointsText(week[k.id] ?? 0)}</strong></span
        >`;
      })}
    </section>`;
  }

  /** One chore template, as Manage chores and the set-up list show it. Tap to change it. */
  private renderTemplateRow(t: ChoreTemplate): TemplateResult {
    const data = this.chores!;
    const kids = data.kids;
    const colors = this.plan ? kidColors(this.plan) : undefined;
    const sel = this.choreEdit?.template === t.id;
    const status = t.problems.length
      ? html`<span class="tmpl-note bad">${t.problems.map(problemText).join(" · ")} · tap to set up</span>`
      : html`<span class="tmpl-note">${whoText(t.who, kids, t.take_turns)} · ${scheduleText(t.repeats, t.days ?? "", t.every ?? 1, !!t.night_before, !!t.bring_only)}${data.points ? ` · ${pointsWord(t.points ?? data.points.default)}` : ""}${t.can_be_stolen === false ? " · only theirs" : ""}</span>`;
    return html`<button type="button" class="tmpl ${t.problems.length ? "needs" : ""} ${t.paused ? "paused" : ""} ${sel ? "sel" : ""}" @click=${() => this.editChore(t)}>
      <span class="tmpl-icon" aria-hidden="true">${t.icon ?? "•"}</span>
      <span class="chore-text">
        <span class="chore-title">${t.title || "(no name)"}${t.paused ? html` <span class="tag-paused">Paused</span>` : nothing}</span>
        ${status}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${t.who.map((id) => {
          const i = kids.findIndex((k) => k.id === id);
          const c = colors?.get(id) ?? kidColor(Math.max(0, i));
          return html`<span class="kid-dot" style="background:${c.color}"></span>`;
        })}
      </span>
    </button>`;
  }

  /** Manage chores: every chore template by how often it repeats, to add, change, pause or remove. */
  private renderManage(data: ChoresPayload): TemplateResult {
    const groups: [Repeats, string][] = [
      ["daily", "Every day"],
      ["weekly", "Every week"],
      ["monthly", "Every month"],
      ["school", "School days"],
    ];
    return html`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${() => this.editChore(null)}>${PLUS} Add a chore</button>
        <button type="button" class="btn dark" @click=${() => {
          this.closeChorePanels();
          this.manage = false;
        }}>Done</button>
      </div>
      ${data.points && data.templates.length ? this.renderWeeklyPoints(data) : nothing}
      ${data.templates.length
        ? groups.map(([r, label]) => {
            const list = data.templates.filter((t) => t.repeats === r);
            return list.length
              ? html`<section class="manage-group" aria-label=${label}>
                  <h3 class="chore-group">${label}</h3>
                  <div class="tmpl-list">${list.map((t) => this.renderTemplateRow(t))}</div>
                </section>`
              : nothing;
          })
        : html`<p class="chore-none">No chores yet. Tap <strong>Add a chore</strong> to make the first one.</p>`}
      <p class="message-aside">
        Chores are kept in Google Tasks, on the list <strong>Chore seeds</strong>. A task added there by hand shows up
        here to be set up.
      </p>
    </div>`;
  }

  /** The chore editor, in the panel like a ride's: name, how often, who, which days. */
  private renderChoreEditor(d: ChoreDraft): TemplateResult {
    const data = this.chores;
    if (!data) return html``;
    const kids = data.kids;
    const colors = this.plan ? kidColors(this.plan) : undefined;
    const busy = this.choreBusy;
    const t = d.template ? data.templates.find((x) => x.id === d.template) : undefined;
    const problem = draftProblem(d);
    // "Nobody is picked" is plain from the Who buttons; say what else is wrong with it.
    const fixes = (t?.problems ?? []).filter((p) => p !== "who:");

    const choice = (pressed: boolean, label: string, on: () => void, wide = false): TemplateResult =>
      html`<button type="button" class="choice ${wide ? "wide" : ""}" aria-pressed=${pressed ? "true" : "false"} ?disabled=${busy} @click=${on}>${label}</button>`;
    const chip = (pressed: boolean, label: string | TemplateResult, on: () => void, aria?: string): TemplateResult =>
      html`<button type="button" class="chip" aria-pressed=${pressed ? "true" : "false"} aria-label=${aria ?? nothing} ?disabled=${busy} @click=${on}>${label}</button>`;

    const setRepeats = (r: Repeats): void => {
      if (r === d.repeats) return;
      this.changeDraft({ repeats: r, days: t && t.repeats === r ? (t.days ?? defaultDays(r)) : defaultDays(r) });
    };
    const toggleWho = (id: string): void => {
      const who = d.who.includes(id) ? d.who.filter((x) => x !== id) : kids.filter((k) => k.id === id || d.who.includes(k.id)).map((k) => k.id);
      this.changeDraft({ who });
    };

    // Which days, by how often it repeats.
    let days: TemplateResult;
    if (d.repeats === "school") {
      const set = d.days === NO_DAYS ? new Set<number>() : d.days === "" ? new Set([0, 1, 2, 3, 4]) : (weekdaysOf(d.days) ?? new Set<number>());
      const toggleDay = (i: number): void => {
        const next = new Set(set);
        if (next.has(i)) next.delete(i);
        else next.add(i);
        this.changeDraft({ days: next.size === 5 ? "" : next.size ? weekdaysLabel(next) : NO_DAYS });
      };
      days = html`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${WEEKDAYS.slice(0, 5).map((w, i) => chip(set.has(i), w.slice(0, 2), () => toggleDay(i), w))}
          </div>
          <p class="field-hint">Weekdays with no “No School” event for the kid on the family calendar.</p>
        </div>
        <div class="field">
          <span class="field-label">When</span>
          <div role="group" aria-label="When" class="choices" style="grid-template-columns:1fr 1fr">
            ${choice(!d.night_before, "That morning", () => this.changeDraft({ night_before: false }))}
            ${choice(d.night_before, "The night before", () => this.changeDraft({ night_before: true }))}
          </div>
          <p class="field-hint">${d.night_before ? "Shows from the evening before each school day. Still on time that morning." : "Due on the school day itself."}</p>
        </div>
        <div class="field">
          ${choice(
            d.bring_only,
            d.bring_only ? "Only on Bring lunch days" : "Every school day, Bring or Buy",
            () => this.changeDraft({ bring_only: !d.bring_only }),
            true,
          )}
          <p class="field-hint">${d.bring_only ? "Made only when the kid brings lunch, like Pack lunch." : "Tap to make it only on Bring lunch days, like Pack lunch."}</p>
        </div>`;
    } else if (d.repeats === "monthly") {
      const v = d.days.trim();
      const n = /^\d+$/.test(v) ? Number(v) : null;
      const other = v && v.toLowerCase() !== "any" && v.toLowerCase() !== "last" && n === null;
      days = html`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${other ? 4 : 3}, minmax(0, 1fr))">
          ${choice(v === "" || v.toLowerCase() === "any", "Any time", () => this.changeDraft({ days: "Any" }))}
          ${choice(n !== null, "On a date", () => this.changeDraft({ days: String(n ?? 1) }))}
          ${choice(v.toLowerCase() === "last", "Last day", () => this.changeDraft({ days: "last" }))}
          ${other ? choice(true, v, () => undefined) : nothing}
        </div>
        ${n !== null
          ? html`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${busy || n <= 1} @click=${() => this.changeDraft({ days: String(n - 1) })}>−</button>
                <span class="arrive-value">${ordinal(n)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${busy || n >= 31} @click=${() => this.changeDraft({ days: String(n + 1) })}>+</button>
              </span>
            </div>`
          : html`<p class="field-hint">${v.toLowerCase() === "last" ? "Due on the month’s last day." : other ? "Set in Google Tasks; pick another to change it." : "Shows all month, due on its last day."}</p>`}
      </div>`;
    } else if (d.repeats === "daily") {
      days = html`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;
    } else {
      const any = d.days === "" || d.days.toLowerCase() === "any";
      const set = d.days === NO_DAYS ? new Set<number>() : any ? new Set<number>() : (weekdaysOf(d.days) ?? new Set<number>());
      const toggleDay = (i: number): void => {
        const next = new Set(set);
        if (next.has(i)) next.delete(i);
        else next.add(i);
        this.changeDraft({ days: next.size ? weekdaysLabel(next) || "Mon-Sun" : NO_DAYS });
      };
      days = html`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${choice(any, "Any day that week", () => this.changeDraft({ days: "Any" }))}
          ${choice(!any, "On set days", () => this.changeDraft({ days: any ? "Sat" : d.days }))}
        </div>
        ${any
          ? html`<p class="field-hint">Shows all week, due on Sunday.</p>`
          : html`<div role="group" aria-label="Days of the week" class="day-chips">
                ${WEEKDAYS.map((w, i) => chip(set.has(i), w.slice(0, 2), () => toggleDay(i), w))}
              </div>
              <div class="chips">
                ${chip(d.days === "Mon-Fri", "Weekdays", () => this.changeDraft({ days: "Mon-Fri" }))}
                ${chip(d.days === "Sat, Sun", "Weekends", () => this.changeDraft({ days: "Sat, Sun" }))}
              </div>
              <p class="field-hint">Due each day picked.</p>`}
      </div>`;
    }

    return html`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${d.icon ? html`<span class="ed-icon" aria-hidden="true">${d.icon}</span>` : nothing}${d.template ? d.title || "Set up a chore" : "Add a chore"}</span>
          <span class="ed-meta">${d.who.length ? whoText(d.who, kids, d.take_turns) : "Nobody yet"} · ${d.days === NO_DAYS ? "No days picked" : scheduleText(d.repeats, d.days, d.every, d.night_before, d.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${busy} @click=${() => this.closeChorePanels()}>Cancel</button>
      </div>
      ${fixes.length ? html`<p class="field-hint bad">${fixes.map(problemText).join(". ")}. Saving fixes it.</p>` : nothing}
      <div class="field">
        <label class="field-label" for="chore-name">Chore</label>
        <input
          id="chore-name"
          class="text-input"
          type="text"
          autocomplete="off"
          placeholder="Make bed"
          .value=${d.title}
          ?disabled=${busy}
          @input=${(ev: Event) => this.changeDraft({ title: (ev.target as HTMLInputElement).value })}
        />
        <div role="group" aria-label="Picture" class="icon-chips">
          ${ICONS.map((i) => chip(d.icon === i, i, () => this.changeDraft({ icon: d.icon === i ? null : i }), `Picture ${i}`))}
          ${d.icon && !ICONS.includes(d.icon) ? chip(true, d.icon, () => this.changeDraft({ icon: null }), `Picture ${d.icon}`) : nothing}
          <button type="button" class="chip more" aria-pressed=${this.iconMore ? "true" : "false"} aria-expanded=${this.iconMore ? "true" : "false"} ?disabled=${busy} @click=${() => this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore
          ? html`<emoji-picker
              class="emoji-more ${this.shownDark ? "dark" : "light"}"
              .dataSource=${EMOJI_DATA}
              @emoji-click=${(ev: CustomEvent<{ unicode?: string }>) => {
                const u = ev.detail.unicode;
                if (u) this.changeDraft({ icon: u });
                this.iconMore = false;
              }}
            ></emoji-picker>`
          : nothing}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${kids.map((k, i) => {
            const c = colors?.get(k.id) ?? kidColor(i);
            const on = d.who.includes(k.id);
            return html`<button type="button" class="who-chip" style="--c:${c.color};--rgb:${c.rgb}" aria-pressed=${on ? "true" : "false"} ?disabled=${busy} @click=${() => toggleWho(k.id)}>
              <span class="avatar" aria-hidden="true">${initial(k.name)}</span>${k.name}
            </button>`;
          })}
        </div>
        ${d.who.length > 1
          ? html`<div role="group" aria-label="Each or take turns" class="choices" style="grid-template-columns:1fr 1fr">
              ${choice(!d.take_turns, "Each does it", () => this.changeDraft({ take_turns: false }))}
              ${choice(d.take_turns, "They take turns", () => this.changeDraft({ take_turns: true }))}
            </div>`
          : nothing}
      </div>
      <div class="field">
        <span class="field-label">How often</span>
        <div role="group" aria-label="How often" class="choices" style="grid-template-columns:repeat(2, minmax(0, 1fr))">
          ${choice(d.repeats === "daily", "Every day", () => setRepeats("daily"))}
          ${choice(d.repeats === "weekly", "Every week", () => setRepeats("weekly"))}
          ${choice(d.repeats === "monthly", "Every month", () => setRepeats("monthly"))}
          ${choice(d.repeats === "school", "School days", () => setRepeats("school"))}
        </div>
      </div>
      ${days}
      ${d.repeats === "school" ? nothing : html`<div class="field arrive every-row">
        <span class="field-label">Every</span>
        <span class="stepper">
          <button type="button" class="step" aria-label="More often" ?disabled=${busy || d.every <= 1} @click=${() => this.changeDraft({ every: d.every - 1 })}>−</button>
          <span class="arrive-value">${d.every}</span>
          <button type="button" class="step" aria-label="Less often" ?disabled=${busy || d.every >= 52} @click=${() => this.changeDraft({ every: d.every + 1 })}>+</button>
        </span>
        <span class="field-label every-unit">${everyUnit(d.repeats, d.every)}</span>
      </div>`}
      <div class="field">
        <label class="field-label" for="chore-points">Points <span class="field-hint">For doing it on time</span></label>
        <input
          id="chore-points"
          class="text-input points-input"
          type="text"
          inputmode="numeric"
          autocomplete="off"
          placeholder=${String(data.points?.default ?? 1)}
          .value=${d.points === null ? "" : String(d.points)}
          ?disabled=${busy}
          @input=${(ev: Event) => {
            const box = ev.target as HTMLInputElement;
            const points = parsePoints(box.value);
            box.value = points === null ? "" : String(points);
            this.changeDraft({ points });
          }}
        />
        <p class="field-hint">Blank uses the default from Configure › Chore points.</p>
      </div>
      <div class="field">
        ${choice(!d.can_be_stolen, "Can’t be stolen", () => this.changeDraft({ can_be_stolen: !d.can_be_stolen }), true)}
        <p class="field-hint">${d.can_be_stolen
          ? "Off: once it’s late, anyone who does it earns points. Turn on for chores like practicing piano."
          : "On: only the kid it’s for can do it, however late, like practicing piano."}</p>
      </div>
      <div class="field">
        <label class="field-label" for="chore-details">Notes <span class="field-hint">Optional, shown with the chore</span></label>
        <textarea
          id="chore-details"
          class="text-input"
          rows="2"
          .value=${d.details}
          ?disabled=${busy}
          @input=${(ev: Event) => this.changeDraft({ details: (ev.target as HTMLTextAreaElement).value })}
        ></textarea>
      </div>
      ${d.template
        ? html`<div class="field">
              ${choice(d.paused, d.paused ? "Paused: no new chores until it’s turned back on" : "On: makes chores as set above", () => this.changeDraft({ paused: !d.paused }), true)}
            </div>
            <button type="button" class="chip clear remove" ?disabled=${busy} @click=${() => void this.removeChoreEdit()}>
              ${this.removeArmed ? "Tap again to remove it for good" : "Remove this chore"}
            </button>`
        : nothing}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${busy || !!problem} @click=${() => void this.saveChoreEdit()}>
          ${busy ? "Saving to Google Tasks…" : problem ? problem.replace(/\.$/, "") : d.template ? "Save" : "Add this chore"}
        </button>
      </div>
    `;
  }

  /** A day's lunch menu: the dish, the rest of the menu, and which kids get it. */
  private renderMenuEditor(m: MenuEdit): TemplateResult {
    const data = this.lunch;
    if (!data) return html``;
    const busy = m.busy;
    const change = (c: Partial<MenuEdit>): void => {
      if (this.menuEdit) this.menuEdit = { ...this.menuEdit, ...c };
    };
    const toggle = (id: string): void =>
      change({ kids: m.kids.includes(id) ? m.kids.filter((x) => x !== id) : [...m.kids, id] });
    const school = data.kids.filter((k) => lunchOn(k, m.date));
    const dish = m.dish.trim();
    const problem = !m.kids.length ? "Pick who gets this menu" : !dish ? "Type what’s served" : null;
    return html`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${m.had ? "Change the menu" : "Add a menu"}</span>
          <span class="ed-meta">${dayLabel(m.date)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${busy} @click=${() => (this.menuEdit = null)}>Cancel</button>
      </div>
      <div class="field">
        <label class="field-label" for="menu-dish">What’s served</label>
        <input
          id="menu-dish"
          class="text-input"
          type="text"
          autocomplete="off"
          placeholder="Pizza, side salad"
          .value=${m.dish}
          ?disabled=${busy}
          @input=${(ev: Event) => change({ dish: (ev.target as HTMLInputElement).value })}
        />
        <span class="field-hint">Shown on the Lunch tab and on each kid’s lunch tag.</span>
      </div>
      <div class="field">
        <label class="field-label" for="menu-details">More <span class="field-hint">Optional, like other choices or sides</span></label>
        <textarea
          id="menu-details"
          class="text-input"
          rows="3"
          .value=${m.details}
          ?disabled=${busy}
          @input=${(ev: Event) => change({ details: (ev.target as HTMLTextAreaElement).value })}
        ></textarea>
      </div>
      <div class="field">
        <span class="field-label">For</span>
        <div role="group" aria-label="Who gets this menu" class="who-chips">
          ${school.map((k) => {
            const c = this.kidColorOf(k.id);
            const on = m.kids.includes(k.id);
            return html`<button type="button" class="who-chip" style="--c:${c.color};--rgb:${c.rgb}" aria-pressed=${on ? "true" : "false"} ?disabled=${busy} @click=${() => toggle(k.id)}>
              <span class="avatar" aria-hidden="true">${initial(k.name)}</span>${k.name}
            </button>`;
          })}
        </div>
        <span class="field-hint">Saved as a <strong>Lunch: ${dish || "…"}</strong> all-day event on each one’s calendar.</span>
      </div>
      ${m.had
        ? html`<button type="button" class="chip clear remove" ?disabled=${busy || !m.kids.length} @click=${() => void this.saveMenu(true)}>
            Remove this day’s menu
          </button>`
        : nothing}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${busy || !!problem} @click=${() => void this.saveMenu()}>
          ${busy ? "Saving to Google Calendar…" : (problem ?? "Save")}
        </button>
      </div>
    `;
  }

  /** Who did it: the kid it's for, big, or somebody else (parents can do kids' chores too). */
  private renderWhoDidIt(c: Chore): TemplateResult {
    const data = this.chores;
    if (!data) return html``;
    if (this.choreDone(c)) return this.renderDoneChore(c, data);
    const people: Person[] = data.people?.length ? data.people : data.kids.map((k) => ({ ...k, role: "kid" as const }));
    const kidIndex = data.kids.findIndex((k) => k.id === c.kid);
    const kid = data.kids[kidIndex];
    const colors = this.plan ? kidColors(this.plan) : undefined;
    const color = colors?.get(c.kid) ?? kidColor(Math.max(0, kidIndex));
    const others = people.filter((p) => p.id !== c.kid);
    const personColor = (p: Person): string => {
      const i = data.kids.findIndex((k) => k.id === p.id);
      return i >= 0 ? (colors?.get(p.id) ?? kidColor(i)).color : "var(--dark)";
    };
    return html`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${c.icon ? html`<span class="ed-icon" aria-hidden="true">${c.icon}</span>` : nothing}${c.title}</span>
          <span class="ed-meta">${kid?.name ?? ""} · ${choreNote(c, data.today, data.time_zone)}</span>
        </div>
        <button type="button" class="btn" @click=${() => this.closeChorePanels()}>Cancel</button>
      </div>
      <div class="field">
        <span class="field-label">Who did it?</span>
        <button type="button" class="done-by main" style="--c:${color.color};--rgb:${color.rgb}" @click=${() => void this.toggleChore(c)}>
          <span class="avatar" aria-hidden="true">${initial(kid?.name ?? "?")}</span>
          <span>${kid?.name ?? "Done"} did it</span>
        </button>
        ${c.can_be_stolen === false
          ? html`<p class="field-hint">Only ${kid?.name ?? "they"} can do this one.</p>`
          : this.whoOthers
          ? html`<div role="group" aria-label="Who else did it" class="done-by-list">
              ${others.map(
                (p) => html`<button type="button" class="done-by" style="--c:${personColor(p)}" @click=${() => void this.toggleChore(c, p.id)}>
                  <span class="avatar ${p.role === "parent" ? "driver" : ""}" aria-hidden="true">${initial(p.name)}</span>
                  <span>${p.name}</span>
                </button>`,
              )}
            </div>`
          : html`<button type="button" class="choice wide" @click=${() => (this.whoOthers = true)}>Someone else did</button>`}
      </div>
      <div class="field">
        <span class="field-label">Not done?</span>
        <div role="group" aria-label="Not done" class="choices skip-choices" style="grid-template-columns:1fr 1fr">
          <button type="button" class="choice" @click=${() => void this.toggleChore(c, undefined, "skipped")}>Skipped</button>
          <button type="button" class="choice" @click=${() => void this.toggleChore(c, undefined, "excused")}>Excused (sick, away)</button>
        </div>
        <p class="field-hint">Takes it off the list with no points. Skipped counts as missed; excused doesn’t.</p>
      </div>
    `;
  }

  /** A done chore, tapped: what was recorded, and a way to mark it not done after all. */
  private renderDoneChore(c: Chore, data: ChoresPayload): TemplateResult {
    const kid = data.kids.find((k) => k.id === c.kid);
    const by = c.done_by && c.done_by !== c.kid ? (data.people?.find((p) => p.id === c.done_by)?.name ?? c.done_by_name) : null;
    const note = `${choreNote(c, data.today, data.time_zone)}${by ? ` · by ${by}` : ""}`;
    const earned = !isSkip(c.state) && c.earned != null ? ` · ${pointsWord(c.earned)}` : "";
    return html`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${c.icon ? html`<span class="ed-icon" aria-hidden="true">${c.icon}</span>` : nothing}${c.title}</span>
          <span class="ed-meta">${kid?.name ?? ""} · ${note}${earned}</span>
        </div>
        <button type="button" class="btn" @click=${() => this.closeChorePanels()}>Close</button>
      </div>
      <div class="field">
        <span class="field-label">Not done after all?</span>
        <button type="button" class="choice wide" @click=${() => void this.toggleChore(c)}>Mark not done</button>
        <p class="field-hint">Puts it back on the list to do${c.earned ? ", and takes off its points" : ""}.</p>
      </div>
    `;
  }

  private renderLegend(): TemplateResult {
    return html`<div class="legend">
      <span><span class="sw trip-sw"></span>A driver’s trip out of the house; dots show who’s in the car</span>
      <span><span class="sw ride-sw"></span>A kid in a car (dashed: along for someone else’s stop)</span>
      <span><span class="sw band-sw"></span>Link from the kid to whoever is driving</span>
      <span><span class="sw stay-sw"></span>Staying through the activity</span>
      <span><span class="sw busy-sw"></span>Busy on their own calendar</span>
      <span><span class="sw overlap-sw"></span>Overlap: can’t do both</span>
    </div>`;
  }

  /** What happens on a parent's own event: they drive themselves, or fit an errand in. */
  private ownHint(plan: Plan, e: PlanEvent): string {
    const who = ownerName(plan, e);
    if (e.takes != null) {
      const when = e.planned != null ? `It’s fitted in at ${clock(e.planned)}` : "It doesn’t fit anywhere yet";
      return `An errand: about ${e.takes} min any time from ${clock(e.start)} to ${clock(e.end)}. ${when}, around ${who}’s other trips. Errands go alone.`;
    }
    const going = e.along.map((a) => (driverIds(plan).includes(a) ? driverName(plan, a) : kidName(plan, a)));
    return `${who} drives there and back${going.length ? `, with ${andList(going)}` : ""}.`;
  }

  private renderEditor(plan: Plan): TemplateResult {
    const found = this.findEvent(this.sel!);
    if (!found) return html``;
    const { day, event: e } = found;
    const drivers = driverIds(plan);
    const color = eventColor(plan, e);
    const owner = ownerName(plan, e);
    const busy = !!this.pending;
    const pendingValue = (key: string): unknown => (this.pending?.key === key ? this.pending.value : undefined);

    const known: string[] = [...(plan.people?.carpools ?? [])];
    for (const d of plan.days)
      for (const x of d.events)
        for (const v of [x.drop, x.pick])
          if (v && v !== "none" && !drivers.includes(v) && !known.some((k) => k.toLowerCase() === v.toLowerCase())) known.push(v);
    // Whoever drives this same activity on other days comes first: carpools are usually per activity.
    const same = new Set(
      plan.days.flatMap((d) => d.events.filter((x) => x.title === e.title).flatMap((x) => [x.drop, x.pick].map((v) => (v ?? "").toLowerCase()))),
    );
    known.sort((a, b) => Number(same.has(b.toLowerCase())) - Number(same.has(a.toLowerCase())));

    const side = (s: Side): TemplateResult | typeof nothing => {
      if (!e.sides.includes(s)) return nothing;
      const pend = pendingValue(s) ?? pendingValue("both");
      const saved = s === "drop" ? e.drop : e.pick;
      // With no address and nobody named, "none" is only the default: nothing is picked yet.
      const v = pend !== undefined ? String(pend) : e.no_ride_unless_named && saved === "none" ? "" : saved;
      const unset = v === "" && !(pend === undefined && e.no_ride_unless_named);
      const other = v && v !== "none" && !drivers.includes(v) ? v : "";
      const choose = (value: string): void => {
        this.otherOpen = null;
        this.setRide(e, s, v === value ? "" : value, drivers);
      };
      const main: [string, string][] = [...drivers.map((d): [string, string] => [d, whoName(plan, d)]), ["none", "Not needed"]];
      const key = `${e.id}|${s}`;
      const open = this.otherOpen === key;
      return html`<div class="field ride-box">
        <span class="field-label">${s === "drop" ? "Drop-off" : "Pick-up"} ${unset ? html`<span class="nobody">· nobody yet</span>` : nothing}</span>
        <div role="group" aria-label=${s === "drop" ? "Drop-off driver" : "Pick-up driver"} class="choices" style="grid-template-columns:repeat(${main.length + 1}, minmax(0, 1fr))">
          ${main.map(
            ([value, label]) =>
              html`<button type="button" class="choice" aria-pressed=${v === value ? "true" : "false"} ?disabled=${busy} @click=${() => choose(value)}>
                ${label}
              </button>`,
          )}
          <button
            type="button"
            class="choice"
            aria-pressed=${other ? "true" : "false"}
            aria-expanded=${open ? "true" : "false"}
            ?disabled=${busy}
            @click=${() => (this.otherOpen = open ? null : key)}
          >
            ${other || "Other"}
          </button>
        </div>
        ${!open
          ? nothing
          : html`${known.length
          ? html`<div role="group" aria-label=${s === "drop" ? "Drop-off: someone else" : "Pick-up: someone else"} class="chips">
              ${known.map(
                (name) =>
                  html`<button type="button" class="chip" aria-pressed=${v.toLowerCase() === name.toLowerCase() ? "true" : "false"} ?disabled=${busy} @click=${() => choose(name)}>
                    ${name}
                  </button>`,
              )}
            </div>`
          : nothing}
        <input
          type="text"
          .value=${other && !known.some((k) => k.toLowerCase() === other.toLowerCase()) ? other : ""}
          ?disabled=${busy}
          aria-label=${s === "drop" ? "Drop-off by someone else" : "Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${(ev: Event) => {
            const t = (ev.target as HTMLInputElement).value.trim();
            if (t && t !== v) choose(t);
          }}
          @keydown=${(ev: KeyboardEvent) => {
            if (ev.key === "Enter") (ev.target as HTMLInputElement).blur();
          }}
        />`}
        ${!stay && v !== "" && v !== "none" ? riders(s, v) : nothing}
      </div>`;
    };

    // Who rides along on one side (or both when the driver stays): the other kids, and the other
    // parent. They're written after the driver on the Drop-off or Pick-up line.
    const riders = (s: Side | "both", driver: string): TemplateResult | typeof nothing => {
      const pend = pendingValue(`along-${s}`);
      const cur = pend !== undefined ? (pend as string[]) : s === "pick" ? (e.pick_along ?? []) : e.along;
      // Kids at this same event have it as their own ride, so they aren't riders on it.
      const atIt = new Set(day.events.filter((x) => x.event_id === e.event_id && !x.own).map((x) => x.kid));
      const choices = [...kidIds(plan).filter((k) => k !== e.kid && !atIt.has(k)), ...drivers.filter((d) => d !== driver)];
      if (!choices.length) return nothing;
      const label = s === "both" ? "Riding along, both ways" : "Riding along";
      return html`<div class="field-sub">
        <span class="field-label">${label} <span class="field-hint">${s === "pick" ? "Coming home too. Anyone already there just gets in." : s === "both" ? "In the car there and back." : "In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${s === "drop" ? "Riding along on the drop-off" : s === "pick" ? "Riding along on the pick-up" : "Riding along both ways"} class="who-chips">
          ${choices.map((k) => {
            const parent = drivers.includes(k);
            const name = parent ? driverName(plan, k) : kidName(plan, k);
            const c = parent ? OWN_COLOR : (kidColors(plan).get(k) ?? kidColor(0));
            return html`<button
              type="button"
              class="who-chip"
              style="--c:${c.color};--rgb:${c.rgb}"
              aria-pressed=${cur.includes(k) ? "true" : "false"}
              ?disabled=${busy}
              @click=${() => this.toggleAlong(e, k, s)}
            >
              <span class="avatar ${parent ? "driver" : ""}" aria-hidden="true">${initial(name)}</span>${name}
            </button>`;
          })}
        </div>
      </div>`;
    };

    // Who stays: the parent driving there, or else the one picking up. Staying only counts with
    // the same parent both ways.
    const stayer = drivers.includes(e.drop) ? e.drop : drivers.includes(e.pick) ? e.pick : "";
    const canStay = e.drop === e.pick && drivers.includes(e.drop);
    const stayPend = pendingValue("stay");
    const stay = stayPend !== undefined ? Boolean(stayPend) : e.stay && canStay;
    const alongPend = pendingValue("along");
    const along = alongPend !== undefined ? (alongPend as string[]) : e.along;
    // On a parent's own event the other parent can go along too.
    const otherKids = e.own ? [...kidIds(plan), ...drivers.filter((d) => d !== e.own)] : [];
    const errand = e.own != null && e.takes != null;
    const canTake = e.own != null && !errand;
    const takesPend = pendingValue("takes");
    const takes = takesPend !== undefined ? (takesPend as number | null) : (e.takes ?? null);
    const arrivePend = pendingValue("arrive");
    const arrive = this.arriveDraft !== undefined ? this.arriveDraft : arrivePend !== undefined ? (arrivePend as number | null) : e.arrive_by;
    const leavePend = pendingValue("leave");
    const leave = this.leaveDraft !== undefined ? this.leaveDraft : leavePend !== undefined ? (leavePend as number | null) : (e.leave_by ?? null);
    const startsPend = pendingValue("starts");
    const starts =
      this.startsDraft !== undefined ? this.startsDraft : startsPend !== undefined ? (startsPend as number | null) : (e.actual_start ?? null);
    // Arrive and Leave take a row each once set or opened; until then they're two small chips.
    // Each goes either way: earlier or later than the event's own start or end.
    const timeRow = (kind: "arrive" | "leave" | "starts", value: number): TemplateResult => {
      const arriving = kind !== "leave";
      const base = arriving ? e.start : e.end;
      const nudge = (by: number) => () =>
        kind === "arrive" ? this.nudgeArrive(e, by) : kind === "starts" ? this.nudgeStarts(e, by) : this.nudgeLeave(e, by);
      const stepBtn = (by: number, label: string, text: string, off: boolean): TemplateResult =>
        html`<button
          type="button"
          class="step"
          aria-label=${label}
          ?disabled=${busy || off}
          @pointerdown=${() => this.startHold(nudge(by))}
          @pointerup=${() => this.stopHold()}
          @pointerleave=${() => this.stopHold()}
          @pointercancel=${() => this.stopHold()}
          @click=${() => this.tapStep(nudge(by))}
        >
          ${text}
        </button>`;
      return html`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${kind === "arrive" ? "Arrive" : kind === "starts" ? "Actual start" : "Leave"}</span>
          <span class="field-hint">${kind === "starts" ? laterText(value - base) : offsetText(value - base)}</span>
        </span>
        <span class="stepper">
          ${stepBtn(-5, "Five minutes earlier", "−", !arriving && value - 5 <= e.start)}
          <span class="arrive-value">${clock(value)}</span>
          ${stepBtn(5, "Five minutes later", "+", kind === "starts" && value + 5 > e.end)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${kind === "arrive" ? "Arrive on time" : kind === "starts" ? "Starts at its start" : "Leave at the end"}
            ?disabled=${busy}
            @click=${() => (kind === "arrive" ? this.clearArrive() : kind === "starts" ? this.clearStarts() : this.clearLeave())}
          >
            ×
          </button>
        </span>
      </div>`;
    };
    const canLeave = e.sides.includes("pick") || e.own != null;
    const showArrive = arrive != null || this.timesOpen.arrive;
    const showLeave = canLeave && (leave != null || this.timesOpen.leave);
    const showStarts = starts != null || this.timesOpen.starts;
    const open = (kind: "arrive" | "leave" | "starts") => () => {
      this.timesOpen = { ...this.timesOpen, [kind]: true };
    };
    const times = (): TemplateResult => html`${showArrive ? timeRow("arrive", arrive ?? e.start) : nothing}
      ${showLeave ? timeRow("leave", leave ?? e.end) : nothing}
      ${showStarts ? timeRow("starts", starts ?? e.start) : nothing}
      ${!showArrive || (!showLeave && canLeave) || !showStarts
        ? html`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${!showArrive
                ? html`<button type="button" class="chip" ?disabled=${busy} @click=${open("arrive")}>Arrive early or late</button>`
                : nothing}
              ${!showLeave && canLeave
                ? html`<button type="button" class="chip" ?disabled=${busy} @click=${open("leave")}>Leave early or late</button>`
                : nothing}
              ${!showStarts
                ? html`<button type="button" class="chip" ?disabled=${busy} @click=${open("starts")}>Really starts later</button>`
                : nothing}
            </div>
          </div>`
        : nothing}`;

    // Drop off and come back, or stay: staying is one parent both ways, so it's one choice.
    const bothSides = e.sides.includes("drop") && e.sides.includes("pick");
    const stayView = bothSides && (stay || this.stayDraft === e.id);
    const rides = (): TemplateResult => {
      const mode = bothSides
        ? html`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${stayView ? "false" : "true"}
              ?disabled=${busy}
              @click=${() => {
                this.stayDraft = null;
                if (e.stay) this.toggleStay(e, false, stayer);
              }}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${stayView ? "true" : "false"}
              ?disabled=${busy}
              @click=${() => {
                if (stayer) this.toggleStay(e, true, stayer);
                else this.stayDraft = e.id;
              }}
            >
              Stays the whole time
            </button>
          </div>
          </div>`
        : nothing;
      if (!stayView) return html`${mode} ${side("drop")} ${side("pick")}`;
      const who = stay && canStay ? e.drop : "";
      return html`${mode}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${who ? nothing : html`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${drivers.length}, minmax(0, 1fr))">
            ${drivers.map(
              (d) => html`<button
                type="button"
                class="choice"
                aria-pressed=${who === d ? "true" : "false"}
                ?disabled=${busy}
                @click=${() => {
                  if (who === d || !this.backend) return;
                  const b = this.backend;
                  this.stayDraft = null;
                  void this.save("stay", true, () => b.setRide(e.id, "both", d, this.scope, true));
                }}
              >
                ${driverName(plan, d)}
              </button>`,
            )}
          </div>
          ${who ? riders("both", who) : nothing}
        </div>`;
    };

    const notes: string[] = [];
    const noteVal = (v: string): string => (v === "none" ? "Not needed" : whoName(plan, v));
    // A parent's own event drives itself: only who goes along and when to arrive are written.
    const who = (k: string): string => (drivers.includes(k) ? driverName(plan, k) : kidName(plan, k));
    const line = (label: string, driver: string, with_: string[]): void => {
      if (driver === "" && !with_.length) return;
      notes.push(`${label}: ${[driver === "" ? "TBD" : noteVal(driver), ...with_.map(who)].join(", ")}`);
    };
    const written = (v: string): string => (e.no_ride_unless_named && v === "none" ? "" : v);
    if (!e.own) line("Drop-off", written(e.drop), e.along);
    if (!e.own) line("Pick-up", written(e.pick), e.pick_along ?? []);
    if (!e.own && e.stay) notes.push("Stay: yes");
    if (errand) notes.push(`Takes: ${e.takes} min`);
    if (e.own && e.along.length) notes.push(`Take along: ${e.along.map(who).join(", ")}`);
    if (e.arrive_by != null && e.arrive_by !== e.start) notes.push(`Arrive: ${offsetText(e.arrive_by - e.start)}`);
    if (e.leave_by != null && e.leave_by !== e.end) notes.push(`Leave: ${offsetText(e.leave_by - e.end)}`);
    if (e.actual_start != null && e.actual_start !== e.start) notes.push(`Actual start: ${laterText(e.actual_start - e.start)}`);
    if (e.actual_end != null && e.actual_end !== e.end) notes.push(`Actual end: ${laterText(e.actual_end - e.end)}`);
    const attendPend = pendingValue("attending");
    const attending = attendPend !== undefined ? Boolean(attendPend) : e.attending !== false;
    if (e.attending === false) notes.splice(0, notes.length, "Attending: no");
    const copy = copyOf(plan, e);
    if (copy) notes.push(`From: ${copy.feed_name}`);
    const added = this.renderAddedFrom(plan, copy);

    const today = this.today().date;
    const ahead = day.date === today ? "" : `${dayWithin(day.date, today)} · `;
    const span = spanText(e) + (errand ? "" : arriveText(e));
    const head = html`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${color.color}"></span>${owner} · ${e.title}</span>
          <span class="ed-meta">${ahead}${errand ? "any time " : ""}${span}${e.place_name && !e.place.startsWith("?") ? ` · ${e.place_name}` : ""}</span>
          ${this.renderForLine(plan, day, e)}
        </div>
        <button type="button" class="btn dark" @click=${() => this.closeEditor()}>Done</button>
      </div>`;
    if (e.busy_only) {
      const place = e.place_name && e.place_name !== e.title ? e.place_name : "";
      const why =
        e.busy_why === "days"
          ? "It runs over more than a day, so no drive is planned for it."
          : e.busy_why === "home"
            ? "It’s at home, so no drive is planned for it."
            : "It has no address, so no drive is planned for it.";
      return html`${head}
        ${this.pending ? html`<p class="saving" role="status">Saving to Google Calendar…</p>` : nothing}
        ${place ? html`<div class="field"><span class="field-label">Where</span><span class="field-hint">${place}</span></div>` : nothing}
        <p class="field-hint">
          ${attending
            ? `This blocks ${owner}’s time: ${owner} can’t drive then, so a ride that needs ${owner} shows as a problem.`
            : `Not going, so it doesn’t block ${owner}’s time, and ${owner} can drive then.`}
          ${why}
        </p>
        <button type="button" class="chip clear" ?disabled=${busy} @click=${() => this.setAttending(e, !attending)}>
          ${attending ? `${owner} isn’t going this time` : `${owner} is going after all`}
        </button>
        ${e.problems.length
          ? html`<p class="field-hint bad">These lines in the notes couldn’t be read: ${e.problems.join("; ")}</p>`
          : nothing}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves === false ? "What would be saved" : "What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...(e.attending === false ? ["Attending: no"] : []), ...(copy ? [`From: ${copy.feed_name}`] : [])].join("\n") || "(nothing yet)"}</span>
        </details>
        ${added}`;
    }
    if (e.where === "home") {
      return html`${head}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${owner} can’t get home in time, the board shows it as a clash.</p>
        ${added}`;
    }
    return html`
      ${head}
      ${this.pending ? html`<p class="saving" role="status">Saving to Google Calendar…</p>` : nothing}
      ${e.recurring
        ? html`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope === "this" ? "true" : "false"} @click=${() => (this.scope = "this")}>
                Just ${shortDay(day.date)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${this.scope === "series" ? "true" : "false"} @click=${() => (this.scope = "series")}>
                Every time
              </button>
            </div>
          </div>`
        : nothing}
      ${attending
        ? html`${e.where === "anywhere"
              ? html`<p class="field-hint">
                  ${e.no_ride_unless_named
                    ? "No address, so it can happen anywhere and needs no ride. Pick a driver if it does."
                    : "No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`
              : nothing}
            ${e.own ? html`<p class="field-hint">${this.ownHint(plan, e)}</p>` : rides()}
      ${e.own
        ? html`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${takes != null ? `Takes ${takes} min, any time ${clock(e.start)}–${clock(e.end)}` : "At its set time"}</span>
            </span>
            ${takes != null
              ? html`<span class="stepper">
                  <button type="button" class="step" aria-label="Five minutes shorter" ?disabled=${busy || takes <= 5} @click=${() => this.setTakes(e, Math.max(5, takes - 5))}>−</button>
                  <span class="arrive-value">${takes} min</span>
                  <button type="button" class="step" aria-label="Five minutes longer" ?disabled=${busy || takes + 5 > e.end - e.start} @click=${() => this.setTakes(e, takes + 5)}>+</button>
                </span>`
              : nothing}
          </div>
          <button type="button" class="chip clear" ?disabled=${busy} @click=${() => this.setTakes(e, takes != null ? null : Math.min(10, Math.max(5, e.end - e.start)))}>
            ${takes != null ? "Go at its set time instead" : "Make it an errand: any time in this window"}
          </button>`
        : nothing}
      ${canTake && otherKids.length
        ? html`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${otherKids.map(
                (k) => html`<button type="button" class="chip" aria-pressed=${along.includes(k) ? "true" : "false"} ?disabled=${busy} @click=${() => this.toggleAlong(e, k)}>
                  ${drivers.includes(k) ? driverName(plan, k) : kidName(plan, k)}
                </button>`,
              )}
            </div>
          </div>`
        : nothing}
      ${errand ? nothing : times()}
`
        : html`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${owner} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${busy} @click=${() => this.setAttending(e, !attending)}>
        ${attending ? `${owner} isn’t going this time` : `${owner} is going after all`}
      </button>
      ${e.problems.length
        ? html`<p class="field-hint bad">These lines in the notes couldn’t be read: ${e.problems.join("; ")}</p>`
        : nothing}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves === false ? "What would be saved" : "What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${notes.length ? notes.join("\n") : "(no ride lines yet)"}</span>
      </details>
      ${attending && !e.own ? html`<p class="field-hint">Tap a selected driver again to clear it.</p>` : nothing}
      ${added}
    `;
  }

  /** On an event added from an outside calendar: where it came from, and a way to take back
   * everything added from there (Marty, 2026-12-01: changing calendar data is done on the board). */
  private renderAddedFrom(plan: Plan, copy: ReturnType<typeof copyOf>): TemplateResult | typeof nothing {
    if (!copy) return nothing;
    const info = plan.outside?.feeds.find((f) => f.id === copy.feed);
    const n = info?.added ?? 0;
    const armed = this.removeAllArmed === copy.feed;
    const removing = this.pending?.key === "removeAll";
    return html`<div class="added-from">
      <p class="field-hint">
        ${info?.auto ? `${copy.feed_name} added this by itself.` : `Added from ${copy.feed_name}.`} When ${copy.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${n > 1
        ? html`<button type="button" class="chip clear ${armed ? "armed" : ""}" ?disabled=${!!this.pending} @click=${() => this.removeAllOutside(copy.feed)}>
            ${removing ? "Removing…" : armed ? `Tap again to remove all ${n}` : `Remove all ${n} added from ${copy.feed_name}`}
          </button>`
        : nothing}
    </div>`;
  }
}

if (!customElements.get("mydashlight-board")) customElements.define("mydashlight-board", MyDashLightBoard);

declare global {
  interface HTMLElementTagNameMap {
    "mydashlight-board": MyDashLightBoard;
  }
}

/** The torn strip over a folded stretch of Timeline: zigzag edges top and bottom, filled in between. */
function foldEdges(w: number, h: number): TemplateResult {
  const tooth = 14;
  const depth = 5;
  const n = Math.max(1, Math.round(w / tooth));
  const step = w / n;
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = +(i * step).toFixed(1);
    top.push(`${x},${i % 2 ? depth : 0}`);
    bottom.push(`${x},${h - (i % 2 ? 0 : depth)}`);
  }
  const fill = `M${top.join(" L")} L${[...bottom].reverse().join(" L")} Z`;
  return html`<svg width=${w} height=${h} viewBox="0 0 ${w} ${h}">
    ${svg`<path class="fold-fill" d=${fill}></path>
      <path class="fold-edge" d=${`M${top.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${bottom.join(" L")}`}></path>`}
  </svg>`;
}

/** A check-off waiting to be confirmed: done (true), opened again (false), or skipped or excused. */
type ChoreDraftState = boolean | Skip;

/** The chore has come back from MyDashLight the way it was tapped. */
function draftMatches(c: Chore, want: ChoreDraftState): boolean {
  if (want === false) return !isDone(c);
  if (want === true) return isDone(c) && !isSkip(c.state);
  return c.state === want;
}

/** "1 chore done", "4 chores done". */
function doneCount(n: number): string {
  return `${n} ${n === 1 ? "chore" : "chores"} done`;
}

/** "1 point", "2 points". */
function pointsWord(n: number): string {
  return `${pointsText(n)} ${n === 1 ? "point" : "points"}`;
}
