import { Section } from '../../../components/common/PageSection';
import { Link } from 'react-router-dom';
import { fmtDateTime, fmtTime } from '../lib/format.js';
import { ErrorState, SkeletonBar } from './States.jsx';
import { eventIcon } from '../lib/eventIcon.js';
import StatusBadge from './StatusBadge.jsx';

const COLS = 4;

/** The <table> itself (shared by the compact card and the full logs view). */
export function AuditRows({ events, loading, error, onRetry, emptyMessage, showDate = false, skeletonRows = 4 }) {
  const state = (content) => (
    <tr>
      <td colSpan={COLS} className="py-6 px-5">
        {content}
      </td>
    </tr>
  );
  let body;
  if (loading) {
    body = Array.from({ length: skeletonRows }, (_, i) => (
      <tr key={i} className={i === skeletonRows - 1 ? '' : 'border-b border-slate-200/60'} aria-busy="true">
        <td className="py-3.5 px-5"><SkeletonBar className="h-3 w-16" /></td>
        <td className="py-3.5 px-5"><SkeletonBar className="h-3 w-44" /></td>
        <td className="py-3.5 px-5"><SkeletonBar className="h-3 w-52" /></td>
        <td className="py-3.5 px-5"><SkeletonBar className="h-5 w-20 ml-auto" /></td>
      </tr>
    ));
  } else if (error) {
    body = state(<ErrorState message="Impossible de charger les événements d'audit." onRetry={onRetry} />);
  } else if (!events?.length) {
    body = state(
      <p className="text-center text-xs font-semibold text-slate-500">
        {emptyMessage ?? "Aucun événement d'audit pour cette période"}
      </p>,
    );
  } else {
    body = events.map((e, i) => (
      <tr
        key={e.id}
        className={`hover:bg-[#ebf0f7] transition ${i < events.length - 1 ? 'border-b border-slate-200/60' : ''} ${
          i === 0 ? 'bg-[#f4f7fb]/60' : ''
        }`}
      >
        <td className="py-3.5 px-5 font-mono text-[11px] font-semibold text-slate-600">
          {showDate ? fmtDateTime(e.timestamp) : fmtTime(e.timestamp)}
        </td>
        <td className="py-3.5 px-5 font-semibold text-slate-800">{e.type}</td>
        <td className="py-3.5 px-5 text-slate-600">{e.action}</td>
        <td className="py-3.5 px-5 text-right">
          <StatusBadge status={e.status} icon={eventIcon(e)} />
        </td>
      </tr>
    ));
  }

  return (
    <div className="overflow-x-auto w-full">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="text-[10px] uppercase font-bold text-slate-500 tracking-wider bg-[#edf2f8]/70 border-b border-slate-200/80">
            <th className="py-3 px-5">Horodatage</th>
            <th className="py-3 px-5">Type d'événement</th>
            <th className="py-3 px-5">Action effectuée</th>
            <th className="py-3 px-5 text-right">Résultat / Statut</th>
          </tr>
        </thead>
        <tbody className="divide-y-0 text-slate-700">{body}</tbody>
      </table>
    </div>
  );
}

/** "Événements d'audit récents" : section de la vue d'ensemble. */
export default function AuditTable({ events, loading, error, onRetry, viewAllTo }) {
  const n = events?.length ?? 0;
  return (
    <Section
      id="evenements"
      title="Événements d'audit récents"
      description="Dernières interventions automatisées de la passerelle"
    >
      <AuditRows events={events} loading={loading} error={error} onRetry={onRetry} />
      <div className="flex items-center justify-between text-xs text-slate-500 border-t border-[#dce3ec] pt-4">
        <span className="text-[11px]">
          {loading || error || n === 0
            ? '\u00A0'
            : n === 1
              ? 'Affichage du dernier événement critique'
              : `Affichage des ${n} derniers événements critiques`}
        </span>
        <Link className="font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 transition cursor-pointer" to={viewAllTo}>
          Voir tous les logs d'audit →
        </Link>
      </div>
    </Section>
  );
}
