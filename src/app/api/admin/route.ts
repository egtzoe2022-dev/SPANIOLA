import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { aiConfigs, contentPackages, lessons, levels, translations, units, users, vocabulary } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

const adminOnly = async () => {
  const user = await getCurrentUser();
  return user?.role === "admin" ? user : null;
};

export async function GET(request: Request) {
  if (!(await adminOnly())) return Response.json({ error: "Admin only" }, { status: 403 });
  await ensureSeeded();
  const entity = new URL(request.url).searchParams.get("entity") ?? "overview";
  if (entity === "overview") {
    const [u, l, v, t, p] = await Promise.all([
      db.select({ count: sql<number>`count(*)::int` }).from(users),
      db.select({ count: sql<number>`count(*)::int` }).from(lessons),
      db.select({ count: sql<number>`count(*)::int` }).from(vocabulary),
      db.select({ count: sql<number>`count(*)::int` }).from(translations),
      db.select({ count: sql<number>`count(*)::int` }).from(contentPackages),
    ]);
    return Response.json({ stats: { users: u[0].count, lessons: l[0].count, vocabulary: v[0].count, translations: t[0].count, packages: p[0].count } });
  }
  if (entity === "users") return Response.json({ items: await db.select().from(users).orderBy(desc(users.createdAt)).limit(200) });
  if (entity === "lessons") return Response.json({ items: await db.select().from(lessons).orderBy(lessons.orderIndex).limit(200) });
  if (entity === "levels") return Response.json({ items: await db.select().from(levels).orderBy(levels.orderIndex) });
  if (entity === "units") return Response.json({ items: await db.select().from(units).orderBy(units.orderIndex).limit(200) });
  if (entity === "vocabulary") return Response.json({ items: await db.select().from(vocabulary).orderBy(desc(vocabulary.createdAt)).limit(200) });
  if (entity === "translations") return Response.json({ items: await db.select().from(translations).orderBy(desc(translations.createdAt)).limit(200) });
  if (entity === "packages") return Response.json({ items: await db.select().from(contentPackages).limit(200) });
  if (entity === "ai") return Response.json({ items: await db.select().from(aiConfigs), configured: Boolean(process.env.OPENAI_API_KEY) });
  return Response.json({ error: "Unknown entity" }, { status: 400 });
}

export async function POST(request: Request) {
  if (!(await adminOnly())) return Response.json({ error: "Admin only" }, { status: 403 });
  const body = (await request.json()) as { entity?: string; values?: Record<string, unknown> };
  const v = body.values ?? {};
  if (body.entity === "levels") {
    const id = String(v.id ?? "").toUpperCase();
    if (!/^[A-Z0-9]{1,3}$/.test(id)) return Response.json({ error: "Invalid level id" }, { status: 400 });
    const [row] = await db.insert(levels).values({ id, titleEn: String(v.titleEn ?? "New level"), titleAr: String(v.titleAr ?? "مستوى جديد"), descriptionEn: String(v.descriptionEn ?? ""), descriptionAr: String(v.descriptionAr ?? ""), orderIndex: Number(v.orderIndex ?? 99), status: "roadmap", color: "violet" }).returning();
    return Response.json({ item: row }, { status: 201 });
  }
  if (body.entity === "units") {
    const [row] = await db.insert(units).values({ levelId: String(v.levelId ?? "A1"), titleEn: String(v.titleEn ?? "New unit"), titleAr: String(v.titleAr ?? "وحدة جديدة"), descriptionEn: String(v.descriptionEn ?? ""), descriptionAr: String(v.descriptionAr ?? ""), orderIndex: Number(v.orderIndex ?? 99), status: String(v.status ?? "roadmap") }).returning();
    return Response.json({ item: row }, { status: 201 });
  }
  if (body.entity === "users") {
    const email = String(v.email ?? "").toLowerCase();
    if (!email.includes("@")) return Response.json({ error: "Invalid email" }, { status: 400 });
    const [row] = await db.insert(users).values({ email, name: String(v.name ?? "Learner"), role: v.role === "admin" ? "admin" : "learner", nativeLang: v.nativeLang === "ar" ? "ar" : "en" }).returning();
    return Response.json({ item: row }, { status: 201 });
  }
  return Response.json({ error: "Unsupported entity for create" }, { status: 400 });
}

export async function PATCH(request: Request) {
  if (!(await adminOnly())) return Response.json({ error: "Admin only" }, { status: 403 });
  const body = (await request.json()) as { entity?: string; id?: number; patch?: Record<string, unknown> };
  if (!body.entity || !body.id || !body.patch) return Response.json({ error: "Invalid payload" }, { status: 400 });
  const patch = body.patch;
  if (body.entity === "users") {
    const allowed: Record<string, unknown> = {};
    if (["learner", "admin"].includes(String(patch.role))) allowed.role = patch.role;
    if (typeof patch.name === "string") allowed.name = patch.name.slice(0, 80);
    const [row] = await db.update(users).set(allowed).where(eq(users.id, body.id)).returning();
    return Response.json({ item: row });
  }
  if (body.entity === "levels") {
    const [row] = await db.update(levels).set({ status: String(patch.status ?? "published"), titleEn: String(patch.titleEn ?? ""), titleAr: String(patch.titleAr ?? "") }).where(eq(levels.id, String(body.id))).returning();
    return Response.json({ item: row });
  }
  if (body.entity === "ai") {
    const [row] = await db.insert(aiConfigs).values({ key: String(patch.key), value: patch.value as Record<string, unknown> }).onConflictDoUpdate({ target: aiConfigs.key, set: { value: patch.value as Record<string, unknown>, updatedAt: new Date() } }).returning();
    return Response.json({ item: row });
  }
  return Response.json({ error: "Unsupported entity for update" }, { status: 400 });
}

export async function DELETE(request: Request) {
  if (!(await adminOnly())) return Response.json({ error: "Admin only" }, { status: 403 });
  const body = (await request.json()) as { entity?: string; id?: number };
  if (!body.entity || !body.id) return Response.json({ error: "Invalid payload" }, { status: 400 });
  if (body.entity === "users") {
    const [row] = await db.delete(users).where(eq(users.id, body.id)).returning();
    return Response.json({ ok: true, deleted: row?.email });
  }
  if (body.entity === "translations") { await db.delete(translations).where(eq(translations.id, body.id)); return Response.json({ ok: true }); }
  if (body.entity === "vocabulary") { await db.delete(vocabulary).where(eq(vocabulary.id, body.id)); return Response.json({ ok: true }); }
  if (body.entity === "ai") { await db.delete(aiConfigs).where(eq(aiConfigs.id, body.id)); return Response.json({ ok: true }); }
  return Response.json({ error: "Unsupported entity for delete" }, { status: 400 });
}
