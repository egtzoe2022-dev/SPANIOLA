import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { ARGENTINE_CHARACTERS } from "../src/lib/character";
import { ARGENTINA_REGIONS } from "../src/lib/argentina-regions";
import { allLessons } from "../src/lib/curriculum";
import { getArabicGrammarGuide } from "../src/lib/grammar-ar";
import {
  detectElevenLabsConfig,
  detectOrpheusConfig,
  detectUnifiedTtsConfig,
  formatOrpheusInput,
  resolveElevenLabsVoiceId,
  resolveOrpheusVoice,
} from "../src/lib/orpheus";

test("all lessons have Arabic grammar explanations and interactive grammar drills", () => {
  for (const lesson of allLessons) {
    const guide = getArabicGrammarGuide(lesson.slug, lesson.levelId);
    assert.ok(guide.titleAr.length > 5, `${lesson.slug} missing Arabic grammar title`);
    assert.ok(guide.explanationAr.length > 20, `${lesson.slug} missing Arabic grammar explanation`);
    assert.ok(guide.drills.length >= 2, `${lesson.slug} needs at least 2 interactive grammar drills`);
    for (const drill of guide.drills) {
      assert.equal(drill.options.length, 3);
      assert.ok(drill.whyAr.length > 4);
    }
  }
});

test("Argentina cultural atlas covers all 6 regions with clothing, food, landmarks, and quiz", () => {
  assert.equal(ARGENTINA_REGIONS.length, 6);
  for (const region of ARGENTINA_REGIONS) {
    assert.ok(region.clothing.itemsEn.length >= 3 && region.clothing.itemsAr.length >= 3);
    assert.ok(region.food.dishes.length >= 3);
    assert.ok(region.landmarks.length >= 3);
    assert.ok(region.localPhrase.es.length > 5);
    assert.equal(region.quiz.options.length, 3);
  }
});

test("Boy and Girl Argentine characters have distinct pitch and valid generated portraits + map", () => {
  assert.notEqual(ARGENTINE_CHARACTERS.boy.pitch, ARGENTINE_CHARACTERS.girl.pitch);
  assert.ok(ARGENTINE_CHARACTERS.boy.pitch < ARGENTINE_CHARACTERS.girl.pitch);
  const pubDir = path.resolve("public");
  assert.ok(fs.existsSync(path.join(pubDir, "characters", "mateo-ar.jpg")));
  assert.ok(fs.existsSync(path.join(pubDir, "characters", "camila-ar.jpg")));
  assert.ok(fs.existsSync(path.join(pubDir, "maps", "argentina-anime.jpg")));
  assert.ok(fs.existsSync(path.join(pubDir, "maps", "argentina-3d-relief.jpg")));
});

test("Orpheus TTS config and voice mapping handle local, groq, huggingface, and unconfigured modes", () => {
  const unconfigured = detectOrpheusConfig({});
  assert.equal(unconfigured.configured, false);
  assert.equal(unconfigured.provider, "none");
  assert.equal(resolveOrpheusVoice("boy", unconfigured), "leo");
  assert.equal(resolveOrpheusVoice("girl", unconfigured), "tara");

  const local = detectOrpheusConfig({
    ORPHEUS_API_URL: "http://127.0.0.1:5005",
    ORPHEUS_MODEL: "orpheus-3b-spanish-ft",
    ORPHEUS_VOICE_BOY: "dan",
    ORPHEUS_VOICE_GIRL: "leah",
  });
  assert.equal(local.configured, true);
  assert.equal(local.provider, "local");
  assert.equal(local.endpoint, "http://127.0.0.1:5005/v1/audio/speech");
  assert.equal(resolveOrpheusVoice("boy", local), "dan");
  assert.equal(resolveOrpheusVoice("girl", local), "leah");

  const groq = detectOrpheusConfig({ GROQ_API_KEY: "test-key" });
  assert.equal(groq.configured, true);
  assert.equal(groq.provider, "groq");

  const hf = detectOrpheusConfig({ HF_TOKEN: "hf_test" });
  assert.equal(hf.configured, true);
  assert.equal(hf.provider, "huggingface");

  assert.equal(formatOrpheusInput("  Hola   che!  "), "Hola che!");

  const elOnly = detectUnifiedTtsConfig({ ELEVENLABS_API_KEY: "xi-secret" }, "auto");
  assert.equal(elOnly.configured, true);
  assert.equal(elOnly.activeProvider, "elevenlabs");
  assert.equal(resolveElevenLabsVoiceId("boy", detectElevenLabsConfig({})), "ErXwobaYiN019PkySvjV");
  assert.equal(resolveElevenLabsVoiceId("girl", detectElevenLabsConfig({})), "EXAVITQu4vr4xnSDxMaL");

  const bothPreferEl = detectUnifiedTtsConfig(
    { ORPHEUS_API_URL: "http://127.0.0.1:5005", ELEVENLABS_API_KEY: "xi-secret" },
    "elevenlabs",
  );
  assert.equal(bothPreferEl.activeProvider, "elevenlabs");
  assert.equal(detectUnifiedTtsConfig({ ELEVENLABS_API_KEY: "xi-secret" }, "device").configured, false);
});
