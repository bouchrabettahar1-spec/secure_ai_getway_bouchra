import Icon from '../../../../components/common/Icon';
import { PATHS } from '../../../../components/common/icons';
import { dlpError as e, maskedTags, maskedTagsMore, previewModelLabel } from '../../data/mock.js';

const BADGE_TONES = {
  emerald: 'bg-emerald-100 text-emerald-700 border-emerald-300',
  brand: 'bg-brand-100 text-brand-700 border-brand-300',
};

const TAG =
  'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80';

export default function Step4({ files, onRemoveFile, onOpenDrawer }) {
  return (
    <>
      {/* Transmission bloquée */}
      <div
        className="silk-card rounded-2xl border-l-4 border-l-rose-500 p-5 scroll-mt-24 transition-all duration-300 relative overflow-hidden"
        id="inline-error-card"
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0 flex-1">
            <div className="min-w-0 space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">{e.title}</h4>
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold bg-rose-100 text-rose-800 border border-rose-200">
                  {e.code}
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                  {e.severity}
                </span>
                <span className="text-[11px] text-slate-500 font-medium ml-1">{e.time}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Un secret potentiel ou une clé d'API a été détecté dans le payload (
                <strong className="text-slate-800">{e.ruleName}</strong>). L'envoi automatique vers le modèle LLM a été
                interrompu par précaution pour éviter toute exfiltration de données non conformes.
              </p>
              <div className="flex flex-wrap items-center gap-3 p-2.5 rounded-xl bg-[#edf2f8] border border-[#dce3ec] font-mono text-[11px] text-slate-600">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                  <span className="font-semibold text-slate-800">{e.errCode}</span>
                </div>
                <span className="text-slate-400">•</span>
                <span className="text-slate-600">
                  Fichier concerné : <strong className="text-slate-800">{e.fileName}</strong>
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-600">
                  Règle active : <span className="font-bold text-rose-700">{e.activeRule}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            <span className="text-[11px] text-slate-500 font-medium">{e.footerStatus}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-300 transition flex items-center gap-1.5"
              onClick={onOpenDrawer}
              type="button"
            >
              <span>Détails techniques</span>
            </button>
            <button
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-300 transition"
              type="button"
            >
              Ajuster les règles &amp; entités
            </button>
            <button
              className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition active:scale-[0.98] flex items-center gap-1.5"
              type="button"
            >
              <span>Réessayer avec masquage strict</span>
            </button>
          </div>
        </div>
      </div>

      {/* Aperçu de la requête & Envoi au LLM */}
      <div className="silk-card rounded-2xl p-5 space-y-4 scroll-mt-24 transition-all duration-300" id="step-preview">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
          <div className="flex items-center gap-2.5">
            <div>
              <h4 className="text-sm font-bold text-slate-900 tracking-tight">Aperçu de la requête</h4>
              <p className="text-[11px] text-slate-500">Vérification des variables sensibles avant routage sécurisé</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 border border-brand-200">
              {previewModelLabel}
            </span>
            <button
              className="text-xs px-3 py-1 rounded-lg bg-[#f0f4f9] hover:bg-white text-slate-700 font-semibold border border-[#dce3ec] transition flex items-center gap-1.5"
              type="button"
            >
              Modifier
            </button>
          </div>
        </div>

        {/* Masked entities tags */}
        <div>
          <span className="text-xs font-bold text-slate-600 block mb-2">Entités à masquer :</span>
          <div className="flex flex-wrap items-center gap-2">
            {maskedTags.map((tag) => (
              <span key={tag.label} className={TAG}>
                {tag.label}
              </span>
            ))}
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-slate-200 text-slate-700 border border-[#dce3ec]">
              {maskedTagsMore}
            </span>
          </div>
        </div>

        {/* Attached files list */}
        <div className="pt-1">
          <span className="text-xs font-bold text-slate-600 block mb-2">Fichiers joints :</span>
          <div className="flex flex-wrap items-center gap-3">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#f0f4f9] border border-[#dce3ec]"
              >
                <span
                  className={`w-6 h-6 rounded-md ${BADGE_TONES[file.tone]} flex items-center justify-center font-bold text-[10px] border`}
                >
                  {file.badge}
                </span>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-800">{file.name}</p>
                  <p className="text-[10px] text-slate-500 font-medium">{file.attachedMeta}</p>
                </div>
                <button
                  aria-label={`Retirer ${file.name}`}
                  className="ml-1 text-slate-400 hover:text-rose-500 transition"
                  onClick={() => onRemoveFile(file.id)}
                  type="button"
                >
                  <Icon d={PATHS.x} className="w-3.5 h-3.5" strokeWidth="2" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
