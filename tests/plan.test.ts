import assert from "node:assert/strict";
import test from "node:test";
import { addDays, buildPlanSchedule, currentDayIndex, daysBetween, dayKey, PACE_PRESETS, summarisePlan, TOTAL_PLAN_DAYS, type PlanLesson } from "../src/lib/plan";
import { allLessons } from "../src/lib/curriculum";
import { conversations } from "../src/lib/conversations";

const start = new Date("2026-04-01T00:00:00Z");
const lessons: PlanLesson[] = allLessons.map((l, i) => ({
  id: i + 1, slug: l.slug, levelId: l.levelId, titleEn: l.titleEn, titleAr: l.titleAr, minutes: l.minutes, published: true,
}));
const schedule = buildPlanSchedule(lessons, start);

test("the route spans exactly 150 consecutive days", () => {
  assert.equal(schedule.length, TOTAL_PLAN_DAYS);
  assert.equal(schedule[0].day, 1);
  assert.equal(schedule.at(-1)!.day, 150);
  schedule.forEach((day, i) => {
    assert.equal(day.day, i + 1);
    assert.equal(day.dateKey, dayKey(addDays(start, i)), `day ${i + 1} has the wrong date`);
  });
  assert.equal(daysBetween("2026-04-01", "2026-04-11"), 10);
  assert.equal(currentDayIndex("2026-04-01", new Date("2026-04-10T09:00:00Z")), 10);
  assert.equal(currentDayIndex("2026-04-01", new Date("2020-01-01T00:00:00Z")), 1, "a future start date clamps to day one");
  assert.equal(currentDayIndex("2026-04-01", new Date("2099-01-01T00:00:00Z")), 150, "a finished plan clamps to the last day");
});

test("every published lesson is scheduled exactly once", () => {
  const scheduled = schedule.flatMap((d) => d.tasks.filter((t) => t.type === "lesson").map((t) => t.lessonId));
  assert.equal(new Set(scheduled).size, scheduled.length, "a lesson was scheduled twice");
  assert.deepEqual([...scheduled].sort((a, b) => a! - b!), lessons.map((l) => l.id).sort((a, b) => a - b), "scheduled lessons do not match the curriculum");
  for (const day of schedule) {
    for (const task of day.tasks.filter((t) => t.type === "lesson")) {
      assert.equal(task.href, `/app/lesson/${task.lessonId}`);
      assert.ok(task.titleEn && task.titleAr, "lesson task lacks bilingual titles");
    }
  }
});

test("every single day contains a conversation and retrieval practice", () => {
  for (const day of schedule) {
    const conversation = day.tasks.find((t) => t.type === "conversation");
    assert.ok(conversation, `day ${day.day} has no conversation`);
    assert.ok(conversations.some((c) => c.situationEn === conversation!.titleEn), `day ${day.day} references an unknown conversation`);
    assert.ok(conversation.href.startsWith("/app/speak/"), "conversation task must deep-link to the player");
    assert.ok(day.tasks.some((t) => t.type === "review"), `day ${day.day} has no review task`);
    assert.ok(day.minutes >= 10 && day.minutes <= 60, `day ${day.day} has an implausible workload of ${day.minutes} minutes`);
  }
});

test("levels keep their order and each ends with a checkpoint", () => {
  const order = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const seen: string[] = [];
  for (const day of schedule) if (seen.at(-1) !== day.level) seen.push(day.level);
  assert.deepEqual(seen, order, "levels must run in CEFR order without interleaving");
  for (const level of order) {
    const days = schedule.filter((d) => d.level === level);
    assert.ok(days.at(-1)!.isMilestone, `${level} must end with a milestone`);
    assert.ok(days.at(-1)!.tasks.some((t) => t.type === "milestone"), `${level} milestone task missing`);
    assert.equal(days.filter((d) => d.isMilestone).length, 1, `${level} should have exactly one checkpoint`);
  }
  // Later levels need more consolidation time than earlier ones.
  const budget = (l: string) => schedule.filter((d) => d.level === l).length;
  assert.ok(budget("C2") > budget("A1"), "C2 should get more days than A1");
  assert.ok(budget("B2") >= budget("A2"), "B2 should not get fewer days than A2");
});

test("summary reports day, projection and per-level progress", () => {
  const done = new Set([1, 2, 3]);
  const summary = summarisePlan(schedule, "2026-04-01", 30, "balanced", done, 5, new Date("2026-04-06T12:00:00Z"));
  assert.equal(summary.currentDay, 6);
  assert.equal(summary.daysRemaining, 144);
  assert.equal(summary.projectedFinish, dayKey(addDays(start, 149)));
  assert.equal(summary.levelProgress.length, 6);
  assert.equal(summary.levelProgress[0].done, 3);
  assert.ok(summary.levelProgress[0].percent > 0);
  assert.equal(summary.levelProgress.at(-1)!.done, 0);
  assert.equal(summary.today.day, 6);
  const empty = summarisePlan(schedule, "2026-04-01", 20, "steady", new Set(), 0, new Date("2026-04-01T08:00:00Z"));
  assert.equal(empty.currentDay, 1);
  assert.equal(empty.levelProgress[0].percent, 0);
});

test("pace presets are distinct and sensible", () => {
  assert.equal(PACE_PRESETS.length, 3);
  const minutes = PACE_PRESETS.map((p) => p.minutes);
  assert.deepEqual([...minutes].sort((a, b) => a - b), minutes, "presets should ascend");
  assert.ok(minutes[0] >= 15 && minutes.at(-1)! <= 60, "daily minutes should stay realistic");
  for (const preset of PACE_PRESETS) {
    assert.ok(preset.en && preset.ar && preset.noteEn && preset.noteAr, `${preset.id} lacks bilingual copy`);
  }
});
