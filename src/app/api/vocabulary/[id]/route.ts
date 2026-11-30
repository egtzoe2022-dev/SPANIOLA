import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { vocabulary } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as Record<string, unknown>;
  const patch: Partial<typeof vocabulary.$inferInsert> = {};
  for (const key of ["spanish", "arabic", "english", "partOfSpeech", "cefr", "exampleEs", "exampleEn", "notes"] as const) {
    if (key in body) (patch as Record<string, unknown>)[key] = String(body[key]).slice(0, 1000);
  }
  const [row] = await db.update(vocabulary).set(patch).where(and(eq(vocabulary.id, Number((await params).id)), eq(vocabulary.userId, user.id))).returning();
  if (!row) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ word: row });
}

export async function DELETE(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const [row] = await db.delete(vocabulary).where(and(eq(vocabulary.id, Number((await params).id)), eq(vocabulary.userId, user.id))).returning();
  if (!row) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ ok: true });
}
