// Mock data generators. Shapes are identical to the future API responses:
//   stats       -> { period, series: { dates[], inspected[], protected[], blocked[] } }
//   categories  -> [{ key, label, count, percent }]   (+ total)
//   events      -> [{ id, timestamp, type, action, status }]
//                  status: "protege" | "bloque" | "conforme"
//
// SECURITY: only event types, placeholders and counts live here. No original
// sensitive value (name, key, coordinate, ...) is ever generated or displayed.

import { PERIODS } from './constants.js';
export { PERIODS };
export const POINTS = 7; // number of buckets returned by the mock for every period

// Deterministic PRNG so a given period always returns the same data.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pad = (n) => String(n).padStart(2, '0');
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const isoLocal = (d) =>
  `${isoDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

/* ------------------------------ stats ------------------------------ */

// Base shapes (7 buckets) – same silhouette as the design's chart.
const BASE = {
  inspected: [385, 500, 769, 654, 923, 808, 1000],
  protected: [231, 308, 538, 423, 654, 577, 731],
  blocked: [38, 77, 115, 92, 215, 123, 154],
};
const STATS_FACTOR = { 7: 1, 30: 4.3, 90: 13 };

export function makeStats(period) {
  const rnd = mulberry32(period * 7919);
  const jitter = period === 30 ? 0 : 0.18; // 30j keeps the design silhouette exactly
  const k = STATS_FACTOR[period] ?? 1;
  const make = (base) =>
    base.map((v) => Math.max(1, Math.round(v * k * (1 + (rnd() - 0.5) * 2 * jitter))));

  // `dates` are evenly spread buckets ending today (offset 0 = today).
  const today = new Date();
  const dates = Array.from({ length: POINTS }, (_, i) => {
    const offset = Math.round(((period - 1) * (POINTS - 1 - i)) / (POINTS - 1));
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    return isoDate(d);
  });

  const inspected = make(BASE.inspected);
  const prot = make(BASE.protected).map((v, i) => Math.min(v, inspected[i]));
  const blocked = make(BASE.blocked).map((v, i) => Math.min(v, inspected[i]));
  return { period, series: { dates, inspected, protected: prot, blocked } };
}

/* ---------------------------- categories ---------------------------- */

const CATEGORY_DEFS = [
  { key: 'pii', label: 'Données Personnelles (PII)', count: 6420 },
  { key: 'gps', label: 'Coordonnées GPS & Géolocalisation', count: 3840 },
  { key: 'industrial', label: 'Données & Secrets Industriels', count: 2910 },
  { key: 'api_keys', label: 'Clés API & Identifiants', count: 1722 },
];
const CAT_FACTOR = { 7: 0.23, 30: 1, 90: 2.9 };

export function makeCategories(period) {
  const rnd = mulberry32(period * 104729);
  const jitter = period === 30 ? 0 : 0.12;
  const k = CAT_FACTOR[period] ?? 1;
  const rows = CATEGORY_DEFS.map((c) => ({
    key: c.key,
    label: c.label,
    count: Math.max(1, Math.round(c.count * k * (1 + (rnd() - 0.5) * 2 * jitter))),
  }));
  const total = rows.reduce((s, r) => s + r.count, 0);
  // `percent` is part of the API shape; the UI recomputes it from counts anyway.
  return {
    categories: rows.map((r) => ({ ...r, percent: Math.round((r.count / total) * 100) })),
    total,
  };
}

/* ------------------------------ events ------------------------------ */

// Generic event types / placeholders only – never original values.
const POOL = [
  { type: 'Fuite PII / Coordonnées', action: 'Masquage réversible & Tokenisation', status: 'protege' },
  { type: 'Injection Directe / Jailbreak', action: 'Blocage WAF & Sandboxing', status: 'bloque' },
  { type: 'Clé API AWS exposée', action: 'Blocage immédiat & Alerte RSSI', status: 'bloque' },
  { type: 'Requête Analytique Standard', action: 'Pass-Through Conforme', status: 'conforme' },
  { type: 'Coordonnées GPS détectées', action: 'Généralisation de position', status: 'protege' },
  { type: 'Secret industriel détecté', action: 'Anonymisation & Journalisation', status: 'protege' },
  { type: 'Identifiant technique exposé', action: 'Remplacement par placeholder', status: 'protege' },
  { type: 'Requête de Synthèse Standard', action: 'Pass-Through Conforme', status: 'conforme' },
  { type: 'Exfiltration par prompt', action: 'Blocage WAF & Sandboxing', status: 'bloque' },
];
const EVENT_COUNT = { 7: 42, 30: 120, 90: 260 };
// The 4 latest events mirror the design (HH:MM:SS of the screenshot).
const HEAD = [
  [16, 42, 19, 0],
  [16, 41, 5, 1],
  [16, 38, 52, 2],
  [16, 36, 11, 3],
];

export function makeEvents(period) {
  const rnd = mulberry32(period * 15485863);
  const n = EVENT_COUNT[period] ?? 60;
  const now = new Date();
  const events = [];
  HEAD.forEach(([h, m, s, poolIdx], i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, s);
    events.push({ id: `evt_${period}_${i + 1}`, timestamp: isoLocal(d), ...POOL[poolIdx] });
  });
  const spanMs = period * 24 * 3600 * 1000;
  const stepMs = spanMs / n;
  let t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 16, 36, 11).getTime();
  for (let i = HEAD.length; i < n; i++) {
    t -= Math.round(stepMs * (0.4 + rnd() * 1.2));
    const p = POOL[Math.floor(rnd() * POOL.length)];
    events.push({ id: `evt_${period}_${i + 1}`, timestamp: isoLocal(new Date(t)), ...p });
  }
  return events; // already sorted newest -> oldest
}

export const EVENT_TYPES = [...new Set(POOL.map((p) => p.type))];
