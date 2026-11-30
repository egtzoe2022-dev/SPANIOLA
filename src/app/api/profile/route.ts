import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getCurrentUser, publicUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  return Response.json({ user: publicUser(user) });
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as Record<string, unknown>;
  const patch: Partial<typeof users.$inferInsert> = {};
  if (typeof body.name === "string" && body.name.trim()) patch.name = body.name.trim().slice(0, 80);
  if (body.nativeLang === "ar" || body.nativeLang === "en") patch.nativeLang = body.nativeLang;
  if (["conversation", "travel", "work", "exam", "reading"].includes(String(body.goal))) patch.goal = String(body.goal);
  if (["A1", "A2", "B1", "B2", "C1", "C2"].includes(String(body.targetLevel))) patch.targetLevel = String(body.targetLevel);
  if (typeof body.avatar === "string" && body.avatar.length < 8) patch.avatar = body.avatar;
  if (typeof body.password === "string" && body.password.length >= 8 && user.passwordHash) {
    const { hashPassword } = await import("@/lib/auth");
    patch.passwordHash = hashPassword(body.password);
  }
  const [updated] = await db.update(users).set(patch).where(eq(users.id, user.id)).returning();
  return Response.json({ user: publicUser(updated) });
}
