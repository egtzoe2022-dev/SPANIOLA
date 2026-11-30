import { PODCAST_EPISODES } from "@/lib/podcast";
import { RIOPLATENSE_DRILLS, RIOPLATENSE_PHASES, type RioplatensePhaseId } from "@/lib/rioplatense";

export const CEFR_ORDER = ["A0", "A1", "A2", "B1", "B2", "C1", "C2"] as const;

export type LevelUnlockInfo = {
  cefr: string;
  unlocked: boolean;
  completed: boolean;
  doneCount: number;
  totalCount: number;
  remaining: number;
  prerequisite: string | null;
};

export type MinimalLessonProgress = {
  id: number;
  cefr: string;
  published?: boolean;
  completed?: boolean;
};

/**
 * Computes sequential CEFR unlocks: A1 starts unlocked, and each subsequent
 * level requires every published lesson in the preceding level to be completed.
 */
export function computeCefrUnlockMap(
  lessons: MinimalLessonProgress[],
  extraCompletedIds?: Iterable<number>,
): Record<string, LevelUnlockInfo> {
  const extra = new Set(extraCompletedIds ?? []);
  const map: Record<string, LevelUnlockInfo> = {};
  let prevCompleted = true;
  let prevName: string | null = null;

  for (const cefr of CEFR_ORDER) {
    const levelLessons = lessons.filter((l) => l.cefr === cefr && l.published !== false);
    const totalCount = levelLessons.length;
    const doneCount = levelLessons.filter((l) => Boolean(l.completed) || extra.has(l.id)).length;
    const unlocked: boolean = cefr === "A0" || cefr === "A1" ? true : prevCompleted;
    const completed: boolean = totalCount > 0 ? doneCount >= totalCount : unlocked;

    map[cefr] = {
      cefr,
      unlocked,
      completed,
      doneCount,
      totalCount,
      remaining: Math.max(0, totalCount - doneCount),
      prerequisite: unlocked ? null : prevName,
    };

    prevCompleted = unlocked && completed;
    prevName = cefr;
  }

  return map;
}

export type PhaseUnlockInfo = {
  id: RioplatensePhaseId;
  unlocked: boolean;
  completed: boolean;
  doneCount: number;
  requiredCount: number;
  prerequisitePhase: string | null;
};

/**
 * Computes sequential unlocks across the 4 Rioplatense 150-day phases.
 * Each phase requires mastering a full cycle of distinct drills from the previous phase.
 */
export function computeRioplatensePhaseUnlocks(
  completedQuests: number[],
): Record<RioplatensePhaseId, PhaseUnlockInfo> {
  const doneSet = new Set(completedQuests);
  const result = {} as Record<RioplatensePhaseId, PhaseUnlockInfo>;
  let prevCompleted = true;
  let prevTitle: string | null = null;

  for (const phase of RIOPLATENSE_PHASES) {
    const uniqueDrills = RIOPLATENSE_DRILLS.filter((d) => d.phase === phase.id).length;
    const requiredCount = Math.max(1, uniqueDrills);
    let doneCount = 0;
    for (let d = phase.fromDay; d <= phase.toDay; d++) {
      if (doneSet.has(d)) doneCount++;
    }
    const unlocked: boolean = prevCompleted;
    const completed: boolean = doneCount >= requiredCount;

    result[phase.id] = {
      id: phase.id,
      unlocked,
      completed,
      doneCount: Math.min(doneCount, requiredCount),
      requiredCount,
      prerequisitePhase: unlocked ? null : prevTitle,
    };

    prevCompleted = unlocked && completed;
    prevTitle = phase.titleEn;
  }

  return result;
}

export function maxUnlockedRioplatenseDay(completedQuests: number[]): number {
  const unlocks = computeRioplatensePhaseUnlocks(completedQuests);
  let maxDay = 35;
  for (const phase of RIOPLATENSE_PHASES) {
    if (unlocks[phase.id].unlocked) {
      maxDay = Math.max(maxDay, phase.toDay);
    }
  }
  return maxDay;
}

export function getPodcastUnlockState(
  episodeId: string,
  masteredIds: string[],
): { unlocked: boolean; prerequisiteEpisodeId: string | null; prerequisiteNumber: number | null } {
  const idx = PODCAST_EPISODES.findIndex((e) => e.id === episodeId);
  if (idx <= 0) {
    return { unlocked: true, prerequisiteEpisodeId: null, prerequisiteNumber: null };
  }
  const prev = PODCAST_EPISODES[idx - 1];
  const unlocked = masteredIds.includes(prev.id);
  return {
    unlocked,
    prerequisiteEpisodeId: unlocked ? null : prev.id,
    prerequisiteNumber: unlocked ? null : prev.number,
  };
}
