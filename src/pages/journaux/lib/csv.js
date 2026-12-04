import { axisLabel } from './format.js';
import { computePercents } from './format.js';

const SEP = ';'; // French Excel opens ';' separated files correctly

function cell(v) {
  let s = v == null ? '' : String(v);
  // CSV-injection guard: neutralise formulas
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  if (/[;"\n\r]/.test(s)) s = `"${s.replace(/"/g, '""')}"`;
  return s;
}
const row = (cells) => cells.map(cell).join(SEP);

/** Builds a CSV from the data currently loaded in the page. Counts / types only. */
export function buildAuditCsv({ period, stats, categories, events }) {
  const lines = [];
  lines.push(row(['Journaux & Audits', `${period} jours`]));
  if (stats?.series) {
    const s = stats.series;
    lines.push('', row(['# Activité']));
    lines.push(row(['date', 'jour', 'requetes_inspectees', 'protegees', 'menaces_bloquees']));
    s.dates.forEach((d, i) =>
      lines.push(row([d, axisLabel(d), s.inspected[i], s.protected[i], s.blocked[i]])),
    );
  }
  if (categories?.categories) {
    const cats = categories.categories;
    const pct = computePercents(cats.map((c) => c.count));
    const total = cats.reduce((a, c) => a + c.count, 0);
    lines.push('', row(['# Catégories']));
    lines.push(row(['cle', 'libelle', 'nombre', 'pourcentage']));
    cats.forEach((c, i) => lines.push(row([c.key, c.label, c.count, pct[i]])));
    lines.push(row(['', 'Total', total, '']));
  }
  if (events?.length) {
    lines.push('', row(['# Événements']));
    lines.push(row(['id', 'horodatage', 'type', 'action', 'statut']));
    events.forEach((e) => lines.push(row([e.id, e.timestamp, e.type, e.action, e.status])));
  }
  return lines.join('\r\n');
}

export function downloadFile(filename, content, mime = 'text/csv;charset=utf-8') {
  const blob = new Blob(['\uFEFF', content], { type: mime }); // BOM for Excel
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
