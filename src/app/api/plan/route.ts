import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { conversationProgress, learningPlans, lessons, progress } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { buildPlanSchedule, currentDayIndex, dayKey, PACE_PRESETS, summarisePlan, TOTAL_PLAN_DAYS, type PlanLesson } from "@/lib/plan";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

async function loadPlanLessons(): Promise<PlanLesson[]> {
  const rows = await db.select({
    id: lessons.id, slug: lessons.slug, levelId: lessons.cefr, titleEn: lessons.titleEn,
    titleAr: lessons.titleAr, minutes: lessons.minutes, published: lessons.published,
  }).from(lessons).orderBy(asc(lessons.orderIndex));
  return rows;
}

export async function GET() {
  await ensureSeeded();
  const user = await getCurrentUser();
  const planLessons = await loadPlanLessons();
  const today = new Date();
  if (!user) {
    const schedule = buildPlanSchedule(planLessons, today);
    return Response.json({
      schedule, pace: PACE_PRESETS, totalDays: TOTAL_PLAN_DAYS,
      summary: summarisePlan(schedule, dayKey(today), 30, "balanced", new Set(), 0, today),
      signedIn: false,
    });
  }
  let [plan] = await db.select().from(learningPlans).where(eq(learningPlans.userId, user.id)).limit(1);
  if (!plan) {
    [plan] = await db.insert(learningPlans).values({ userId: user.id, startDate: dayKey(today), totalDays: TOTAL_PLAN_DAYS, dailyMinutes: 30, pace: "balanced" }).returning();
  }
  const start = new Date(`${plan.startDate}T00:00:00Z`);
  const schedule = buildPlanSchedule(planLessons, start, plan.totalDays);
  const [progressRows, conversationRows] = await Promise.all([
    db.select().from(progress).where(eq(progress.userId, user.id)),
    db.select({ day: conversationProgress.day, score: conversationProgress.bestScore }).from(conversationProgress).where(eq(conversationProgress.userId, user.id)),
  ]);
  const completedLessonIds = new Set(progressRows.filter((p) => p.completed).map((p) => p.lessonId));
  const completedConversationDays = conversationRows.filter((c) => c.score >= 50).length;
  return Response.json({
    schedule, pace: PACE_PRESETS, plan, signedIn: true,
    summary: summarisePlan(schedule, plan.startDate, plan.dailyMinutes, plan.pace, completedLessonIds, completedConversationDays, today),
    currentDay: currentDayIndex(plan.startDate, today, plan.totalDays),
  });
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Sign in to save your plan." }, { status: 401 });
  const body = (await request.json()) as Record<string, unknown>;
  const patch: Partial<typeof learningPlans.$inferInsert> = {};
  if (typeof body.startDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.startDate)) {
    const offset = Math.round((new Date(`${body.startDate}T00:00:00Z`).getTime() - Date.now()) / 86400000);
    // Allow restarts up to a year ahead or back, never an absurd range.
    if (offset >= -3650 && offset <= 365) patch.startDate = body.startDate;
  }
  if (PACE_PRESETS.some((p) => p.id === body.pace)) {
    patch.pace = String(body.pace);
    patch.dailyMinutes = PACE_PRESETS.find((p) => p.id === body.pace)!.minutes;
  }
  if (!Object.keys(patch).length) return Response.json({ error: "Nothing to update." }, { status: 400 });
  let [plan] = await db.select().from(learningPlans).where(eq(learningPlans.userId, user.id)).limit(1);
  if (!plan) {
    [plan] = await db.insert(learningPlans).values({ userId: user.id, startDate: dayKey(new Date()), totalDays: TOTAL_PLAN_DAYS, dailyMinutes: 30, pace: "balanced" }).returning();
  }
  [plan] = await db.update(learningPlans).set(patch).where(eq(learningPlans.id, plan.id)).returning();
  const start = new Date(`${plan.startDate}T00:00:00Z`);
  const schedule = buildPlanSchedule(await loadPlanLessons(), start, plan.totalDays);
  const [progressRows, conversationRows] = await Promise.all([
    db.select().from(progress).where(eq(progress.userId, user.id)),
    db.select({ day: conversationProgress.day, score: conversationProgress.bestScore }).from(conversationProgress).where(eq(conversationProgress.userId, user.id)),
  ]);
  const completedLessonIds = new Set(progressRows.filter((p) => p.completed).map((p) => p.lessonId));
  return Response.json({
    plan, schedule,
    summary: summarisePlan(schedule, plan.startDate, plan.dailyMinutes, plan.pace, completedLessonIds, conversationRows.filter((c) => c.score >= 50).length, new Date()),
  });
}
