import type { Policy } from '../types/policy'
const now = new Date().toISOString()
const mk = (i: number, name: string, entity_type: string, action: Policy['action'], priority: number, enabled = true, roles: Policy['roles'] = []): Policy =>
  ({ id: `pol-${String(i).padStart(3, '0')}`, name, entity_type, action, min_confidence: 0.85, roles, sources: ['ner', 'rule'], priority, enabled, triggered_count: i * 7, created_at: now, updated_at: now })
let DB: Policy[] = [
  mk(1,'Mots de passe','PASSWORD','BLOCK',100), mk(2,'Injection de prompt','PROMPT_INJECTION','REVIEW',90), mk(3,'Filet de sécurité','*','MASK',0),
  mk(4,'Clés API','API_KEY','BLOCK',100), mk(5,'IBAN','IBAN','MASK',50), mk(6,'Emails','EMAIL','MASK',40,true,['user']),
  mk(7,'Téléphones','PHONE','MASK',40,false), mk(8,'Personnes','PERSON','ALLOW',10), mk(9,'Identifiants nationaux','NATIONAL_ID','REVIEW',60,true,['user','reviewer']) ]
const wait = <T,>(v: T) => new Promise<T>(r => setTimeout(() => r(v), 150))
export const listPolicies = () => wait([...DB])
export const createPolicy = (p: Omit<Policy,'id'|'created_at'|'updated_at'|'triggered_count'>) => { const n = { ...p, id: `pol-${Date.now()}`, triggered_count: 0, created_at: now, updated_at: now }; DB = [n, ...DB]; return wait(n) }
export const updatePolicy = (id: string, patch: Partial<Policy>) => { DB = DB.map(p => p.id === id ? { ...p, ...patch, updated_at: new Date().toISOString() } : p); return wait(DB.find(p => p.id === id)!) }
export const deletePolicy = (id: string) => { DB = DB.filter(p => p.id !== id); return wait(undefined) }
export const getPolicyHistory = (_id: string) => wait([] as unknown[])
