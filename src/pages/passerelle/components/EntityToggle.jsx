// Sensible / Non sensible selector (a real toggle: click flips the state held in App).
export default function EntityToggle({ sensitive, onToggle }) {
  if (sensitive) {
    return (
      <button
        className="px-2 py-0.5 rounded text-[10px] font-bold bg-white text-slate-700 border border-slate-300 hover:bg-[#eaf0f7] transition flex items-center gap-1 shadow-sm"
        onClick={onToggle}
        type="button"
      >
        <span className="text-brand-600">●</span>
        <span>Sensible</span>
        <span className="text-slate-400 text-[9px]">⇄</span>
      </button>
    );
  }
  return (
    <button
      className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#f0f4f9] text-slate-500 border border-slate-200 hover:bg-white transition flex items-center gap-1 shadow-sm"
      onClick={onToggle}
      type="button"
    >
      <span className="text-slate-400">○</span>
      <span>Non sensible</span>
      <span className="text-slate-400 text-[9px]">⇄</span>
    </button>
  );
}
