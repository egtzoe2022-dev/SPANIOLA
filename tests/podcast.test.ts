import assert from "node:assert/strict";
import test from "node:test";
import { getPodcastEpisode, PODCAST_EPISODES } from "../src/lib/podcast";
import {
  comboMultiplier,
  computeEarnedBadges,
  getRioplatenseDay,
  rankForXp,
  RIOPLATENSE_PHASES,
} from "../src/lib/rioplatense";

test("podcast library covers A1 to C2 with all 4 interactive methods + 4 checks", () => {
  assert.equal(PODCAST_EPISODES.length, 8);
  const cefrs = new Set(PODCAST_EPISODES.map((e) => e.cefr));
  for (const level of ["A1", "A2", "B1", "B2", "C1", "C2"] as const) {
    assert.ok(cefrs.has(level), `Missing podcast episode for CEFR ${level}`);
  }

  for (const ep of PODCAST_EPISODES) {
    assert.equal(getPodcastEpisode(ep.id)?.id, ep.id);
    assert.ok(ep.transferPrompts.length >= 1, `${ep.id} needs Language Transfer prompts`);
    assert.ok(ep.coffeeBreak.length >= 1, `${ep.id} needs Coffee Break segments`);
    assert.ok(ep.notesDialogue.length >= 2, `${ep.id} needs Notes in Spanish dialogue`);
    assert.ok(ep.pimsleurDrills.length >= 1, `${ep.id} needs Pimsleur drills`);
    assert.equal(ep.comprehensionChecks.length, 4, `${ep.id} must verify understanding in 4 ways`);
    const modes = new Set(ep.comprehensionChecks.map((c) => c.mode));
    assert.deepEqual([...modes].sort(), ["deduce", "listen", "nuance", "produce"]);
  }
});

test("Rioplatense 150-day gamified progression covers days 1-150 cleanly", () => {
  assert.equal(RIOPLATENSE_PHASES.length, 4);
  for (let d = 1; d <= 150; d++) {
    const q = getRioplatenseDay(d);
    assert.equal(q.day, d);
    assert.ok(q.drill.phraseArEs.length > 0);
    assert.ok(getPodcastEpisode(q.podcastEpisodeId), `Day ${d} links invalid podcast ${q.podcastEpisodeId}`);
  }

  assert.equal(comboMultiplier(1), 1.0);
  assert.equal(comboMultiplier(3), 1.25);
  assert.equal(comboMultiplier(5), 1.5);
  assert.equal(comboMultiplier(7), 2.0);

  const starter = rankForXp(0);
  assert.equal(starter.current.id, "turista");
  const expert = rankForXp(2600);
  assert.equal(expert.current.id, "porteno");

  const badges = computeEarnedBadges({
    completedQuests: [1, 2, 3, 4, 5],
    masteredPodcasts: ["ep-01-voseo-cafe"],
    combo: 3,
    planXp: 400,
    maxDayReached: 5,
  });
  const codes = new Set(badges.map((b) => b.code));
  assert.ok(codes.has("voseo_spark"));
  assert.ok(codes.has("sheismo_ear"));
  assert.ok(codes.has("podcast_pilot"));
  assert.ok(codes.has("combo_x3"));
});
