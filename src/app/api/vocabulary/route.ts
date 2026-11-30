import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { reviewCards, vocabulary } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  await ensureSeeded();
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const words = await db.select().from(vocabulary).where(eq(vocabulary.userId, user.id)).orderBy(desc(vocabulary.createdAt));
  const cards = await db.select().from(reviewCards).where(eq(reviewCards.userId, user.id));
  const cardMap = new Map(cards.map((c) => [c.vocabularyId, c]));
  return Response.json({ words: words.map((w) => ({ ...w, card: cardMap.get(w.id) ?? null })) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as Record<string, unknown>;
  const spanish = String(body.spanish ?? "").trim();
  if (!spanish || spanish.length > 200) return Response.json({ error: "Spanish word is required." }, { status: 400 });
  const [word] = await db.insert(vocabulary).values({
    userId: user.id, spanish,
    arabic: String(body.arabic ?? "").slice(0, 300), english: String(body.english ?? "").slice(0, 300),
    partOfSpeech: String(body.partOfSpeech ?? "noun").slice(0, 40), cefr: String(body.cefr ?? "A1").slice(0, 2),
    exampleEs: String(body.exampleEs ?? "").slice(0, 500), exampleEn: String(body.exampleEn ?? "").slice(0, 500),
    notes: String(body.notes ?? "").slice(0, 1000),
  }).returning();
  await db.insert(reviewCards).values({ userId: user.id, vocabularyId: word.id }).onConflictDoNothing();
  return Response.json({ word }, { status: 201 });
}
