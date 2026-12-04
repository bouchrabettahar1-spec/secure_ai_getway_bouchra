import { OriginalPrompt, ProtectedPrompt } from '../PromptView.jsx';

const BADGE_TONES = {
  emerald: 'bg-emerald-100 text-emerald-700 border-emerald-300',
  brand: 'bg-brand-100 text-brand-700 border-brand-300',
};

// Étape « Masquage » : le résultat du prompt et des fichiers déposés à l'étape Saisie.
export default function Step3({ files, sensitivity, onToggleEntity, onContinue }) {
  return (
    <>
      <div className="silk-card rounded-2xl p-5 scroll-mt-24" id="step-masking">
        <div className="mb-4">
          <h3 className="text-sm font-bold text-slate-900">Résultat du masquage</h3>
          <p className="text-xs text-slate-500">Comparez le prompt original et la version qui partira vers le LLM.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <OriginalPrompt onToggleEntity={onToggleEntity} />
          <ProtectedPrompt sensitivity={sensitivity} />
        </div>
      </div>

      <div className="silk-card rounded-2xl p-5 scroll-mt-24" id="step-masked-files">
        <div className="mb-4">
          <h3 className="text-sm font-bold text-slate-900">Fichiers masqués</h3>
          <p className="text-xs text-slate-500">Documents joints à la requête et entités protégées dans chacun.</p>
        </div>
        {files.length === 0 ? (
          <p className="text-xs text-slate-500">Aucun fichier joint.</p>
        ) : (
          <ul className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {files.map((file) => (
              <li
                className="flex items-center justify-between gap-3 rounded-xl border border-[#dce3ec] bg-[#f4f7fb] p-2.5"
                key={file.id}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-[11px] font-bold ${BADGE_TONES[file.tone]}`}>
                    {file.badge}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-800">{file.name}</p>
                    <p className="text-[10px] font-medium text-slate-500">{file.attachedMeta}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                  Masqué
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex justify-end">
        <button className="rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-silk-accent transition active:scale-[0.98]" onClick={onContinue} type="button">
          Passer à la révision
        </button>
      </div>
    </>
  );
}
