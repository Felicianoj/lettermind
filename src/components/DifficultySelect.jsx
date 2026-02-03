export function DifficultySelect({ value, onChange }) {
 return (
 <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
 <label className="mb-2 block text-sm text-slate-300" htmlFor="difficulty">
 Dificuldade
 </label>
 <select
 id="difficulty"
 value={value}
 onChange={(e) => onChange(e.target.value)}
 className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none"
 >
 <option value="easy">Fácil</option>
 <option value="medium">Médio</option>
 <option value="hard">Difícil</option>
 </select>
 <p className="mt-2 text-xs text-slate-400">
 Fácil: dica grátis • Médio: dica custa 1 • Difícil: dica custa 2
 </p>
 </div>
 );
}
