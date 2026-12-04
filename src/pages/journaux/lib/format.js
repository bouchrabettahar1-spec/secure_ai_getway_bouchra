// en-US grouping on purpose: the design shows "14,892" / "6,420".
export const fmtInt = (n) => Number(n).toLocaleString('en-US');

/**
 * Integer percents from counts using the largest-remainder method, so they
 * always sum to 100 (matches the design: 43 / 26 / 19 / 12).
 */
export function computePercents(counts) {
  const total = counts.reduce((s, c) => s + c, 0);
  if (total === 0) return counts.map(() => 0);
  const raw = counts.map((c) => (c / total) * 100);
  const floors = raw.map(Math.floor);
  let left = 100 - floors.reduce((s, f) => s + f, 0);
  raw
    .map((v, i) => ({ i, rem: v - Math.floor(v) }))
    .sort((a, b) => b.rem - a.rem)
    .forEach(({ i }) => {
      if (left > 0) {
        floors[i] += 1;
        left -= 1;
      }
    });
  return floors;
}

const pad = (n) => String(n).padStart(2, '0');

/** "2026-11-14T16:42:19" -> "16:42:19" */
export function fmtTime(ts) {
  const d = new Date(ts);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
/** "2026-11-14T16:42:19" -> "14/11 16:42:19" */
export function fmtDateTime(ts) {
  const d = new Date(ts);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${fmtTime(ts)}`;
}

/** "YYYY-MM-DD" -> "Aujourd'hui" | "J-n" */
export function axisLabel(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const now = new Date();
  const a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const b = Date.UTC(y, m - 1, d);
  const diff = Math.round((a - b) / 86400000);
  return diff <= 0 ? "Aujourd'hui" : `J-${diff}`;
}

/** At most 7 evenly spaced tick labels (always includes the last point). */
export function axisTicks(dates, max = 7) {
  const n = dates.length;
  if (n === 0) return [];
  if (n <= max) return dates.map(axisLabel);
  return Array.from({ length: max }, (_, i) => axisLabel(dates[Math.round((i * (n - 1)) / (max - 1))]));
}
