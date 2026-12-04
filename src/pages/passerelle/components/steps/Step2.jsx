import Icon from '../../../../components/common/Icon';
import { PATHS } from '../../../../components/common/icons';
import { protectionEntities } from '../../data/mock.js';
import { EntityList, OriginalPrompt } from '../PromptView.jsx';

export default function Step2({ rulesFile, onRemoveRulesFile, sensitivity, onToggleEntity, onContinue }) {
  return (
    <>
    <div className="silk-card rounded-2xl p-5 scroll-mt-24 transition-all duration-300" id="step-protection">
      <div className="flex items-center gap-3 mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Configurer la protection</h3>
          <p className="text-xs text-slate-500">Choisissez les entités à détecter et les règles de protection à appliquer</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left sub-card: Entités à masquer */}
        <div className="lg:col-span-7 bg-[#f0f4f9] p-4 rounded-xl border border-[#dce3ec]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-800 tracking-wide uppercase">
                Entités à masquer ({protectionEntities.length} actives)
              </span>
            </div>
            <button className="text-[11px] text-brand-600 hover:text-brand-700 font-bold hover:underline" type="button">
              Tout sélectionner
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {protectionEntities.map((label) => (
              <label
                key={label}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-[#f4f7fb] border border-[#dce3ec] cursor-pointer transition"
              >
                <input
                  className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 focus:ring-offset-0"
                  defaultChecked
                  type="checkbox"
                />
                <span className="text-xs font-semibold text-slate-700">{label}</span>
              </label>
            ))}
          </div>

          <button
            className="mt-3 w-full py-2 px-3 rounded-xl border border-dashed border-slate-400/80 bg-[#f4f7fb]/70 hover:bg-white text-xs font-semibold text-brand-600 flex items-center justify-center gap-2 transition"
            type="button"
          >
            + Ajouter une entité personnalisée
          </button>
        </div>

        {/* Right sub-card: Règles personnalisées */}
        <div className="lg:col-span-5 bg-[#f0f4f9] p-4 rounded-xl border border-[#dce3ec] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-800 tracking-wide uppercase">Règles personnalisées</span>
              </div>
            </div>
            {/* Dropzone box */}
            <div className="p-3.5 rounded-xl border-2 border-dashed border-brand-300 bg-white text-center mb-3">
              <p className="text-xs font-bold text-slate-800">Ajouter un fichier Excel</p>
              <p className="text-[11px] text-slate-500">
                pour importer d'encadre les variables (projets, IP, domaines, etc.)
              </p>
            </div>
          </div>

          {/* Attached file chip */}
          {rulesFile && (
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#f4f7fb] border border-[#dce3ec]">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="w-7 h-7 shrink-0 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs border border-emerald-300">
                  {rulesFile.badge}
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 block truncate">{rulesFile.name}</span>
                  <span className="text-[10px] text-slate-500 font-medium">{rulesFile.meta}</span>
                </div>
              </div>
              <button
                aria-label={`Retirer ${rulesFile.name}`}
                className="shrink-0 text-slate-400 hover:text-rose-500 p-1 transition"
                onClick={onRemoveRulesFile}
                type="button"
              >
                <Icon d={PATHS.x} className="w-4 h-4" strokeWidth="2" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>

    <div className="silk-card rounded-2xl p-5 scroll-mt-24" id="step-detection">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-slate-900">Entités détectées</h3>
        <p className="text-xs text-slate-500">Vérifiez ce que la passerelle a repéré dans votre prompt.</p>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <OriginalPrompt onToggleEntity={onToggleEntity} />
        <EntityList onToggleEntity={onToggleEntity} sensitivity={sensitivity} />
      </div>
      <div className="mt-4 flex justify-end">
        <button
          className="rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-silk-accent transition active:scale-[0.98]"
          onClick={onContinue}
          type="button"
        >
          Appliquer le masquage
        </button>
      </div>
    </div>
    </>
  );
}
