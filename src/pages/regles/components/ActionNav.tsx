import { usePolicies, countBy } from '../../../store/usePolicies'
import { navItemClass } from '../../../components/common/SectionNav'
import { ACTIONS } from './badges'
import type { Action } from '../../../types/policy'

export const ACTION_INFO: Record<Action, { title: string; tag: string; text: string }> = {
  ALLOW: { title: 'Autoriser', tag: 'PASS', text: "Transmission directe sans altération lorsque la requête respecte les politiques en vigueur." },
  MASK: { title: 'Masquer', tag: 'TRANS', text: "Remplacement réversible des entités sensibles par des jetons avant l'envoi au LLM." },
  BLOCK: { title: 'Bloquer', tag: 'DROP', text: "Interception immédiate: la requête n'est jamais transmise au LLM." },
  REVIEW: { title: 'Révision Humaine', tag: 'HOLD', text: "Mise en attente de la requête jusqu'à la décision d'un relecteur." },
}

/* Liste latérale : « Toutes » + une entrée par action. Elle pilote le même filtre
   que le sélecteur de la barre d'outils (store `action`). */
export default function ActionNav() {
  const { policies, action, set } = usePolicies()
  const items: [Action | '', string, string, number][] = [
    ['', 'Toutes les politiques', '', policies.length],
    ...(Object.keys(ACTION_INFO) as Action[]).map((a): [Action, string, string, number] => [a, ACTION_INFO[a].title, ACTION_INFO[a].tag, countBy(policies, a)]),
  ]
  return (
    <nav aria-label="Actions de sécurité" className="sticky top-4 hidden self-start xl:block">
      <ul className="flex flex-col">
        {items.map(([a, label, tag, n]) => (
          <li key={a || 'all'}>
            <button
              aria-current={action === a ? 'true' : undefined}
              className={`${navItemClass(action === a)} flex items-center justify-between gap-2`}
              onClick={() => set({ action: a, page: 1 })}
              type="button"
            >
              <span className={action === a && a ? ACTIONS[a].color : ''}>{label}</span>
              <span className="flex items-center gap-2">
                {tag && <span className="font-jetbrains text-[10px] text-rules-on-surface-variant">{tag}</span>}
                <span className="font-jetbrains text-[11px]">{n}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
