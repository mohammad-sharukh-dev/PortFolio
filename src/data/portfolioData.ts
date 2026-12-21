export interface SkillCategory {
  id: string;
  title: string;
  accent: 'violet' | 'cyan' | 'amber' | 'emerald' | 'rose' | 'indigo' | 'sky';
  tagline: string;
  items: string[];
}

export interface ClientEngagement {
  client: string;
  domain: string;
  accentColor: string;
  highlights: string[];
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  badge: string;
  engagements: ClientEngagement[];
}

export interface BlueprintNode {
  label: string;
  sublabel: string;
  accent: string;
}

export interface ArchitectureBlueprint {
  id: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  gradient: string;
  borderGlow: string;
  nodes: BlueprintNode[];
  capabilities: string[];
  stack: string[];
}

export const PROFILE = {
  name: 'Mohammad Sharukh',
  shortName: 'SHARUKH',
  role: 'Power Platform Developer',
  headlineRoles: [
    'Power Platform Architect',
    'Power Apps & Power Fx Engineer',
    'AI Builder & Automation Lead',
    'Dataverse & ALM Specialist',
    'MCP & Custom Connector Integrator',
  ],
  location: 'Noida, Uttar Pradesh, India',
  phone: '+91 6386762479',
  email: 'sharukhm8052@gmail.com',
  experienceYears: '5',
  summary:
    'Results-driven Power Platform Developer with 5 years of experience designing and delivering enterprise-grade Power Apps, Power Automate, and Power BI solutions for global organizations. Skilled in architecting secure Dataverse data models, building intelligent automations with AI Builder, and integrating enterprise systems through REST APIs, custom connectors, and MCP. Experienced in end-to-end SDLC delivery, requirements gathering, stakeholder collaboration, production support, Azure DevOps, CI/CD, and ALM best practices.',
  education: {
    degree: 'B.Tech in Computer Science',
    institution: 'FGIET, Raebareli, Uttar Pradesh',
    year: '2021',
  },
};

export const CORE_COMPETENCIES = [
  'Analytical Thinking',
  'Process Design',
  'Problem Solving',
  'Cross-Functional Collaboration',
  'Time Management',
  'Team Spirit',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'power-platform',
    title: 'Power Platform',
    accent: 'violet',
    tagline: 'Enterprise low-code apps, intelligent flows & analytics',
    items: [
      'Power Apps (Canvas & Model-Driven)',
      'Power Fx',
      'Power Automate',
      'Power BI (Dashboards, DAX, RLS)',
      'Power Pages',
      'AI Builder',
    ],
  },
  {
    id: 'dataverse-alm',
    title: 'Dataverse & ALM',
    accent: 'emerald',
    tagline: 'Scalable relational modeling & lifecycle governance',
    items: [
      'Tables & Relationships',
      'Business Rules',
      'Business Process Flows (BPFs)',
      'Security Roles',
      'Environment Variables',
      'Solution Management',
      'Data Modeling',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & ALM',
    accent: 'cyan',
    tagline: 'Automated deployments across Dev, Test & Prod',
    items: [
      'Azure DevOps',
      'Git Repos',
      'CI/CD Pipelines',
      'Application Lifecycle Management (ALM)',
    ],
  },
  {
    id: 'sharepoint',
    title: 'SharePoint',
    accent: 'sky',
    tagline: 'Modern portals, custom components & governance',
    items: [
      'SharePoint Online',
      'SPFx',
      'OOTB Solutions',
      'SharePoint Designer',
      'Permissions & Governance',
    ],
  },
  {
    id: 'integration',
    title: 'Data Sources & Integration',
    accent: 'amber',
    tagline: 'Cross-system interoperability & AI protocols',
    items: [
      'SharePoint Lists / Libraries',
      'Dataverse',
      'REST APIs',
      'Custom Connectors',
      'MCP (Model Context Protocol)',
      'Excel',
      'SQL Server',
    ],
  },
  {
    id: 'security',
    title: 'Security & Governance',
    accent: 'rose',
    tagline: 'Compliance-first enterprise data protection',
    items: [
      'Row-Level Security (RLS)',
      'Permissions Management',
      'Retention Policies',
    ],
  },
  {
    id: 'methodologies',
    title: 'Methodologies',
    accent: 'indigo',
    tagline: 'End-to-end delivery from discovery to L3 support',
    items: [
      'SDLC (Requirement to Production)',
      'Agile / Scrum',
      'UAT',
      'Production Support (L3)',
    ],
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'tcs',
    company: 'Tata Consultancy Services (TCS)',
    role: 'System Engineer',
    period: 'Jun 2025 – Present',
    badge: 'Current Role',
    engagements: [
      {
        client: 'Eli Lilly and Company',
        domain: 'Power Platform Development • Global Pharma',
        accentColor: 'from-fuchsia-500 via-purple-500 to-cyan-500',
        tags: [
          'Canvas Apps & Power Fx',
          'Dataverse Architecture',
          'AI Builder + Approvals',
          'Azure DevOps CI/CD',
          'L3 Production Support',
        ],
        highlights: [
          'Architect and maintain Power Apps Canvas Apps using Power Fx formulas, collections, and role-based UI, streamlining business workflows and strengthening data accuracy.',
          'Engineer secure, scalable Dataverse data models—tables, relationships, business rules, and security roles—underpinning enterprise application architecture.',
          'Integrate Power Apps with SharePoint, Dataverse, SQL Server, and Excel through standard and custom connectors, enabling seamless CRUD operations across enterprise systems.',
          'Build and optimize Power Automate solutions for multi-stage approvals, automated notifications, task routing, and business process automation, incorporating AI Builder for intelligent automation.',
          'Own solution deployments through Azure DevOps and CI/CD pipelines, applying robust ALM practices across development, test, and production environments.',
          'Partner with business analysts and stakeholders to translate requirements into scalable solution designs and provide L3 production support with structured root-cause troubleshooting.',
        ],
      },
      {
        client: 'Becton, Dickinson and Company (BD)',
        domain: 'Business Process Automation • MedTech',
        accentColor: 'from-cyan-500 via-blue-500 to-indigo-500',
        tags: [
          'Power Automate',
          'Conditional Logic',
          'Exception Handling',
          'Modular Design',
        ],
        highlights: [
          'Developed business process automations using Power Platform to reduce repetitive manual activities and improve operational efficiency.',
          'Configured automated triggers, conditional logic, approvals, notifications, and exception-handling scenarios based on business requirements.',
          'Improved automation reliability through structured execution monitoring, error handling, and modular solution design.',
        ],
      },
    ],
  },
  {
    id: 'sopra',
    company: 'Sopra Steria India',
    role: 'Senior Software Engineer',
    period: 'Oct 2021 – May 2025',
    badge: '3.7 Years',
    engagements: [
      {
        client: 'National Health Service (NHS)',
        domain: 'Power Platform & SharePoint • UK Healthcare',
        accentColor: 'from-amber-500 via-orange-500 to-rose-500',
        tags: [
          'Canvas Apps & Validations',
          'Dataverse BPFs',
          'Power BI DAX & RLS',
          'REST APIs',
          'SharePoint Governance',
        ],
        highlights: [
          'Delivered Power Apps Canvas Apps using advanced Power Fx formulas, collections, validations, and role-based UI to streamline critical operational processes.',
          'Designed Dataverse tables, relationships, and Business Process Flows (BPFs), applying validation business rules and granular security roles to meet complex compliance requirements.',
          'Transformed static reporting spreadsheets into interactive Power BI dashboards with complex DAX measures, automated data refresh, and Row-Level Security (RLS).',
          'Integrated applications and workflow automations with REST APIs and SharePoint Online data sources, enabling seamless cross-system interoperability.',
          'Managed SharePoint Online permissions, governance policies, and retention settings, safeguarding enterprise collaboration and compliance across operations.',
        ],
      },
    ],
  },
];

export const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: 'lilly-ai-platform',
    title: 'Enterprise Canvas, Dataverse & AI Approval Engine',
    client: 'Eli Lilly and Company',
    category: 'Low-Code Architecture + AI Builder',
    summary:
      'End-to-end role-based Canvas App ecosystem backed by relational Dataverse tables, AI Builder intelligence, multi-stage Power Automate routing, and automated Azure DevOps CI/CD promotion.',
    gradient: 'from-fuchsia-500/20 via-purple-500/10 to-cyan-500/20',
    borderGlow: 'hover:border-fuchsia-400/50',
    nodes: [
      { label: 'Canvas UI', sublabel: 'Power Fx & Role-Based Views', accent: 'bg-fuchsia-500' },
      { label: 'AI Builder', sublabel: 'Intelligent Document/Flow Logic', accent: 'bg-purple-500' },
      { label: 'Power Automate', sublabel: 'Multi-Stage Approvals & Routing', accent: 'bg-cyan-500' },
      { label: 'Dataverse + SQL', sublabel: 'Tables, Rules & Security Roles', accent: 'bg-emerald-500' },
      { label: 'Azure DevOps', sublabel: 'CI/CD ALM Dev → Test → Prod', accent: 'bg-amber-500' },
    ],
    capabilities: [
      'Role-based Canvas UI with Power Fx collections & strict data validation',
      'Multi-source CRUD across Dataverse, SQL Server, SharePoint & Excel',
      'Managed solution deployments via Azure DevOps pipelines & Environment Variables',
    ],
    stack: ['Power Apps', 'Power Fx', 'AI Builder', 'Power Automate', 'Dataverse', 'Azure DevOps'],
  },
  {
    id: 'nhs-bi-governance',
    title: 'Regulated Dataverse BPF & Power BI RLS Analytics',
    client: 'National Health Service (NHS)',
    category: 'Compliance & Executive Analytics',
    summary:
      'Transformed static healthcare reporting into interactive Power BI dashboards with DAX measures and Row-Level Security, paired with compliant Dataverse Business Process Flows.',
    gradient: 'from-amber-500/20 via-orange-500/10 to-rose-500/20',
    borderGlow: 'hover:border-amber-400/50',
    nodes: [
      { label: 'Operational App', sublabel: 'Canvas Validations & Power Fx', accent: 'bg-amber-500' },
      { label: 'Dataverse BPF', sublabel: 'Business Rules & Security Roles', accent: 'bg-orange-500' },
      { label: 'REST & SharePoint', sublabel: 'Cross-System Interoperability', accent: 'bg-rose-500' },
      { label: 'Power BI DAX', sublabel: 'Automated Refresh + RLS', accent: 'bg-yellow-500' },
    ],
    capabilities: [
      'Granular security roles & retention policies for strict healthcare compliance',
      'Automated Power BI refresh pipelines replacing manual spreadsheets',
      'Cross-system interoperability via REST APIs and SharePoint Online',
    ],
    stack: ['Power BI', 'DAX', 'RLS', 'Dataverse BPF', 'SharePoint Online', 'REST APIs'],
  },
  {
    id: 'bd-resilient-flows',
    title: 'Modular Exception-Handled Automation Suite',
    client: 'Becton, Dickinson and Company (BD)',
    category: 'Resilient Process Automation',
    summary:
      'Modular Power Automate workflows engineered with structured triggers, conditional routing, approvals, and resilient exception-handling for high-reliability operations.',
    gradient: 'from-cyan-500/20 via-sky-500/10 to-indigo-500/20',
    borderGlow: 'hover:border-cyan-400/50',
    nodes: [
      { label: 'Event Triggers', sublabel: 'Automated Signal Capture', accent: 'bg-cyan-500' },
      { label: 'Conditional Engine', sublabel: 'Dynamic Branching & Approvals', accent: 'bg-sky-500' },
      { label: 'Error Scopes', sublabel: 'Try/Catch & Exception Alerts', accent: 'bg-indigo-500' },
      { label: 'Run Telemetry', sublabel: 'Structured Execution Monitoring', accent: 'bg-emerald-500' },
    ],
    capabilities: [
      'Eliminated repetitive manual activities across operational workflows',
      'Structured execution monitoring and deterministic error recovery',
      'Reusable modular solution architecture for rapid scaling',
    ],
    stack: ['Power Automate', 'Conditional Logic', 'Error Handling', 'Modular ALM'],
  },
  {
    id: 'mcp-custom-connectors',
    title: 'Enterprise Custom Connectors & MCP Integration',
    client: 'Cross-Enterprise Capability',
    category: 'API & AI Protocol Interoperability',
    summary:
      'Bridging Power Platform applications with external enterprise APIs, SQL backends, and modern AI workflows via Custom Connectors and Model Context Protocol (MCP).',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    borderGlow: 'hover:border-emerald-400/50',
    nodes: [
      { label: 'Power Apps / Flows', sublabel: 'Consumer Layer', accent: 'bg-emerald-500' },
      { label: 'Custom Connectors', sublabel: 'OpenAPI & Auth Wrappers', accent: 'bg-teal-500' },
      { label: 'MCP & REST APIs', sublabel: 'Model Context Protocol Bridge', accent: 'bg-cyan-500' },
      { label: 'Enterprise Data', sublabel: 'SQL Server, SharePoint & Cloud', accent: 'bg-violet-500' },
    ],
    capabilities: [
      'Unified CRUD across heterogeneous enterprise data sources',
      'Secure credential & environment variable management across environments',
      'AI-ready interoperability combining REST APIs with MCP patterns',
    ],
    stack: ['MCP', 'Custom Connectors', 'REST APIs', 'SQL Server', 'Environment Variables'],
  },
  {
    id: 'ai-requirement-analyzer',
    title: 'AI Requirement Analyzer & Solution Architecting Suite',
    client: 'Featured AI Project',
    category: 'AI Builder • MCP • SDLC Automation',
    summary:
      'Intelligent requirement analysis platform that parses business requirement documents, extracts user stories, Dataverse entities, and approval rules via AI Builder & MCP, and auto-generates Azure DevOps backlog items.',
    gradient: 'from-indigo-500/20 via-sky-500/10 to-violet-500/20',
    borderGlow: 'hover:border-indigo-400/50',
    nodes: [
      { label: 'Requirement Intake', sublabel: 'BRDs, Notes & Prompts', accent: 'bg-indigo-500' },
      { label: 'AI Analyzer Engine', sublabel: 'NLP Entity & Rule Extraction', accent: 'bg-sky-500' },
      { label: 'MCP Context Bridge', sublabel: 'Connector & Schema Lookup', accent: 'bg-violet-500' },
      { label: 'Architecture Mapper', sublabel: 'Dataverse & Flow Blueprints', accent: 'bg-cyan-500' },
      { label: 'Azure DevOps Sync', sublabel: 'User Stories & ALM Backlog', accent: 'bg-emerald-500' },
    ],
    capabilities: [
      'Automated extraction of functional specs, Dataverse tables, and approval logic',
      'Gap & ambiguity detection with AI-assisted Power Platform recommendations',
      'One-click export of structured Epics and User Stories to Azure DevOps Boards',
    ],
    stack: ['AI Builder', 'MCP', 'Power Apps', 'Power Automate', 'Dataverse', 'Azure DevOps'],
  },
];
