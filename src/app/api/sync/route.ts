import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { achievements, conversationProgress, learningPlans, progress, reviewCards, translations, vocabulary } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { recordPracticeSession } from "@/lib/practice-service";

export const dynamic = "force-dynamic";

type SyncEvent = { id: string; entity: string; entityId: string; operation: string; payload: Record<string, unknown>; deviceId?: string };

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as { events?: SyncEvent[] };
  if (!Array.isArray(body.events)) return Response.json({ error: "Invalid payload" }, { status: 400 });
  const applied: string[] = [];
  for (const event of body.events.slice(0, 200)) {
    if (!event?.id || !event.entity || !event.payload) continue;
    const p = event.payload;
    try {
      if (event.entity === "practice_session") {
        await recordPracticeSession(user.id, p);
      } else if (event.entity === "conversation_progress") {
        const id = String(event.entityId);
        const day = typeof p.day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(p.day) ? p.day : new Date().toISOString().slice(0, 10);
        const score = Math.max(0, Math.min(100, Number(p.score ?? 0)));
        const turnsSpoken = Math.max(0, Math.min(60, Number(p.turnsSpoken ?? 0)));
        await db.insert(conversationProgress).values({ userId: user.id, conversationId: id, day, bestScore: score, attempts: 1, turnsSpoken })
          .onConflictDoUpdate({ target: [conversationProgress.userId, conversationProgress.conversationId, conversationProgress.day], set: {
            bestScore: sql`greatest(${conversationProgress.bestScore}, ${score})`,
            turnsSpoken: sql`greatest(${conversationProgress.turnsSpoken}, ${turnsSpoken})`,
            attempts: sql`${conversationProgress.attempts} + 1`,
            lastPracticedAt: new Date(),
          } });
      } else if (event.entity === "progress" && Number(event.entityId)) {
        const lessonId = Number(event.entityId);
        const [existing] = await db.select().from(progress).where(and(eq(progress.userId, user.id), eq(progress.lessonId, lessonId))).limit(1);
        const score = Math.max(0, Math.min(100, Number(p.score ?? 0)));
        if (existing) await db.update(progress).set({ completed: existing.completed || Boolean(p.completed) || score >= 60, bestScore: Math.max(existing.bestScore, score), attempts: existing.attempts + 1, lastStudiedAt: new Date() }).where(eq(progress.id, existing.id));
        else await db.insert(progress).values({ userId: user.id, lessonId, completed: score >= 60, bestScore: score });
      } else if (event.entity === "vocabulary") {
        if (event.operation === "delete") await db.delete(vocabulary).where(and(eq(vocabulary.id, Number(event.entityId)), eq(vocabulary.userId, user.id)));
        else if (event.operation === "update") await db.update(vocabulary).set({ arabic: String(p.arabic ?? ""), english: String(p.english ?? ""), notes: String(p.notes ?? "") }).where(and(eq(vocabulary.id, Number(event.entityId)), eq(vocabulary.userId, user.id)));
        else if (p.spanish) {
          const [w] = await db.insert(vocabulary).values({ userId: user.id, spanish: String(p.spanish), arabic: String(p.arabic ?? ""), english: String(p.english ?? ""), partOfSpeech: String(p.partOfSpeech ?? "noun"), cefr: String(p.cefr ?? "A1"), exampleEs: String(p.exampleEs ?? ""), notes: String(p.notes ?? "") }).returning();
          await db.insert(reviewCards).values({ userId: user.id, vocabularyId: w.id }).onConflictDoNothing();
        }
      } else if (event.entity === "review" && Number(event.entityId)) {
        const grade = Math.max(0, Math.min(5, Number(p.grade ?? 3)));
        const [card] = await db.select().from(reviewCards).where(and(eq(reviewCards.id, Number(event.entityId)), eq(reviewCards.userId, user.id))).limit(1);
        if (card) {
          const ease = Math.min(3, Math.max(1.3, card.ease + (grade - 3) * 0.08));
          const intervalDays = grade < 3 ? 1 : card.repetitions === 0 ? 1 : card.repetitions === 1 ? 6 : Math.round(card.intervalDays * ease);
          await db.update(reviewCards).set({ ease, intervalDays, repetitions: grade < 3 ? 0 : card.repetitions + 1, lapses: card.lapses + (grade < 3 ? 1 : 0), dueAt: new Date(Date.now() + intervalDays * 86400000), lastGrade: grade }).where(eq(reviewCards.id, card.id));
        }
      } else if (event.entity === "translation" && p.sourceText) {
        await db.insert(translations).values({ userId: user.id, sourceLang: String(p.sourceLang ?? "en"), targetLang: String(p.targetLang ?? "es"), sourceText: String(p.sourceText), translatedText: String(p.translatedText ?? ""), favorite: Boolean(p.favorite) });
      } else if (event.entity === "learning_plan") {
        const startDate = typeof p.startDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(p.startDate) ? p.startDate : undefined;
        const pace = typeof p.pace === "string" ? p.pace : undefined;
        const dailyMinutes = typeof p.dailyMinutes === "number" ? Math.max(10, Math.min(90, p.dailyMinutes)) : undefined;
        const [existingPlan] = await db.select().from(learningPlans).where(eq(learningPlans.userId, user.id)).limit(1);
        if (existingPlan) {
          await db.update(learningPlans).set({
            ...(startDate ? { startDate } : {}),
            ...(pace ? { pace } : {}),
            ...(dailyMinutes ? { dailyMinutes } : {}),
          }).where(eq(learningPlans.id, existingPlan.id));
        } else {
          await db.insert(learningPlans).values({
            userId: user.id,
            startDate: startDate ?? new Date().toISOString().slice(0, 10),
            pace: pace ?? "balanced",
            dailyMinutes: dailyMinutes ?? 30,
          });
        }
      } else if (event.entity === "achievement" && p.code) {
        await db.insert(achievements).values({ userId: user.id, code: String(p.code) }).onConflictDoNothing();
      }
      applied.push(event.id);
    } catch { /* leave failed event in the outbox for a later retry */ }
  }
  return Response.json({ applied });
}
