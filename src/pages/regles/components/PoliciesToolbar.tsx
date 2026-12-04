import Icon from '../../../components/common/Icon'
import { useEffect, useRef } from 'react'
import { usePolicies, type Tab } from '../../../store/usePolicies'
import { ENTITY_TYPES } from '../data/severity'
import { ACTIONS } from './badges'
import type { Action } from '../../../types/policy'
const sel = 'appearance-none pl-3 pr-8 py-2 text-xs rounded-xl bg-[#f0f4f9] shadow-silk-sm focus:outline-none text-rules-on-surface font-semibold cursor-pointer'
export default function PoliciesToolbar() {
  const { policies, tab, query, category, action, set, load } = usePolicies(); const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { const f = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ref.current?.focus() } }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f) }, [])
  const act = policies.filter(p => p.enabled).length
  const tabs: [Tab, string][] = [['all', `Toutes (${policies.length})`], ['active', `Actives (${act})`], ['disabled', `Désactivées (${policies.length - act})`]]
  return (
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
 <div className="flex items-center gap-1 w-fit">
  {tabs.map(([k, l]) => <button key={k} onClick={() => set({ tab: k })} type="button" className={`px-3.5 py-1.5 rounded-xl text-xs ${tab === k ? 'font-bold text-white bg-rules-primary' : 'font-medium text-rules-on-surface-variant hover:bg-indigo-50 hover:text-rules-primary transition-colors'}`}>{l}</button>)}
 </div>
 <div className="flex flex-wrap items-center gap-3">
  <div className="relative flex items-center"><Icon name="search" className="absolute left-3 text-[18px] text-rules-on-surface-variant/70 pointer-events-none" />
   <input ref={ref} value={query} onChange={e => set({ query: e.target.value })} className="w-64 sm:w-72 pl-9 pr-14 py-2 text-xs rounded-xl border border-[#d3dbe6] bg-white/70 focus:border-rules-primary focus:outline-none text-rules-on-surface placeholder:text-rules-on-surface-variant/60 font-medium" placeholder="Filtrer les politiques..." type="text" />
   <span className="absolute right-2.5 px-1.5 py-0.5 rounded text-[10px] font-jetbrains text-rules-on-surface-variant/70 bg-[#dbe2ec]">⌘K</span></div>
  <div className="relative"><select value={category} onChange={e => set({ category: e.target.value })} className={sel}><option value="">Toutes les catégories</option><option value="*">* (toutes)</option>{ENTITY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}</select><Icon name="expand_more" className="absolute right-2 top-2.5 text-[16px] text-rules-on-surface-variant pointer-events-none" /></div>
  <div className="relative"><select value={action} onChange={e => set({ action: e.target.value as Action | '' })} className={sel}><option value="">Toutes les actions</option>{(Object.keys(ACTIONS) as Action[]).map(a => <option key={a} value={a}>{ACTIONS[a].label}</option>)}</select><Icon name="expand_more" className="absolute right-2 top-2.5 text-[16px] text-rules-on-surface-variant pointer-events-none" /></div>
  <button onClick={() => load()} className="p-2 rounded-xl bg-[#f0f4f9] text-rules-on-surface-variant hover:text-rules-primary shadow-silk-sm " title="Rafraîchir" type="button"><Icon name="refresh" className="text-[18px]" /></button>
 </div>
</div>)}
