import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { createSession, destroySession, getCurrentUser, hashPassword, publicUser, verifyPassword } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  return Response.json({ user: user ? publicUser(user) : null });
}

export async function POST(request: Request) {
  try {
    await ensureSeeded();
  } catch (err: any) {
    console.error("Database connection error in /api/auth:", err);
    return Response.json(
      { error: `Database error: ${err?.message || "Could not connect to PostgreSQL"}. Please check your database password in .env.` },
      { status: 500 }
    );
  }
  try {
    const body = (await request.json()) as { action?: string; email?: string; password?: string; name?: string; nativeLang?: string };
    const action = body.action;
    if (action === "logout") {
      await destroySession();
      return Response.json({ ok: true });
    }
    if (action === "guest") {
      const id = Math.random().toString(36).slice(2, 10);
      const [user] = await db.insert(users).values({
        email: `guest-${id}@lingua.local`, passwordHash: null, name: "Guest learner",
        isGuest: true, nativeLang: body.nativeLang === "ar" ? "ar" : "en", avatar: "👋",
      }).returning();
      await createSession(user.id);
      return Response.json({ user: publicUser(user) });
    }
    if (action === "demo") {
      const [user] = await db.select().from(users).where(eq(users.email, "demo@lingua.app")).limit(1);
      if (!user) return Response.json({ error: "Demo account is being prepared. Try again." }, { status: 503 });
      await createSession(user.id);
      return Response.json({ user: publicUser(user) });
    }
    const email = (body.email ?? "").trim().toLowerCase();
    const password = body.password ?? "";
    if (!email.includes("@") || email.length > 180) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
    if (action === "register") {
      if (password.length < 8) return Response.json({ error: "Password must be at least 8 characters." }, { status: 400 });
      const exists = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
      if (exists.length) return Response.json({ error: "An account with this email already exists." }, { status: 409 });
      const [user] = await db.insert(users).values({
        email, passwordHash: hashPassword(password), name: (body.name ?? "").trim() || email.split("@")[0],
        nativeLang: body.nativeLang === "ar" ? "ar" : "en",
      }).returning();
      await createSession(user.id);
      return Response.json({ user: publicUser(user) });
    }
    if (action === "login") {
      const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
      if (!user || !user.passwordHash || !verifyPassword(password, user.passwordHash)) {
        return Response.json({ error: "Incorrect email or password." }, { status: 401 });
      }
      await createSession(user.id);
      return Response.json({ user: publicUser(user) });
    }
    return Response.json({ error: "Unknown auth action." }, { status: 400 });
  } catch (err: any) {
    console.error("Auth action failed:", err);
    return Response.json({ error: err?.message || "Operation failed" }, { status: 500 });
  }
}
