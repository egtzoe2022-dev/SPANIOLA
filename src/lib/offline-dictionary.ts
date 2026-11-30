import { allLessons } from "@/lib/curriculum";
import { conversations } from "@/lib/conversations";
import { normalizeAnswer } from "@/lib/learning";

type Entry = { es: string; ar: string; en: string; example?: string };

let cachedEntries: Entry[] | null = null;

function buildEntries(): Entry[] {
  if (cachedEntries) return cachedEntries;
  const list: Entry[] = [
    { es: "hola", ar: "مرحباً", en: "hello", example: "¡Hola! ¿Cómo estás?" },
    { es: "gracias", ar: "شكراً", en: "thank you", example: "Muchas gracias." },
    { es: "sí", ar: "نعم", en: "yes" },
    { es: "no", ar: "لا", en: "no" },
  ];
  // Prioritize vocabulary & key phrases before full dialogue sentences
  for (const lesson of allLessons) {
    for (const v of lesson.content.vocabulary) {
      list.push({ es: v.es, ar: v.ar, en: v.en, example: v.example });
    }
    for (const ph of lesson.content.phrases) {
      list.push({ es: ph.es, ar: ph.ar, en: ph.en });
    }
  }
  for (const conv of conversations) {
    for (const kp of conv.keyPhrases) {
      list.push({ es: kp.es, ar: kp.ar, en: kp.en });
    }
  }
  for (const lesson of allLessons) {
    for (const d of lesson.content.dialogue) {
      list.push({ es: d.es, ar: d.ar, en: d.en });
    }
  }
  for (const conv of conversations) {
    for (const turn of conv.turns) {
      if (turn.role === "tutor") list.push({ es: turn.es, ar: turn.ar, en: turn.en });
    }
  }
  cachedEntries = list;
  return list;
}

function normalizeArabic(text: string): string {
  return text
    .trim()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[؟?!.,،؛:«»"']/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function normalizeByLang(text: string, lang: string): string {
  return lang === "ar" ? normalizeArabic(text) : normalizeAnswer(text);
}

function detectSourceLang(text: string): "ar" | "en" | "es" {
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  if (/[ñáéíóúü¿¡]/i.test(text)) return "es";
  return "en";
}

function lookupDirect(entries: Entry[], queryNorm: string, src: string, tgt: string) {
  const getField = (e: Entry, lang: string) => (lang === "ar" ? e.ar : lang === "es" ? e.es : e.en);

  const exact = entries.find((e) => normalizeByLang(getField(e, src), src) === queryNorm);
  if (exact) {
    const out = getField(exact, tgt);
    if (out) return { translation: out, example: exact.example, kind: "Built-in AVE offline dictionary" };
  }

  const partial = entries.find((e) => {
    const field = normalizeByLang(getField(e, src), src);
    return field.length >= 3 && (field.includes(queryNorm) || queryNorm.includes(field));
  });
  if (partial && queryNorm.split(" ").length <= 5) {
    const out = getField(partial, tgt);
    if (out) return { translation: out, example: partial.example, kind: "Built-in AVE offline dictionary (match)" };
  }
  return null;
}

export function translateOffline(
  rawText: string,
  source: string,
  target: string,
): {
  translation: string;
  source: string;
  target: string;
  detected: boolean;
  provider: string;
  examples: string[];
} | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  const detected = source === "auto";
  const effectiveSource = detected ? detectSourceLang(trimmed) : source;
  const effectiveTarget = target === effectiveSource ? (effectiveSource === "es" ? "en" : "es") : target;
  const queryNorm = normalizeByLang(trimmed, effectiveSource);
  if (!queryNorm) return null;

  const entries = buildEntries();
  const direct = lookupDirect(entries, queryNorm, effectiveSource, effectiveTarget);
  if (direct) {
    return {
      translation: direct.translation,
      source: effectiveSource,
      target: effectiveTarget,
      detected,
      provider: direct.kind,
      examples: direct.example ? [direct.example] : [],
    };
  }

  // If user typed Spanish while dropdown stayed on en-es, try Spanish->English automatically
  if (effectiveSource === "en") {
    const esNorm = normalizeByLang(trimmed, "es");
    const reverseEs = lookupDirect(entries, esNorm, "es", "en");
    if (reverseEs) {
      return {
        translation: reverseEs.translation,
        source: "es",
        target: "en",
        detected: true,
        provider: reverseEs.kind,
        examples: reverseEs.example ? [reverseEs.example] : [],
      };
    }
  }

  // Word-by-word gloss for short phrases
  const getField = (e: Entry, lang: string) => (lang === "ar" ? e.ar : lang === "es" ? e.es : e.en);
  const words = queryNorm.split(" ").filter(Boolean);
  if (words.length > 1 && words.length <= 8) {
    let hits = 0;
    const translatedTokens = words.map((token) => {
      const found = entries.find((e) => {
        const candidate = normalizeByLang(getField(e, effectiveSource), effectiveSource);
        return candidate === token || candidate.split("/").some((part) => normalizeByLang(part, effectiveSource) === token);
      });
      if (found) {
        hits++;
        return getField(found, effectiveTarget).split("/")[0].trim();
      }
      return token;
    });
    if (hits >= Math.ceil(words.length / 2)) {
      return {
        translation: translatedTokens.join(" "),
        source: effectiveSource,
        target: effectiveTarget,
        detected,
        provider: "Built-in AVE offline glossary",
        examples: [],
      };
    }
  }

  return null;
}
