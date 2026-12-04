export type Action = 'ALLOW' | 'MASK' | 'REVIEW' | 'BLOCK'
export type Role = 'user' | 'reviewer' | 'admin'
export type Source = 'ner' | 'rule'
export interface Policy { id: string; name: string; entity_type: string; action: Action; min_confidence: number; roles: Role[]; sources: Source[]; priority: number; enabled: boolean; triggered_count: number; created_at: string; updated_at: string }
export type Severity = 'critical' | 'high' | 'medium' | 'low'
