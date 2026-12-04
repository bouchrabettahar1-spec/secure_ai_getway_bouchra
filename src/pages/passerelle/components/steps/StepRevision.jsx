
const ROW = 'flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-[#f0f4f9] border border-[#dce3ec] text-xs';

// Étape « Révision » : récapitulatif et décision avant l'envoi.
export default function StepRevision({ files, sensitiveCount, onApprove, onReject }) {
  const rows = [
    ['Entités sensibles masquées', String(sensitiveCount)],
    ['Fichiers joints', String(files.length)],
    ['Politique appliquée', 'Masquage réversible'],
  ];
  return (
    <div className="silk-card rounded-2xl p-5 space-y-4 scroll-mt-24" id="step-revision">
      <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80">
        <div>
          <h4 className="text-sm font-bold text-slate-900">Révision avant envoi</h4>
          <p className="text-[11px] text-slate-500">
            Dernier contrôle avant la transmission au LLM.
          </p>
        </div>
      </div>
      <ul className="space-y-2">
        {rows.map(([label, value]) => (
          <li className={ROW} key={label}>
            <span className="flex items-center gap-2 font-medium text-slate-600">
              {label}
            </span>
            <span className="font-bold text-slate-900">{value}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-end gap-3 pt-2">
        <button className="rounded-xl border border-slate-300 bg-[#f0f4f9] px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-white" onClick={onReject} type="button">
          Rejeter la transmission
        </button>
        <button className="rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-silk-accent transition active:scale-[0.98]" onClick={onApprove} type="button">
          Approuver avec masquage ajusté
        </button>
      </div>
    </div>
  );
}
