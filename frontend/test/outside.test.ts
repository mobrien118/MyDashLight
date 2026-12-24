import assert from "node:assert/strict";
import { test } from "node:test";
import { attention, layout } from "../src/layout.ts";
import { copyFlag, offerText, outsideCards, outsideChips } from "../src/outside.ts";
import type { OutsideItem, Plan } from "../src/types.ts";
import { sampleWeek } from "./helpers.ts";

const base = sampleWeek();
const FIRST = base.days[0]!.date;
const SECOND = base.days[1]!.date;
const AVA = "kid-a@group.calendar.google.com";
const BEN = "kid-b@group.calendar.google.com";

function item(x: Partial<OutsideItem> & Pick<OutsideItem, "key" | "title">): OutsideItem {
  return { feed: "rec", all_day: false, start: 600, end: 660, first: SECOND, last: SECOND, place: "", notes: "", people: [], alike: 1, ...x };
}

function withOutside(items: OutsideItem[], copies: NonNullable<Plan["outside"]>["copies"] = {}): Plan {
  return {
    ...base,
    outside: {
      feeds: [{ id: "rec", name: "Westside Rec", people: [BEN], show: true, added: 2, ok: true }],
      days: { [SECOND]: items },
      copies,
    },
  };
}

test("an outside event for a kid is a dashed card in their column, with no rides", () => {
  const plan = withOutside([item({ key: "climb|", title: "Climbing", people: [BEN] })]);
  const day = plan.days[1]!;
  const { events, items } = outsideCards(plan, day, [AVA, BEN]);
  assert.equal(events.length, 1);
  assert.equal(events[0]!.drop, "none");
  assert.equal(events[0]!.lines[BEN]!.drop?.text, "Westside Rec");
  assert.deepEqual(Object.keys(items), [BEN]);
  const b = layout(plan, "compact", 1160, { date: FIRST, minutes: 0 });
  const card = b.cards.find((c) => c.outside);
  assert.ok(card);
  assert.equal(card.title, "Climbing");
  // It doesn't count as one of the day's activities, or ask for a ride.
  assert.equal(b.dayHeads[1]!.label, layout(base, "compact", 1160, { date: FIRST, minutes: 0 }).dayHeads[1]!.label);
  assert.ok(!b.trips.some((t) => t.l2?.includes("Climbing")));
});

test("all day, or for nobody's column, goes in the row across the top", () => {
  const plan = withOutside([
    item({ key: "pj|", title: "Pajama Day", all_day: true, start: 0, end: 1440, people: [BEN] }),
    item({ key: "night|", title: "Parents' night", people: ["mom"] }),
  ]);
  const chips = outsideChips(plan, plan.days[1]!, [AVA, BEN]);
  assert.deepEqual(
    chips.map((c) => c.title),
    ["Pajama Day", "Parents' night"],
  );
  const b = layout(plan, "compact", 1160, { date: FIRST, minutes: 0 });
  const row = b.dayHeads[1]!.allDay.filter((c) => c.outside);
  assert.deepEqual(
    row.map((c) => c.title),
    ["Pajama Day", "10:00 Parents' night"],
  );
  assert.ok(!b.cards.some((c) => c.outside));
});

test("an added event's card says when its outside calendar moved it", () => {
  const moved = { was_date: SECOND, was_start: 990, was_end: 1050, date: SECOND, start: 1020, end: 1080, place: null, was_place: null };
  assert.equal(copyFlag({ feed: "rec", feed_name: "Westside Rec", gone: false, moved })?.text, "Moved by Westside Rec · was 4:30");
  assert.equal(copyFlag({ feed: "rec", feed_name: "Westside Rec", gone: true })?.text, "Not on Westside Rec any more");
  assert.equal(
    copyFlag({ feed: "rec", feed_name: "Westside Rec", gone: false, moved: { ...moved, start: 990, end: 1050, place: "Gym B" } })?.text,
    "New place from Westside Rec",
  );
  assert.equal(offerText({ ...moved, place: "Gym B" }), "5:00 at Gym B");
  const e = base.days[1]!.events[0]!;
  const plan = withOutside([], { [e.event_id]: { feed: "rec", feed_name: "Westside Rec", gone: false, moved } });
  const b = layout(plan, "compact", 1160, { date: FIRST, minutes: 0 });
  assert.equal(b.cards.find((c) => c.event.event_id === e.event_id)?.flag?.text, "Moved by Westside Rec · was 4:30");
});

test("Needs attention asks about an added event the outside calendar dropped or both sides changed", () => {
  const [gone, changed] = base.days[1]!.events;
  const offer = { was_date: SECOND, was_start: changed!.start, was_end: changed!.end, date: SECOND, start: 1140, end: 1200, place: null, was_place: null };
  const plan = withOutside([], {
    [gone!.event_id]: { feed: "rec", feed_name: "Westside Rec", gone: true },
    [changed!.event_id]: { feed: "rec", feed_name: "Westside Rec", gone: false, offer },
  });
  const now = { date: FIRST, minutes: 16 * 60 };
  const before = attention(base, now);
  const after = attention(plan, now);
  assert.equal(after.problems, before.problems + 2);
  const dropped = after.items.find((i) => i.key.includes("outside-gone"));
  assert.ok(dropped?.title.includes("Westside Rec dropped"));
  assert.deepEqual(
    dropped!.suggestions.map((s) => s.id),
    [`outside|remove|${gone!.event_id}`, `outside|keep|${gone!.event_id}`],
  );
  const asked = after.items.find((i) => i.key.includes("outside-offer"));
  assert.deepEqual(
    asked!.suggestions.map((s) => s.label),
    ["Use theirs", "Keep ours"],
  );
  assert.equal(asked!.suggestions[0]!.note, "Moves it to 7:00");
});

test("an outside calendar waiting to add a lot at once asks first", () => {
  const plan = withOutside([]);
  plan.outside!.feeds[0] = { ...plan.outside!.feeds[0]!, auto: true, waiting: 14, waiting_first: { title: "Climbing", date: SECOND } };
  const now = { date: FIRST, minutes: 16 * 60 };
  const att = attention(plan, now);
  assert.equal(att.problems, attention(base, now).problems + 1);
  const it = att.items.find((i) => i.key === "outside-waiting|rec");
  assert.equal(it?.title, "Westside Rec wants to add 14 events");
  assert.deepEqual(
    it!.suggestions.map((s) => s.id),
    ["outside|add|rec", "outside|notnow|rec"],
  );
});

test("an outside calendar's Arrive early and Times already include show before it's added", () => {
  const plan = withOutside([item({ key: "game|", title: "Game", people: [BEN], start: 600, end: 660, arrive_early: 20, built_in: 0 })]);
  const day = plan.days[1]!;
  const [early] = outsideCards(plan, day, [AVA, BEN]).events;
  assert.equal(early!.arrive_by, 580);
  assert.equal(early!.actual_start, null);
  const padded = withOutside([item({ key: "cheer|", title: "Cheer", people: [BEN], start: 600, end: 660, built_in: 15 })]);
  const [cheer] = outsideCards(padded, padded.days[1]!, [AVA, BEN]).events;
  assert.equal(cheer!.arrive_by, null);
  assert.equal(cheer!.actual_start, 615);
  const b = layout(padded, "timeline", 1160, { date: FIRST, minutes: 0 });
  assert.ok(b.preps.some((p) => p.label === "Arrive by 10:00"));
});
