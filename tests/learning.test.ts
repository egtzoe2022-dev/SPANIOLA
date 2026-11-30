import assert from "node:assert/strict";
import test from "node:test";
import { gradeExercise, normalizeAnswer, scheduleReview, streakAfterStudy, recommendNext, levelProgress } from "../src/lib/learning";
import { allLessons, levels, units } from "../src/lib/curriculum";

const mcq = { id: "1", type: "mcq" as const, prompt: "hola?", options: ["hello", "bye"], answer: "hello", explanation: "hola = hello" };

test("normalizeAnswer ignores accents, punctuation and case", () => {
  assert.equal(normalizeAnswer("¿Dónde está?"), "donde esta");
  assert.equal(normalizeAnswer("Muy Bien!"), "muy bien");
});

test("gradeExercise handles multiple choice", () => {
  assert.equal(gradeExercise(mcq, "hello"), true);
  assert.equal(gradeExercise(mcq, "bye"), false);
});

test("gradeExercise accepts translation alternatives", () => {
  const tr = { id: "2", type: "translate" as const, prompt: "nice to meet you", answer: "mucho gusto", alternatives: ["encantado"], explanation: "both are natural" };
  assert.equal(gradeExercise(tr, "Encantado"), true);
  assert.equal(gradeExercise(tr, "adiós"), false);
});

test("gradeExercise handles ordered sentences and matches", () => {
  const order = { id: "3", type: "order" as const, prompt: "order", tokens: ["me", "llamo"], answer: "Me llamo", explanation: "" };
  assert.equal(gradeExercise(order, ["me", "llamo"]), true);
  const match = { id: "4", type: "match" as const, prompt: "match", pairs: [{ left: "hola", right: "hello" }, { left: "adiós", right: "bye" }], explanation: "" };
  assert.equal(gradeExercise(match, ["hello", "bye"]), true);
  assert.equal(gradeExercise(match, ["bye", "hello"]), false);
});

test("spaced repetition schedules lapse and successful reviews", () => {
  const card = { ease: 2.5, intervalDays: 6, repetitions: 2, lapses: 0 };
  const lapse = scheduleReview(card, 1);
  assert.equal(lapse.intervalDays, 1);
  assert.equal(lapse.repetitions, 0);
  assert.equal(lapse.lapses, 1);
  const good = scheduleReview(card, 4);
  assert.ok(good.intervalDays > 6);
  assert.equal(good.repetitions, 3);
});

test("streak logic respects consecutive days", () => {
  const today = new Date("2026-06-10T12:00:00Z");
  assert.equal(streakAfterStudy("2026-06-09", 4, today), 5);
  assert.equal(streakAfterStudy("2026-06-10", 4, today), 4);
  assert.equal(streakAfterStudy("2026-06-02", 9, today), 1);
});

test("recommendations choose first unpublished incomplete item", () => {
  const items = [
    { order: 1, completed: true, published: true },
    { order: 2, completed: false, published: true },
    { order: 0, completed: false, published: false },
  ];
  assert.equal(recommendNext(items)?.order, 2);
  assert.equal(levelProgress(3, 4), 75);
  assert.equal(levelProgress(0, 0), 0);
});

test("complete A1-C2 curriculum integrity", () => {
  const expectedLevels = ["A1", "A2", "B1", "B2", "C1", "C2"];
  assert.deepEqual(levels.map((l) => l.id), expectedLevels);
  for (const lv of levels) {
    assert.equal(lv.status, "published", `Level ${lv.id} must be published`);
    const lvUnits = units.filter((u) => u.levelId === lv.id);
    const lvLessons = allLessons.filter((l) => l.levelId === lv.id);
    assert.ok(lvUnits.length >= 3, `Level ${lv.id} should have at least 3 units`);
    assert.ok(lvLessons.length >= 9, `Level ${lv.id} should have at least 9 lessons`);
  }

  const unitKeyMap = new Map(units.map((u) => [u.key, u]));
  const slugs = new Set<string>();
  const exerciseIds = new Set<string>();

  for (const lesson of allLessons) {
    assert.ok(!slugs.has(lesson.slug), `Duplicate slug: ${lesson.slug}`);
    slugs.add(lesson.slug);
    assert.equal(lesson.published, true, `Lesson ${lesson.slug} should be published`);
    const unit = unitKeyMap.get(lesson.unitKey);
    assert.ok(unit, `Lesson ${lesson.slug} references missing unitKey ${lesson.unitKey}`);
    assert.equal(unit.levelId, lesson.levelId, `Lesson ${lesson.slug} unit level mismatch`);
    assert.ok(lesson.content.dialogue.length >= 3, `Lesson ${lesson.slug} needs dialogue`);
    assert.ok(lesson.content.vocabulary.length >= 8, `Lesson ${lesson.slug} needs 8 vocabulary entries`);
    assert.ok(lesson.content.phrases.length >= 5, `Lesson ${lesson.slug} needs 5 phrases`);
    assert.ok(lesson.content.grammar.examples.length >= 3, `Lesson ${lesson.slug} needs 3 grammar examples`);
    assert.equal(lesson.content.exercises.length, 9, `Lesson ${lesson.slug} should have 9 exercises`);

    for (const ex of lesson.content.exercises) {
      assert.ok(!exerciseIds.has(ex.id), `Duplicate exercise id: ${ex.id} in ${lesson.slug}`);
      exerciseIds.add(ex.id);
      if (ex.type === "match") {
        assert.equal(gradeExercise(ex, ex.pairs.map((p) => p.right)), true, `Match grading failed in ${ex.id}`);
      } else if (ex.type === "order") {
        // Verify tokens contain the exact normalized multiset of words in ex.answer
        const answerWords = normalizeAnswer(ex.answer).split(" ").sort();
        const tokenWords = ex.tokens.map((t) => normalizeAnswer(t)).sort();
        assert.deepEqual(tokenWords, answerWords, `Order tokens mismatch answer in ${lesson.slug}/${ex.id}`);
        assert.equal(gradeExercise(ex, ex.answer), true, `Order grading failed in ${ex.id}`);
      } else {
        assert.equal(gradeExercise(ex, ex.answer), true, `Exercise grading failed in ${ex.id}`);
      }
    }
  }
});
