import { llmResponse as r } from '../../data/mock.js';

const CARD = 'p-3 bg-white/70 rounded-xl border border-[#dce3ec]';

export default function Step5() {
  return (
    <div className="silk-card rounded-2xl p-5 space-y-4 scroll-mt-24 transition-all duration-300" id="step-response">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
        <div className="flex items-center gap-2.5">
          <div>
            <h4 className="text-sm font-bold text-slate-900">Réponse du LLM (Sécurisée)</h4>
            <p className="text-[11px] text-slate-500 font-medium">{r.subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-emerald-700 font-bold flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {r.badge}
          </span>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-[#edf2f8] border border-[#dce3ec] font-sans text-xs leading-relaxed text-slate-800 space-y-3.5 max-h-96 overflow-y-auto">
        {r.sections.map((section) => (
          <div key={section.title} className={CARD}>
            <p className="font-semibold text-slate-900 mb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-500"></span>
              {section.title}
            </p>
            {section.parts && (
              <p className="text-slate-700 leading-normal">
                {section.parts.map((part, i) =>
                  part.mono ? (
                    <span key={i} className={part.mono}>
                      {part.text}
                    </span>
                  ) : (
                    part.text
                  )
                )}
              </p>
            )}
            {section.bullets && (
              <ul className="list-disc list-inside space-y-1 text-slate-700 ml-1">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <div className="pt-3 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200/80">
        <div className="flex items-center gap-3 text-[11px] text-slate-500 font-medium">
          <span className="flex items-center gap-1 font-mono font-bold text-slate-700">{r.tokens}</span>
          <span>•</span>
          <span>{r.retention}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f0f4f9] hover:bg-white text-xs font-bold text-slate-700 border border-[#dce3ec] transition"
            type="button"
          >
            Exporter (PDF/TXT)
          </button>
          <button
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-silk-accent transition active:scale-[0.98]"
            type="button"
          >
            Copier la réponse
          </button>
        </div>
      </div>
    </div>
  );
}
