import { useEffect, useMemo, useState } from "react";
import { DifficultySelect } from "./components/DifficultySelect";
import { HintButton } from "./components/HintButton";
import { Keyboard } from "./components/Keyboard";
import { StatsBar } from "./components/StatsBar";
import { StatusPanel } from "./components/StatusPanel";
import { WordDisplay } from "./components/WordDisplay";
import { useHangmanGame } from "./hooks/useHangmanGame";
import { applyResult, loadStats, saveStats } from "./lib/stats";
const DIFFICULTIES = {
  easy: { label: "Fácil", minLen: 4, maxLen: 6, maxWrong: 8, hintCost: 0 },
  medium: { label: "Médio", minLen: 6, maxLen: 9, maxWrong: 7, hintCost: 1 },
  hard: { label: "Difícil", minLen: 9, maxLen: 14, maxWrong: 6, hintCost: 2 },
};
export default function App() {
  const [diffKey, setDiffKey] = useState("easy");
  const difficulty = useMemo(() => DIFFICULTIES[diffKey], [diffKey]);
  const game = useHangmanGame(difficulty);
  const [stats, setStats] = useState(() => loadStats());
  // teclado físico (A-Z)
  useEffect(() => {
    function onKeyDown(e) {
      const k = e.key?.toLowerCase();
      if (k && /^[a-z]$/.test(k)) game.guessLetter(k);
      // Enter no fim do jogo para recomeçar
      if (k === "enter" && (game.status === "win" || game.status === "lose")) {
        game.startNewGame();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [game]);
  // atualizar stats quando terminar
  useEffect(() => {
    if (game.status !== "win" && game.status !== "lose") return;
    setStats((prev) => {
      const next = applyResult(prev, game.status);
      saveStats(next);
      return next;
    });
  }, [game.status]);
  const disabled = game.status !== "playing";
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
 <div className="mx-auto w-full max-w-none px-4 py-10">
        <header className="mb-6">
          <h1 className="text-3xl font-extrabold tracking-tight">
            Letter<span className="text-green-500">Mind</span>
          </h1>
          <p className="mt-1 text-slate-400">
            React + Vite + Tailwind — palavra muda ao terminar.
          </p>
        </header>
        <div className="grid gap-4 md:grid-cols-[320px_1fr]">
          <DifficultySelect value={diffKey} onChange={setDiffKey} />
          <StatsBar stats={stats} />
        </div>
        <WordDisplay masked={game.masked} />
        <StatusPanel
          wrong={game.wrong}
          maxWrong={game.maxWrong}
          status={game.status}
        />
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <HintButton
            onHint={game.useHint}
            hintCost={game.hintCost}
            disabled={disabled}
          />
          <button
            type="button"
            onClick={game.startNewGame}
            className="rounded-xl bg-green-600 px-4 py-2 font-semibold text-slate-950 transition hover:bg-green-500"
          >
            Jogar de novo
          </button>
        </div>
        <Keyboard
          guessed={game.guessed}
          disabled={disabled}
          onPick={game.guessLetter}
        />
        {(game.status === "win" || game.status === "lose") && (
          <div
            className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-center"
            role="status"
            aria-live="polite"
          >
            <div className="text-lg font-bold">
              {game.status === "win"
                ? "Parabéns! Você venceu."
                : "Fim de jogo! Você perdeu."}
            </div>
            <div className="mt-1 text-slate-300">
              A palavra era:{" "}
              <span className="font-semibold text-green-400">{game.word}</span>
            </div>
            <div className="mt-2 text-sm text-slate-400">
              Pressione{" "}
              <span className="text-slate-200 font-semibold">Enter</span> para
              jogar de novo.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
