// All hard-coded content of the prototype lives here.

export const INITIAL_STEP = 5; // l'étape « Envoi au LLM » (échec DLP) est la situation de départ
export const TOTAL_STEPS = 6;

/* ---------- Étapes ---------- */
// `error: true` : l'étape peut échouer (ici l'échec DLP 403). Le statut affiché est calculé par getStepStatus.
export const steps = [
  { index: 1, label: 'Saisie', sub: 'Choix modèle', title: 'Étape 1 : Choisir votre LLM' },
  { index: 2, label: 'Analyse', sub: 'Variables & Règles', title: 'Étape 2 : Configurer les règles de protection' },
  { index: 3, label: 'Masquage', sub: 'Documents source', title: 'Étape 3 : Fichiers et masquage' },
  { index: 4, label: 'Révision', sub: 'Validation avant envoi', title: 'Étape 4 : Révision du prompt protégé' },
  { index: 5, label: 'Envoi au LLM', sub: 'Échec DLP (403)', title: 'Étape 5 : Échec DLP - Envoi au LLM bloqué', error: true },
  { index: 6, label: 'Réponse', sub: 'Synthèse & Export', title: 'Étape 6 : Réponse reçue du LLM' },
];

// done (vert) : étape franchie · error (rouge) : problème sur l'étape atteinte · current : en cours · todo : à venir
export function getStepStatus(step, currentStep) {
  if (step.index < currentStep) return 'done';
  if (step.error && step.index <= currentStep) return 'error';
  return step.index === currentStep ? 'current' : 'todo';
}

/* ---------- Step 1 ---------- */
export const activeModelLabel = 'OpenAI GPT-4o';
export const llms = [
  { id: 'chatgpt', name: 'ChatGPT', vendor: 'OpenAI Enterprise API', active: true },
  { id: 'claude', name: 'Claude', vendor: 'Anthropic 3.5 Sonnet' },
  { id: 'gemini', name: 'Gemini', vendor: 'Google 1.5 Pro' },
  { id: 'custom', name: 'Autre / Perso', vendor: 'API-compatible self-host' },
];

/* ---------- Step 2 ---------- */
export const protectionEntities = [
  'Personne', 'Mot de passe', 'Email', 'Projet', 'Téléphone',
  'Site', 'Identifiant', 'Budget', 'Adresse IP', 'Hostname',
];

export const rulesFile = {
  id: 'rules-xlsx',
  name: 'valeurs_sensibles.xlsx',
  badge: 'XLS',
  tone: 'emerald',
  meta: '47 entités sensibles',
};

/* ---------- Step 3 / 4: uploaded files ---------- */
export const initialFiles = [
  { id: 'xlsx', name: 'valeurs_sensibles.xlsx', badge: 'XLS', tone: 'emerald', meta: '47 entités • 1.4 Mo', attachedMeta: '47 entités sensibles' },
  { id: 'docx', name: 'rapport-maintenance.docx', badge: 'DOC', tone: 'brand', meta: '5 entités • 840 Ko', attachedMeta: '5 entités détectées' },
];

/* ---------- Step 4 ---------- */
export const dlpError = {
  title: 'Transmission bloquée : Violation de politique DLP',
  code: 'Code 403 Forbidden',
  severity: 'Sévérité : Haute',
  time: '14:42:18 UTC',
  ruleName: 'Règle SEC-TOK-09',
  footerStatus: 'Étape 5 en attente • Intervention manuelle requise',
  errCode: 'ERR_GATEWAY_DLP_BLOCKED_403',
  fileName: 'valeurs_sensibles.xlsx',
  activeRule: 'SEC-TOK-09 (High Entropy)',
};

export const previewModelLabel = 'ChatGPT - Modèle sélectionné';
export const maskedTags = [
  { label: 'Passport', icon: 'passport' },
  { label: 'Email', icon: 'at' },
  { label: 'Téléphone', icon: 'phone' },
  { label: 'Identifiant DG' },
  { label: 'Mot de passe' },
  { label: 'IP' },
];
export const maskedTagsMore = '+ 2 autres';

/* ---------- Step 5 ---------- */
export const llmResponse = {
  subtitle: 'Généré via ChatGPT (OpenAI Enterprise) • Latence 842ms',
  badge: 'Flux filtré & conforme',
  tokens: '482 tokens',
  retention: 'Zéro conservation chez OpenAI',
  sections: [
    {
      title: "1. Synthèse de l'état de compression",
      parts: [
        { text: "L'analyse des journaux d'exploitation confirme une anomalie de pression circonscrite au compresseur de l'unité C-4. La courbe de charge présente une dérive de " },
        { text: '-14.8%', mono: 'font-mono font-bold text-brand-700' },
        { text: ' par rapport au seuil opérationnel nominal défini dans le protocole standard.' },
      ],
    },
    {
      title: '2. Données géophysiques & environnementales',
      parts: [
        { text: 'Les variables thermiques enregistrées aux abords immédiats révèlent un gradient de température stable (' },
        { text: '+1.2°C', mono: 'font-mono' },
        { text: '). Le masquage des coordonnées réelles et des identifiants d\'opérateurs a été préservé tout au long de la chaîne d\'inférence sans altération du diagnostic technique.' },
      ],
    },
    {
      title: '3. Recommandations de maintenance immédiate',
      bullets: [
        "Planifier une inspection ultrasonore des clapets d'aspiration dans un délai de 48 heures.",
        'Vérifier le calibrage des capteurs télémétriques de l\'unité auxiliaire sans compromettre les identifiants réseau.',
        'Consigner le rapport de maintenance sous la référence chiffrée locale.',
      ],
    },
  ],
};

/* ---------- Review panel (right) ---------- */
// tone: highlight colour of the <mark> in the original prompt
// classifiable: appears in the "Classification" list (so it can be toggled)
// sensitive: initial state. `placeholder` is what the protected prompt shows when sensitive.
export const entities = [
  { id: 'site', value: 'Sonatrach Hassi Messaoud', placeholder: '[ENTITÉ_STRATÉGIQUE_#441]', tone: 'amber', classifiable: true, sensitive: true },
  { id: 'personnel', value: 'M. Amine Belkacem', placeholder: '[PERSONNEL_DÉSIGNÉ_02]', tone: 'amber', classifiable: true, sensitive: true },
  // The prototype ships this one as "Non sensible" and has no placeholder for it:
  // the placeholder below is an assumption (shown only if the user flips it to Sensible).
  { id: 'coords', value: '31°40\'00"N 5°55\'00"E', placeholder: '[COORDONNÉES_OBFUSQUÉES]', tone: 'amber', classifiable: true, sensitive: false },
  { id: 'doc', value: 'valeurs_sensibles.xlsx', placeholder: '[DOC_ANONYMISÉ_#09]', tone: 'brand', classifiable: true, sensitive: true },
  // Highlighted in the prompt but absent from the classification list in the prototype.
  { id: 'phone', value: '+213 29 73 XX XX', placeholder: '[TÉL_OBFUSQUÉ]', tone: 'amber', classifiable: false, sensitive: true },
];

// Order of appearance in the prompt. `br` = <br/>.
export const promptSegments = [
  { type: 'text', value: 'Peux-tu analyser les rendements de compression du site ' },
  { type: 'entity', id: 'site' },
  { type: 'text', value: ' basés sur les logs géophysiques aux coordonnées ' },
  { type: 'entity', id: 'coords' },
  { type: 'text', value: ' ?' },
  { type: 'br' },
  { type: 'br' },
  { type: 'text', value: 'Le responsable de maintenance ' },
  { type: 'entity', id: 'personnel' },
  { type: 'text', value: ' (' },
  { type: 'entity', id: 'phone' },
  { type: 'text', value: ") signale une baisse de pression dans l'unité C-4 avec le fichier joint " },
  { type: 'entity', id: 'doc' },
  { type: 'text', value: '.' },
];

export const reviewPanel = {
  title: 'Inspection Comparative du Prompt',
  status: 'En révision',
  originalTitle: 'Prompt Original',
  originalTokens: '184 tokens',
  classificationTitle: 'Classification des données détectées',
  classificationHint: 'Modifier le statut',
  classificationHelp: 'Cliquez sur le sélecteur pour déclarer une entité comme sensible ou non sensible avant le routage :',
  protectedTitle: 'Prompt Protégé (Obfusqué Prêt)',
  protectedTokens: '172 tokens',
  vaultLabel: 'Local Token Vault',
  vaultVersion: 'v3.8',
  compliance: 'Conforme RGPD / SOC2',
  approve: 'Approuver avec masquage ajusté',
  reject: 'Rejeter la transmission',
};

/* ---------- Error drawer ---------- */
export const errorDrawer = {
  title: "Détails techniques de l'incident",
  subtitle: 'Gateway Pre-flight Egress & DLP Interception',
  statusCode: '403 Forbidden',
  failedStep: 'Envoi au LLM (Egress)',
  replayTitle: 'Éligibilité au rejeu automatique',
  replayValue: 'Action manuelle requise (Non automatique)',
  replayText: "Le routage a été stoppé net pour préserver la conformité légale et éviter l'exfiltration de clés d'infrastructure.",
  causeToken: 'sk-live-sec9802...',
  causeFile: 'valeurs_sensibles.xlsx',
  json: {
    error_code: 'ERR_GATEWAY_DLP_BLOCKED_403',
    timestamp: '2025-05-18T14:42:18.412Z',
    pipeline_stage: 'PREFLIGHT_EGRESS',
    policy_id: 'POL-ID: SEC-TOK-09',
    rule_matched: 'HIGH_ENTROPY_API_KEY',
    confidence_score: 0.994,
    target_model: 'openai/gpt-4o',
    retryable: false,
    action: 'DISCARD_PAYLOAD_IMMEDIATE',
  },
};

/* ---------- Logs & audits modal ---------- */
export const logFilters = [
  { id: 'all', label: 'Tous (142)', tone: 'text-slate-600' },
  { id: 'success', label: 'Succès (129)', tone: 'text-slate-600' },
  { id: 'error', label: 'Erreurs (13)', tone: 'text-rose-700' },
  { id: 'critical', label: 'Critique & Warning', tone: 'text-amber-800' },
];

// type: 'success' | 'error'; severity (optional): 'critical' | 'warning'
export const logRows = [
  { id: 1, time: '14:38:09 UTC', model: 'OpenAI GPT-4o', status: '403 DLP Bloqué', statusTone: 'rose', entities: '47 masquées / 1 leak', duration: '312 ms', type: 'error', severity: 'critical' },
  { id: 2, time: '14:32:15 UTC', model: 'OpenAI GPT-4o', status: '200 OK', statusTone: 'emerald', entities: '12 masquées', duration: '842 ms', type: 'success' },
  { id: 3, time: '14:15:02 UTC', model: 'Claude 3.5 Sonnet', status: '429 Rate Limit', statusTone: 'amber', entities: '5 masquées', duration: '104 ms', type: 'error', severity: 'warning' },
  { id: 4, time: '13:58:44 UTC', model: 'Gemini 1.5 Pro', status: '200 OK', statusTone: 'emerald', entities: '23 masquées', duration: '915 ms', type: 'success' },
  { id: 5, time: '13:42:19 UTC', model: 'OpenAI GPT-4o', status: '504 Timeout', statusTone: 'amber', entities: '8 masquées', duration: '30 000 ms', type: 'error', severity: 'warning' },
];
