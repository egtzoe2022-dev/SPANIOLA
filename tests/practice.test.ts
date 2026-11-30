import assert from "node:assert/strict";
import test from "node:test";
import {
  applyLocalPractice, cardKey, createPracticeQuestions, emptyPracticeStats, findFocusMode,
  gradePracticeAnswer, isDue, maskedExample, orderPracticeWords, qualityForAnswer,
  type PracticeData, type PracticeState, type PracticeWord,
} from "../src/lib/practice";

const now = new Date("2026-04-01T12:00:00.000Z");
const state = (due: string, lapses = 0): PracticeState => ({ ease: 2.5, intervalDays: 1, repetitions: 1, lapses, correctCount: 1, incorrectCount: lapses, dueAt: due });
const word = (lessonId: number, wordIndex: number, es: string, en: string, ar: string, previous: PracticeState | null = null): PracticeWord => ({
  key: cardKey(lessonId, wordIndex), lessonId, wordIndex, es, en, ar, pos: "phrase",
  example: `Digo ${es} cada día.`, exampleEn: `I say ${en} every day.`, lessonTitleEn: `Lesson ${lessonId}`, lessonTitleAr: `درس ${lessonId}`, cefr: "A1", state: previous,
});
const words = [
  word(1, 0, "hola", "hello", "مرحباً", state("2026-04-01T11:00:00Z", 1)),
  word(2, 0, "gracias", "thank you", "شكراً", state("2026-04-01T10:00:00Z")),
  word(1, 1, "adiós", "goodbye", "وداعاً"),
  word(2, 1, "perdón", "excuse me", "عفواً"),
  word(3, 0, "agua", "water", "ماء", state("2026-04-03T12:00:00Z")),
  word(3, 1, "café", "coffee", "قهوة"),
];

test("prioritizes overdue and struggling cards before future review", () => {
  const ordered = orderPracticeWords(words, now.getTime());
  assert.equal(ordered[0].key, "2:0");
  assert.equal(ordered[1].key, "1:0");
  assert.equal(ordered[2].state, null);
  assert.equal(ordered.at(-1)?.key, "3:0");
  assert.equal(isDue(words[0], now.getTime()), true);
  assert.equal(isDue(words[4], now.getTime()), false);
});

test("builds different question types and distinct bilingual distractors", () => {
  const questions = createPracticeQuestions(words, 6, true, now.getTime());
  assert.equal(questions.length, 6);
  assert.ok(questions.some((q) => q.mode === "listen"));
  assert.ok(questions.some((q) => q.mode === "recall"));
  for (const question of questions.filter((q) => q.mode !== "recall")) {
    assert.ok(question.options.length >= 3);
    assert.ok(question.options.some((option) => option.key === question.word.key));
    assert.equal(new Set(question.options.map((option) => option.ar)).size, question.options.length);
    assert.equal(new Set(question.options.map((option) => option.en)).size, question.options.length);
  }
  assert.equal(createPracticeQuestions(words, 6, false, now.getTime()).some((q) => q.mode === "listen"), false);
  assert.equal(maskedExample(words[0]), "Digo ________ cada día.");
});

test("adapts to weak skill only when enough answers exist", () => {
  assert.equal(findFocusMode([{ mode: "listen", correct: 0, total: 1 }]), null);
  assert.equal(findFocusMode([{ mode: "meaning", correct: 8, total: 10 }, { mode: "listen", correct: 1, total: 4 }]), "listen");
  const questions = createPracticeQuestions(words, 6, true, now.getTime(), "listen");
  assert.ok(questions.filter((q) => q.mode === "listen").length >= 2);
});

test("grades recall and choice answers without confusing hint usage", () => {
  assert.equal(gradePracticeAnswer(words[5], "recall", "  CAFE! "), true);
  assert.equal(gradePracticeAnswer(words[5], "recall", "agua"), false);
  assert.equal(gradePracticeAnswer(words[0], "meaning", words[0].key), true);
  assert.equal(gradePracticeAnswer(words[0], "listen", words[1].key), false);
  assert.equal(qualityForAnswer(true, false), 5);
  assert.equal(qualityForAnswer(true, true), 3);
  assert.equal(qualityForAnswer(false, false), 1);
});

test("offline scheduling mirrors the server for successes and mistakes", () => {
  const data: PracticeData = { words, stats: emptyPracticeStats(), isGuest: true, nextLesson: null };
  const updated = applyLocalPractice(data, [
    { lessonId: 1, wordIndex: 0, mode: "meaning", value: "1:0", usedHint: false },
    { lessonId: 2, wordIndex: 1, mode: "recall", value: "wrong", usedHint: false },
  ], now);
  const correct = updated.words.find((w) => w.key === "1:0")!;
  const wrong = updated.words.find((w) => w.key === "2:1")!;
  assert.equal(correct.state?.repetitions, 2);
  assert.ok(new Date(correct.state!.dueAt).getTime() > now.getTime() + 86400000);
  assert.equal(wrong.state?.lapses, 1);
  assert.equal(new Date(wrong.state!.dueAt).getTime(), now.getTime() + 600000);
  assert.equal(updated.stats.reviewed, 2);
  assert.equal(updated.stats.firstTryCorrect, 1);
  assert.equal(updated.stats.sessions, 1);
  assert.equal(updated.stats.modes.find((m) => m.mode === "recall")?.correct, 0);
});
