import type { Severity } from '../../../types/policy'
// PLACEHOLDER: gateway_backend/config/severity_rules.json was not provided. Replace with the real file.
export const SEVERITY: Record<string, Severity> = {
  PASSWORD:'critical', API_KEY:'critical', PROMPT_INJECTION:'critical', IBAN:'high', NATIONAL_ID:'high', EMAIL:'medium', PHONE:'medium', PERSON:'medium', ORG:'low', LOCATION:'low' }
export const ENTITY_TYPES = Object.keys(SEVERITY)
export const severityOf = (t: string): Severity | null => (t === '*' ? null : SEVERITY[t] ?? null)
