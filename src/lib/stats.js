const KEY = "lettermind_stats_v1";
export function loadStats() {
  try {
    return (
      JSON.parse(localStorage.getItem(KEY)) || {
        wins: 0,
        losses: 0,
        streak: 0,
        bestStreak: 0,
      }
    );
  } catch {
    return { wins: 0, losses: 0, streak: 0, bestStreak: 0 };
  }
}
export function saveStats(stats) {
  localStorage.setItem(KEY, JSON.stringify(stats));
}
export function applyResult(stats, status) {
  if (status === "win") {
    const streak = stats.streak + 1;
    return {
      ...stats,
      wins: stats.wins + 1,
      streak,
      bestStreak: Math.max(stats.bestStreak, streak),
    };
  }
  if (status === "lose") {
    return { ...stats, losses: stats.losses + 1, streak: 0 };
  }
  return stats;
}
