import Icon from '../../../components/common/Icon'
import { usePolicies, countBy } from '../../../store/usePolicies'
import { ACTIONS } from './badges'
import type { Action } from '../../../types/policy'
const CARDS: [Action, string, string, string][] = [
  ['ALLOW', 'Autoriser', 'PASS', "Transmission directe sans altération lorsque la requête respecte les politiques en vigueur."],
  ['MASK', 'Masquer', 'TRANS', "Remplacement réversible des entités sensibles par des jetons avant l'envoi au LLM."],
  ['BLOCK', 'Bloquer', 'DROP', "Interception immédiate: la requête n'est jamais transmise au LLM."],
  ['REVIEW', 'Révision Humaine', 'HOLD', "Mise en attente de la requête jusqu'à la décision d'un relecteur."] ]
export default function ActionSummaryCards() {
  const { policies, action, set } = usePolicies()
  return (<>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
{CARDS.map(([a, title, tag, text]) => { const { color, icon } = ACTIONS[a]; const n = countBy(policies, a)
 return (
<div key={a} onClick={() => set({ action: action === a ? '' : a })} className={`p-4 silk-card rounded-2xl flex flex-col justify-between cursor-pointer ${action === a ? 'ring-2 ring-rules-primary/40' : ''}`}>
 <div><div className="flex items-center justify-between mb-2"><span className={`text-xs font-bold ${color} flex items-center gap-1.5`}><Icon name={icon} className="text-[17px]" />{title}</span><span className={`text-[10px] font-jetbrains px-2 py-0.5 rounded-lg bg-[#f0f4f9] shadow-silk-inset-sm ${color} font-bold`}>{tag}</span></div>
 <p className="text-[11px] text-rules-on-surface-variant leading-relaxed">{text}</p></div>
 <div className="mt-3 pt-2.5 border-t border-[#dce3ec] flex items-center justify-between text-[11px]"><span className="text-rules-on-surface-variant">Politiques associées</span><span className="font-bold text-rules-on-surface">{n} {n > 1 ? 'politiques' : 'politique'}</span></div>
</div>)})}
</div>
<p className="text-[11px] text-rules-on-surface-variant -mt-3">BLOCK l'emporte toujours; sinon la priorité la plus haute; en cas d'égalité, l'action la plus stricte.</p>
</>)}
