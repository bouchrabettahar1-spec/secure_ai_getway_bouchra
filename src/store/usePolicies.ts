import { create } from 'zustand'
import type { Action, Policy } from '../types/policy'
import * as api from '../api/policies'
export type Tab = 'all' | 'active' | 'disabled'
export const PAGE_SIZE = 6
interface S { policies: Policy[]; loading: boolean; error: string | null; tab: Tab; query: string; category: string; action: Action | ''; page: number; editing: Policy | 'new' | null
  load: () => Promise<void>; toggle: (id: string) => Promise<void>; set: (p: Partial<S>) => void }
export const usePolicies = create<S>((set, get) => ({
  policies: [], loading: true, error: null, tab: 'all', query: '', category: '', action: '', page: 1, editing: null,
  set: p => set({ ...p, page: 'page' in p ? p.page! : 1 }),
  load: async () => { set({ loading: true, error: null }); try { set({ policies: await api.listPolicies(), loading: false }) } catch (e) { set({ error: String(e), loading: false }) } },
  toggle: async id => { const prev = get().policies; const cur = prev.find(p => p.id === id)!
    set({ policies: prev.map(p => p.id === id ? { ...p, enabled: !p.enabled } : p) })
    try { await api.updatePolicy(id, { enabled: !cur.enabled }) } catch { set({ policies: prev }) } } }))
export const selectFiltered = (s: S) => s.policies.filter(p =>
  (s.tab === 'all' || (s.tab === 'active') === p.enabled) && (!s.category || p.entity_type === s.category) && (!s.action || p.action === s.action) &&
  (!s.query || (p.name + p.entity_type + p.id).toLowerCase().includes(s.query.toLowerCase())))
export const countBy = (ps: Policy[], a: Action) => ps.filter(p => p.action === a).length
