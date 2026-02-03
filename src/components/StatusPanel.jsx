export function StatusPanel({ wrong, maxWrong, status }) {
  const msg =
    status === "win"
      ? "Você ganhou!"
      : status === "lose"
        ? "Você perdeu!"
        : status === "loading"
          ? "Carregando..."
          : "Jogando...";
  return (
    <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-slate-200">
          <span className="text-slate-400">Status:</span>{" "}
          <span className="font-semibold">{msg}</span>
        </div>
        <div className="text-slate-200">
          <span className="text-slate-400">Erros:</span>{" "}
          <span className="font-semibold">
            {wrong}/{maxWrong}
          </span>
        </div>
      </div>
      <div className="mt-3 h-2 w-full rounded-full bg-slate-800">
        <div
          className="h-2 rounded-full bg-green-500 transition-all"
          style={{ width: `${Math.min(100, (wrong / maxWrong) * 100)}%` }}
        />
      </div>
    </div>
  );
}
