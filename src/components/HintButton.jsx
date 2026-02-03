export function HintButton({ onHint, hintCost, disabled }) {
 return (
 <button
 type="button"
 onClick={onHint}
 disabled={disabled}
 className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 font-semibold text-slate-100"
 >
 Dica {hintCost > 0 ? `(custa ${hintCost})` : "(grátis)"}
 </button>
 );
}
