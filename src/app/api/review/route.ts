import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { reviewCards, vocabulary } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { scheduleReview } from "@/lib/learning";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const cards = await db.select({ card: reviewCards, word: vocabulary }).from(reviewCards)
    .innerJoin(vocabulary, eq(vocabulary.id, reviewCards.vocabularyId))
    .where(and(eq(reviewCards.userId, user.id), sql`${reviewCards.dueAt} <= now()`))
    .orderBy(reviewCards.dueAt).limit(20);
  return Response.json({ cards });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as { cardId?: number; grade?: number };
  if (!body.cardId || typeof body.grade !== "number") return Response.json({ error: "Invalid payload" }, { status: 400 });
  const [card] = await db.select().from(reviewCards).where(and(eq(reviewCards.id, body.cardId), eq(reviewCards.userId, user.id))).limit(1);
  if (!card) return Response.json({ error: "Card not found" }, { status: 404 });
  const next = scheduleReview(card, Math.max(0, Math.min(5, body.grade)));
  const [updated] = await db.update(reviewCards).set({ ...next, lastGrade: body.grade }).where(eq(reviewCards.id, card.id)).returning();
  return Response.json({ card: updated });
}
