import type { Exercise } from "@/db/schema";

export function normalizeAnswer(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:«»"']/g, "").replace(/\s+/g, " ").trim();
}

export function gradeExercise(exercise: Exercise, answer: string | string[]): boolean {
  if (exercise.type === "match") {
    if (!Array.isArray(answer) || answer.length !== exercise.pairs.length) return false;
    return exercise.pairs.every((pair, i) => normalizeAnswer(answer[i]) === normalizeAnswer(pair.right));
  }
  if (exercise.type === "order") {
    const supplied = Array.isArray(answer) ? answer.join(" ") : answer;
    return normalizeAnswer(supplied) === normalizeAnswer(exercise.answer);
  }
  if (Array.isArray(answer)) return false;
  const accepted = exercise.type === "translate"
    ? [exercise.answer, ...(exercise.alternatives ?? [])]
    : [exercise.answer];
  return accepted.some((a) => normalizeAnswer(a) === normalizeAnswer(answer));
}

export type SrsCard = { ease: number; intervalDays: number; repetitions: number; lapses: number };

/** SM-2 inspired scheduling. Grade 0–5; <3 is a lapse. */
export function scheduleReview(card: SrsCard, grade: number, now = new Date()) {
  const ease = Math.max(1.3, card.ease + (0.1 - (5 - grade) * 0.08));
  if (grade < 3) {
    return { ease, intervalDays: 1, repetitions: 0, lapses: card.lapses + 1, dueAt: new Date(now.getTime() + 60_000 * 10) };
  }
  const intervalDays = card.repetitions === 0 ? 1 : card.repetitions === 1 ? 6 : Math.round(card.intervalDays * ease);
  return { ease, intervalDays, repetitions: card.repetitions + 1, lapses: card.lapses, dueAt: new Date(now.getTime() + intervalDays * 86400000) };
}

export function levelProgress(completedCount: number, totalCount: number) {
  return totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
}

export function recommendNext<T extends { order: number; completed: boolean; published: boolean }>(items: T[]): T | null {
  const available = items.filter((i) => i.published && !i.completed).sort((a, b) => a.order - b.order);
  return available[0] ?? null;
}

export function streakAfterStudy(lastDate: string | null, currentStreak: number, today = new Date()): number {
  const key = today.toISOString().slice(0, 10);
  if (lastDate === key) return currentStreak;
  const yesterday = new Date(today.getTime() - 86400000).toISOString().slice(0, 10);
  return lastDate === yesterday ? currentStreak + 1 : 1;
}

export function levelFromXp(xp: number): { level: number; title: string } {
  const level = Math.floor(Math.sqrt(xp / 120)) + 1;
  const titles = ["Explorer", "Trailblazer", "Scholar", "Fluent Mind", "Polyglot", "Legend"];
  return { level, title: titles[Math.min(level - 1, titles.length - 1)] };
}
