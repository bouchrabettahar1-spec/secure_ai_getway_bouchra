import { useState } from 'react';
import Icon from '../../../components/common/Icon';
import { PATHS } from '../../../components/common/icons';
import { logFilters, logRows } from '../data/mock.js';

const STATUS_TONES = {
  rose: 'bg-rose-100 text-rose-800 border-rose-300',
  emerald: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  amber: 'bg-amber-100 text-amber-800 border-amber-300',
};

function matches(row, filter) {
  if (filter === 'all') return true;
  if (filter === 'critical') return row.severity === 'critical' || row.severity === 'warning';
  return row.type === filter;
}

// "Journaux & Audits" modal. The prototype ships this markup (hidden) but never wires it up;
// App opens it from the sidebar link so the markup is reachable. Remove the onClick in
// Sidebar if you want the strict original behaviour.
export default function LogsModal({ open, onClose }) {
  const [filter, setFilter] = useState('all');
  const rows = logRows.filter((r) => matches(r, filter));

  return (
    <div className={`fixed inset-0 z-50 overflow-hidden transition-all duration-300${open ? '' : ' hidden'}`}>
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity" onClick={onClose}></div>
      <div className="fixed inset-0 p-4 md:p-8 flex items-center justify-center pointer-events-none">
        <div className="w-full max-w-4xl max-h-[85vh] bg-white rounded-2xl border border-slate-300 shadow-2xl flex flex-col overflow-hidden relative z-10 pointer-events-auto">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-[#f8fafc]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center font-bold shadow-sm">
                <Icon d={PATHS.chart} className="w-5 h-5" strokeWidth="1.8" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Journaux &amp; Audits des requêtes</h3>
                <p className="text-xs text-slate-500">Historique complet des transmissions, détections DLP et métriques réseau</p>
              </div>
            </div>
            <button
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition"
              onClick={onClose}
              type="button"
            >
              <Icon d={PATHS.x} className="w-5 h-5" strokeWidth="2" />
            </button>
          </div>

          <div className="px-6 py-3 border-b border-slate-200 bg-[#edf2f8]/70 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {logFilters.map((f) => (
                <button
                  key={f.id}
                  className={
                    filter === f.id
                      ? 'px-3 py-1 rounded-lg text-xs font-bold bg-white text-slate-800 border border-slate-300 shadow-sm'
                      : `px-3 py-1 rounded-lg text-xs font-semibold bg-[#f0f4f9] ${f.tone} border border-slate-300 hover:bg-white transition`
                  }
                  onClick={() => setFilter(f.id)}
                  type="button"
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-slate-500 font-medium">Local Token Vault actif • Zéro fuite</span>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="border border-slate-300 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f8fafc] text-slate-600 font-semibold border-b border-slate-300">
                  <tr>
                    <th className="p-3">Horodatage</th>
                    <th className="p-3">Modèle LLM</th>
                    <th className="p-3">Statut</th>
                    <th className="p-3">Entités détectées</th>
                    <th className="p-3">Durée</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700 font-mono text-[11px]">
                  {rows.map((row) => (
                    <tr key={row.id}>
                      <td className="p-3 font-semibold text-slate-800">{row.time}</td>
                      <td>{row.model}</td>
                      <td>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${STATUS_TONES[row.statusTone]}`}>
                          {row.status}
                        </span>
                      </td>
                      <td>{row.entities}</td>
                      <td>{row.duration}</td>
                      <td className="text-right p-3">
                        <button className="text-xs font-bold text-brand-600 hover:text-brand-800 hover:underline" type="button">
                          Inspecter
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="px-6 py-3 border-t border-slate-200 bg-[#f8fafc] flex items-center justify-between">
            <span className="text-xs text-slate-500">Affichage de 5 requêtes récentes sur 142 analysées</span>
            <button
              className="px-4 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-300 shadow-sm transition"
              onClick={onClose}
              type="button"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
