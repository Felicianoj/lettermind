export function WordDisplay({ masked }) {
  return (
    <div
      className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-center"
      aria-label="Palavra do jogo"
    >
      <div className="text-3xl sm:text-4xl font-extrabold tracking-widest text-slate-100">
        {masked}
      </div>
      <div className="mt-2 text-xs text-slate-400">
        Digite A-Z no teclado ou clique nas letras abaixo.
      </div>
    </div>
  );
}
