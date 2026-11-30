import { getCurrentUser } from "@/lib/auth";
import { getPracticeData, recordPracticeSession } from "@/lib/practice-service";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  await ensureSeeded();
  const user = await getCurrentUser();
  const raw = Number(new URL(request.url).searchParams.get("lessonId"));
  const focusLessonId = Number.isInteger(raw) && raw > 0 ? raw : undefined;
  const data = await getPracticeData(user?.id ?? null, focusLessonId);
  return Response.json(data, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Sign in to sync your practice." }, { status: 401 });
  try {
    const data = await recordPracticeSession(user.id, await request.json());
    return Response.json(data);
  } catch (error) {
    console.error("Unable to save practice session:", error);
    return Response.json({ error: "Unable to save this session. Your device can retry when online." }, { status: 400 });
  }
}
