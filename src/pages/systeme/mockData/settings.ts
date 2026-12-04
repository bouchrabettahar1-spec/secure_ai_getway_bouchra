export type DemoState =
  | "normal"
  | "unsaved"
  | "validation-error"
  | "loading"
  | "server-error"
  | "empty-usage";

export type UsageRow = {
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
};

const makeRows = (
  values: Array<[string, string, number, number, number]>,
): UsageRow[] =>
  values.map(([provider, model, requests, inputTokens, outputTokens]) => ({
    provider,
    model,
    requests,
    inputTokens,
    outputTokens,
  }));

export const settingsMockData = {
  demoStateNames: [
    "normal",
    "unsaved",
    "validation-error",
    "loading",
    "server-error",
    "empty-usage",
  ] as DemoState[],
  activePolicies: Array.from({ length: 47 }, (_, index) => ({
    id: index + 1,
    active: true,
  })),
  brand: {
    eyebrow: "PASSERELLE IA",
    name: "Secure AI Gateway",
    profileInitials: "BB",
    profileName: "Boummil Djamel",
    profileRole: "Admin / Security Ops",
    profileMenuLabel: "Menu profil",
  },
  navigation: {
    activePath: "/settings",
    activeLabel: "Paramètres Système",
    policyCountLabel: "actives",
    items: [
      {
        id: "gateway",
        href: "#",
        icon: "home",
        lines: ["Passerelle & Requêtes"],
      },
      {
        id: "policies",
        href: "#",
        icon: "description",
        lines: ["Règles &", "Politiques"],
        showPolicyCount: true,
      },
      {
        id: "audits",
        href: "#",
        icon: "bar_chart",
        lines: ["Journaux & Audits"],
      },
      {
        id: "settings",
        href: "/settings",
        icon: "settings",
        lines: ["Paramètres Système"],
      },
    ],
  },
  topBar: {
    notificationsLabel: "Notifications",
    stateJournalLabel: "Journal d'état",
  },
  page: {
    title: "Paramètres Système",
    subtitle:
      "Configuration du fournisseur LLM, des seuils de confiance et du masquage",
    statusLabel: "Opérationnel",
    policiesLabel: "politiques actives",
    updatedAt: Date.now() - 8 * 60_000,
    updatedPrefix: "Mis à jour : il y a",
    updatedSuffix: "min",
    demoBanner:
      "Mode démonstration: ces paramètres ne sont pas encore appliqués par le serveur.",
  },
  serverError: {
    title: "Serveur distant temporairement injoignable",
    description:
      "Impossible de synchroniser les métriques système. Les règles de masquage locales continuent de s'appliquer.",
    retryLabel: "Réessayer",
  },
  providers: {
    title: "Fournisseurs LLM",
    description: "Routage et activation des modèles connectés",
    configuredLabel: "configurés",
    defaultProviderLabel: "Fournisseur par défaut pour l'analyse",
    apiNote: "Les clés API sont définies sur le serveur.",
    selectIcon: "expand_more",
    testerLabel: "Tester",
    soonBadge: "Bientôt",
    connectedStatus: "Configuré",
    missingStatus: "Non configuré",
    unavailableModel: "Non sélectionné",
    missingTesterLabel: "Tester la connexion",
    defaultProviderId: "openai",
    defaultOptions: [
      { id: "openai", label: "OpenAI — Modèle Général" },
      { id: "anthropic", label: "Anthropic — Modèle Analytique" },
      { id: "google", label: "Google — Modèle Multimodal" },
      {
        id: "other",
        label: "Autre / API compatible (Non configuré)",
        disabled: true,
      },
    ],
    list: [
      {
        id: "openai",
        name: "OpenAI",
        configured: true,
        enabled: true,
        selectedModel: "Modèle Général",
        modelOptions: [
          "Modèle Général",
          "Modèle Rapide",
          "Modèle Raisonnement",
        ],
      },
      {
        id: "anthropic",
        name: "Anthropic",
        configured: true,
        enabled: true,
        selectedModel: "Modèle Analytique",
        modelOptions: ["Modèle Analytique", "Modèle Synthèse"],
      },
      {
        id: "google",
        name: "Google",
        configured: true,
        enabled: true,
        selectedModel: "Modèle Multimodal",
        modelOptions: ["Modèle Multimodal", "Modèle Flash"],
      },
      {
        id: "other",
        name: "Autre / API compatible",
        configured: false,
        enabled: false,
        selectedModel: "Non sélectionné",
        modelOptions: ["Non sélectionné"],
      },
    ],
  },
  confidence: {
    title: "Seuils de confiance",
    description: "Décision d'anonymisation automatique et d'arbitrage",
    automaticLabel: "Masquage automatique (≥ seuil)",
    automaticHelp:
      "Toute entité détectée avec un score égal ou supérieur sera immédiatement masquée sans intervention.",
    automaticDefault: 85,
    automaticMin: 50,
    automaticMax: 100,
    reviewLabel: "Révision humaine (intervalle d'incertitude)",
    lowLabel: "Seuil bas",
    highLabel: "Seuil haut",
    lowDefault: 40,
    lowMin: 10,
    lowMax: 90,
    highDefault: 85,
    highMin: 20,
    highMax: 100,
    reviewHelp: "Les décisions de révision sont définies par les politiques.",
    languageThresholdsLabel: "Seuils adaptés par langue",
    soonBadge: "Bientôt",
    validationTitle: "Erreur de validation de seuil",
    validationMessage:
      "Le seuil bas de révision ne peut pas excéder le seuil haut de masquage.",
    validationLow: 90,
    validationHigh: 70,
    languageThresholds: [
      { language: "Français", value: 80 },
      { language: "Arabe", value: 82 },
      { language: "Darija", value: 75 },
      { language: "Anglais", value: 85 },
    ],
  },
  retention: {
    title: "Conservation des données",
    description: "Purge automatique et durée des tables de dé-masquage",
    mappingLabel: "Table de correspondance",
    mappingValue: 60,
    mappingMin: 5,
    mappingMax: 1440,
    mappingUnit: "minutes",
    mappingHelp: "Table volatile en mémoire RAM",
    auditLabel: "Historique d'audit",
    auditValue: 30,
    auditMin: 1,
    auditMax: 365,
    auditUnit: "jours",
    auditHelp: "Conservation des métadonnées",
    soonBadge: "Bientôt",
    info:
      "Les tables de correspondance sont supprimées à l'expiration.",
  },
  languages: {
    title: "Langues & écritures",
    description: "Prise en charge linguistique pour l'analyse lexicale",
    activeLabel: "actives",
    soonBadge: "Bientôt",
    items: [
      {
        id: "french",
        name: "Français",
        description: "Détection en français",
        active: true,
      },
      {
        id: "arabic",
        name: "Arabe standard moderne",
        description: "Détection en arabe standard",
        active: true,
      },
      {
        id: "english",
        name: "Anglais",
        description: "Détection en anglais",
        active: true,
      },
      {
        id: "darija",
        name: "Darija / Arabizi (normalisation)",
        description:
          "Normalisation des chiffres-lettres (ex. 3, 7, 9)",
        active: true,
        disabled: true,
        soon: true,
      },
    ],
  },
  masking: {
    title: "Comportement du masquage",
    description: "Stratégies d'obfuscation et intégrité contextuelle",
    substitutionLabel: "Type de substitution des données sensibles",
    soonBadge: "Bientôt",
    options: [
      {
        id: "token",
        label: "Jeton typé",
        description: "[PERSONNE_1]",
        disabled: false,
      },
      {
        id: "pseudo",
        label: "Pseudonyme réaliste",
        description: "Remplacement par un nom fictif réaliste.",
        disabled: true,
        soon: true,
      },
    ],
    defaultOption: "token",
    behaviors: [
      {
        id: "session",
        label: "Cohérence de session",
        description:
          "Assure le même pseudonyme ou jeton sur l'ensemble d'une conversation",
        enabled: true,
      },
      {
        id: "response",
        label: "Vérifier la réponse du LLM avant restitution",
        description:
          "Contrôle la réponse du LLM avant restitution des valeurs.",
        enabled: true,
        disabled: true,
        soon: true,
      },
    ],
  },
  system: {
    title: "État du système",
    description: "Synthèse instantanée de l'infrastructure de filtrage",
    serverLabel: "État du serveur",
    serverValue: "Opérationnel",
    activePoliciesLabel: "Politiques actives",
    activeLabel: "actives",
    updateLabel: "Dernière mise à jour des paramètres",
    updatedValue: "Aujourd'hui à 16:40",
    healthLabel: "Santé du serveur",
    healthValue: "OK",
  },
  usage: {
    title: "Consommation par modèle",
    description:
      "Volume de trafic traité et répartition des jetons linguistiques",
    periodOptions: [
      { id: "7d", label: "7 jours" },
      { id: "30d", label: "30 jours" },
      { id: "90d", label: "90 jours" },
    ],
    defaultPeriodId: "30d",
    requestLabel: "Total des requêtes",
    inputLabel: "Tokens d'entrée",
    outputLabel: "Tokens de sortie",
    inputDescription: "Envoyés aux LLM",
    outputDescription: "Reçus des LLM",
    chartTitle: "Répartition par modèle (millions de tokens)",
    chartInputLegend: "Tokens d'entrée",
    chartOutputLegend: "Tokens de sortie",
    chartMillionSuffix: "M",
    millionTokenScale: 1_000_000,
    chartMaxHeightPercent: 85,
    totalRowLabel: "Total général",
    modelCountSuffix: "modèles actifs",
    tableHeaders: [
      "Fournisseur",
      "Modèle",
      "Requêtes",
      "Tokens d'entrée",
      "Tokens de sortie",
      "Total jetons",
    ],
    footnote: "Volumes rapportés par les fournisseurs LLM.",
    emptyTitle: "Aucune requête sur cette période",
    emptyDescription:
      "Aucun flux n'a transité par la passerelle de masquage pour l'intervalle sélectionné.",
    emptyResetLabel: "Réinitialiser la période",
    deltaSuffix: "vs période précédente",
    emptyIcon: "query_stats",
    periods: {
      "7d": {
        current: makeRows([
          ["Fournisseur 1", "Modèle A", 3312, 480_000, 210_000],
          ["Fournisseur 2", "Modèle B", 2160, 300_000, 130_000],
          ["Fournisseur 3", "Modèle C", 1208, 240_000, 100_000],
        ]),
        previous: makeRows([
          ["Fournisseur 1", "Modèle A", 3000, 420_000, 180_000],
          ["Fournisseur 2", "Modèle B", 1950, 280_000, 120_000],
          ["Fournisseur 3", "Modèle C", 1090, 220_000, 90_000],
        ]),
      },
      "30d": {
        current: makeRows([
          ["Fournisseur 1", "Modèle A", 14_210, 2_100_000, 950_000],
          ["Fournisseur 2", "Modèle B", 9_180, 1_300_000, 550_000],
          ["Fournisseur 3", "Modèle C", 5_102, 720_000, 340_000],
        ]),
        previous: makeRows([
          ["Fournisseur 1", "Modèle A", 12_640, 1_900_000, 820_000],
          ["Fournisseur 2", "Modèle B", 7_950, 1_180_000, 480_000],
          ["Fournisseur 3", "Modèle C", 4_758, 660_000, 300_000],
        ]),
      },
      "90d": {
        current: makeRows([
          ["Fournisseur 1", "Modèle A", 42_450, 6_500_000, 2_800_000],
          ["Fournisseur 2", "Modèle B", 27_000, 4_200_000, 1_750_000],
          ["Fournisseur 3", "Modèle C", 15_246, 2_500_000, 1_100_000],
        ]),
        previous: makeRows([
          ["Fournisseur 1", "Modèle A", 39_700, 6_100_000, 2_600_000],
          ["Fournisseur 2", "Modèle B", 24_600, 3_900_000, 1_600_000],
          ["Fournisseur 3", "Modèle C", 14_020, 2_300_000, 1_000_000],
        ]),
      },
    } satisfies Record<string, { current: UsageRow[]; previous: UsageRow[] }>,
  },
  saveBar: {
    ariaLabel: "Actions de sauvegarde",
    title: "Vous avez des modifications non enregistrées",
    description: "Les paramètres resteront locaux à cette démonstration.",
    cancelLabel: "Annuler",
    saveLabel: "Enregistrer les paramètres",
    toastTitle: "Paramètres conservés localement",
    toastDescription:
      "Ces paramètres ne sont pas encore appliqués par le serveur.",
    dismissLabel: "Fermer la confirmation",
  },
} as const;

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("fr-FR").format(value);
}

export function formatRelativeUpdate(
  timestamp: number,
  prefix: string,
  suffix: string,
): string {
  const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60_000));
  return `${prefix} ${minutes} ${suffix}`;
}

export function getUsageTotals(rows: UsageRow[]) {
  return rows.reduce(
    (totals, row) => ({
      requests: totals.requests + row.requests,
      inputTokens: totals.inputTokens + row.inputTokens,
      outputTokens: totals.outputTokens + row.outputTokens,
    }),
    { requests: 0, inputTokens: 0, outputTokens: 0 },
  );
}

export function getPeriodDelta(currentRows: UsageRow[], previousRows: UsageRow[]) {
  const currentRequests = getUsageTotals(currentRows).requests;
  const previousRequests = getUsageTotals(previousRows).requests;
  if (previousRequests === 0) return 0;
  return ((currentRequests - previousRequests) / previousRequests) * 100;
}
