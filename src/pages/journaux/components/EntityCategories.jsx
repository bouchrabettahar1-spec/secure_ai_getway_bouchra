import { computePercents, fmtInt } from '../lib/format.js';
import { ErrorState, SkeletonBar } from './States.jsx';
import { Section } from '../../../components/common/PageSection';

// Full class names so Tailwind can see them.
const COLORS = {
  pii: 'bg-brand-600',
  gps: 'bg-amber-500',
  industrial: 'bg-rose-500',
  api_keys: 'bg-emerald-500',
};
const FALLBACK_COLORS = ['bg-brand-600', 'bg-amber-500', 'bg-rose-500', 'bg-emerald-500'];

function Body({ categories, loading, error, onRetry }) {
  if (loading) {
    return (
      <div className="space-y-3.5 my-auto" aria-busy="true" aria-label="Chargement des catégories">
        {[0, 1, 2, 3].map((i) => (
          <div key={i}>
            <div className="flex justify-between items-center mb-1">
              <SkeletonBar className="h-3 w-44" />
              <SkeletonBar className="h-3 w-16" />
            </div>
            <SkeletonBar className="h-2 w-full" />
          </div>
        ))}
      </div>
    );
  }
  if (error) {
    return <ErrorState className="my-auto" message="Impossible de charger les catégories." onRetry={onRetry} />;
  }
  if (!categories?.length) {
    return (
      <div className="my-auto text-center text-xs font-semibold text-slate-500">
        Aucune entité détectée pour cette période
      </div>
    );
  }
  const percents = computePercents(categories.map((c) => c.count));
  return (
    <div className="space-y-3.5 my-auto">
      {categories.map((c, i) => {
        const color = COLORS[c.key] ?? FALLBACK_COLORS[i % FALLBACK_COLORS.length];
        return (
          <div key={c.key}>
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="font-semibold text-slate-800 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${color}`}></span>
                {c.label}
              </span>
              <span className="text-slate-500 font-mono text-[11px]">
                <b className="text-slate-800">{fmtInt(c.count)}</b> ({percents[i]}%)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden">
              <div className={`h-full ${color} rounded-full`} style={{ width: `${percents[i]}%` }}></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function EntityCategories({ categories, loading, error, onRetry }) {
  const total = categories ? categories.reduce((s, c) => s + c.count, 0) : null;
  return (
    <Section
      id="categories"
      title="Catégories d'entités détectées"
      description="Ventilation des motifs sensibles interceptés"
      aside={
        !loading && !error && total != null ? (
          <span className="text-[11px] text-brand-700 font-bold bg-indigo-50 px-2.5 py-0.5 rounded-full">
            {fmtInt(total)} total
          </span>
        ) : null
      }
    >
      <Body categories={categories} loading={loading} error={error} onRetry={onRetry} />
    </Section>
  );
}
