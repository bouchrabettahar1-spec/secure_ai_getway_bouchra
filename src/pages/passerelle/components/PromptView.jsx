import EntityToggle from './EntityToggle.jsx';
import { entities, promptSegments, reviewPanel as t } from '../data/mock.js';

const byId = Object.fromEntries(entities.map((e) => [e.id, e]));

const BOX =
  'p-3 rounded-lg bg-[#edf2f8] border border-[#dce3ec] font-mono text-[11px] leading-relaxed text-slate-800';
const MARK_TONES = {
  amber: 'bg-amber-100/90 text-amber-800 font-semibold px-1 py-0.5 rounded border border-amber-300 cursor-pointer',
  brand: 'bg-brand-50 text-brand-700 font-semibold px-1 py-0.5 rounded border border-brand-200 cursor-pointer',
};
const TOKEN_PILL =
  'text-[10px] font-mono font-bold bg-[#edf2f8] text-slate-600 px-2 py-0.5 rounded-full border border-slate-300';

export function PromptHeader({ title, tokens }) {
  return (
    <div className="mb-2 flex items-center justify-between gap-2">
      <h4 className="text-xs font-bold text-slate-800">{title}</h4>
      {tokens && <span className={TOKEN_PILL}>{tokens}</span>}
    </div>
  );
}

// Prompt tel qu'il a été saisi, avec les entités détectées surlignées (un clic bascule sensible / non sensible).
export function OriginalPrompt({ onToggleEntity }) {
  return (
    <div>
      <PromptHeader title={t.originalTitle} tokens={t.originalTokens} />
      <div className={BOX}>
        {promptSegments.map((seg, i) => {
          if (seg.type === 'br') return <br key={i} />;
          if (seg.type === 'text') return seg.value;
          const ent = byId[seg.id];
          return (
            <mark
              className={MARK_TONES[ent.tone]}
              key={i}
              onClick={ent.classifiable ? () => onToggleEntity(ent.id) : undefined}
              title="Cliquez pour basculer sensible / non sensible"
            >
              {ent.value}
            </mark>
          );
        })}
      </div>
    </div>
  );
}

// Prompt tel qu'il partira vers le LLM : réagit aux bascules de la classification.
export function ProtectedPrompt({ sensitivity }) {
  return (
    <div>
      <PromptHeader title={t.protectedTitle} tokens={t.protectedTokens} />
      <div className={BOX}>
        {promptSegments.map((seg, i) => {
          if (seg.type === 'br') return <br key={i} />;
          if (seg.type === 'text') return seg.value;
          const ent = byId[seg.id];
          return sensitivity[ent.id] ? (
            <span className="text-brand-700 font-semibold" key={i}>
              {ent.placeholder}
            </span>
          ) : (
            ent.value
          );
        })}
      </div>
      <p className="mt-2 text-[10px] font-medium text-slate-500">
        {t.vaultLabel} <strong className="text-slate-700">{t.vaultVersion}</strong> · {t.compliance}
      </p>
    </div>
  );
}

export function EntityList({ sensitivity, onToggleEntity }) {
  return (
    <div>
      <PromptHeader title={t.classificationTitle} />
      <p className="mb-2 text-[11px] text-slate-500">{t.classificationHelp}</p>
      <div className="space-y-1.5">
        {entities
          .filter((e) => e.classifiable)
          .map((ent) => (
            <div
              className="flex items-center justify-between gap-2 rounded-lg border border-[#dce3ec] bg-[#edf2f8] p-1.5 text-[11px]"
              key={ent.id}
            >
              <span className={`truncate ${sensitivity[ent.id] ? 'font-semibold text-slate-800' : 'font-medium text-slate-600'}`}>
                {ent.value}
              </span>
              <EntityToggle sensitive={sensitivity[ent.id]} onToggle={() => onToggleEntity(ent.id)} />
            </div>
          ))}
      </div>
    </div>
  );
}
