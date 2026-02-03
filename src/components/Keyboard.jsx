const LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");
export function Keyboard({ guessed, disabled, onPick }) {
  return (
    <div
      className="mt-6 grid grid-cols-9 gap-2 sm:grid-cols-13"
      role="group"
      aria-label="Teclado do jogo"
    >
      {LETTERS.map((ch) => {
        const isUsed = guessed.has(ch);
        const base =
          "rounded-xl border px-0 py-2 text-sm font-semibold transition";
        const active =
          "border-slate-700 bg-slate-950 text-slate-100 hover:border-green-600 hover:text-green-400";
        const used =
          "border-slate-800 bg-slate-900 text-slate-500 cursor-not-allowed";
        return (
          <button
            key={ch}
            type="button"
            className={`${base} ${isUsed || disabled ? used : active}`}
            disabled={disabled || isUsed}
            aria-pressed={isUsed}
            onClick={() => onPick(ch)}
          >
            {ch}
          </button>
        );
      })}
    </div>
  );
}
