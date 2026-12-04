import Icon from '../../../components/common/Icon'
import type { Action, Severity } from '../../../types/policy'
export const ACTIONS: Record<Action, { label: string; icon: string; color: string }> = {
  ALLOW: { label: 'Autorisation', icon: 'check_circle', color: 'text-emerald-600' },
  MASK: { label: 'Masquage Réversible', icon: 'key_off', color: 'text-rules-primary' },
  BLOCK: { label: 'Blocage', icon: 'block', color: 'text-error' },
  REVIEW: { label: 'Révision Humaine', icon: 'rate_review', color: 'text-amber-600' } }
export function ActionBadge({ action }: { action: Action }) {
  const a = ACTIONS[action]
  return <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-[#f0f4f9] shadow-silk-sm ${a.color}`}><Icon name={a.icon} className="text-[14px]" />{a.label}</span>
}
const SEV: Record<Severity, [string, string, string]> = {
  critical: ['Critique', 'bg-[#fef2f2] text-red-700 border border-red-200', 'bg-error'],
  high: ['Élevé', 'bg-[#fff7ed] text-amber-700 border border-amber-200', 'bg-amber-500'],
  medium: ['Moyen', 'bg-[#eef2ff] text-indigo-700 border border-indigo-200', 'bg-indigo-500'],
  low: ['Faible', 'bg-[#ecfdf5] text-emerald-700 border border-emerald-200', 'bg-emerald-500'] }
export function SeverityBadge({ severity }: { severity: Severity | null }) {
  if (!severity) return null
  const [l, c, d] = SEV[severity]
  return <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${c}`}><span className={`w-1.5 h-1.5 rounded-full ${d}`} />{l}</span>
}
