import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getCategories, getEvents, getStats } from '../../api/audit.js';
import AuditLogsView from './components/AuditLogsView.jsx';
import AuditTable from './components/AuditTable.jsx';
import EntityCategories from './components/EntityCategories.jsx';
import ExportButton from './components/ExportButton.jsx';
import PeriodSelector from './components/PeriodSelector.jsx';
import StatsChart from './components/StatsChart.jsx';
import useAsync from './hooks/useAsync.js';
import { SectionNav } from '../../components/common/SectionNav';
import { SHEET_CLASS } from '../../components/common/PageSection';
import { buildAuditCsv, downloadFile } from './lib/csv.js';
import { LOGS_ALL_PATH, LOGS_PATH } from './routes.js';

const RECENT_COUNT = 4;
const NAV_SECTIONS = [
  { id: 'activite', label: 'Activité des flux' },
  { id: 'categories', label: "Catégories d'entités" },
  { id: 'evenements', label: 'Événements récents' },
];

export default function JournauxPage() {
  const [period, setPeriod] = useState(30); // design shows "30 jours" active
  // view comes from the URL: /logs -> overview, /logs/all -> full logs
  const { pathname } = useLocation();
  const view = pathname.replace(/\/+$/, '') === LOGS_ALL_PATH ? 'logs' : 'overview';
  const [logsEvents, setLogsEvents] = useState(null);
  const [notice, setNotice] = useState(null);
  const noticeTimer = useRef(null);

  const stats = useAsync(() => getStats(period), [period]);
  const cats = useAsync(() => getCategories(period), [period]);
  const recent = useAsync(() => getEvents({ period, pageSize: RECENT_COUNT }, 1), [period]);

  const showNotice = useCallback((message) => {
    setNotice(message);
    clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 3500);
  }, []);
  useEffect(() => () => clearTimeout(noticeTimer.current), []);

  const exportCsv = () => {
    const events = view === 'logs' ? logsEvents : recent.data?.events;
    if (!stats.data && !cats.data && !events?.length) {
      showNotice('Aucune donnée à exporter pour le moment.');
      return;
    }
    const csv = buildAuditCsv({ period, stats: stats.data, categories: cats.data, events });
    const day = new Date().toISOString().slice(0, 10);
    downloadFile(`journaux-audit_${period}j_${day}.csv`, csv);
  };

  const exportPdf = () => {
    // TODO: PDF export (server-side render or client lib such as jsPDF/pdfmake).
    showNotice("L'export PDF n'est pas encore disponible.");
  };

  const exportDisabled = stats.loading && cats.loading && recent.loading;

  return (
    <div className="page-journaux flex flex-col w-full text-slate-800 font-sans p-6 space-y-6">
      {/* 1. Header */}
      <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 w-full">
        <div />
        {/* Time filters & Export action */}
        <div className="flex flex-wrap items-center gap-3">
          <PeriodSelector value={period} onChange={setPeriod} />
          <ExportButton onExportCsv={exportCsv} onExportPdf={exportPdf} disabled={exportDisabled} />
        </div>
      </header>

      {/* 2. KPI row (empty in the design – kept so the vertical rhythm is identical) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full"></section>

      {view === 'overview' ? (
        <div className="grid grid-cols-1 xl:grid-cols-[190px_minmax(0,1fr)] gap-10 w-full">
          <SectionNav sections={NAV_SECTIONS} />
          <div className={SHEET_CLASS}>
            <StatsChart series={stats.data?.series} loading={stats.loading} error={stats.error} onRetry={stats.reload} />
            <EntityCategories
              categories={cats.data?.categories}
              loading={cats.loading}
              error={cats.error}
              onRetry={cats.reload}
            />
            <AuditTable
              events={recent.data?.events}
              loading={recent.loading}
              error={recent.error}
              onRetry={recent.reload}
              viewAllTo={LOGS_ALL_PATH}
            />
          </div>
        </div>
      ) : (
        <AuditLogsView period={period} backTo={LOGS_PATH} onEventsChange={setLogsEvents} />
      )}

      {notice && (
        <div role="status" className="fixed bottom-6 right-6 z-50 silk-card rounded-xl px-4 py-3 text-xs font-semibold text-slate-700">
          {notice}
        </div>
      )}
    </div>
  );
}
