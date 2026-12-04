import Icon from '../../../components/common/Icon'
import { usePolicies, selectFiltered, PAGE_SIZE } from '../../../store/usePolicies'
import { ActionBadge, SeverityBadge } from './badges'
import { severityOf } from '../data/severity'
import type { Policy } from '../../../types/policy'
function PolicyRow({ p }: { p: Policy }) {
  const { toggle, set } = usePolicies()
  return (
<tr className="hover:bg-[#e4ebf4]/60 transition-colors group">
 <td className="py-3.5 px-4 text-center"><button onClick={() => toggle(p.id)} type="button" className={`w-8 h-4 rounded-full inline-flex items-center px-0.5 shadow-inner ${p.enabled ? 'bg-rules-primary justify-end' : 'bg-[#cbd3df] justify-start'}`}><span className="w-3 h-3 rounded-full bg-white shadow-sm" /></button></td>
 <td className="py-3.5 px-4"><div className="flex flex-col"><span className="font-bold text-rules-on-surface">{p.name}</span><div className="flex items-center gap-2 mt-0.5"><span className="text-[10px] font-jetbrains font-medium text-rules-on-surface-variant bg-[#dfe6f0] px-1.5 py-0.2 rounded">{p.id}</span></div></div></td>
 <td className="py-3.5 px-4"><code className="text-[10px] font-jetbrains text-rules-on-surface bg-[#e5ebf3] px-2 py-0.5 rounded border border-[#d6dfea]">{p.entity_type}</code></td>
 <td className="py-3.5 px-4 text-center"><SeverityBadge severity={severityOf(p.entity_type)} /></td>
 <td className="py-3.5 px-4"><ActionBadge action={p.action} /></td>
 <td className="py-3.5 px-4 text-[11px] text-rules-on-surface-variant">{p.roles.length ? p.roles.join(', ') : 'tous'}</td>
 <td className="py-3.5 px-4 text-right"><div className="inline-flex items-center gap-1.5">
  <button onClick={() => set({ editing: p })} className="px-2.5 py-1 rounded-xl bg-[#f0f4f9] text-rules-on-surface font-semibold text-[11px] shadow-silk-sm hover:text-rules-primary transition-all" type="button">Modifier</button>
  <button onClick={() => set({ editing: p })} className="w-7 h-7 rounded-xl bg-[#f0f4f9] text-rules-on-surface-variant hover:text-rules-on-surface flex items-center justify-center shadow-silk-sm " type="button"><Icon name="more_vert" className="text-[15px]" /></button></div></td>
</tr>)}
export default function PoliciesTable() {
  const s = usePolicies(); const rows = selectFiltered(s); const page = s.page
  if (s.loading) return <div className="rounded-xl shadow-silk-inset-sm p-8 text-xs text-rules-on-surface-variant animate-pulse">Chargement…</div>
  if (s.error) return <div className="rounded-xl shadow-silk-inset-sm p-8 text-xs text-error flex items-center gap-3">{s.error}<button onClick={() => s.load()} className="px-2.5 py-1 rounded-xl shadow-silk-sm text-rules-on-surface" type="button">Réessayer</button></div>
  const slice = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE); const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  return (<>
<div className="overflow-x-auto">
<table className="w-full text-left text-xs border-collapse">
<thead><tr className="text-[11px] font-bold text-rules-on-surface-variant uppercase tracking-wider border-b border-[#d8e0eb]">
 <th className="py-3 px-4 w-14 text-center">Statut</th><th className="py-3 px-4 min-w-[260px]">Nom de la règle</th><th className="py-3 px-4">Catégorie d'entité</th><th className="py-3 px-4 text-center">Niveau de risque</th><th className="py-3 px-4">Action de sécurité</th><th className="py-3 px-4">Rôles concernés</th><th className="py-3 px-4 text-right">Actions</th></tr></thead>
<tbody className="divide-y divide-[#dbe2ec]">{slice.map(p => <PolicyRow key={p.id} p={p} />)}</tbody></table>
{!slice.length && <p className="p-6 text-center text-xs text-rules-on-surface-variant">Aucune politique ne correspond</p>}
</div>
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs text-rules-on-surface-variant">
 <span>Affichage de <b className="text-rules-on-surface">{slice.length}</b> sur <b className="text-rules-on-surface">{s.policies.length}</b> politiques configurées</span>
 <div className="flex items-center gap-2">
  <button disabled={page <= 1} onClick={() => s.set({ page: page - 1 })} className="px-3 py-1.5 rounded-xl bg-[#f0f4f9] shadow-silk-sm text-rules-on-surface font-medium hover:text-rules-primary transition-all disabled:opacity-50" type="button">Précédent</button>
  <span className="px-3 py-1 rounded-xl bg-indigo-50 font-bold text-rules-primary">{page}</span>
  <button disabled={page >= pages} onClick={() => s.set({ page: page + 1 })} className="px-3 py-1.5 rounded-xl bg-[#f0f4f9] shadow-silk-sm text-rules-on-surface font-medium hover:text-rules-primary transition-all disabled:opacity-50" type="button">Suivant</button></div></div>
</>)}
