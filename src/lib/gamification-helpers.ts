export {
  comboMultiplier,
  computeEarnedBadges,
  type RioplatenseBadge,
} from "@/lib/rioplatense";

export function currentDayIndexSafe(startDate: string | null | undefined, totalDays = 150): number {
  if (!startDate) return 1;
  const start = new Date(`${startDate}T00:00:00Z`).getTime();
  if (!Number.isFinite(start)) return 1;
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const diff = Math.floor((todayUtc - start) / 86400000) + 1;
  return Math.max(1, Math.min(totalDays, diff));
}
