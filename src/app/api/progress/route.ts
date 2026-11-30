import { and, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import { achievements, activities, lessons, progress, reviewCards, units, users, vocabulary } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";
import { levelFromXp, streakAfterStudy } from "@/lib/learning";

export const dynamic = "force-dynamic";

const dayKey = (offset = 0) => {
  const d = new Date(); d.setUTCDate(d.getUTCDate() + offset); return d.toISOString().slice(0, 10);
};

export async function GET() {
  await ensureSeeded();
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const [p, recent, badges, due, lessonRows, wordCount] = await Promise.all([
    db.select().from(progress).where(eq(progress.userId, user.id)),
    db.select().from(activities).where(gte(activities.day, dayKey(-6))).orderBy(activities.day),
    db.select().from(achievements).where(eq(achievements.userId, user.id)),
    db.select({ id: reviewCards.id }).from(reviewCards).where(and(eq(reviewCards.userId, user.id), sql`${reviewCards.dueAt} <= now()`)),
    db.select({ id: lessons.id, slug: lessons.slug, titleEn: lessons.titleEn, titleAr: lessons.titleAr, cefr: lessons.cefr, minutes: lessons.minutes, orderIndex: lessons.orderIndex, published: lessons.published, unitId: lessons.unitId, unitTitleEn: units.titleEn }).from(lessons).innerJoin(units, eq(units.id, lessons.unitId)).orderBy(lessons.orderIndex),
    db.select({ id: vocabulary.id }).from(vocabulary).where(eq(vocabulary.userId, user.id)),
  ]);
  const completed = new Set(p.filter((x) => x.completed).map((x) => x.lessonId));
  const published = lessonRows.filter((l) => l.published);
  const next = published.find((l) => !completed.has(l.id)) ?? published[0] ?? null;
  return Response.json({
    progress: p, activities: recent, achievements: badges.map((b) => b.code), dueCount: due.length,
    wordCount: wordCount.length, nextLesson: next,
    totalLessons: published.length, completedLessons: published.filter((l) => completed.has(l.id)).length,
    rank: levelFromXp(user.xp),
  });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as { lessonId?: number; score?: number; correct?: number; total?: number; minutes?: number; words?: string[] };
  if (!body.lessonId || typeof body.score !== "number") return Response.json({ error: "Invalid payload" }, { status: 400 });
  const score = Math.max(0, Math.min(100, Math.round(body.score)));
  const [existing] = await db.select().from(progress).where(and(eq(progress.userId, user.id), eq(progress.lessonId, body.lessonId))).limit(1);
  if (existing) {
    await db.update(progress).set({
      completed: existing.completed || score >= 60, bestScore: Math.max(existing.bestScore, score),
      attempts: existing.attempts + 1, lastStudiedAt: new Date(),
    }).where(eq(progress.id, existing.id));
  } else {
    await db.insert(progress).values({ userId: user.id, lessonId: body.lessonId, completed: score >= 60, bestScore: score, attempts: 1 });
  }
  const [lesson] = await db.select().from(lessons).where(eq(lessons.id, body.lessonId)).limit(1);
  const minutes = Math.max(1, Math.min(120, body.minutes ?? (lesson?.minutes ?? 10)));
  const today = dayKey();
  await db.insert(activities).values({ userId: user.id, day: today, minutes, xp: Math.round(minutes * 4 + score / 4), lessons: score >= 60 ? 1 : 0, exercises: body.total ?? 0, correct: body.correct ?? 0 })
    .onConflictDoUpdate({ target: [activities.userId, activities.day], set: {
      minutes: sql`${activities.minutes} + ${minutes}`, xp: sql`${activities.xp} + ${Math.round(minutes * 4 + score / 4)}`,
      lessons: sql`${activities.lessons} + ${score >= 60 ? 1 : 0}`, exercises: sql`${activities.exercises} + ${body.total ?? 0}`,
      correct: sql`${activities.correct} + ${body.correct ?? 0}`,
    } });
  const streak = streakAfterStudy(user.lastStudyDate, user.streak);
  await db.update(users).set({ xp: user.xp + Math.round(minutes * 4 + score / 4), streak, lastStudyDate: today, minutesStudied: user.minutesStudied + minutes }).where(eq(users.id, user.id));
  if (streak >= 7) await db.insert(achievements).values({ userId: user.id, code: "streak-7" }).onConflictDoNothing();
  if (score >= 60) await db.insert(achievements).values({ userId: user.id, code: "first-steps" }).onConflictDoNothing();
  const wordCount = (await db.select({ id: vocabulary.id }).from(vocabulary).where(eq(vocabulary.userId, user.id))).length;
  if (wordCount >= 20) await db.insert(achievements).values({ userId: user.id, code: "word-collector" }).onConflictDoNothing();
  return Response.json({ ok: true, xpGained: Math.round(minutes * 4 + score / 4), streak });
}
