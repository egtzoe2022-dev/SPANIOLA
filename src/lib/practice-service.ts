import { and, asc, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { activities, lessons, practiceCards, practiceSessions, progress, users, type PracticeBreakdown } from "@/db/schema";
import { scheduleReview, streakAfterStudy } from "@/lib/learning";
import { PRACTICE_MODES, cardKey, emptyPracticeStats, gradePracticeAnswer, qualityForAnswer, type PracticeAnswer, type PracticeData, type PracticeMode, type PracticeWord } from "@/lib/practice";

export async function getPracticeData(userId: number | null, focusLessonId?: number): Promise<PracticeData> {
  const [allLessons, attempts, cardRows, sessionRows] = await Promise.all([
    db.select().from(lessons).where(eq(lessons.published, true)).orderBy(asc(lessons.orderIndex)),
    userId ? db.select().from(progress).where(eq(progress.userId, userId)) : Promise.resolve([]),
    userId ? db.select().from(practiceCards).where(eq(practiceCards.userId, userId)) : Promise.resolve([]),
    userId ? db.select().from(practiceSessions).where(eq(practiceSessions.userId, userId)) : Promise.resolve([]),
  ]);

  const completed = new Set(attempts.filter((p) => p.completed).map((p) => p.lessonId));
  const next = allLessons.find((l) => !completed.has(l.id)) ?? allLessons[0] ?? null;
  const selectedIds = new Set<number>();
  if (focusLessonId && allLessons.some((l) => l.id === focusLessonId)) {
    selectedIds.add(focusLessonId);
  } else {
    for (const p of attempts) selectedIds.add(p.lessonId);
    // Due words from old lessons remain available even if a user changes their path.
    for (const c of cardRows) if (c.dueAt.getTime() <= Date.now()) selectedIds.add(c.lessonId);
    if (next) selectedIds.add(next.id);
    if (selectedIds.size <= 1) for (const lesson of allLessons.slice(0, 2)) selectedIds.add(lesson.id);
  }
  const stateMap = new Map(cardRows.map((card) => [cardKey(card.lessonId, card.wordIndex), card]));
  const words: PracticeWord[] = allLessons.filter((lesson) => selectedIds.has(lesson.id)).flatMap((lesson) =>
    (lesson.content.vocabulary ?? []).map((word, wordIndex) => {
      const state = stateMap.get(cardKey(lesson.id, wordIndex));
      return {
        ...word,
        key: cardKey(lesson.id, wordIndex), lessonId: lesson.id, wordIndex,
        lessonTitleEn: lesson.titleEn, lessonTitleAr: lesson.titleAr, cefr: lesson.cefr,
        state: state ? {
          ease: state.ease, intervalDays: state.intervalDays, repetitions: state.repetitions,
          lapses: state.lapses, correctCount: state.correctCount, incorrectCount: state.incorrectCount,
          dueAt: state.dueAt.toISOString(),
        } : null,
      };
    }),
  );

  const stats = emptyPracticeStats();
  stats.due = cardRows.filter((c) => c.dueAt.getTime() <= Date.now() && (!focusLessonId || c.lessonId === focusLessonId)).length;
  stats.sessions = sessionRows.length;
  stats.reviewed = sessionRows.reduce((n, session) => n + session.questionCount, 0);
  stats.firstTryCorrect = sessionRows.reduce((n, session) => n + session.correctCount, 0);
  const today = new Date().toISOString().slice(0, 10);
  stats.todaySessions = sessionRows.filter((s) => s.completedAt.toISOString().slice(0, 10) === today).length;
  const modes = new Map<PracticeMode, { mode: PracticeMode; correct: number; total: number }>();
  for (const session of sessionRows) for (const entry of session.breakdown ?? []) {
    const existing = modes.get(entry.mode) ?? { mode: entry.mode, correct: 0, total: 0 };
    existing.correct += entry.correct; existing.total += entry.total; modes.set(entry.mode, existing);
  }
  stats.modes = [...modes.values()];
  return {
    words,
    stats,
    isGuest: !userId,
    nextLesson: next ? { id: next.id, titleEn: next.titleEn, titleAr: next.titleAr, cefr: next.cefr } : null,
  };
}

type SessionInput = { sessionId?: unknown; answers?: unknown; durationSeconds?: unknown };

/** Saves a practice session transactionally; a session id can never award XP twice. */
export async function recordPracticeSession(userId: number, input: SessionInput) {
  const sessionId = typeof input.sessionId === "string" ? input.sessionId : "";
  if (!/^[a-zA-Z0-9-]{12,80}$/.test(sessionId)) throw new Error("Invalid session id");
  if (!Array.isArray(input.answers) || input.answers.length < 1 || input.answers.length > 20) throw new Error("A session must contain 1–20 answers");
  const answers: PracticeAnswer[] = input.answers.map((raw: unknown) => {
    if (!raw || typeof raw !== "object") throw new Error("Invalid answer");
    const a = raw as Record<string, unknown>;
    const lessonId = Number(a.lessonId), wordIndex = Number(a.wordIndex);
    const mode = a.mode as PracticeMode;
    if (!Number.isInteger(lessonId) || lessonId < 1 || !Number.isInteger(wordIndex) || wordIndex < 0 || !PRACTICE_MODES.includes(mode) || typeof a.value !== "string" || a.value.length > 300 || typeof a.usedHint !== "boolean") throw new Error("Invalid answer");
    return { lessonId, wordIndex, mode, value: a.value, usedHint: a.usedHint };
  });
  if (new Set(answers.map((a) => cardKey(a.lessonId, a.wordIndex))).size !== answers.length) throw new Error("Duplicate practice card");

  const ids = [...new Set(answers.map((a) => a.lessonId))];
  const lessonRows = await db.select().from(lessons).where(and(inArray(lessons.id, ids), eq(lessons.published, true)));
  const lessonMap = new Map(lessonRows.map((l) => [l.id, l]));
  const graded = answers.map((answer) => {
    const word = lessonMap.get(answer.lessonId)?.content.vocabulary?.[answer.wordIndex];
    if (!word) throw new Error("Lesson word not found");
    const correct = gradePracticeAnswer({ key: cardKey(answer.lessonId, answer.wordIndex), es: word.es }, answer.mode, answer.value);
    return { ...answer, correct };
  });
  const correctCount = graded.filter((a) => a.correct).length;
  const hintedCount = graded.filter((a) => a.usedHint).length;
  const breakdown: PracticeBreakdown = PRACTICE_MODES.map((mode) => ({ mode, total: graded.filter((a) => a.mode === mode).length, correct: graded.filter((a) => a.mode === mode && a.correct).length })).filter((v) => v.total > 0);
  const rawSeconds = Number(input.durationSeconds);
  const durationSeconds = Number.isFinite(rawSeconds) ? Math.max(0, Math.min(3600, Math.round(rawSeconds))) : 0;
  const minutes = Math.max(1, Math.min(30, Math.ceil(durationSeconds / 60)));
  const xp = graded.length * 2 + correctCount * 3;
  const now = new Date();
  const day = now.toISOString().slice(0, 10);

  return db.transaction(async (tx) => {
    const [inserted] = await tx.insert(practiceSessions).values({ id: sessionId, userId, questionCount: graded.length, correctCount, hintedCount, durationSeconds, breakdown, completedAt: now }).onConflictDoNothing({ target: practiceSessions.id }).returning({ id: practiceSessions.id });
    if (!inserted) {
      const [existing] = await tx.select().from(practiceSessions).where(eq(practiceSessions.id, sessionId)).limit(1);
      if (!existing || existing.userId !== userId) throw new Error("Session id is already in use");
      return { alreadySaved: true, correct: existing.correctCount, total: existing.questionCount, xp: 0 };
    }

    for (const answer of graded) {
      const [existing] = await tx.select().from(practiceCards).where(and(eq(practiceCards.userId, userId), eq(practiceCards.lessonId, answer.lessonId), eq(practiceCards.wordIndex, answer.wordIndex))).limit(1).for("update");
      const previous = existing ?? { ease: 2.5, intervalDays: 0, repetitions: 0, lapses: 0, correctCount: 0, incorrectCount: 0 };
      const next = scheduleReview(previous, qualityForAnswer(answer.correct, answer.usedHint), now);
      if (existing) {
        await tx.update(practiceCards).set({ ...next, correctCount: previous.correctCount + (answer.correct ? 1 : 0), incorrectCount: previous.incorrectCount + (answer.correct ? 0 : 1), lastPracticedAt: now }).where(eq(practiceCards.id, existing.id));
      } else {
        await tx.insert(practiceCards).values({ userId, lessonId: answer.lessonId, wordIndex: answer.wordIndex, ...next, correctCount: answer.correct ? 1 : 0, incorrectCount: answer.correct ? 0 : 1, lastPracticedAt: now });
      }
    }
    await tx.insert(activities).values({ userId, day, minutes, xp, exercises: graded.length, correct: correctCount, lessons: 0 }).onConflictDoUpdate({ target: [activities.userId, activities.day], set: {
      minutes: sql`${activities.minutes} + ${minutes}`,
      xp: sql`${activities.xp} + ${xp}`,
      exercises: sql`${activities.exercises} + ${graded.length}`,
      correct: sql`${activities.correct} + ${correctCount}`,
    } });
    const [current] = await tx.select().from(users).where(eq(users.id, userId)).limit(1).for("update");
    if (!current) throw new Error("User not found");
    await tx.update(users).set({ xp: sql`${users.xp} + ${xp}`, minutesStudied: sql`${users.minutesStudied} + ${minutes}`, streak: streakAfterStudy(current.lastStudyDate, current.streak, now), lastStudyDate: day }).where(eq(users.id, userId));
    return { alreadySaved: false, correct: correctCount, total: graded.length, xp };
  });
}
