import { asc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { lessons, progress, units } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  await ensureSeeded();
  const user = await getCurrentUser();
  const rows = await db.select({
    id: lessons.id, slug: lessons.slug, titleEn: lessons.titleEn, titleAr: lessons.titleAr,
    summaryEn: lessons.summaryEn, summaryAr: lessons.summaryAr, cefr: lessons.cefr,
    minutes: lessons.minutes, orderIndex: lessons.orderIndex, published: lessons.published,
    objectives: lessons.objectives, levelId: units.levelId, unitId: units.id,
    unitTitleEn: units.titleEn, unitTitleAr: units.titleAr,
  }).from(lessons).innerJoin(units, eq(units.id, lessons.unitId)).orderBy(asc(lessons.orderIndex));
  let done = new Set<number>();
  if (user) {
    const p = await db.select().from(progress).where(eq(progress.userId, user.id));
    done = new Set(p.filter((x) => x.completed).map((x) => x.lessonId));
  }
  return Response.json({ lessons: rows.map((r) => ({ ...r, completed: done.has(r.id) })) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (user?.role !== "admin") return Response.json({ error: "Admin only" }, { status: 403 });
  const body = (await request.json()) as Record<string, unknown>;
  if (!body.slug || !body.titleEn || !body.content || !body.unitId) return Response.json({ error: "Missing fields" }, { status: 400 });
  const [row] = await db.insert(lessons).values({
    slug: String(body.slug), unitId: Number(body.unitId), titleEn: String(body.titleEn),
    titleAr: String(body.titleAr ?? body.titleEn), summaryEn: String(body.summaryEn ?? ""), summaryAr: String(body.summaryAr ?? ""),
    cefr: String(body.cefr ?? "A1"), orderIndex: Number(body.orderIndex ?? 999), minutes: Number(body.minutes ?? 10),
    objectives: Array.isArray(body.objectives) ? body.objectives.map(String) : [],
    content: body.content as never,
    published: Boolean(body.published ?? true),
  }).returning();
  return Response.json({ lesson: row }, { status: 201 });
}
