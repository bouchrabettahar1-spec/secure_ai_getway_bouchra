import Icon from '../../components/common/Icon'
import ActionNav, { ACTION_INFO } from './components/ActionNav'
import PoliciesToolbar from './components/PoliciesToolbar'
import PoliciesTable from './components/PoliciesTable'
import { usePolicies } from '../../store/usePolicies'
export default function ReglesPage() {
  const set = usePolicies(s => s.set)
  const action = usePolicies(s => s.action)
  const info = action ? ACTION_INFO[action] : null
  return (<>
<div className="min-h-full bg-[#eef2f6] font-body text-rules-on-surface selection:bg-indigo-100 selection:text-indigo-900"><div className="w-full pt-4 px-8 pb-12 max-w-[1720px] mx-auto space-y-7">
 <div className="flex justify-end">
  <div className="flex items-center gap-3">
   <button className="px-4 py-2.5 rounded-xl bg-[#eef2f6] text-rules-on-surface text-xs font-semibold flex items-center gap-2 shadow-silk-sm transition-all" type="button"><Icon name="file_upload" className="text-[18px] text-rules-on-surface-variant" /><span>Importer (.yaml, .json)</span></button>
   <button onClick={() => set({ editing: 'new' })} className="px-4 py-2.5 rounded-xl neo-btn-primary text-white text-xs font-bold flex items-center gap-2 transition-all active:scale-[0.98]" type="button"><Icon name="add_moderator" className="text-[18px]" /><span>+ Nouvelle Politique</span></button></div></div>
 <div className="grid grid-cols-1 xl:grid-cols-[190px_minmax(0,1fr)] gap-10">
  <ActionNav />
  <div className="p-6 silk-card rounded-2xl space-y-5">
   <p className="text-[11px] text-rules-on-surface-variant leading-relaxed">{info ? <><b className="text-rules-on-surface">{info.title}.</b> {info.text}</> : "BLOCK l'emporte toujours; sinon la priorité la plus haute; en cas d'égalité, l'action la plus stricte."}</p>
   <PoliciesToolbar /><PoliciesTable /></div>
 </div>
</div></div></>)}
