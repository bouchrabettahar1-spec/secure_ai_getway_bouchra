// status -> existing badge style + icon (classes copied from the design's rows).
export const STATUS = {
  protege: {
    label: 'Protégé',
    icon: 'verified',
    cls: 'bg-emerald-100 text-emerald-800 border-emerald-200/60',
  },
  bloque: {
    label: 'Bloqué',
    icon: 'block',
    cls: 'bg-rose-100 text-rose-800 border-rose-200/60',
  },
  conforme: {
    label: 'Conforme',
    icon: 'check_circle',
    cls: 'bg-blue-100 text-blue-800 border-indigo-200/60',
  },
};

export default function StatusBadge({ status, icon }) {
  const s = STATUS[status] ?? STATUS.conforme;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-bold text-[10px] shadow-silk-sm border ${s.cls}`}
    >
      <span className="material-symbols-outlined text-xs">{icon ?? s.icon}</span>
      {s.label}
    </span>
  );
}
