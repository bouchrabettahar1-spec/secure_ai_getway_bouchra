import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEvents } from '../../../api/audit.js';
import useAsync from '../hooks/useAsync.js';
import { AuditRows } from './AuditTable.jsx';
import { STATUS } from './StatusBadge.jsx';

const PAGE_SIZE = 10;
// Inset input style (same tokens as the design's sunken wells).
const inputCls =
  'bg-[#e5ebf3] shadow-silk-inset border border-white/60 rounded-xl text-xs font-semibold text-slate-700 placeholder-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30';
const pagerBtn =
  'silk-button-soft px-3 py-1.5 rounded-xl text-[11px] font-bold text-slate-700 hover:text-brand-600 flex items-center gap-1 shadow-silk-sm border border-white/80 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:text-slate-700';

/**
 * Full logs view: same card layout as the overview table, plus filters,
 * text search and pagination. `onEventsChange` lets the page export what is shown.
 */
export default function AuditLogsView({ period, backTo, onEventsChange }) {
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const searchRef = useRef('');

  // debounce the text search (and go back to page 1 in the same update)
  useEffect(() => {
    const t = setTimeout(() => {
      if (searchInput === searchRef.current) return;
      searchRef.current = searchInput;
      setSearch(searchInput);
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  // period changed (from the page header) -> back to page 1
  useEffect(() => {
    setPage(1);
  }, [period]);

  const { data, loading, error, reload } = useAsync(
    () => getEvents({ period, status, type, search, pageSize: PAGE_SIZE }, page),
    [period, status, type, search, page],
  );

  useEffect(() => {
    onEventsChange?.(data?.events ?? null);
  }, [data, onEventsChange]);

  const total = data?.total ?? 0;
  const pageSize = data?.pageSize ?? PAGE_SIZE;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const types = data?.types ?? [...new Set((data?.events ?? []).map((e) => e.type))];
  const filtered = Boolean(status || type || search);

  const reset = () => {
    setStatus('');
    setType('');
    setSearchInput('');
    setSearch('');
    searchRef.current = '';
    setPage(1);
  };

  return (
    <section className="w-full flex flex-col space-y-4">
      <div className="silk-card rounded-2xl overflow-hidden p-1 shadow-silk-sm">
        <div className="px-5 py-3.5 bg-[#edf2f8] border-b border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base text-brand-600">list_alt</span>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Tous les logs d'audit</h3>
          </div>
          <Link className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 transition cursor-pointer" to={backTo}>
            ← Retour à la vue d'ensemble
          </Link>
        </div>

        {/* Filters */}
        <div className="px-5 py-3 bg-[#f0f4f9] border-b border-slate-200/80 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <span className="material-symbols-outlined text-base text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              search
            </span>
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Rechercher un type ou une action…"
              aria-label="Rechercher dans les logs"
              className={`${inputCls} w-full pl-9 pr-3 py-2`}
            />
          </div>
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            aria-label="Filtrer par statut"
            className={`${inputCls} pl-3 pr-8 py-2`}
          >
            <option value="">Tous les statuts</option>
            {Object.entries(STATUS).map(([key, s]) => (
              <option key={key} value={key}>
                {s.label}
              </option>
            ))}
          </select>
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setPage(1);
            }}
            aria-label="Filtrer par type d'événement"
            className={`${inputCls} pl-3 pr-8 py-2 max-w-[260px]`}
          >
            <option value="">Tous les types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {filtered && (
            <button
              type="button"
              onClick={reset}
              className="text-[11px] font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 transition cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">filter_alt_off</span>
              Réinitialiser
            </button>
          )}
        </div>

        <AuditRows
          events={data?.events}
          loading={loading}
          error={error}
          onRetry={reload}
          showDate
          skeletonRows={PAGE_SIZE}
          emptyMessage={filtered ? 'Aucun événement ne correspond aux filtres' : "Aucun événement d'audit pour cette période"}
        />

        {/* Pagination */}
        <div className="p-3 bg-[#f0f4f9] flex items-center justify-between text-xs text-slate-500 border-t border-slate-200/80 px-5">
          <span className="text-[11px]">
            {loading || error ? '\u00A0' : total === 0 ? '0 événement' : `${from}–${to} sur ${total} événements`}
          </span>
          <div className="flex items-center gap-3">
            <button type="button" className={pagerBtn} disabled={page <= 1 || loading} onClick={() => setPage((p) => p - 1)}>
              ← Précédent
            </button>
            <span className="text-[11px] font-mono font-semibold text-slate-600">
              Page {page} / {pages}
            </span>
            <button type="button" className={pagerBtn} disabled={page >= pages || loading} onClick={() => setPage((p) => p + 1)}>
              Suivant →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
