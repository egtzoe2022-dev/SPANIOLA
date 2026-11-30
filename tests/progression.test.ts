import assert from "node:assert/strict";
import test from "node:test";
import { PODCAST_EPISODES } from "../src/lib/podcast";
import {
  computeCefrUnlockMap,
  computeRioplatensePhaseUnlocks,
  getPodcastUnlockState,
  maxUnlockedRioplatenseDay,
} from "../src/lib/progression";

test("CEFR levels unlock strictly in order after previous level is complete", () => {
  const sample = [
    { id: 1, cefr: "A1", published: true },
    { id: 2, cefr: "A1", published: true },
    { id: 3, cefr: "A2", published: true },
    { id: 4, cefr: "B1", published: true },
  ];

  const start = computeCefrUnlockMap(sample, []);
  assert.equal(start.A1.unlocked, true);
  assert.equal(start.A2.unlocked, false);
  assert.equal(start.A2.prerequisite, "A1");
  assert.equal(start.B1.unlocked, false);

  const partialA1 = computeCefrUnlockMap(sample, [1]);
  assert.equal(partialA1.A2.unlocked, false);
  assert.equal(partialA1.A1.remaining, 1);

  const fullA1 = computeCefrUnlockMap(sample, [1, 2]);
  assert.equal(fullA1.A1.completed, true);
  assert.equal(fullA1.A2.unlocked, true);
  assert.equal(fullA1.B1.unlocked, false);

  const fullA2 = computeCefrUnlockMap(sample, [1, 2, 3]);
  assert.equal(fullA2.B1.unlocked, true);
});

test("Rioplatense 150-day phases lock higher phases until previous phase drills complete", () => {
  const empty = computeRioplatensePhaseUnlocks([]);
  assert.equal(empty["fase-1"].unlocked, true);
  assert.equal(empty["fase-2"].unlocked, false);
  assert.equal(maxUnlockedRioplatenseDay([]), 35);

  const phase1Done = computeRioplatensePhaseUnlocks([1, 2, 3, 4, 5, 6]);
  assert.equal(phase1Done["fase-1"].completed, true);
  assert.equal(phase1Done["fase-2"].unlocked, true);
  assert.equal(phase1Done["fase-3"].unlocked, false);
  assert.equal(maxUnlockedRioplatenseDay([1, 2, 3, 4, 5, 6]), 75);
});

test("Podcast episodes require mastering the preceding episode", () => {
  assert.equal(getPodcastUnlockState(PODCAST_EPISODES[0].id, []).unlocked, true);
  const ep2Locked = getPodcastUnlockState(PODCAST_EPISODES[1].id, []);
  assert.equal(ep2Locked.unlocked, false);
  assert.equal(ep2Locked.prerequisiteEpisodeId, PODCAST_EPISODES[0].id);

  const ep2Unlocked = getPodcastUnlockState(PODCAST_EPISODES[1].id, [PODCAST_EPISODES[0].id]);
  assert.equal(ep2Unlocked.unlocked, true);
  assert.equal(getPodcastUnlockState(PODCAST_EPISODES[2].id, [PODCAST_EPISODES[0].id]).unlocked, false);
});
