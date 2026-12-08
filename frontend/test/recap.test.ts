import assert from "node:assert/strict";
import { test } from "node:test";
import { bestText, leadText, listNames, momentText, monthName, monthSpan, runnersUp, winnerLine, type ChoreRecap } from "../src/recap.ts";

const names = new Map([
  ["a", "Ava"],
  ["b", "Ben"],
  ["c", "Cleo"],
  ["mom", "Robin"],
]);

function recap(scores: Record<string, number>, winners: string[]): ChoreRecap {
  return {
    month: "2026-11",
    start: "2026-11-01",
    end: "2026-11-30",
    new: true,
    scores,
    winners,
    family: 0,
    weeks: [],
    lead: [],
    best_7_days: [],
    thief: [],
    no_miss: [],
    bests: [],
    parents: null,
  };
}

test("month and spans", () => {
  assert.equal(monthName(recap({}, [])), "November");
  assert.equal(monthSpan("2026-11-01", "2026-11-07"), "Nov 1 – 7");
  assert.equal(monthSpan("2026-11-30", "2026-11-30"), "Nov 30");
});

test("time in the lead", () => {
  assert.equal(leadText(4 * 1440 + 6 * 60 + 12), "4 days 6 hrs");
  assert.equal(leadText(1440), "1 day");
  assert.equal(leadText(320), "5 hrs 20 min");
  assert.equal(leadText(60), "1 hr");
  assert.equal(leadText(45), "45 min");
});

test("a moment in the family's time zone", () => {
  assert.equal(momentText("2026-11-15T15:40:00Z", "America/Chicago"), "Sun the 15th at 9:40 AM");
  assert.equal(momentText("2026-11-02T03:00:00Z", "America/Chicago"), "Sun the 1st at 9:00 PM");
  assert.equal(momentText("nonsense", "America/Chicago"), "");
});

test("winner lines", () => {
  const kids = ["a", "b", "c"];
  assert.equal(winnerLine(recap({ a: 53.5, b: 52.5, c: 46.5 }, ["a"]), kids, names), "By just 1 point. Close one, Ben.");
  assert.equal(winnerLine(recap({ a: 20, b: 10, c: 0 }, ["a"]), kids, names), "By 10 points.");
  assert.equal(winnerLine(recap({ a: 20, b: 20, c: 0 }, ["a", "b"]), kids, names), "Ava and Ben share it.");
  assert.equal(listNames(["a", "b", "c"], names), "Ava, Ben and Cleo");
});

test("runners-up and bests", () => {
  const week = { start: "2026-11-01", end: "2026-11-07", bonus: false, scores: { a: 13, b: 11.5, c: 9 }, winners: ["a"] };
  assert.equal(runnersUp(week, names), "Ben 11½ · Cleo 9");
  assert.equal(bestText({ kid: "a", kind: "month", value: 53.5 }), "Best month ever · 53½");
  assert.equal(bestText({ kid: "b", kind: "streak", value: 41 }), "Longest no-miss run ever · 41");
});
