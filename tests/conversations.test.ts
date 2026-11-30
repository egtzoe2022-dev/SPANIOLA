import assert from "node:assert/strict";
import test from "node:test";
import { conversationById, conversationCount, conversationForDay, conversations, gradeConversationTurn, levelsWithConversations, type LearnerTurn } from "../src/lib/conversations";
import { normalizeAnswer } from "../src/lib/learning";

const learnerTurns: { conversation: string; turn: LearnerTurn }[] = conversations.flatMap((c) =>
  c.turns.filter((t): t is LearnerTurn => t.role === "you").map((turn) => ({ conversation: c.id, turn })),
);

test("offline library covers every CEFR level with real speaking turns", () => {
  assert.ok(conversations.length >= 18, `expected at least 18 bundled conversations, got ${conversations.length}`);
  for (const level of levelsWithConversations) {
    assert.ok(conversations.filter((c) => c.level === level).length >= 2, `Level ${level} needs at least two conversations`);
  }
  assert.ok(learnerTurns.length >= 100, `expected at least 100 speaking turns, got ${learnerTurns.length}`);
  assert.ok(learnerTurns.length / conversations.length >= 4, "each conversation should average at least four speaking turns");
  assert.equal(conversationCount("A1"), conversations.filter((c) => c.level === "A1").length);
});

test("every conversation is structurally complete and bilingual", () => {
  for (const c of conversations) {
    assert.ok(conversationById.get(c.id) === c, `lookup failed for ${c.id}`);
    assert.ok(c.turns.length >= 6, `${c.id} needs at least six turns`);
    assert.ok(c.turns.filter((t) => t.role === "you").length >= 4, `${c.id} needs at least four speaking turns`);
    assert.equal(c.turns[0].role, "tutor", `${c.id} should open with the partner`);
    assert.ok(c.keyPhrases.length >= 3, `${c.id} needs key phrases`);
    assert.ok(c.minutes >= 5 && c.minutes <= 15, `${c.id} has an implausible duration`);
    for (const key of ["situationEn", "situationAr", "settingEn", "settingAr", "goalEn", "goalAr"] as const) {
      assert.ok(c[key].trim().length > 3, `${c.id}.${key} is missing`);
    }
    for (const turn of c.turns) {
      if (turn.role === "tutor") {
        assert.ok(turn.es.trim() && turn.ar.trim() && turn.en.trim(), `${c.id} tutor turn lacks a translation`);
      } else {
        assert.ok(turn.promptEn.trim() && turn.promptAr.trim(), `${c.id} learner prompt lacks a translation`);
        assert.ok(turn.hintEn.trim() && turn.hintAr.trim(), `${c.id} learner turn lacks a hint`);
        assert.ok(turn.model.trim().length > 2, `${c.id} learner turn lacks a model answer`);
        assert.ok(turn.accept.length >= 1, `${c.id} learner turn lacks accepted answers`);
      }
    }
  }
});

test("accepted answers all grade as correct and stay unambiguous", () => {
  for (const { conversation, turn } of learnerTurns) {
    const model = gradeConversationTurn(turn, turn.model);
    assert.equal(model.grade, "correct", `${conversation}: model answer did not grade correct`);
    assert.equal(model.score, 1);
    for (const accepted of turn.accept) {
      const result = gradeConversationTurn(turn, accepted);
      assert.equal(result.grade, "correct", `${conversation}: accepted answer "${accepted}" graded ${result.grade}`);
    }
    // Accents, case and punctuation must not change the verdict.
    assert.equal(gradeConversationTurn(turn, `  ${turn.model.toUpperCase()}!! `).grade, "correct", `${conversation}: normalisation failed`);
  }
});

test("partial and wrong replies are graded honestly", () => {
  const { turn } = learnerTurns.find((t) => t.conversation === "cafe-order")!;
  assert.equal(gradeConversationTurn(turn, "").grade, "incorrect");
  assert.equal(gradeConversationTurn(turn, "banana airplane").grade, "incorrect");
  assert.equal(gradeConversationTurn(turn, "un cafe con leche").score, 0.6, "a near-complete reply earns partial credit");
  assert.equal(gradeConversationTurn(turn, "un cafe con leche por favor").grade, "correct");
  assert.ok(gradeConversationTurn(turn, "completamente equivocado").score < gradeConversationTurn(turn, "un cafe con leche").score);
});

test("daily rotation is deterministic and varies by day", () => {
  const a = conversationForDay("2026-04-01").map((c) => c.id);
  const b = conversationForDay("2026-04-01").map((c) => c.id);
  const c = conversationForDay("2026-04-02").map((x) => x.id);
  assert.deepEqual(a, b, "the same day must always give the same order");
  assert.notDeepEqual(a, c, "consecutive days should rotate");
  assert.equal(new Set(a).size, a.length, "rotation must not duplicate scenarios");
  assert.equal(a.length, conversations.length);
  const filtered = conversationForDay("2026-04-01", ["B2"]);
  assert.ok(filtered.every((x) => x.level === "B2"));
  // An impossible filter still returns a usable daily set rather than an empty screen.
  assert.ok(conversationForDay("2026-04-01", []).length > 0);
});

test("model answers stay inside the lesson register", () => {
  for (const { conversation, turn } of learnerTurns) {
    assert.ok(!/[A-Za-z]{25,}/.test(turn.model), `${conversation}: model answer looks malformed`);
    assert.ok(normalizeAnswer(turn.model).length > 1, `${conversation}: model answer is empty after normalisation`);
  }
});
