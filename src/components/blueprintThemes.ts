export interface BlueprintThemeConfig {
  id: string;
  primaryHex: string;
  secondaryHex: string;
  pastelBlobA: string;
  pastelBlobB: string;
  spotlightRgba: string;
  cardSurface: string;
  cardBorder: string;
  selectorActiveBg: string;
  selectorActiveBorder: string;
  selectorBarGradient: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  clientText: string;
  pillBg: string;
  pillText: string;
  pillBorder: string;
  iconColor: string;
  nodeActiveRing: string;
  nodeDotBg: string;
}

export interface TopologyNodePosition {
  xPct: number;
  yPct: number;
  svgX: number;
  svgY: number;
  techDetail: string;
  tag: string;
}

export interface TopologyEdge {
  from: number;
  to: number;
  curveOffset?: number;
}

export interface BlueprintTopologyConfig {
  positions: TopologyNodePosition[];
  edges: TopologyEdge[];
}

export const BLUEPRINT_THEMES: Record<string, BlueprintThemeConfig> = {
  'lilly-ai-platform': {
    id: 'lilly-ai-platform',
    primaryHex: '#d946ef',
    secondaryHex: '#7c3aed',
    pastelBlobA: 'bg-fuchsia-300/30',
    pastelBlobB: 'bg-violet-300/30',
    spotlightRgba: 'rgba(217, 70, 239, 0.08)',
    cardSurface: 'from-fuchsia-50/85 via-white to-violet-50/75',
    cardBorder: 'border-fuchsia-200/90',
    selectorActiveBg: 'from-fuchsia-50/90 via-white to-violet-50/80',
    selectorActiveBorder: 'border-fuchsia-400/70',
    selectorBarGradient: 'from-fuchsia-500 to-violet-600',
    badgeBg: 'bg-fuchsia-100/90',
    badgeText: 'text-fuchsia-800',
    badgeBorder: 'border-fuchsia-300',
    clientText: 'text-fuchsia-700',
    pillBg: 'bg-fuchsia-50',
    pillText: 'text-fuchsia-800',
    pillBorder: 'border-fuchsia-200',
    iconColor: 'text-fuchsia-600',
    nodeActiveRing: 'ring-fuchsia-400/50 border-fuchsia-400',
    nodeDotBg: 'bg-fuchsia-500',
  },
  'nhs-bi-governance': {
    id: 'nhs-bi-governance',
    primaryHex: '#10b981',
    secondaryHex: '#0d9488',
    pastelBlobA: 'bg-emerald-300/30',
    pastelBlobB: 'bg-teal-300/30',
    spotlightRgba: 'rgba(16, 185, 129, 0.08)',
    cardSurface: 'from-emerald-50/85 via-white to-teal-50/75',
    cardBorder: 'border-emerald-200/90',
    selectorActiveBg: 'from-emerald-50/90 via-white to-teal-50/80',
    selectorActiveBorder: 'border-emerald-400/70',
    selectorBarGradient: 'from-emerald-500 to-teal-600',
    badgeBg: 'bg-emerald-100/90',
    badgeText: 'text-emerald-800',
    badgeBorder: 'border-emerald-300',
    clientText: 'text-emerald-700',
    pillBg: 'bg-emerald-50',
    pillText: 'text-emerald-800',
    pillBorder: 'border-emerald-200',
    iconColor: 'text-emerald-600',
    nodeActiveRing: 'ring-emerald-400/50 border-emerald-400',
    nodeDotBg: 'bg-emerald-500',
  },
  'bd-resilient-flows': {
    id: 'bd-resilient-flows',
    primaryHex: '#06b6d4',
    secondaryHex: '#2563eb',
    pastelBlobA: 'bg-cyan-300/30',
    pastelBlobB: 'bg-blue-300/30',
    spotlightRgba: 'rgba(6, 182, 212, 0.08)',
    cardSurface: 'from-cyan-50/85 via-white to-blue-50/75',
    cardBorder: 'border-cyan-200/90',
    selectorActiveBg: 'from-cyan-50/90 via-white to-blue-50/80',
    selectorActiveBorder: 'border-cyan-400/70',
    selectorBarGradient: 'from-cyan-500 to-blue-600',
    badgeBg: 'bg-cyan-100/90',
    badgeText: 'text-cyan-800',
    badgeBorder: 'border-cyan-300',
    clientText: 'text-cyan-700',
    pillBg: 'bg-cyan-50',
    pillText: 'text-cyan-800',
    pillBorder: 'border-cyan-200',
    iconColor: 'text-cyan-600',
    nodeActiveRing: 'ring-cyan-400/50 border-cyan-400',
    nodeDotBg: 'bg-cyan-500',
  },
  'mcp-custom-connectors': {
    id: 'mcp-custom-connectors',
    primaryHex: '#f59e0b',
    secondaryHex: '#f43f5e',
    pastelBlobA: 'bg-amber-300/30',
    pastelBlobB: 'bg-rose-300/30',
    spotlightRgba: 'rgba(245, 158, 11, 0.08)',
    cardSurface: 'from-amber-50/85 via-white to-rose-50/75',
    cardBorder: 'border-amber-200/90',
    selectorActiveBg: 'from-amber-50/90 via-white to-rose-50/80',
    selectorActiveBorder: 'border-amber-400/70',
    selectorBarGradient: 'from-amber-500 to-rose-500',
    badgeBg: 'bg-amber-100/90',
    badgeText: 'text-amber-800',
    badgeBorder: 'border-amber-300',
    clientText: 'text-amber-700',
    pillBg: 'bg-amber-50',
    pillText: 'text-amber-800',
    pillBorder: 'border-amber-200',
    iconColor: 'text-amber-600',
    nodeActiveRing: 'ring-amber-400/50 border-amber-400',
    nodeDotBg: 'bg-amber-500',
  },
  'ai-requirement-analyzer': {
    id: 'ai-requirement-analyzer',
    primaryHex: '#6366f1',
    secondaryHex: '#0ea5e9',
    pastelBlobA: 'bg-indigo-300/30',
    pastelBlobB: 'bg-sky-300/30',
    spotlightRgba: 'rgba(99, 102, 241, 0.08)',
    cardSurface: 'from-indigo-50/85 via-white to-sky-50/75',
    cardBorder: 'border-indigo-200/90',
    selectorActiveBg: 'from-indigo-50/90 via-white to-sky-50/80',
    selectorActiveBorder: 'border-indigo-400/70',
    selectorBarGradient: 'from-indigo-500 to-sky-500',
    badgeBg: 'bg-indigo-100/90',
    badgeText: 'text-indigo-800',
    badgeBorder: 'border-indigo-300',
    clientText: 'text-indigo-700',
    pillBg: 'bg-indigo-50',
    pillText: 'text-indigo-800',
    pillBorder: 'border-indigo-200',
    iconColor: 'text-indigo-600',
    nodeActiveRing: 'ring-indigo-400/50 border-indigo-400',
    nodeDotBg: 'bg-indigo-500',
  },
};

/**
 * Coordinates map directly onto an 800x320 SVG viewBox:
 * svgX = (xPct / 100) * 800, svgY = (yPct / 100) * 320
 */
export const BLUEPRINT_TOPOLOGIES: Record<string, BlueprintTopologyConfig> = {
  'lilly-ai-platform': {
    positions: [
      {
        xPct: 17,
        yPct: 26,
        svgX: 136,
        svgY: 83,
        tag: 'Power Fx • Collections',
        techDetail:
          'Role-based Canvas App UI built with modular Power Fx formulas, in-memory collections, and strict client-side data validation.',
      },
      {
        xPct: 50,
        yPct: 20,
        svgX: 400,
        svgY: 64,
        tag: 'AI Enrichment',
        techDetail:
          'AI Builder models extract, classify, and enrich incoming workflow payloads to drive intelligent routing decisions.',
      },
      {
        xPct: 83,
        yPct: 26,
        svgX: 664,
        svgY: 83,
        tag: 'Multi-Stage Flows',
        techDetail:
          'Power Automate orchestrates parallel and sequential multi-stage approvals, task routing, and automated stakeholder alerts.',
      },
      {
        xPct: 32,
        yPct: 76,
        svgX: 256,
        svgY: 243,
        tag: 'Relational Core',
        techDetail:
          'Dataverse tables, 1:N/N:N relationships, business rules, and granular security roles integrated with SQL Server & SharePoint CRUD.',
      },
      {
        xPct: 72,
        yPct: 76,
        svgX: 576,
        svgY: 243,
        tag: 'CI/CD • ALM',
        techDetail:
          'Managed solution packaging and automated Dev → Test → Prod deployments via Azure DevOps Git Repos, CI/CD pipelines & Environment Variables.',
      },
    ],
    edges: [
      { from: 0, to: 1, curveOffset: -24 },
      { from: 1, to: 2, curveOffset: -24 },
      { from: 0, to: 3, curveOffset: -30 },
      { from: 2, to: 3, curveOffset: 24 },
      { from: 3, to: 4, curveOffset: 22 },
    ],
  },
  'nhs-bi-governance': {
    positions: [
      {
        xPct: 18,
        yPct: 28,
        svgX: 144,
        svgY: 90,
        tag: 'Canvas Validations',
        techDetail:
          'Operational Power Apps Canvas UI using advanced Power Fx formulas, collections, and compliance-focused form validations.',
      },
      {
        xPct: 56,
        yPct: 24,
        svgX: 448,
        svgY: 77,
        tag: 'BPF & Security Roles',
        techDetail:
          'Dataverse tables, Business Process Flows (BPFs), validation business rules, and granular security roles tailored for NHS compliance.',
      },
      {
        xPct: 26,
        yPct: 76,
        svgX: 208,
        svgY: 243,
        tag: 'API & Governance',
        techDetail:
          'Cross-system interoperability connecting REST APIs and SharePoint Online libraries with governed permissions and retention policies.',
      },
      {
        xPct: 78,
        yPct: 72,
        svgX: 624,
        svgY: 230,
        tag: 'DAX & Row-Level Security',
        techDetail:
          'Interactive Power BI dashboards replacing static spreadsheets—powered by complex DAX measures, automated refresh, and strict RLS.',
      },
    ],
    edges: [
      { from: 0, to: 1, curveOffset: -22 },
      { from: 0, to: 2, curveOffset: -24 },
      { from: 1, to: 3, curveOffset: 26 },
      { from: 2, to: 3, curveOffset: 22 },
    ],
  },
  'bd-resilient-flows': {
    positions: [
      {
        xPct: 17,
        yPct: 50,
        svgX: 136,
        svgY: 160,
        tag: 'Automated Triggers',
        techDetail:
          'Deterministic event triggers capturing operational signals and eliminating repetitive manual activities.',
      },
      {
        xPct: 50,
        yPct: 23,
        svgX: 400,
        svgY: 74,
        tag: 'Branching & Approvals',
        techDetail:
          'Conditional routing expressions, multi-path approvals, and automated notifications aligned to business SLAs.',
      },
      {
        xPct: 50,
        yPct: 77,
        svgX: 400,
        svgY: 246,
        tag: 'Try / Catch Scopes',
        techDetail:
          'Structured exception-handling scopes with retry policies, graceful fallback paths, and instant failure diagnostics.',
      },
      {
        xPct: 83,
        yPct: 50,
        svgX: 664,
        svgY: 160,
        tag: 'Modular Telemetry',
        techDetail:
          'Execution monitoring and modular solution design delivering high automation reliability across operations.',
      },
    ],
    edges: [
      { from: 0, to: 1, curveOffset: -26 },
      { from: 1, to: 2, curveOffset: 28 },
      { from: 1, to: 3, curveOffset: -26 },
      { from: 2, to: 3, curveOffset: 26 },
    ],
  },
  'mcp-custom-connectors': {
    positions: [
      {
        xPct: 17,
        yPct: 50,
        svgX: 136,
        svgY: 160,
        tag: 'Low-Code Clients',
        techDetail:
          'Power Apps and Power Automate solutions consuming unified enterprise services with zero boilerplate.',
      },
      {
        xPct: 50,
        yPct: 23,
        svgX: 400,
        svgY: 74,
        tag: 'OpenAPI Wrappers',
        techDetail:
          'Custom Connectors wrapping enterprise endpoints with OAuth/API authentication and environment-variable-driven base URLs.',
      },
      {
        xPct: 50,
        yPct: 77,
        svgX: 400,
        svgY: 246,
        tag: 'Model Context Protocol',
        techDetail:
          'MCP & REST API integration layer exposing structured enterprise context and tool actions for AI-ready workflows.',
      },
      {
        xPct: 83,
        yPct: 50,
        svgX: 664,
        svgY: 160,
        tag: 'SQL • SP • Cloud',
        techDetail:
          'Seamless CRUD interoperability across SQL Server, SharePoint Online, Dataverse, and external enterprise APIs.',
      },
    ],
    edges: [
      { from: 0, to: 1, curveOffset: -26 },
      { from: 0, to: 2, curveOffset: 26 },
      { from: 1, to: 2, curveOffset: 24 },
      { from: 1, to: 3, curveOffset: -26 },
      { from: 2, to: 3, curveOffset: 26 },
    ],
  },
  'ai-requirement-analyzer': {
    positions: [
      {
        xPct: 16,
        yPct: 28,
        svgX: 128,
        svgY: 90,
        tag: 'BRD & Prompt Parser',
        techDetail:
          'Captures stakeholder BRDs, meeting notes, and feature prompts inside a clean Power Apps Canvas intake interface.',
      },
      {
        xPct: 50,
        yPct: 22,
        svgX: 400,
        svgY: 70,
        tag: 'AI Extraction & Scoring',
        techDetail:
          'AI Builder + LLM pipelines classify functional vs. non-functional requirements, surface ambiguities, and score readiness.',
      },
      {
        xPct: 84,
        yPct: 28,
        svgX: 672,
        svgY: 90,
        tag: 'MCP Schema Context',
        techDetail:
          'Model Context Protocol queries existing Dataverse tables, custom connectors, and environment variables to prevent duplication.',
      },
      {
        xPct: 33,
        yPct: 76,
        svgX: 264,
        svgY: 243,
        tag: 'Entity & Flow Generator',
        techDetail:
          'Maps extracted specs into proposed Dataverse relationships, security roles, and Power Automate approval branches.',
      },
      {
        xPct: 72,
        yPct: 76,
        svgX: 576,
        svgY: 243,
        tag: 'DevOps Backlog Sync',
        techDetail:
          'Automatically creates structured Epics, User Stories, and acceptance criteria directly in Azure DevOps Boards.',
      },
    ],
    edges: [
      { from: 0, to: 1, curveOffset: -24 },
      { from: 1, to: 2, curveOffset: -24 },
      { from: 1, to: 3, curveOffset: 20 },
      { from: 2, to: 3, curveOffset: 26 },
      { from: 3, to: 4, curveOffset: 20 },
    ],
  },
};
