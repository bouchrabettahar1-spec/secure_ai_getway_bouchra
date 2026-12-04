import { STATUS } from '../components/StatusBadge.jsx';

// Icon is chosen on the client (the API has no icon field):
// first matching type rule wins, otherwise the status icon is the default.
const TYPE_RULES = [
  { test: /cl[eé]\s+api/i, icon: 'shield_with_heart' }, // e.g. "Clé API AWS exposée"
];

export function eventIcon({ type = '', status }) {
  const rule = TYPE_RULES.find((r) => r.test.test(type));
  return rule ? rule.icon : (STATUS[status] ?? STATUS.conforme).icon;
}
