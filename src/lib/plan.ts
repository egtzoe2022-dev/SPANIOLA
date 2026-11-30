import type { Cefr } from "@/lib/conversations";
import { conversationForDay } from "@/lib/conversations";

export type PlanLesson = { id: number; slug: string; levelId: string; titleEn: string; titleAr: string; minutes: number; published: boolean };
export type DayTaskType = "lesson" | "review" | "conversation" | "milestone";
export type DayTask = {
  type: DayTaskType;
  lessonId?: number; lessonSlug?: string;
  titleEn: string; titleAr: string;
  minutes: number; href: string;
};
export type DayPlan = {
  day: number; level: Cefr; dateKey: string;
  focusEn: string; focusAr: string;
  tasks: DayTask[]; minutes: number;
  isMilestone: boolean;
};
export type PlanSummary = {
  startDate: string; totalDays: number; dailyMinutes: number; pace: string;
  currentDay: number; today: DayPlan; completedDays: number;
  projectedFinish: string; daysRemaining: number; onTrack: boolean;
  levelProgress: { level: Cefr; days: number; lessons: number; done: number; percent: number }[];
};

/** Later levels need more consolidation time per lesson, so they get a larger day budget. */
const LEVEL_WEIGHT: Record<Cefr, number> = { A0: 0.6, A1: 1, A2: 1.05, B1: 1.2, B2: 1.3, C1: 1.4, C2: 1.45 };
const LEVEL_ORDER: Cefr[] = ["A0", "A1", "A2", "B1", "B2", "C1", "C2"];
export const TOTAL_PLAN_DAYS = 150;

const focusCopy: Record<Cefr, [string, string]> = {
  A0: ["Preparatory: alphabet, pure vowels, numbers & first words", "التمهيدي: الحروف المتحركة والأصوات والأرقام والكلمات الأولى"],
  A1: ["Foundations: survive everyday situations", "الأساسيات: التعامل مع المواقف اليومية"],
  A2: ["Everyday independence: past, home, services", "الاستقلال اليومي: الماضي والسكن والخدمات"],
  B1: ["Real-world problem solving and opinions", "حل المشكلات الواقعية والتعبير عن الرأي"],
  B2: ["Argument, negotiation and complex narrative", "الحجاج والتفاوض والسرد المعقد"],
  C1: ["Precision, diplomacy and cultural range", "الدقة والدبلوماسية والتنوع الثقافي"],
  C2: ["Scholarly, legal and native-level nuance", "الدقة الأكاديمية والقانونية والفروق المتقنة"],
};

export function dayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

/** Days between two ISO dates (b - a), in whole days. */
export function daysBetween(a: string, b: string): number {
  return Math.round((new Date(`${b}T00:00:00Z`).getTime() - new Date(`${a}T00:00:00Z`).getTime()) / 86400000);
}

/**
 * Builds a deterministic 150-day schedule from the published curriculum.
 * Every day contains a conversation and a review task; lessons are spaced
 * evenly inside each level's budget, and each level ends with a milestone.
 */
export function buildPlanSchedule(lessons: PlanLesson[], startDate = new Date(), totalDays = TOTAL_PLAN_DAYS): DayPlan[] {
  const published = lessons.filter((l) => l.published);
  const byLevel = new Map<Cefr, PlanLesson[]>();
  for (const level of LEVEL_ORDER) byLevel.set(level, published.filter((l) => l.levelId === level));

  const weightSum = LEVEL_ORDER.reduce((n, l) => n + LEVEL_WEIGHT[l], 0);
  const budgets = new Map<Cefr, number>();
  let allocated = 0;
  LEVEL_ORDER.forEach((level, i) => {
    if (i === LEVEL_ORDER.length - 1) budgets.set(level, totalDays - allocated);
    else {
      const budget = Math.max(byLevel.get(level)!.length + 2, Math.round((totalDays * LEVEL_WEIGHT[level]) / weightSum));
      budgets.set(level, budget);
      allocated += budget;
    }
  });

  const schedule: DayPlan[] = [];
  let day = 1;
  for (const level of LEVEL_ORDER) {
    const levelLessons = byLevel.get(level)!;
    const budget = budgets.get(level)!;
    if (budget <= 0) continue;
    // Reserve the final day of each level for a consolidation milestone.
    const teachingDays = Math.max(1, budget - 1);
    const positions = levelLessons.map((_, i) => (levelLessons.length === 1 ? 0 : Math.round((i * (teachingDays - 1)) / (levelLessons.length - 1))));
    const lessonByPosition = new Map<number, PlanLesson[]>();
    levelLessons.forEach((lesson, i) => {
      const list = lessonByPosition.get(positions[i]) ?? [];
      list.push(lesson);
      lessonByPosition.set(positions[i], list);
    });

    for (let offset = 0; offset < budget; offset++, day++) {
      if (day > totalDays) break;
      const date = addDays(startDate, day - 1);
      const key = dayKey(date);
      const isMilestone = offset === budget - 1;
      const tasks: DayTask[] = [];
      const todays = lessonByPosition.get(offset) ?? [];
      for (const lesson of todays) {
        tasks.push({
          type: "lesson", lessonId: lesson.id, lessonSlug: lesson.slug,
          titleEn: lesson.titleEn, titleAr: lesson.titleAr,
          minutes: lesson.minutes, href: `/app/lesson/${lesson.id}`,
        });
      }
      const conversation = conversationForDay(key, [level])[0];
      tasks.push({
        type: "conversation", titleEn: conversation.situationEn, titleAr: conversation.situationAr,
        minutes: conversation.minutes, href: `/app/speak/${conversation.id}`,
      });
      tasks.push({
        type: "review", titleEn: "Retrieval practice & spaced review", titleAr: "استرجاع نشط ومراجعة متباعدة",
        minutes: 6, href: "/app/practice",
      });
      if (isMilestone) {
        tasks.push({
          type: "milestone", titleEn: `${level} level checkpoint`, titleAr: `اختبار تحديد مستوى ${level}`,
          minutes: 10, href: "/app/practice",
        });
      }
      schedule.push({
        day, level, dateKey: key,
        focusEn: focusCopy[level][0], focusAr: focusCopy[level][1],
        tasks, minutes: tasks.reduce((n, t) => n + t.minutes, 0), isMilestone,
      });
    }
  }
  return schedule;
}

export function currentDayIndex(startDate: string, today = new Date(), totalDays = TOTAL_PLAN_DAYS): number {
  const elapsed = daysBetween(startDate, dayKey(today));
  return Math.min(totalDays, Math.max(1, elapsed + 1));
}

export function summarisePlan(
  schedule: DayPlan[],
  startDate: string,
  dailyMinutes: number,
  pace: string,
  completedLessonIds: Set<number>,
  completedConversationDays: number,
  today = new Date(),
): PlanSummary {
  const currentDay = currentDayIndex(startDate, today, schedule.length);
  const todayPlan = schedule.find((d) => d.day === currentDay) ?? schedule[schedule.length - 1];
  const lessonDaysDone = schedule.filter((d) => d.day < currentDay && d.tasks.some((t) => t.type === "lesson" && t.lessonId && completedLessonIds.has(t.lessonId))).length;
  const lessonDaysTotal = schedule.filter((d) => d.tasks.some((t) => t.type === "lesson")).length || 1;
  // Progress blends finished lessons with conversation days, the two daily drivers.
  const lessonShare = lessonDaysDone / lessonDaysTotal;
  const conversationShare = Math.min(1, completedConversationDays / Math.max(1, currentDay));
  const percent = Math.round(((lessonShare * 0.7) + (conversationShare * 0.3)) * 100);
  const levelProgress = LEVEL_ORDER.map((level) => {
    const days = schedule.filter((d) => d.level === level);
    const levelLessons = days.flatMap((d) => d.tasks.filter((t) => t.type === "lesson" && t.lessonId));
    const done = levelLessons.filter((t) => completedLessonIds.has(t.lessonId!)).length;
    return {
      level, days: days.length, lessons: levelLessons.length, done,
      percent: levelLessons.length ? Math.round((done / levelLessons.length) * 100) : 0,
    };
  });
  return {
    startDate, totalDays: schedule.length, dailyMinutes, pace, currentDay, today: todayPlan,
    completedDays: Math.round((percent / 100) * schedule.length),
    projectedFinish: dayKey(addDays(new Date(`${startDate}T00:00:00Z`), schedule.length - 1)),
    daysRemaining: Math.max(0, schedule.length - currentDay), onTrack: percent >= Math.round(((currentDay - 1) / schedule.length) * 85),
    levelProgress,
  };
}

/** Pace presets: how many minutes a day buys, used to set realistic daily targets. */
export const PACE_PRESETS = [
  { id: "steady", en: "Steady", ar: "ثابت", minutes: 20, noteEn: "Lesson + conversation + review", noteAr: "درس + محادثة + مراجعة" },
  { id: "balanced", en: "Balanced", ar: "متوازن", minutes: 30, noteEn: "Adds vocabulary and listening", noteAr: "يضيف المفردات والاستماع" },
  { id: "intensive", en: "Intensive", ar: "مكثّف", minutes: 45, noteEn: "Two conversations and deep review", noteAr: "محادثة مزدوجة ومراجعة عميقة" },
] as const;
