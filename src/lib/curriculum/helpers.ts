import type { Exercise, LessonContent, PhraseEntry, WordEntry } from "@/db/schema";

export type LevelMeta = {
  id: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  status: string;
  color: string;
};

export type UnitSeed = {
  key: string;
  levelId: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  status: string;
};

export type LessonSeed = {
  slug: string;
  levelId: string;
  unitKey: string;
  unitIndex: number;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  objectives: string[];
  minutes: number;
  published: boolean;
  content: LessonContent;
};

export const w = (
  es: string,
  ar: string,
  en: string,
  pos: string,
  example: string,
  exampleEn: string,
): WordEntry => ({ es, ar, en, pos, example, exampleEn });

export const p = (es: string, ar: string, en: string, note?: string): PhraseEntry => ({
  es,
  ar,
  en,
  note,
});

export const mcq = (
  id: string,
  prompt: string,
  options: string[],
  answer: string,
  explanation: string,
  hint?: string,
): Exercise => ({ id, type: "mcq", prompt, options, answer, explanation, hint });

export const blank = (
  id: string,
  prompt: string,
  answer: string,
  explanation: string,
  hint?: string,
): Exercise => ({ id, type: "blank", prompt, answer, explanation, hint });

export const match = (
  id: string,
  prompt: string,
  pairs: { left: string; right: string }[],
  explanation: string,
): Exercise => ({ id, type: "match", prompt, pairs, explanation });

export const order = (
  id: string,
  prompt: string,
  first: string[] | string,
  second: string,
  third?: string,
): Exercise => {
  const tokens = Array.isArray(first)
    ? first
    : first
        .replace(/[¿?¡!.]/g, "")
        .split(/\s+/)
        .filter(Boolean)
        .reverse();
  const answer = Array.isArray(first) ? second : first;
  const explanation = Array.isArray(first) ? (third ?? "") : second;
  return { id, type: "order", prompt, tokens, answer, explanation };
};

export const translate = (
  id: string,
  prompt: string,
  answer: string,
  explanation: string,
  alternatives: string[] = [],
): Exercise => ({ id, type: "translate", prompt, answer, explanation, alternatives });

export const listen = (
  id: string,
  prompt: string,
  audioText: string,
  options: string[],
  answer: string,
  explanation: string,
): Exercise => ({ id, type: "listen", prompt, audioText, options, answer, explanation });

export const read = (
  id: string,
  passage: string,
  question: string,
  options: string[],
  answer: string,
  explanation: string,
): Exercise => ({ id, type: "read", passage, question, options, answer, explanation });

export const correct = (
  id: string,
  prompt: string,
  answer: string,
  explanation: string,
): Exercise => ({ id, type: "correct", prompt, answer, explanation });

export function vocabDrills(slug: string, words: WordEntry[]): Exercise[] {
  const [a, b, c, d] = words;
  return [
    mcq(
      `${slug}-v1`,
      `What does «${a.es}» mean?`,
      [a.en, b.en, c.en, d.en],
      a.en,
      `«${a.es}» means “${a.en}” in English — «${a.ar}» in Arabic.`,
    ),
    blank(
      `${slug}-v2`,
      `Type the Spanish expression for “${b.en}” (${b.ar}):`,
      b.es,
      `The Spanish expression is «${b.es}».`,
      `Starts with «${b.es.slice(0, Math.min(3, b.es.length))}…»`,
    ),
    match(
      `${slug}-v3`,
      "Match each Spanish word or phrase with its meaning.",
      [
        { left: c.es, right: c.en },
        { left: d.es, right: d.en },
        { left: a.es, right: a.en },
        { left: b.es, right: b.en },
      ],
      "Matching Spanish expressions to their meanings strengthens recall.",
    ),
  ];
}

export type LessonInput = Omit<LessonSeed, "content" | "levelId" | "unitIndex"> & {
  levelId?: string;
  unitIndex?: number;
  content: Omit<LessonContent, "exercises"> & { extra?: Exercise[] };
};

export function buildLesson(input: LessonInput): LessonSeed {
  const { extra, ...content } = input.content;
  const exercises = [...(extra ?? []), ...vocabDrills(input.slug, content.vocabulary)].slice(0, 9);
  const levelId = (input.levelId ?? input.slug.slice(0, 2)).toUpperCase();
  return {
    ...input,
    levelId,
    unitIndex: input.unitIndex ?? 0,
    content: { ...content, exercises },
  };
}
