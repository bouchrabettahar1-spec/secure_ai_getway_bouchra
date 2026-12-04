import type { PATHS } from '../common/icons';

export const brand = { eyebrow: 'Passerelle IA', name: 'Secure AI Gateway' };

export const user = {
  initials: 'BB',
  name: 'Boummil Djamel',
  role: 'Admin / Security Ops',
};

export type NavItem = {
  id: string;
  label: string;
  to: string;
  icon: keyof typeof PATHS;
  showPolicyCount?: boolean;
};

export const navItems: NavItem[] = [
  { id: 'passerelle', label: 'Passerelle & Requêtes', to: '/passerelle', icon: 'home' },
  { id: 'regles', label: 'Règles & Politiques', to: '/regles', icon: 'file', showPolicyCount: true },
  { id: 'journaux', label: 'Journaux & Audits', to: '/journaux', icon: 'chart' },
  { id: 'systeme', label: 'Paramètres Système', to: '/systeme', icon: 'cog' },
];
