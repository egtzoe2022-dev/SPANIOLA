import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { conversationProgress } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { conversationById, conversationCount, conversationForDay, conversations, levelsWithConversations } from "@/lib/conversations";
import { dayKey } from "@/lib/plan";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  const today = dayKey(new Date());
  const catalogue = conversations.map((c) => ({
    id: c.id, level: c.level, icon: c.icon, minutes: c.minutes,
    situationEn: c.situationEn, situationAr: c.situationAr,
    settingEn: c.settingEn, settingAr: c.settingAr,
    goalEn: c.goalEn, goalAr: c.goalAr, turnCount: c.turns.length,
  }));
  if (!user) return Response.json({ conversations: catalogue, daily: conversationForDay(today).slice(0, 3).map((c) => c.id), progress: [], levels: levelsWithConversations, total: conversationCount(), offline: true });
  const rows = await db.select().from(conversationProgress).where(eq(conversationProgress.userId, user.id)).orderBy(desc(conversationProgress.lastPracticedAt)).limit(400);
  const streakDays = [...new Set(rows.map((r) => r.day))].sort().reverse();
  let streak = 0;
  for (const [i, day] of streakDays.entries()) {
    const expected = dayKey(new Date(Date.now() - i * 86400000));
    if (day === expected) streak++;
    else break;
  }
  const daily = conversationForDay(today).slice(0, 3).map((c) => c.id);
  return Response.json({
    conversations: catalogue, daily, progress: rows, streak,
    total: conversationCount(), levels: levelsWithConversations, offline: true,
    completedToday: rows.filter((r) => r.day === today).length,
    totalTurns: rows.reduce((n, r) => n + r.turnsSpoken, 0),
  });
}

/** Idempotent per (user, conversation, day): retrying never inflates the streak. */
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Sign in to save your speaking progress." }, { status: 401 });
  const body = (await request.json()) as Record<string, unknown>;
  const id = String(body.conversationId ?? "");
  if (!conversationById.has(id)) return Response.json({ error: "Unknown conversation." }, { status: 400 });
  const rawScore = Number(body.score);
  const score = Number.isFinite(rawScore) ? Math.max(0, Math.min(100, Math.round(rawScore))) : 0;
  const rawTurns = Number(body.turnsSpoken);
  const turnsSpoken = Number.isFinite(rawTurns) ? Math.max(0, Math.min(60, Math.round(rawTurns))) : 0;
  const day = typeof body.day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.day) ? body.day : dayKey(new Date());
  const [existing] = await db.select().from(conversationProgress)
    .where(and(eq(conversationProgress.userId, user.id), eq(conversationProgress.conversationId, id), eq(conversationProgress.day, day)))
    .limit(1);
  if (existing) {
    const [row] = await db.update(conversationProgress).set({
      bestScore: Math.max(existing.bestScore, score),
      attempts: existing.attempts + 1,
      turnsSpoken: Math.max(existing.turnsSpoken, turnsSpoken),
      lastPracticedAt: new Date(),
    }).where(eq(conversationProgress.id, existing.id)).returning();
    return Response.json({ progress: row, alreadyToday: true });
  }
  const [row] = await db.insert(conversationProgress).values({ userId: user.id, conversationId: id, day, bestScore: score, attempts: 1, turnsSpoken }).returning();
  const [summary] = await db.select({ days: sql<number>`count(distinct ${conversationProgress.day})::int`, turns: sql<number>`coalesce(sum(${conversationProgress.turnsSpoken}),0)::int` })
    .from(conversationProgress).where(eq(conversationProgress.userId, user.id));
  return Response.json({ progress: row, alreadyToday: false, summary });
}
