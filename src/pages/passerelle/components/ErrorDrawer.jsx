import Icon from '../../../components/common/Icon';
import { PATHS } from '../../../components/common/icons';
import { errorDrawer as t } from '../data/mock.js';

// Slide-over. Closes via the X button, the footer "Fermer" button, or a click on the backdrop
// (the prototype has no Escape handler, so none is added here).
export default function ErrorDrawer({ open, onClose }) {
  return (
    <div className={`fixed inset-0 z-50 overflow-hidden transition-all duration-300${open ? '' : ' hidden'}`}>
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity" onClick={onClose}></div>
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-slate-300 shadow-2xl flex flex-col justify-between overflow-hidden relative z-10">
          <div className="px-6 py-4 border-b border-slate-200 bg-[#f8fafc] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold shadow-sm">
                <Icon d={PATHS.warning} className="w-4 h-4" strokeWidth="2" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">{t.title}</h3>
                <p className="text-[11px] text-slate-500">{t.subtitle}</p>
              </div>
            </div>
            <button
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition"
              onClick={onClose}
              type="button"
            >
              <Icon d={PATHS.x} className="w-5 h-5" strokeWidth="2" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-[#f8fafc] border border-slate-300 shadow-sm">
                <span className="text-[10px] text-slate-500 font-medium block uppercase tracking-wider">Status Code</span>
                <span className="text-sm font-mono font-extrabold text-rose-700">{t.statusCode}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#f8fafc] border border-slate-300 shadow-sm">
                <span className="text-[10px] text-slate-500 font-medium block uppercase tracking-wider">Étape en échec</span>
                <span className="text-xs font-bold text-slate-800 truncate block mt-0.5">{t.failedStep}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#f8fafc] border border-slate-300 shadow-sm space-y-1.5">
              <span className="text-[10px] font-bold text-slate-600 block uppercase tracking-wider">{t.replayTitle}</span>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span className="text-xs font-bold text-slate-800">{t.replayValue}</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-normal">{t.replayText}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-50/80 border border-rose-200 shadow-sm space-y-1.5">
              <span className="text-[10px] font-bold text-rose-800 block uppercase tracking-wider">Cause probable</span>
              <p className="text-xs text-rose-900 leading-relaxed">
                Détection d'un token d'API à haute entropie (
                <span className="font-mono font-bold">{t.causeToken}</span>) non filtré par le dictionnaire standard dans le
                fichier joint <span className="font-mono font-semibold">{t.causeFile}</span>.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#edf2f8] border border-slate-300 shadow-sm space-y-2">
              <span className="text-[10px] font-bold text-slate-700 block uppercase tracking-wider">Actions recommandées</span>
              <ul className="space-y-1.5 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-brand-600 font-bold">1.</span>
                  <span>
                    Activer l'entité personnalisée <strong className="text-slate-900">'Clés API'</strong> dans les règles de
                    protection.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-600 font-bold">2.</span>
                  <span>
                    Relancer l'analyse du document{' '}
                    <span className="font-mono font-semibold text-slate-800">valeurs_sensibles.xlsx</span>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-600 font-bold">3.</span>
                  <span>
                    Forcer l'obfuscation locale via le <strong className="text-slate-900">Token Vault v3.8</strong>.
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Logs Techniques JSON</span>
                <button className="text-[10px] font-bold text-brand-600 hover:text-brand-800" type="button">
                  Copier JSON
                </button>
              </div>
              <pre className="p-3 rounded-xl bg-slate-900 text-emerald-400 font-mono text-[10px] overflow-x-auto leading-relaxed border border-slate-700 shadow-silk-inset">
                {JSON.stringify(t.json, null, 2)}
              </pre>
            </div>
          </div>

          <div className="p-4 border-t border-slate-200 bg-[#f8fafc] flex items-center justify-between gap-3">
            <button
              className="flex-1 py-2 px-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-300 shadow-sm transition"
              onClick={onClose}
              type="button"
            >
              Fermer
            </button>
            <button
              className="flex-1 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-silk-accent transition"
              type="button"
            >
              Appliquer masquage strict
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
