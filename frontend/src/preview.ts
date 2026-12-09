// The offline preview: the sample week, moved so it starts today. Nothing is saved.

import { MAX_DAYS, PreviewBackend } from "./backend.ts";
import "./board.ts";
import type { Chore, ChoresPayload, ChoreTemplate, PointsEntry } from "./chores.ts";
import type { ChoreRecap } from "./recap.ts";
import { addDays, weekday, type LunchPayload } from "./lunch.ts";
import { nowIn } from "./format.ts";
import type { OutsideItem, Plan } from "./types.ts";

declare const PREVIEW_PLAN: Plan;

/** The sample week moved to start today, and repeated for the four weeks "Show next week" can reach. */
function shift(plan: Plan): Plan {
  const today = nowIn(plan.time_zone).date;
  const start = new Date(`${today}T12:00:00Z`).getTime();
  const days = Array.from({ length: Math.max(MAX_DAYS, plan.days.length) }, (_, i) => ({
    ...plan.days[i % plan.days.length]!,
    date: new Date(start + i * 86_400_000).toISOString().slice(0, 10),
  }));
  return { ...plan, days, updated: new Date(Date.now() - 60_000).toISOString() };
}

/**
 * Two made-up outside calendars: a rec center's classes for the second kid, and a school's
 * dress-up day. One event already added from the rec center was moved by it.
 */
function withOutside(plan: Plan): Plan {
  const [, b, c] = (plan.people?.kids ?? []).map((k) => k.id);
  const day = (n: number): string => plan.days[n]?.date ?? "";
  if (!b || !c || !day(4)) return plan;
  const item = (n: number, x: Partial<OutsideItem> & Pick<OutsideItem, "feed" | "key" | "title">): OutsideItem => ({
    all_day: false,
    start: 0,
    end: 1440,
    first: day(n),
    last: day(n),
    place: "",
    notes: "",
    people: [],
    alike: 1,
    ...x,
  });
  const days: Record<string, OutsideItem[]> = Object.fromEntries(plan.days.map((d) => [d.date, []]));
  days[day(1)]!.push(
    item(1, { feed: "rec", key: "climb-1", title: "Youth Climbing (Red)", start: 960, end: 1010, place: "Westside Rec Center", people: [b], alike: 6, arrive_early: 15 }),
  );
  days[day(4)]!.push(
    item(4, { feed: "school", key: "pj-day", title: "Pajama Day", all_day: true, people: [b, c], notes: "Wear your comfiest PJs to school!" }),
  );
  return {
    ...plan,
    outside: {
      feeds: [
        { id: "rec", name: "Westside Rec", people: [b], show: true, added: 3, ok: true },
        { id: "school", name: "Ridgeview School", people: [b, c], show: true, added: 0, ok: true },
      ],
      days,
      copies: {
        "sat-football-google": {
          feed: "rec",
          feed_name: "Westside Rec",
          gone: false,
          moved: { was_date: day(2), was_start: 630, was_end: 750, date: day(2), start: 660, end: 780, place: null, was_place: null },
        },
      },
    },
  };
}

/** A few sample chores for the plan's kids, around today. */
function sampleChores(plan: Plan): ChoresPayload {
  const today = nowIn(plan.time_zone).date;
  const day = (n: number): string => new Date(new Date(`${today}T12:00:00Z`).getTime() + n * 86_400_000).toISOString().slice(0, 10);
  const kids = plan.people?.kids ?? [];
  const chores: Chore[] = [];
  const add = (kid: number, icon: string, title: string, extra: Partial<Chore>): void => {
    const k = kids[kid];
    if (!k) return;
    chores.push({
      id: `sample-${chores.length}`,
      kid: k.id,
      title,
      icon,
      details: "",
      repeats: "daily",
      due: today,
      shows_from: null,
      state: "open",
      done_at: null,
      missed: 0,
      worth: 1,
      earned: null,
      template: null,
      order: chores.length,
      ...extra,
    });
  };
  const doneAt = new Date(Date.now() - 50 * 60_000).toISOString();
  add(0, "🛏️", "Make bed", { state: "done", done_at: doneAt, earned: 1 });
  add(0, "🐕", "Feed the dog", {});
  // Practice is the kid's own: late, but never up for grabs.
  add(0, "🎻", "Practice violin", { due: day(-1), state: "overdue", missed: 1, can_be_stolen: false, template: "t-violin" });
  add(0, "🧺", "Put away laundry", { repeats: "weekly", due: day(3), shows_from: day(-2) });
  add(1, "🛏️", "Make bed", {});
  add(1, "🍽️", "Clear the table", {});
  add(1, "🗑️", "Take out recycling", { repeats: "weekly", due: day(2), shows_from: day(2), state: "upcoming" });
  add(2, "🛏️", "Make bed", { state: "done", done_at: doneAt, earned: 1 });
  add(2, "🪥", "Brush teeth", { state: "done", done_at: doneAt, earned: 1 });
  add(2, "🧸", "Tidy room", { repeats: "weekly", due: day(4), shows_from: day(1), state: "upcoming" });
  // Night before: due on the school day, showing from the evening before.
  const school = addDays(today, weekday(today) === 4 ? 3 : 1);
  add(1, "🥪", "Pack lunch", { repeats: "school", due: school, shows_from: today, for_day: school, worth: 0 });
  return {
    updated: new Date(Date.now() - 60_000).toISOString(),
    today,
    time_zone: plan.time_zone,
    days_ahead: 7,
    kids: kids.map((k) => ({ id: k.id, name: k.name })),
    chores,
    points: samplePoints(plan, kids.map((k) => k.id)),
    recap: sampleRecap(plan, today),
    templates: sampleTemplates(kids.map((k) => k.id)),
    people: [
      ...kids.map((k) => ({ id: k.id, name: k.name, role: "kid" as const })),
      ...(plan.people?.drivers ?? []).map((d) => ({ id: d.id, name: d.name, role: "parent" as const })),
    ],
    status: { ok: true, error: null, needs: null },
  };
}

/** Made-up scores for the last 7 days: everyone listed, the first kid ahead. */
function samplePoints(plan: Plan, kids: string[]): NonNullable<ChoresPayload["points"]> {
  const scores: Record<string, number> = {};
  [12, 9.5, 7].forEach((n, i) => {
    if (kids[i]) scores[kids[i]!] = n;
  });
  (plan.people?.drivers ?? []).forEach((d, i) => (scores[d.id] = i ? 2 : 4));
  const [a = "", b = "", c = ""] = kids;
  const ago = (days: number, hour: number): string => {
    const d = new Date();
    d.setDate(d.getDate() - days);
    d.setUTCHours(hour + 6, 12, 0, 0); // the sample family is on Central time
    return d.toISOString();
  };
  const log: PointsEntry[] = [];
  const add = (by: string, kid: string, icon: string, title: string, points: number, days: number, hour: number, late = false): void => {
    if (by && kid) log.push({ id: `log${log.length}`, title, icon, kid, by, done_at: ago(days, hour), points, late });
  };
  add(a, a, "🛏️", "Make bed", 1, 0, 7);
  add(c, a, "🐕", "Feed the dog", 0, 0, 7);
  add(a, b, "🧻", "Restock TP", 1.5, 1, 18, true);
  add(a, a, "🧹", "Vacuum stairs", 4, 2, 16);
  add(a, a, "🐕", "Feed the dog", 2, 2, 7);
  add(a, a, "🐕", "Feed the dog", 2, 3, 7);
  add(a, a, "🛏️", "Make bed", 0.5, 4, 9, true);
  add(a, a, "🛏️", "Make bed", 1, 5, 7);
  add(b, b, "🍽️", "Clear the table", 2, 0, 19);
  add(b, b, "🍽️", "Clear the table", 2, 1, 19);
  add(b, b, "🧺", "Put away laundry", 3, 3, 17);
  add(b, b, "🛏️", "Make bed", 1, 4, 7);
  add(b, b, "🛏️", "Make bed", 1, 5, 7);
  add(b, b, "🛏️", "Make bed", 0.5, 6, 10, true);
  add(c, c, "🛏️", "Make bed", 1, 0, 7);
  add(c, c, "🪥", "Brush teeth", 1, 0, 8);
  add(c, c, "🧸", "Tidy room", 2, 2, 17);
  add(c, c, "🧸", "Tidy room", 2, 4, 17);
  add(c, c, "🛏️", "Make bed", 1, 5, 7);
  log.sort((x, y) => (y.done_at ?? "").localeCompare(x.done_at ?? ""));
  const possible: Record<string, number> = {};
  [14, 11, 6].forEach((n, i) => {
    if (kids[i]) possible[kids[i]!] = n;
  });
  // The first kid missed a chore yesterday, so only the others have a streak going.
  const streaks: Record<string, number> = {};
  [0, 43, 6].forEach((n, i) => {
    if (kids[i]) streaks[kids[i]!] = n;
  });
  return { days: 7, default: 1, late_share: 50, scores, leaders: kids.length ? [kids[0]!] : [], log, possible, streaks };
}

/** A made-up recap of last month: a close race, every award, and the parents swooping in. */
function sampleRecap(plan: Plan, today: string): ChoreRecap | null {
  const [a, b, c] = (plan.people?.kids ?? []).map((k) => k.id);
  const parents = (plan.people?.drivers ?? []).map((d) => d.id);
  if (!a || !b || !c) return null;
  const first = new Date(`${today.slice(0, 8)}01T12:00:00Z`);
  first.setUTCMonth(first.getUTCMonth() - 1);
  const ym = first.toISOString().slice(0, 7);
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const d = (n: number): string => `${ym}-${String(n).padStart(2, "0")}`;
  // The sample family is on Central time, 6 hours behind UTC in winter.
  const at = (n: number, h: number, m: number): string => new Date(Date.parse(`${d(n)}T00:00:00Z`) + ((h + 6) * 60 + m) * 60_000).toISOString();
  const week = (from: number, to: number, scores: number[], bonus = false): ChoreRecap["weeks"][number] => {
    const s = { [a]: scores[0]!, [b]: scores[1]!, [c]: scores[2]! };
    const top = Math.max(...scores);
    return { start: d(from), end: d(to), bonus, scores: s, winners: [a, b, c].filter((k) => s[k] === top) };
  };
  const weeks = [week(1, 7, [13, 11.5, 9]), week(8, 14, [12, 14, 10]), week(15, 21, [14.5, 12, 13]), week(22, 28, [11, 11, 12.5])];
  if (last > 28) weeks.push(week(29, last, [3, 4, 2], true));
  const scores: Record<string, number> = { [a]: 53.5, [b]: 52.5, [c]: 46.5 };
  parents.forEach((p, i) => (scores[p] = i ? 13 : 18));
  return {
    month: ym,
    start: d(1),
    end: d(last),
    new: Number(today.slice(8)) <= 5,
    scores,
    winners: [a],
    family: Object.values(scores).reduce((x, y) => x + y, 0),
    weeks,
    lead: [{ kid: a, minutes: (4 * 24 + 6) * 60 + 12, from: at(15, 9, 40), to: at(19, 15, 52) }],
    best_7_days: [{ kid: b, points: 17.5, at: at(14, 19, 12) }],
    thief: [{ kid: c, chores: 6, points: 5 }],
    no_miss: [{ kid: b, streak: 41 }],
    bests: [
      { kid: a, kind: "month", value: 53.5 },
      { kid: c, kind: "week", value: 13 },
      { kid: b, kind: "streak", value: 41 },
    ],
    parents: parents.length ? { who: parents, chores: 8, points: 11 } : null,
  };
}

/** The templates behind the sample chores, plus one typed into Google Tasks and not set up yet. */
function sampleTemplates(kids: string[]): ChoreTemplate[] {
  const [a = "", b = "", c = ""] = kids;
  const t = (id: string, icon: string, title: string, extra: Partial<ChoreTemplate>): ChoreTemplate => ({
    id,
    repeats: "daily",
    title,
    icon,
    details: "",
    who: [],
    take_turns: false,
    days: "",
    every: 1,
    paused: false,
    problems: [],
    ...extra,
  });
  return [
    t("t-bed", "🛏️", "Make bed", { who: [a, b, c].filter(Boolean) }),
    t("t-dog", "🐕", "Feed the dog", { who: [a].filter(Boolean) }),
    t("t-violin", "🎻", "Practice violin", { who: [a].filter(Boolean), repeats: "weekly", days: "Mon-Fri", can_be_stolen: false }),
    t("t-table", "🍽️", "Clear the table", { who: [b].filter(Boolean) }),
    t("t-teeth", "🪥", "Brush teeth", { who: [c].filter(Boolean) }),
    t("t-laundry", "🧺", "Put away laundry", { repeats: "weekly", who: [a].filter(Boolean), days: "Any" }),
    t("t-recycling", "🗑️", "Take out recycling", { repeats: "weekly", who: [a, b].filter(Boolean), take_turns: true, days: "Fri" }),
    t("t-room", "🧸", "Tidy room", { repeats: "weekly", who: [c].filter(Boolean), days: "Any" }),
    t("t-fridge", "🧽", "Wipe out the fridge", { repeats: "monthly", who: [a].filter(Boolean), days: "last", paused: true }),
    t("t-plants", "", "Water the plants", { icon: null, problems: ["who:"] }),
  ];
}

/** Sample lunches: last month to next, a few Bring days, Thanksgiving-style days off. */
function sampleLunch(plan: Plan): LunchPayload {
  const today = nowIn(plan.time_zone).date;
  const thisMonth = `${today.slice(0, 7)}-01`;
  const [y, m] = today.split("-").map(Number);
  const first = new Date(Date.UTC(y!, m! - 2, 1)).toISOString().slice(0, 10);
  const last = new Date(Date.UTC(y!, m! + 1, 0)).toISOString().slice(0, 10);
  const kids = plan.people?.kids ?? [];
  // The 4th Wednesday to Friday of this month off for everyone, like Thanksgiving.
  const wed = addDays(thisMonth, ((2 - weekday(thisMonth) + 7) % 7) + 21);
  const picks = (every: number[], kid: number): Record<string, "bring" | "buy"> => {
    const out: Record<string, "bring" | "buy"> = {};
    for (let d = first; d <= last; d = addDays(d, 1)) {
      if (weekday(d) < 5 && every.includes(weekday(d))) out[d] = kid === 1 ? "buy" : "bring";
    }
    return out;
  };
  // Two schools' menus, last month's and this month's: the first kid's, and the others'. Next
  // month's isn't in yet.
  const dishes = [
    ["Chicken tenders", "Cheese pizza", "Beef tacos", "Mac & cheese", "Orange chicken", "Hamburger", "Pancakes & sausage"],
    ["Pizza dippers", "Corn dog", "Chicken nuggets", "Spaghetti & meatballs", "Grilled cheese & tomato soup", "Walking taco"],
  ];
  // Like a school's feed: the sides and other choices, then MyDashLight's note.
  const sides = [
    [
      "Seasoned Spiral Fries, Hamburger, Cheeseburger, Black Bean Burger, Grilled Chicken Sandwich, PBJ Uncrustable, Daily Entree Salad",
      "Parmesan Roasted Broccoli, Hamburger, Cheeseburger, Grilled Cheese Pretzel Roll, Choice of Cold Milk",
      "Sweet Corn, Hamburger, Cheeseburger, Black Bean Burger, Daily Entree Salad, Choice of Cold Milk",
    ],
    [
      "Italian Sweet Peas, Fresh Honeydew Slices, Choice of Cold Milk",
      "Southwestern Refried Beans, Orange Wedges, Choice of Cold Milk",
      "Baked Sweet Potato, Fresh Apple Slices, Choice of Cold Milk",
    ],
  ];
  const menus = (school: number): Record<string, { dish: string; details: string }> => {
    const out: Record<string, { dish: string; details: string }> = {};
    const list = dishes[school]!;
    let n = 0;
    for (let d = first; d.slice(0, 7) <= today.slice(0, 7); d = addDays(d, 1)) {
      if (weekday(d) < 5) out[d] = { dish: list[n++ % list.length]!, details: `${sides[school]![n % 3]}\n\nFrom the school's menu feed.` };
    }
    return out;
  };
  return {
    today,
    first,
    last,
    kids: kids.map((k, i) => ({
      id: k.id,
      name: k.name,
      default: i === 1 ? "bring" : "buy",
      picks: picks(i === 0 ? [0, 2] : i === 1 ? [4] : [1, 3], i),
      menus: menus(i === 0 ? 0 : 1),
      days_off: [{ first: wed, last: addDays(wed, 2), title: "No School – Thanksgiving Break" }],
    })),
    status: { ok: true, error: null },
  };
}

const board = document.querySelector("mydashlight-board");
if (board) {
  const plan = withOutside(shift(PREVIEW_PLAN));
  board.backend = new PreviewBackend(plan, sampleChores(plan), sampleLunch(plan));
}
