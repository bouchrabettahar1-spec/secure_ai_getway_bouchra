import { PERIODS } from '../constants.js';

export default function PeriodSelector({ value, onChange, options = PERIODS }) {
  return (
    <div
      className="flex items-center bg-[#e5ebf3] p-1 rounded-xl shadow-silk-inset text-xs font-semibold"
      role="group"
      aria-label="Période"
    >
      {options.map((p) => (
        <button
          key={p}
          type="button"
          aria-pressed={value === p}
          onClick={() => onChange(p)}
          className={
            value === p
              ? 'px-3 py-1.5 rounded-lg bg-[#f4f7fb] text-brand-700 shadow-silk-sm font-bold'
              : 'px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 transition'
          }
        >
          {p} jours
        </button>
      ))}
    </div>
  );
}
