import type { WordEntry } from "@/db/schema";
import { normalizeAnswer, scheduleReview } from "@/lib/learning";

export type PracticeMode = "meaning" | "recall" | "listen" | "context";
export type PracticeState = {
  ease: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  correctCount: number;
  incorrectCount: number;
  dueAt: string;
};
export type PracticeWord = WordEntry & {
  key: string;
  lessonId: number;
  wordIndex: number;
  lessonTitleEn: string;
  lessonTitleAr: string;
  cefr: string;
  state: PracticeState | null;
};
export type PracticeAnswer = {
  lessonId: number;
  wordIndex: number;
  mode: PracticeMode;
  value: string;
  usedHint: boolean;
};
export type PracticeQuestion = {
  id: string;
  word: PracticeWord;
  mode: PracticeMode;
  options: PracticeWord[];
  maskedExample: string | null;
  retry?: boolean;
};
export type PracticeStats = {
  due: number;
  reviewed: number;
  firstTryCorrect: number;
  sessions: number;
  todaySessions: number;
  modes: { mode: PracticeMode; correct: number; total: number }[];
};
export type PracticeData = {
  words: PracticeWord[];
  stats: PracticeStats;
  isGuest: boolean;
  nextLesson: { id: number; titleEn: string; titleAr: string; cefr: string } | null;
};

export const PRACTICE_MODES: PracticeMode[] = ["meaning", "listen", "recall", "context"];
export const emptyPracticeStats = (): PracticeStats => ({ due: 0, reviewed: 0, firstTryCorrect: 0, sessions: 0, todaySessions: 0, modes: [] });

export function cardKey(lessonId: number, wordIndex: number) {
  return `${lessonId}:${wordIndex}`;
}

export function isDue(word: PracticeWord, now = Date.now()) {
  return Boolean(word.state && new Date(word.state.dueAt).getTime() <= now);
}

export function maskedExample(word: Pick<PracticeWord, "es" | "example">): string | null {
  const value = word.es.trim();
  if (!value || !word.example || value.length < 2) return null;
  const index = word.example.toLocaleLowerCase("es").indexOf(value.toLocaleLowerCase("es"));
  if (index < 0) return null;
  return `${word.example.slice(0, index)}________${word.example.slice(index + value.length)}`;
}

/** Adaptively prioritize due words, then new words, with a small amount of interleaving. */
export function orderPracticeWords(words: PracticeWord[], now = Date.now()): PracticeWord[] {
  const due = words.filter((w) => isDue(w, now)).sort((a, b) => {
    const overdue = new Date(a.state!.dueAt).getTime() - new Date(b.state!.dueAt).getTime();
    if (Math.abs(overdue) > 60000) return overdue;
    return (b.state?.lapses ?? 0) - (a.state?.lapses ?? 0);
  });
  const fresh = words.filter((w) => !w.state);
  const later = words.filter((w) => w.state && !isDue(w, now)).sort((a, b) => new Date(a.state!.dueAt).getTime() - new Date(b.state!.dueAt).getTime());
  const result: PracticeWord[] = [];
  let lastLesson = -1;
  const take = (pool: PracticeWord[]) => {
    if (!pool.length) return;
    const other = pool.findIndex((w) => w.lessonId !== lastLesson);
    const [word] = pool.splice(other >= 0 ? other : 0, 1);
    result.push(word);
    lastLesson = word.lessonId;
  };
  // Two due items for every new item, rather than hiding overdue work behind new material.
  while (due.length || fresh.length) {
    take(due);
    take(due);
    take(fresh);
  }
  while (later.length) take(later);
  return result;
}

function rotate<T>(items: T[], offset: number): T[] {
  if (!items.length) return [];
  const n = Math.abs(offset) % items.length;
  return [...items.slice(n), ...items.slice(0, n)];
}

function distractors(target: PracticeWord, pool: PracticeWord[]): PracticeWord[] {
  const candidates = rotate(pool, target.wordIndex + target.lessonId);
  const out: PracticeWord[] = [];
  const seenEs = new Set([normalizeAnswer(target.es)]);
  const seenAr = new Set([normalizeAnswer(target.ar)]);
  const seenEn = new Set([normalizeAnswer(target.en)]);
  for (const item of candidates) {
    const es = normalizeAnswer(item.es), ar = normalizeAnswer(item.ar), en = normalizeAnswer(item.en);
    if (!es || !ar || !en || seenEs.has(es) || seenAr.has(ar) || seenEn.has(en)) continue;
    out.push(item);
    seenEs.add(es); seenAr.add(ar); seenEn.add(en);
    if (out.length === 3) break;
  }
  return out;
}

/** Only recommend an extra focus once there is enough actual practice to support it. */
export function findFocusMode(modes: PracticeStats["modes"]): PracticeMode | null {
  const eligible = modes.filter((m) => m.total >= 2 && m.correct / m.total < 0.8)
    .sort((a, b) => a.correct / a.total - b.correct / b.total || b.total - a.total);
  return eligible[0]?.mode ?? null;
}

/** Every question uses a real lesson word; answer choices remain unambiguous in both languages. */
export function createPracticeQuestions(words: PracticeWord[], count: number, canSpeak = true, now = Date.now(), focus: PracticeMode | null = null): PracticeQuestion[] {
  const candidates = orderPracticeWords(words, now).slice(0, Math.max(0, Math.min(20, count)));
  return candidates.map((word, i) => {
    let mode = focus && i % 3 === 1 ? focus : PRACTICE_MODES[i % PRACTICE_MODES.length];
    const masked = maskedExample(word);
    if (mode === "listen" && !canSpeak) mode = "meaning";
    if (mode === "context" && !masked) mode = "recall";
    const otherWords = distractors(word, words);
    if (mode !== "recall" && otherWords.length < 2) mode = "recall";
    const options = mode === "recall" ? [] : rotate([word, ...otherWords], (i + word.wordIndex + 1) % (otherWords.length + 1));
    return { id: `${word.key}:${mode}:${i}`, word, mode, options, maskedExample: masked };
  });
}

export function gradePracticeAnswer(word: Pick<PracticeWord, "key" | "es">, mode: PracticeMode, value: string) {
  if (mode === "recall") return normalizeAnswer(value) === normalizeAnswer(word.es);
  return value === word.key;
}

export function qualityForAnswer(correct: boolean, usedHint: boolean) {
  return correct ? (usedHint ? 3 : 5) : 1;
}

/** Mirrors the server scheduling for an offline learner; server is authoritative after sync. */
export function applyLocalPractice(data: PracticeData, answers: PracticeAnswer[], now = new Date()): PracticeData {
  const byKey = new Map(answers.map((a) => [cardKey(a.lessonId, a.wordIndex), a]));
  const modes = new Map(data.stats.modes.map((m) => [m.mode, { ...m }]));
  let firstTryCorrect = 0;
  let count = 0;
  const words = data.words.map((word) => {
    const answer = byKey.get(word.key);
    if (!answer) return word;
    const correct = gradePracticeAnswer(word, answer.mode, answer.value);
    if (correct) firstTryCorrect++;
    count++;
    const mode = modes.get(answer.mode) ?? { mode: answer.mode, correct: 0, total: 0 };
    mode.total++; if (correct) mode.correct++;
    modes.set(answer.mode, mode);
    const previous = word.state ?? { ease: 2.5, intervalDays: 0, repetitions: 0, lapses: 0, correctCount: 0, incorrectCount: 0, dueAt: now.toISOString() };
    const next = scheduleReview(previous, qualityForAnswer(correct, answer.usedHint), now);
    return { ...word, state: { ...next, dueAt: next.dueAt.toISOString(), correctCount: previous.correctCount + (correct ? 1 : 0), incorrectCount: previous.incorrectCount + (correct ? 0 : 1) } };
  });
  if (count === 0) return data;
  return {
    ...data,
    words,
    stats: {
      ...data.stats,
      due: words.filter((w) => isDue(w, now.getTime())).length,
      reviewed: data.stats.reviewed + count,
      firstTryCorrect: data.stats.firstTryCorrect + firstTryCorrect,
      sessions: data.stats.sessions + 1,
      todaySessions: data.stats.todaySessions + 1,
      modes: [...modes.values()],
    },
  };
}
