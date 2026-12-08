// The monthly chore recap, as `mydashlight.get_chores` sends it (custom_components/mydashlight/
// chore_recap.py), and the words the pop-up shows. Pure module: plain data in, text out.

import { clockAmPm, nowIn, shortDay } from "./format.ts";
import { pointsText } from "./chores.ts";

/** Last full month's recap (MyDashLight 0.33 and later). Kids win; parents only add to the family total. */
export interface ChoreRecap {
  /** "2026-11". */
  month: string;
  start: string;
  end: string;
  /** The first few days of the month: the Chores tab and the recap button say "New". */
  new: boolean;
  /** Everyone's points for the month, by person id: the kids and the parents. */
  scores: Record<string, number>;
  /** The kids with the most points, ties included; none when nobody has any. */
  winners: string[];
  /** Everyone's points together, parents included. */
  family: number;
  /** Days 1-7, 8-14, 15-21, 22-28, then the bonus round to the end of the month. */
  weeks: RecapWeek[];
  /** The longest time holding the ★, ties included. */
  lead: { kid: string; minutes: number; from: string | null; to: string | null }[];
  /** The highest 7-day score of the month, ties included. */
  best_7_days: { kid: string; points: number; at: string | null }[];
  /** The most chores taken from other kids once they were up for grabs. */
  thief: { kid: string; chores: number; points: number }[];
  /** The highest no-miss streak in the month. */
  no_miss: { kid: string; streak: number }[];
  /** New personal bests, once there's an earlier month to beat. */
  bests: { kid: string; kind: "month" | "week" | "7_days" | "streak"; value: number }[];
  /** Kids' chores a parent took once they were up for grabs, at what the kid would have earned. */
  parents: { who: string[]; chores: number; points: number } | null;
}

export interface RecapWeek {
  start: string;
  end: string;
  bonus: boolean;
  scores: Record<string, number>;
  winners: string[];
}

const MONTH = new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" });
const MONTH_SHORT = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

/** "November". */
export function monthName(r: ChoreRecap): string {
  return MONTH.format(new Date(`${r.start}T12:00:00Z`));
}

/** "Nov 1 – 7". */
export function monthSpan(start: string, end: string): string {
  const m = MONTH_SHORT.format(new Date(`${start}T12:00:00Z`));
  const a = Number(start.slice(8));
  const b = Number(end.slice(8));
  return a === b ? `${m} ${a}` : `${m} ${a} – ${b}`;
}

/** "4 days 6 hrs", "1 day", "5 hrs 20 min", "45 min". */
export function leadText(minutes: number): string {
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const mins = minutes % 60;
  const unit = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
  if (days) return hours ? `${unit(days, "day", "days")} ${unit(hours, "hr", "hrs")}` : unit(days, "day", "days");
  if (hours) return mins ? `${unit(hours, "hr", "hrs")} ${mins} min` : unit(hours, "hr", "hrs");
  return `${mins} min`;
}

/** "Sun the 15th at 9:40 AM", in the family's time zone. */
export function momentText(iso: string, timeZone: string): string {
  const when = new Date(iso);
  if (Number.isNaN(when.getTime())) return "";
  const t = nowIn(timeZone, when);
  return `${shortDay(t.date)} the ${ordinalDay(Number(t.date.slice(8)))} at ${clockAmPm(t.minutes)}`;
}

function ordinalDay(n: number): string {
  const tail = n % 100 >= 11 && n % 100 <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[n % 10] ?? "th";
  return `${n}${tail}`;
}

/** A week's runners-up: "Ben 11½ · Cleo 9", best first, leaving out the winners. */
export function runnersUp(w: RecapWeek, names: Map<string, string>): string {
  return Object.entries(w.scores)
    .filter(([k]) => !w.winners.includes(k) && names.has(k))
    .sort(([, a], [, b]) => b - a)
    .map(([k, v]) => `${names.get(k)} ${pointsText(v)}`)
    .join(" · ");
}

/** The kids' month totals, best first. */
export function standings(r: ChoreRecap, kids: string[]): { kid: string; points: number }[] {
  return kids.map((kid) => ({ kid, points: r.scores[kid] ?? 0 })).sort((a, b) => b.points - a.points);
}

/** "By just 1 point. Close one, Ben." or "Ava and Ben share it." */
export function winnerLine(r: ChoreRecap, kids: string[], names: Map<string, string>): string {
  if (r.winners.length > 1) return `${listNames(r.winners, names)} share it.`;
  const [first, second] = standings(r, kids);
  if (!first || !second || second.points <= 0) return `${pointsText(first?.points ?? 0)} points.`;
  const gap = first.points - second.points;
  const close = gap <= 2 ? `Close one, ${names.get(second.kid) ?? "everyone"}.` : "";
  return `By ${gap <= 2 ? "just " : ""}${pointsText(gap)} ${gap === 1 ? "point" : "points"}.${close ? ` ${close}` : ""}`;
}

/** "Ava", "Ava and Ben", "Ava, Ben and Cleo". */
export function listNames(ids: string[], names: Map<string, string>): string {
  const n = ids.map((id) => names.get(id) ?? "Someone");
  return n.length <= 1 ? (n[0] ?? "") : `${n.slice(0, -1).join(", ")} and ${n[n.length - 1]}`;
}

/** "Best month ever · 53½". */
export function bestText(b: ChoreRecap["bests"][number]): string {
  const what = { month: "Best month ever", week: "Best week ever", "7_days": "Best 7 days ever", streak: "Longest no-miss run ever" }[b.kind];
  return `${what} · ${b.kind === "streak" ? String(b.value) : pointsText(b.value)}`;
}
