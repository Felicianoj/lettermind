export function StatsBar({ stats }) {
  const item = (label, value) => (
    <div className="flex items-center gap-2">
      <span className="text-slate-400 text-sm">{label}:</span>
      <span className="font-semibold text-slate-100">{value}</span>
    </div>
  );
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="flex flex-wrap gap-4 justify-between">
        {item("Wins", stats.wins)}
        {item("Losses", stats.losses)}
        {item("Streak", stats.streak)}
        {item("Best", stats.bestStreak)}
      </div>
    </div>
  );
}
