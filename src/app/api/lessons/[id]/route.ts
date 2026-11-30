import { eq } from "drizzle-orm";
import { db } from "@/db";
import { lessons } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  await ensureSeeded();
  const id = Number((await params).id);
  if (!Number.isFinite(id)) return Response.json({ error: "Invalid id" }, { status: 400 });
  const [lesson] = await db.select().from(lessons).where(eq(lessons.id, id)).limit(1);
  if (!lesson || (!lesson.published && (await getCurrentUser())?.role !== "admin")) {
    return Response.json({ error: "Lesson not found" }, { status: 404 });
  }
  return Response.json({ lesson });
}

export async function PATCH(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (user?.role !== "admin") return Response.json({ error: "Admin only" }, { status: 403 });
  const body = (await request.json()) as Record<string, unknown>;
  const patch: Partial<typeof lessons.$inferInsert> = {};
  for (const key of ["titleEn", "titleAr", "summaryEn", "summaryAr", "cefr", "minutes", "orderIndex", "unitId", "published", "objectives", "content"] as const) {
    if (key in body) (patch as Record<string, unknown>)[key] = body[key];
  }
  const [row] = await db.update(lessons).set(patch).where(eq(lessons.id, Number((await params).id))).returning();
  return Response.json({ lesson: row });
}

export async function DELETE(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (user?.role !== "admin") return Response.json({ error: "Admin only" }, { status: 403 });
  await db.delete(lessons).where(eq(lessons.id, Number((await params).id)));
  return Response.json({ ok: true });
}
