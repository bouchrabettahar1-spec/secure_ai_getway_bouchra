import { useState } from 'react';
import Icon from '../../../../components/common/Icon';
import { PATHS } from '../../../../components/common/icons';
import FileUpload from '../FileUpload.jsx';
import { llms } from '../../data/mock.js';

const ICONS = {
  chatgpt: <Icon d={PATHS.openai} className="w-4 h-4" fill="currentColor" />,
  claude: <Icon d={PATHS.star} className="w-4 h-4" fill="currentColor" />,
  gemini: <Icon d={PATHS.sparkles} className="w-4 h-4" strokeWidth="2" />,
  custom: <Icon d={PATHS.link} className="w-4 h-4" strokeWidth="2" />,
};

// Étape « Saisie » : on choisit le modèle cible, puis on écrit le prompt à protéger.
export default function Step1({ prompt, onPromptChange, files, onRemoveFile, onAnalyzePrompt }) {
  const count = files.length;
  const [modelId, setModelId] = useState(llms.find((l) => l.active)?.id ?? llms[0].id);
  const model = llms.find((l) => l.id === modelId);
  return (
    <>
      <div className="silk-card rounded-2xl px-5 py-4 scroll-mt-24" id="step-llm">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h3 className="text-sm font-bold text-slate-900">Modèle cible</h3>
          <span className="truncate text-xs font-medium text-slate-500">{model.vendor}</span>
        </div>
        <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#dce3ec] bg-[#edf2f8] p-1 lg:grid-cols-4" role="radiogroup" aria-label="Modèle cible">
          {llms.map((llm) => {
            const selected = llm.id === modelId;
            return (
              <button
                aria-checked={selected}
                className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition ${
                  selected ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
                key={llm.id}
                onClick={() => setModelId(llm.id)}
                role="radio"
                type="button"
              >
                {ICONS[llm.id]}
                <span className="whitespace-nowrap">{llm.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="silk-card rounded-2xl p-5 scroll-mt-24" id="step-prompt">
        <div className="mb-3">
          <h3 className="text-sm font-bold text-slate-900">Votre prompt</h3>
          <p className="text-xs text-slate-500">Saisissez ou collez la requête : elle sera analysée avant tout envoi.</p>
        </div>
        <textarea
          className="h-40 w-full resize-y rounded-xl border border-[#dce3ec] bg-[#edf2f8] p-3 font-mono text-[12px] leading-relaxed text-slate-800 outline-none focus:border-brand-500"
          onChange={(e) => onPromptChange(e.target.value)}
          value={prompt}
        />
        <div className="mt-3">
          <span className="font-jetbrains text-[11px] text-slate-500">{prompt.length} caractères</span>
        </div>
      </div>

      <div className="silk-card rounded-2xl p-5 scroll-mt-24" id="step-files">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Fichiers &amp; documents</h3>
            <p className="text-xs text-slate-500">
              Joignez vos documents d'entreprise à anonymiser et analyser en toute sécurité
            </p>
          </div>
          <span className="flex items-center gap-1.5 rounded-lg border border-brand-200/80 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {count} {count > 1 ? 'fichiers chargés' : 'fichier chargé'}
          </span>
        </div>
        <FileUpload files={files} onRemoveFile={onRemoveFile} />
      </div>

      <div className="flex justify-end">
        <button className="rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-silk-accent transition active:scale-[0.98]" onClick={onAnalyzePrompt} type="button">
          Analyser le prompt
        </button>
      </div>
    </>
  );
}
