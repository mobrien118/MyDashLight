// Outside calendars on the board: a school's, a team's or a club's events, shown dashed and grey
// until someone adds one to the family calendar (MyDashLight 0.30 and later).
//
// An event for one of the kids goes in their column as a dashed card, with no rides. One for
// everyone, for a parent, or all day goes in the row across the top of its day. Events already
// added are the family's own: their cards say when the outside calendar moved them, and Needs
// attention asks about the ones it dropped or that both sides changed.

import { clock, shortDay } from "./format.ts";
import type { CardLine, KidItem, OutsideChange, OutsideCopy, OutsideItem, Plan, PlanDay, PlanEvent } from "./types.ts";

/** An outside calendar's name, by its id. */
export function feedName(plan: Plan, feed: string): string {
  return plan.outside?.feeds.find((f) => f.id === feed)?.name ?? "Outside calendar";
}

/** The day's outside events that go in kids' columns, as cards with no rides. */
export function outsideCards(
  plan: Plan,
  day: PlanDay,
  kids: string[],
): { events: PlanEvent[]; items: Record<string, KidItem[]> } {
  const events: PlanEvent[] = [];
  const items: Record<string, KidItem[]> = {};
  for (const o of plan.outside?.days[day.date] ?? []) {
    const who = o.people.filter((p) => kids.includes(p));
    if (o.all_day || !who.length) continue;
    // What's over drops off, like everything else on today.
    if (day.from != null && o.end <= day.from) continue;
    const name = feedName(plan, o.feed);
    for (const kid of who) {
      const id = `outside|${o.feed}|${o.key}|${kid}`;
      events.push(cardEvent(o, id, kid, name));
      (items[kid] ??= []).push({ type: "act", start: o.start, end: o.end, clash: false, event: id });
    }
  }
  return { events, items };
}

function cardEvent(o: OutsideItem, id: string, kid: string, name: string): PlanEvent {
  const line: CardLine = { text: name, tone: "muted" };
  // The outside calendar's own Arrive early and Times already include show before it's added,
  // the same way they will once it's on the family calendar.
  const early = o.arrive_early ?? 0;
  const later = Math.min(o.built_in ?? 0, o.end - o.start);
  return {
    id,
    kid,
    title: o.title,
    place: o.place,
    place_name: o.place,
    short_place: o.place,
    where: "anywhere",
    start: o.start,
    end: o.end,
    drop: "none",
    pick: "none",
    stay: false,
    arrive_by: early > 0 ? o.start - early : null,
    actual_start: later > 0 ? o.start + later : null,
    along: [],
    sides: [],
    calendar_id: "",
    event_id: "",
    recurring: false,
    problems: [],
    notes: o.notes,
    lines: { drop: line, pick: null },
    attending: true,
    own: null,
    outside: { feed: o.feed, key: o.key, name },
  };
}

/** The day's outside events that go in the row across the top: all day, or for nobody's column. */
export function outsideChips(plan: Plan, day: PlanDay, kids: string[]): OutsideItem[] {
  return (plan.outside?.days[day.date] ?? []).filter(
    (o) => (o.all_day || !o.people.some((p) => kids.includes(p))) && !(day.from != null && !o.all_day && o.end <= day.from),
  );
}

/** Finds an outside event shown on a day. */
export function findOutside(plan: Plan | null, day: string, feed: string, key: string): OutsideItem | null {
  return plan?.outside?.days[day]?.find((o) => o.feed === feed && o.key === key) ?? null;
}

/** An added event's marks, by its Google event id. */
export function copyOf(plan: Plan, e: PlanEvent): OutsideCopy | null {
  return (e.event_id && plan.outside?.copies[e.event_id]) || null;
}

function when(c: OutsideChange, was: boolean, otherDay: boolean): string {
  const date = was ? c.was_date : c.date;
  const start = was ? c.was_start : c.start;
  const day = otherDay ? `${shortDay(date)} ` : "";
  return start == null ? shortDay(date) : `${day}${clock(start)}`;
}

/**
 * A short line on an added event's card, when its outside calendar changed it: "Moved by
 * Westside Rec · was 4:30", "New place from Westside Rec", "Not on Westside Rec any more" or
 * "Westside Rec says 5:30". Null when there's nothing to say.
 */
export function copyFlag(copy: OutsideCopy): CardLine | null {
  const name = copy.feed_name;
  if (copy.gone) return { text: `Not on ${name} any more`, tone: "pending" };
  if (copy.offer) {
    const o = copy.offer;
    const moved = o.date !== o.was_date || o.start !== o.was_start;
    return {
      text: moved ? `${name} says ${when(o, false, o.date !== o.was_date)}` : `${name} has a new place`,
      tone: "pending",
    };
  }
  const m = copy.moved;
  if (!m) return null;
  if (m.date !== m.was_date || m.start !== m.was_start)
    return { text: `Moved by ${name} · was ${when(m, true, m.date !== m.was_date)}`, tone: "pending" };
  if (m.place) return { text: `New place from ${name}`, tone: "pending" };
  return null;
}

/** "Saturday 10:00 at Rec Center Gym B": where the outside calendar has it now. */
export function offerText(o: OutsideChange): string {
  const parts = [o.date !== o.was_date ? `${shortDay(o.date)} ${o.start == null ? "" : clock(o.start)}`.trim() : o.start == null ? "" : clock(o.start)];
  if (o.place) parts.push(`at ${o.place}`);
  return parts.filter(Boolean).join(" ");
}
