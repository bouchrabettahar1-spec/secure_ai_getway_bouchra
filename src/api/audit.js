// All data access for "Journaux & Audits" lives here.
//   VITE_USE_MOCK=true  -> mock data (fake delay, ?mockError test hook)
//   otherwise           -> real calls:
//     getStats(period)          GET /audit/stats?period=7|30|90
//     getCategories(period)     GET /audit/categories?period=7|30|90
//     getEvents(filters, page)  GET /audit/events?period=&status=&type=&search=&page=&pageSize=
// Signatures never change. Base URL: VITE_API_BASE_URL (default: same origin).

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

// Defense in depth: whatever the backend returns, only these fields reach the UI.
// Original sensitive values must never be displayed (types / placeholders / counts only).
const sanitizeEvent = ({ id, timestamp, type, action, status }) => ({ id, timestamp, type, action, status });

async function http(path, params = {}) {
  const qs = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null),
  );
  // TODO: add auth headers / credentials as required by your gateway.
  const res = await fetch(`${BASE_URL}${path}${qs.size ? `?${qs}` : ''}`);
  if (!res.ok) throw new Error(`Erreur ${res.status} sur ${path}`);
  return res.json();
}

/* ------------------------- mock-only helpers ------------------------- */
// `import.meta.env.VITE_USE_MOCK` is replaced at build time, so in a non-mock build
// this whole branch (and mockData.js, loaded lazily) is dropped from the bundle.
const loadMock = () => import('../pages/journaux/mockData.js');
const wait = (ms = 450) => new Promise((r) => setTimeout(r, ms));

// Exercise the error state: ?mockError=stats|categories|events|all (mock mode only).
// Each endpoint fails ONCE so "Réessayer" works.
const alreadyFailed = new Set();
function maybeFail(endpoint) {
  const flag = new URLSearchParams(window.location.search).get('mockError');
  if (!flag || alreadyFailed.has(endpoint)) return;
  if (flag === 'all' || flag === endpoint) {
    alreadyFailed.add(endpoint);
    throw new Error(`Échec du chargement (${endpoint}) – simulation`);
  }
}

/** @returns {Promise<{period:number, series:{dates:string[], inspected:number[], protected:number[], blocked:number[]}}>} */
export async function getStats(period) {
  if (USE_MOCK) {
    await wait();
    maybeFail('stats');
    return (await loadMock()).makeStats(period);
  }
  return http('/audit/stats', { period });
}

/** @returns {Promise<{categories:{key:string,label:string,count:number,percent:number}[], total:number}>} */
export async function getCategories(period) {
  if (USE_MOCK) {
    await wait();
    maybeFail('categories');
    return (await loadMock()).makeCategories(period);
  }
  return http('/audit/categories', { period });
}

/**
 * @param {{period:number, status?:string, type?:string, search?:string, pageSize?:number}} filters
 * @param {number} page 1-based
 * @returns {Promise<{events:{id:string,timestamp:string,type:string,action:string,status:'protege'|'bloque'|'conforme'}[], total:number, page:number, pageSize:number, types?:string[]}>}
 */
export async function getEvents(filters = {}, page = 1) {
  if (!USE_MOCK) {
    const data = await http('/audit/events', { ...filters, page });
    return { ...data, events: (data.events ?? []).map(sanitizeEvent) };
  }
  await wait();
  maybeFail('events');
  const { makeEvents, EVENT_TYPES } = await loadMock();
  const { period = 30, status = '', type = '', search = '', pageSize = 10 } = filters;
  const q = search.trim().toLowerCase();
  const all = makeEvents(period).filter(
    (e) =>
      (!status || e.status === status) &&
      (!type || e.type === type) &&
      (!q || e.type.toLowerCase().includes(q) || e.action.toLowerCase().includes(q)),
  );
  const start = (page - 1) * pageSize;
  return {
    events: all.slice(start, start + pageSize).map(sanitizeEvent),
    total: all.length,
    page,
    pageSize,
    types: EVENT_TYPES,
  };
}
