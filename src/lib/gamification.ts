import { offline, queueEvent } from "@/lib/offline";
import {
  comboMultiplier,
  computeEarnedBadges,
  currentDayIndexSafe,
  type RioplatenseBadge,
} from "@/lib/gamification-helpers";

export type GamificationState = {
  planXp: number;
  combo: number;
  completedQuests: number[];
  masteredPodcasts: string[];
  podcastScores: Record<string, number>;
  lastQuestDay: string | null;
  updatedAt: string;
};

const META_KEY = "rioplatense:gamification:v1";
const LS_KEY = "lingua:rioplatense:gamification:v1";

const DEFAULT_STATE: GamificationState = {
  planXp: 0,
  combo: 0,
  completedQuests: [],
  masteredPodcasts: [],
  podcastScores: {},
  lastQuestDay: null,
  updatedAt: new Date(0).toISOString(),
};

function normalizeState(raw: unknown): GamificationState {
  if (!raw || typeof raw !== "object") return { ...DEFAULT_STATE };
  const r = raw as Partial<GamificationState>;
  return {
    planXp: typeof r.planXp === "number" && r.planXp >= 0 ? Math.round(r.planXp) : 0,
    combo: typeof r.combo === "number" && r.combo >= 0 ? Math.round(r.combo) : 0,
    completedQuests: Array.isArray(r.completedQuests)
      ? Array.from(new Set(r.completedQuests.filter((n): n is number => typeof n === "number" && n >= 1 && n <= 150))).sort((a, b) => a - b)
      : [],
    masteredPodcasts: Array.isArray(r.masteredPodcasts)
      ? Array.from(new Set(r.masteredPodcasts.filter((s): s is string => typeof s === "string")))
      : [],
    podcastScores: r.podcastScores && typeof r.podcastScores === "object" ? { ...r.podcastScores } : {},
    lastQuestDay: typeof r.lastQuestDay === "string" ? r.lastQuestDay : null,
    updatedAt: typeof r.updatedAt === "string" ? r.updatedAt : new Date().toISOString(),
  };
}

export async function loadGamificationState(): Promise<GamificationState> {
  if (typeof window !== "undefined") {
    try {
      const fromMeta = await offline.get<{ id: string; value: GamificationState }>("meta", META_KEY);
      if (fromMeta?.value) return normalizeState(fromMeta.value);
    } catch {
      // Fallback to localStorage below
    }
    try {
      const raw = window.localStorage.getItem(LS_KEY);
      if (raw) return normalizeState(JSON.parse(raw));
    } catch {
      // Ignore storage parse failure
    }
  }
  return { ...DEFAULT_STATE };
}

export async function saveGamificationState(state: GamificationState): Promise<GamificationState> {
  const clean = normalizeState({ ...state, updatedAt: new Date().toISOString() });
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(LS_KEY, JSON.stringify(clean));
    } catch {
      // Ignore quota issue
    }
    try {
      await offline.put("meta", { id: META_KEY, value: clean });
    } catch {
      // Ignore IndexedDB transient failure
    }
  }
  return clean;
}

export async function recordRioplatenseQuestCompletion(params: {
  day: number;
  baseXp: number;
  maxDayReached: number;
}): Promise<{ state: GamificationState; gainedXp: number; newlyUnlocked: RioplatenseBadge[] }> {
  const prev = await loadGamificationState();
  const alreadyDone = prev.completedQuests.includes(params.day);
  const nextCombo = alreadyDone ? prev.combo : prev.combo + 1;
  const mult = comboMultiplier(nextCombo);
  const gainedXp = alreadyDone ? Math.round(params.baseXp * 0.25) : Math.round(params.baseXp * mult);
  const prevBadges = new Set(
    computeEarnedBadges({
      completedQuests: prev.completedQuests,
      masteredPodcasts: prev.masteredPodcasts,
      combo: prev.combo,
      planXp: prev.planXp,
      maxDayReached: params.maxDayReached,
    }).map((b) => b.code),
  );

  const nextState = await saveGamificationState({
    ...prev,
    planXp: prev.planXp + gainedXp,
    combo: nextCombo,
    completedQuests: alreadyDone ? prev.completedQuests : [...prev.completedQuests, params.day],
    lastQuestDay: new Date().toISOString().slice(0, 10),
  });

  const allBadges = computeEarnedBadges({
    completedQuests: nextState.completedQuests,
    masteredPodcasts: nextState.masteredPodcasts,
    combo: nextState.combo,
    planXp: nextState.planXp,
    maxDayReached: Math.max(params.maxDayReached, params.day),
  });
  const newlyUnlocked = allBadges.filter((b) => !prevBadges.has(b.code));

  try {
    await queueEvent("practice_session", `rioplatense-${params.day}`, "create", {
      mode: "rioplatense-quest",
      score: 100,
      xp: gainedXp,
      minutes: 4,
    });
    for (const badge of newlyUnlocked) {
      await queueEvent("achievement", badge.code, "unlock", { code: badge.code });
    }
  } catch {
    // Outbox failure must never block offline completion
  }

  return { state: nextState, gainedXp, newlyUnlocked };
}

export async function recordPodcastMastery(params: {
  episodeId: string;
  score: number;
  xpReward: number;
  maxDayReached?: number;
}): Promise<{ state: GamificationState; gainedXp: number; newlyUnlocked: RioplatenseBadge[] }> {
  const prev = await loadGamificationState();
  const passed = params.score >= 75;
  const alreadyMastered = prev.masteredPodcasts.includes(params.episodeId);
  const prevBadges = new Set(
    computeEarnedBadges({
      completedQuests: prev.completedQuests,
      masteredPodcasts: prev.masteredPodcasts,
      combo: prev.combo,
      planXp: prev.planXp,
      maxDayReached: params.maxDayReached ?? 1,
    }).map((b) => b.code),
  );

  const gainedXp = passed ? (alreadyMastered ? Math.round(params.xpReward * 0.3) : params.xpReward) : 15;
  const nextCombo = passed && !alreadyMastered ? prev.combo + 1 : prev.combo;
  const nextMastered =
    passed && !alreadyMastered ? [...prev.masteredPodcasts, params.episodeId] : prev.masteredPodcasts;

  const nextState = await saveGamificationState({
    ...prev,
    planXp: prev.planXp + gainedXp,
    combo: nextCombo,
    masteredPodcasts: nextMastered,
    podcastScores: {
      ...prev.podcastScores,
      [params.episodeId]: Math.max(prev.podcastScores[params.episodeId] ?? 0, Math.round(params.score)),
    },
  });

  const allBadges = computeEarnedBadges({
    completedQuests: nextState.completedQuests,
    masteredPodcasts: nextState.masteredPodcasts,
    combo: nextState.combo,
    planXp: nextState.planXp,
    maxDayReached: params.maxDayReached ?? 1,
  });
  const newlyUnlocked = allBadges.filter((b) => !prevBadges.has(b.code));

  try {
    await queueEvent("practice_session", `podcast-${params.episodeId}`, "create", {
      mode: "interactive-podcast",
      score: Math.round(params.score),
      xp: gainedXp,
      minutes: 8,
    });
    for (const badge of newlyUnlocked) {
      await queueEvent("achievement", badge.code, "unlock", { code: badge.code });
    }
  } catch {
    // Outbox failure must never block offline completion
  }

  return { state: nextState, gainedXp, newlyUnlocked };
}

export { currentDayIndexSafe };
