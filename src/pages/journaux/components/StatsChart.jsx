import { useMemo } from 'react';
import { areaPath, smoothPath, toPoints } from '../lib/smoothPath.js';
import { axisTicks } from '../lib/format.js';
import { ErrorState } from './States.jsx';
import { Section } from '../../../components/common/PageSection';

const W = 600;
const H = 140;

// Same box / grid / SVG as the design; paths are now generated from data.
function ChartBox({ children }) {
  return (
    <div className="w-full h-48 relative p-3 flex flex-col justify-end overflow-hidden">
      {children}
    </div>
  );
}

function GridLines() {
  return (
    <div className="absolute inset-0 flex flex-col justify-between p-3 opacity-20 pointer-events-none">
      <div className="border-b border-slate-400 w-full"></div>
      <div className="border-b border-slate-400 w-full"></div>
      <div className="border-b border-slate-400 w-full"></div>
      <div className="border-b border-slate-400 w-full"></div>
    </div>
  );
}

function Body({ series, loading, error, onRetry }) {
  const model = useMemo(() => {
    if (!series || !series.dates?.length) return null;
    const max = Math.max(...series.inspected, ...series.protected, ...series.blocked);
    const mk = (values) => {
      const pts = toPoints(values, { width: W, height: H, top: 10, max });
      const line = smoothPath(pts);
      return { pts, line, area: areaPath(line, pts, H) };
    };
    const inspected = mk(series.inspected);
    const prot = mk(series.protected);
    const blocked = mk(series.blocked);
    // highlighted point = day with the most blocked threats (the red spike;
    // index 4 / x=400 in the design)
    const hi = series.blocked.indexOf(Math.max(...series.blocked));
    return { inspected, prot, blocked, hi, ticks: axisTicks(series.dates) };
  }, [series]);

  if (loading) {
    return (
      <ChartBox>
        <GridLines />
        <div className="relative z-10 flex-1 flex items-end gap-3 pb-2" aria-busy="true" aria-label="Chargement du graphique">
          {[40, 55, 80, 65, 95, 75, 100].map((h, i) => (
            <div key={i} className="flex-1 animate-pulse rounded-lg bg-[#e5ebf3]" style={{ height: `${h * 0.7}%` }} />
          ))}
        </div>
      </ChartBox>
    );
  }
  if (error) {
    return (
      <ChartBox>
        <ErrorState className="relative z-10 flex-1" message="Impossible de charger l'activité." onRetry={onRetry} />
      </ChartBox>
    );
  }
  if (!model) {
    return (
      <ChartBox>
        <div className="relative z-10 flex-1 flex items-center justify-center text-xs font-semibold text-slate-500">
          Aucune donnée d'activité pour cette période
        </div>
      </ChartBox>
    );
  }

  const { inspected, prot, blocked, hi, ticks } = model;
  return (
    <ChartBox>
      <GridLines />
      <svg className="w-full h-full relative z-10" preserveAspectRatio="none" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="streamGrad" x1="0%" x2="0%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3"></stop>
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0"></stop>
          </linearGradient>
          <linearGradient id="safeGrad" x1="0%" x2="0%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.25"></stop>
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.0"></stop>
          </linearGradient>
        </defs>
        {/* Requêtes inspectées */}
        <path d={inspected.area} fill="url(#streamGrad)"></path>
        <path d={inspected.line} fill="none" stroke="#4f46e5" strokeWidth="2.5"></path>
        {/* Protégées / anonymisées */}
        <path d={prot.area} fill="url(#safeGrad)"></path>
        <path d={prot.line} fill="none" stroke="#10b981" strokeWidth="2"></path>
        {/* Menaces bloquées */}
        <path d={blocked.line} fill="none" stroke="#ef4444" strokeWidth="1.8"></path>
        <circle cx={inspected.pts[hi].x} cy={inspected.pts[hi].y} fill="#4f46e5" r="4" stroke="#ffffff" strokeWidth="2"></circle>
        <circle cx={prot.pts[hi].x} cy={prot.pts[hi].y} fill="#10b981" r="3.5" stroke="#ffffff" strokeWidth="2"></circle>
        <circle cx={blocked.pts[hi].x} cy={blocked.pts[hi].y} fill="#ef4444" r="3.5" stroke="#ffffff" strokeWidth="2"></circle>
      </svg>
      {/* Date labels */}
      <div className="flex justify-between text-[10px] text-slate-500 font-mono pt-1">
        {ticks.map((t, i) => (
          <span key={`${t}-${i}`} className={i === ticks.length - 1 ? 'font-bold text-slate-800' : undefined}>
            {t}
          </span>
        ))}
      </div>
    </ChartBox>
  );
}

export default function StatsChart({ series, loading, error, onRetry }) {
  return (
    <Section
      id="activite"
      title="Activité des flux & neutralisation"
      description="Évolution du débit global, des requêtes protégées et des blocages WAF"
      aside={
        <div className="flex flex-col gap-1.5 text-[11px] font-semibold">
          <span className="flex items-center gap-1.5 text-slate-700">
            <span className="w-3 h-1.5 rounded-full bg-brand-600"></span> Requêtes inspectées
          </span>
          <span className="flex items-center gap-1.5 text-emerald-800">
            <span className="w-3 h-1.5 rounded-full bg-emerald-500"></span> Protégées / anonymisées
          </span>
          <span className="flex items-center gap-1.5 text-rose-800">
            <span className="w-3 h-1.5 rounded-full bg-rose-500"></span> Menaces bloquées
          </span>
        </div>
      }
    >
      <Body series={series} loading={loading} error={error} onRetry={onRetry} />
    </Section>
  );
}
