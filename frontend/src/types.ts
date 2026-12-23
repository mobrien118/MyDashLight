// The plan as `mydashlight.get_plan` returns it (custom_components/mydashlight/payload.py).
// Times are minutes after midnight on that day. A pick-up after midnight can go past 1440.

export type Tone = "normal" | "pending" | "problem" | "muted";
export type Side = "drop" | "pick";

export interface CardLine {
  text: string;
  tone: Tone;
}

/** A card's ride lines: how they get there, and home. */
export interface CardLines {
  drop: CardLine | null;
  pick: CardLine | null;
}

export interface PlanEvent {
  id: string;
  /**
   * The kids it's for (0.37 and later): one event naming several kids is one event, planned
   * once, with a card in each of their columns. Empty on a parent's own event.
   */
  kids: string[];
  title: string;
  place: string;
  place_name: string;
  short_place: string;
  /** "home" (no ride), "anywhere" (no address or online, no ride unless one is named) or "place". */
  where: "home" | "anywhere" | "place";
  start: number;
  end: number;
  /** "mom" or "dad" (the routed drivers), "none" (no ride needed), "" (nobody yet), or anyone else's name. */
  drop: string;
  pick: string;
  stay: boolean;
  arrive_by: number | null;
  /** When the kid has to leave, if before the end: the pick-up is then. Older plans leave it out. */
  leave_by?: number | null;
  /**
   * When the activity itself starts (the game), when the calendar's start is really the time to
   * be there: its Actual start line. Only for showing; rides go by `start`. Null or left out
   * when it starts at the start (0.32 and later).
   */
  actual_start?: number | null;
  /** When the activity itself ends, when that isn't `end`: its Actual end line. */
  actual_end?: number | null;
  /** Who rides along on the drop-off: kids, then the other parent (their driver id). On a parent's own event, who goes there and back. */
  along: string[];
  /** Who rides along on the pick-up, the same way. Older plans leave it out. */
  pick_along?: string[];
  sides: Side[];
  calendar_id: string;
  event_id: string;
  recurring: boolean;
  /** "none" on both sides only because it has no address and no driver is named yet. Older plans leave it out. */
  no_ride_unless_named?: boolean;
  /** A parent's event that only blocks their time, never driven to. Older plans leave it out. */
  busy_only?: boolean;
  /** Why it's only busy time: over more than a day, at home, or with no address. */
  busy_why?: "days" | "home" | "anywhere" | null;
  /** Lines in the event's notes that couldn't be read. */
  problems: string[];
  /** What people wrote in the event's notes, without MyDashLight's blocks: "" for none (0.23 and later). */
  notes?: string;
  /** What each column's card says, by kid id, or by the parent's id on their own event. */
  lines: Record<string, CardLines>;
  /** False when the kid is skipping this one: no rides, no issues, no clashes. Older plans leave it out. */
  attending?: boolean;
  /**
   * A parent's own event: their driver id. They drive themselves and stay, so `drop` and `pick`
   * are that driver too. Null on a kid's event; older plans leave it out.
   */
  own?: string | null;
  /** A parent's errand: the minutes it takes, any time from `start` to `end`. */
  takes?: number | null;
  /** When the planner fitted an errand in, or null when it couldn't. */
  planned?: number | null;
  /**
   * Set by the board, not the plan: an outside calendar's event that isn't on the family
   * calendar yet, drawn dashed in its kid's column. It has no rides; tapping it offers to add it.
   */
  outside?: { feed: string; key: string; name: string };
}

export interface Segment {
  type: "drive" | "wait" | "stay" | "home";
  start: number | null;
  end: number | null;
  from: string | null;
  to: string | null;
  place: string | null;
  kids: string[];
  event: string | null;
  serves: string | null;
  overlaps_busy: boolean;
}

export interface Outing {
  start: number | null;
  end: number | null;
  /** "Leave 4:35" or "From Soccer 4:50". */
  lead: string;
  /** "4:50  Soccer, drop off Madeline". */
  lines: string[];
  /** The event each line is about, by line, so a stop opens its own event; null for home. */
  line_events?: (string | null)[];
  kids: string[];
  warn: string | null;
  target: string | null;
  /** The other parent riding along to this parent's own event, with when they leave. */
  parents?: Record<string, string>;
  /** The driver goes alone to their own event. */
  solo?: boolean;
  /** What the trip calls home: "Home", or a hotel's name while the driver stays there. */
  home?: string;
}

export interface BusyBlock {
  start: number;
  end: number;
  title: string;
  /** The driver's own event this is the time of; the board draws that as a trip instead. */
  event?: string | null;
}

export interface DriverDay {
  name: string;
  leave: number | null;
  drive: number | null;
  trips: number;
  segments: Segment[];
  outings: Outing[];
  busy: BusyBlock[];
  /** Where their rides start and end today when it isn't home: the hotel they're staying at. */
  home?: { place: string; name: string } | null;
}

export interface Ride {
  index: number;
  kid: string;
  driver: string;
  start: number | null;
  end: number | null;
  /** False while the kid is only along for someone else's stop. */
  own: boolean;
  serves: string[];
}

export interface KidItem {
  type: "act" | "ride";
  start: number | null;
  end: number | null;
  clash: boolean;
  event?: string;
  ride?: number;
}

export interface Change {
  id: string;
  field: "drop" | "pick" | "along";
  value: string | string[];
}

export interface Suggestion {
  id: string;
  label: string;
  change: Change;
  who: string;
  note: string;
}

export interface Issue {
  key: string;
  level: "problem" | "heads_up";
  kind: string;
  driver: string | null;
  event: string | null;
  side: Side | null;
  minutes: number | null;
  at: number | null;
  title: string;
  body: string;
  note: string | null;
  suggestions?: Suggestion[];
}

export interface Clash {
  kid: string;
  a: KidItem;
  b: KidItem;
}

/** An all-day event, shown across the top of each day it covers, for nobody (MyDashLight 0.19 and later). */
export interface AllDayItem {
  id: string;
  title: string;
  /** Who its title names: kid ids and driver ids. Only for its colour. */
  people: string[];
  first: string;
  last: string;
  /** Which of its days this is, from 1. */
  day_number: number;
  days: number;
  cancelled: boolean;
  /** What people wrote in its notes: "" for none (MyDashLight 0.23 and later). */
  notes?: string;
  /** A hotel stay: its title is the hotel and `people` are who's staying (MyDashLight 0.27 and later). */
  stay?: boolean;
  /** Who's on it came from a For line in its notes, not its title. */
  from_notes?: boolean;
  /** A stay's driver there and back: a parent's id, "none", someone else's name, or "" for the first parent on it. */
  driver?: string;
  /** Who rides there with that driver, when the notes name one. */
  riders?: string[];
  /** Who rides back home with them (MyDashLight 0.27.1 and later). */
  back_riders?: string[];
  /** A stay with times: the drive there and back is planned. */
  timed?: boolean;
  /** A stay whose event has no location: its drives are timed to the name alone (0.27.5 and later). */
  no_address?: boolean;
  /** Not a stay, but it runs over days at an address, so tapping it picks who's staying (0.28 and later). */
  can_stay?: boolean;
}

/** A timed event whose title doesn't say who it's for (MyDashLight 0.19 and later). */
export interface UnplacedEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  /** Minutes after midnight on its day. */
  at: number;
  /** "nobody": no name starts the title. "unknown": a name is joined to `word`, who isn't in the family. */
  reason: "nobody" | "unknown";
  word: string | null;
  /** Who it names that is in the family: kid ids and driver ids. */
  people: string[];
  /** A repeating event (MyDashLight 0.22 and later). */
  recurring?: boolean;
  /** Who it's for came from a "For:" line in its notes, not its title (MyDashLight 0.22 and later). */
  from_notes?: boolean;
  /** What people wrote in its notes: "" for none (MyDashLight 0.23 and later). */
  notes?: string;
}

export interface PlanDay {
  date: string;
  events: PlanEvent[];
  all_day?: AllDayItem[];
  unplaced?: UnplacedEvent[];
  drivers: Record<string, DriverDay>;
  rides: Ride[];
  kids: Record<string, { name: string; items: KidItem[] }>;
  clashes: Clash[];
  issues: Issue[];
  score: number | null;
  /** Set by the board, not the plan: today's events that are over and left off (see past.ts). */
  done?: number;
  /** Set by the board: the minute today is shown from, since what's before it is over. */
  from?: number;
}

export interface Plan {
  updated: string;
  time_zone: string;
  unavailable_calendars: string[];
  drive_times?: Record<string, unknown>;
  days: PlanDay[];
  /** Who the board shows, in the order set up in Home Assistant (MyDashLight 0.5 and later). */
  people?: People;
  /** Whether the last calendar read worked (MyDashLight 0.5 and later). */
  status?: { ok: boolean; error: string | null };
  /** "events_calendar" until the shared family calendar is picked (MyDashLight 0.19 and later). */
  needs_setup?: string | null;
  /** Set by the board when what's over is left off: every day as the plan had it, for the week's totals. */
  whole_week?: PlanDay[];
  /** Who each timed event is for, by its Google event id (MyDashLight 0.22 and later). */
  who?: Record<string, { people: string[]; from_notes: boolean }>;
  /** Outside calendars, when any are set up (MyDashLight 0.30 and later). */
  outside?: Outside;
  /** Drives whose driver's phone still shows them at the start, past time to go (0.35 and later). */
  not_left?: { driver: string; date: string; start: number }[];
}

/** An outside calendar's event not on the family calendar yet (MyDashLight 0.30 and later). */
export interface OutsideItem {
  feed: string;
  /** Which event in the feed, to add it. */
  key: string;
  title: string;
  all_day: boolean;
  /** Minutes after midnight on this day; 0 and 1440 all day. */
  start: number;
  end: number;
  first: string;
  last: string;
  place: string;
  notes: string;
  /** Who the outside calendar is for: kid ids and driver ids. Empty for everyone. */
  people: string[];
  /** How many of the feed's events from today on share its title, it included. */
  alike: number;
  /** The feed's Arrive early: minutes early to be there. 0 or left out for none (0.32 and later). */
  arrive_early?: number;
  /** The feed's Times already include: minutes after its start the activity itself starts. */
  built_in?: number;
}

/** What an outside calendar changed on an event added from it: old and new day and times. */
export interface OutsideChange {
  was_date: string;
  was_start: number | null;
  was_end: number | null;
  date: string;
  start: number | null;
  end: number | null;
  /** The new place, when it changed. */
  place: string | null;
  was_place: string | null;
}

/** An event on the family calendar that was added from an outside calendar. */
export interface OutsideCopy {
  feed: string;
  feed_name: string;
  /** The outside calendar doesn't list it any more. */
  gone: boolean;
  /** The outside calendar moved it, and it followed. */
  moved?: OutsideChange;
  /** The outside calendar moved it, but the family had changed it too: theirs, against ours. */
  offer?: OutsideChange;
}

/** An answer to the board's question about an added event: for one the outside calendar dropped,
 * keep or remove; for one both sides changed, theirs or ours. */
export type OutsideChoice = "keep" | "remove" | "theirs" | "ours";

export interface OutsideFeedInfo {
  id: string;
  name: string;
  people: string[];
  show: boolean;
  /** How many events added from it are still to come. */
  added: number;
  /** Whether it could be read last time. */
  ok: boolean;
  /** It adds its events to the family calendar by itself (0.30 and later). */
  auto?: boolean;
  /** How many it wants to add but is waiting to be asked about: more than it adds at once. */
  waiting?: number;
  /** The first of those, by date. */
  waiting_first?: { title: string; date: string } | null;
}

/** Outside calendars: a school's, a team's (MyDashLight 0.30 and later). */
export interface Outside {
  feeds: OutsideFeedInfo[];
  /** Each shown feed's events not added yet, by date. */
  days: Record<string, OutsideItem[]>;
  /** Events added from them, by Google event id. */
  copies: Record<string, OutsideCopy>;
}

export interface People {
  drivers: { id: string; name: string }[];
  kids: { id: string; name: string }[];
  /** Carpool drivers set up in Home Assistant, offered in the driver picker. */
  carpools: string[];
}

export type Scope = "this" | "series";
