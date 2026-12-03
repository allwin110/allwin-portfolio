export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectStep {
  title: string;
  body: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  contextTitle: string;
  context: string;
  challenge: string;
  challengePoints?: string[];
  solution: string;
  designWork: string[];
  results: string;
  metric?: { value: string; label: string };
  facts: ProjectFact[];
  approach?: ProjectStep[];
  outcomes?: string[];
  learnings?: string[];
  image: string;
  images?: string[];
  imageNames?: string[];
  tags: string[];
}

export const projectsData: Project[] = [
  {
    id: "cloud-orchestration",
    title: "Cloud Orchestration Platform",
    subtitle: "Enterprise Infrastructure Console",
    category: "Enterprise UX",
    description: "One workspace for provisioning, deployments, access control, and infrastructure monitoring across large-scale cloud environments.",
    contextTitle: "Operators need one view of a moving system.",
    context: "Infrastructure admins, DevOps engineers, and platform operators managed provisioning, Kubernetes orchestration, deployment lifecycles, access, and monitoring across separate, fragmented tools. The goal was to centralise that work into one enterprise experience without removing the control experts rely on.",
    challenge: "Infrastructure workflows were configuration-heavy and operationally fragmented, which made onboarding hard and added friction to critical admin tasks.",
    challengePoints: [
      "Deeply nested configuration structures",
      "Overloaded admin interfaces and dense tables",
      "Unclear orchestration and deployment states",
      "Confusing RBAC hierarchy management",
      "High cognitive load during provisioning",
    ],
    solution: "I led end-to-end UX, from discovery and information architecture to prototyping and production collaboration, simplifying operational complexity while keeping enterprise-level flexibility.",
    designWork: [
      "Restructured provisioning flows and reduced unnecessary hierarchy depth with progressive disclosure.",
      "Grouped related operational workflows and brought environment, pipeline, and deployment status into one overview.",
      "Designed a solution catalogue, clearer role-based access patterns, and responsive enterprise tables.",
    ],
    results: "Led UX for a platform that received strong usability audit scores for operational workflow clarity and infrastructure management experience.",
    facts: [
      { label: "Role", value: "UX Lead, end-to-end" },
      { label: "Users", value: "Infra admins, DevOps, platform operators" },
      { label: "Team", value: "PMs, engineers, stakeholders" },
      { label: "Delivery", value: "React-aware build collaboration" },
    ],
    approach: [
      { title: "PRD synthesis", body: "Used AI to summarise large infrastructure PRDs into workflow clusters, surfacing repeated patterns and edge-case configuration paths before wireframing." },
      { title: "Research clustering", body: "Grouped stakeholder feedback, recurring pain points, and dependency relationships to speed up discovery and validation." },
      { title: "Cursor prototypes", body: "Scaffolded React-aware layouts to test enterprise table behaviour and responsive interaction patterns early." },
      { title: "GitLab previews", body: "Shared production-like previews so stakeholders and engineers reviewed real flows, reducing ambiguity at handoff." },
    ],
    outcomes: [
      "Clearer orchestration workflows and infrastructure visibility",
      "Simplified provisioning and onboarding experiences",
      "Consistent, reusable enterprise components and table patterns",
      "Faster iteration and better UX–engineering alignment",
    ],
    learnings: [
      "Enterprise UX is fundamentally about operational clarity.",
      "Workflow architecture matters more than visual simplification.",
      "Progressive disclosure is critical in configuration-heavy products.",
    ],
    image: "/images/cloud-orchestration-dashboard.png",
    images: [
      "/images/cloud-orchestration-dashboard.png",
      "/images/cloud-orchestration-catalogue.png",
    ],
    imageNames: [
      "Workspace Overview Dashboard",
      "Solution & Pipeline Catalogue",
    ],
    tags: ["Enterprise UX", "Information Architecture", "RBAC", "AI-assisted workflow", "React-aware Prototyping"],
  },
  {
    id: "ai-onboarding",
    title: "AI-Powered Onboarding Platform",
    subtitle: "HR & IT Operations",
    category: "AI & Workflows",
    description: "An AI-assisted onboarding platform that gives HR and IT one shared view of tasks, owners, and progress, and cut HR onboarding time by 70%.",
    contextTitle: "A new-hire journey crosses many teams.",
    context: "HR and IT teams coordinated new-hire setup across email, spreadsheets, chat groups, and manual status updates, so no one had a reliable picture of where each hire stood.",
    challenge: "Ownership and progress were spread across separate tools, making hand-offs slow and outstanding tasks easy to miss.",
    challengePoints: [
      "Updates scattered across email, Excel, and chat",
      "No single owner view for HR, IT, and managers",
      "Manual status chasing before every start date",
    ],
    solution: "I designed a unified, AI-assisted onboarding workflow that makes ownership, task status, and follow-up visible to everyone involved, validated early through implementation-aware prototypes.",
    designWork: [
      "Mapped the hand-offs between HR, IT, hiring managers, and the new hire.",
      "Grouped onboarding tasks by owner and status in a shared operations workspace.",
      "Designed the executive dashboard, journey tracker, and AI assistant states for progress updates.",
    ],
    results: "Cut HR onboarding time by 70% and replaced scattered updates with one place to assign and track onboarding work.",
    metric: { value: "70%", label: "less HR onboarding time" },
    facts: [
      { label: "Role", value: "Lead product designer" },
      { label: "Users", value: "HR, IT, hiring managers, new hires" },
      { label: "Focus", value: "AI assistant, dashboards, tracking" },
      { label: "Method", value: "AI-assisted UX, prototyping" },
    ],
    outcomes: [
      "70% reduction in HR onboarding time",
      "One shared workspace instead of email, Excel, and chat",
      "Real-time progress visibility for HR, IT, and leadership",
    ],
    image: "/images/onboarding-dashboard.png",
    images: [
      "/images/onboarding-dashboard.png",
      "/images/onboarding-tracker.png",
      "/images/onboarding-workspace.png",
      "/images/onboarding-assistant.png",
    ],
    imageNames: [
      "Executive Onboarding Dashboard",
      "New Hire Journey Tracker",
      "HR Operations Workspace",
      "AI Onboarding Assistant",
    ],
    tags: ["AI HR Workflows", "Workflow Automation", "Dashboard Design", "Systems Thinking"],
  },
  {
    id: "cloud-director",
    title: "Cloud Director Platform Modernization",
    subtitle: "Enterprise Infrastructure Framework",
    category: "SaaS UX",
    description: "Three enterprise infrastructure applications unified on the Carbon Design System, with one navigation model and accessible, consistent patterns.",
    contextTitle: "Three tools had three operating models.",
    context: "Three legacy applications supported related infrastructure tasks but had grown with separate visual conventions, navigation, and components, creating design debt and high cognitive load.",
    challenge: "People had to relearn navigation and controls every time they moved between products, and inconsistent patterns made accessibility hard to guarantee.",
    challengePoints: [
      "Inconsistent navigation and interaction models",
      "Duplicated, diverging components across three apps",
      "Accessibility gaps from legacy patterns",
    ],
    solution: "I led the move to a Carbon Design System–based framework and a shared navigation model, so related infrastructure tasks behave the same way everywhere.",
    designWork: [
      "Audited the three applications to find repeated tasks and inconsistent patterns.",
      "Applied shared Carbon components to navigation, forms, and data views.",
      "Clarified paths for environment setup, infrastructure, and workload management.",
    ],
    results: "A consistent, more accessible product family built on shared Carbon patterns, with less context-switching between tools.",
    facts: [
      { label: "Role", value: "UX Lead" },
      { label: "Scope", value: "3 legacy apps → 1 framework" },
      { label: "System", value: "Carbon Design System" },
      { label: "Focus", value: "Consistency & accessibility" },
    ],
    outcomes: [
      "One navigation and interaction model across the product family",
      "Improved accessibility through standardised components",
      "Reduced design debt and UI rework for engineering",
    ],
    image: "/images/cloud-director-dashboard.png",
    images: [
      "/images/cloud-director-dashboard.png",
      "/images/cloud-director-create.png",
      "/images/cloud-director-infra.png",
      "/images/cloud-director-workloads.png",
    ],
    imageNames: [
      "Overview Dashboard",
      "Create Environment Workflow",
      "Infrastructure View",
      "Workloads View",
    ],
    tags: ["Carbon Design System", "Platform Migration", "Accessibility", "SaaS Modernization"],
  },
  {
    id: "developer-experience",
    title: "Developer Experience Platform",
    subtitle: "Kubernetes & GPU Workloads",
    category: "Enterprise UX",
    description: "A clearer operations view for Kubernetes clusters, GPU workloads, and infrastructure health, designed for platform and DevOps teams.",
    contextTitle: "Infrastructure teams need signal in the noise.",
    context: "Platform and DevOps teams configured clusters and GPU workloads while keeping track of utilisation and system health, in tools built around configuration rather than decisions.",
    challenge: "Configuration-heavy provisioning, limited telemetry visibility, and dense admin tables made workload and health information hard to scan.",
    challengePoints: [
      "Technical, configuration-first provisioning",
      "Limited visibility into telemetry and health",
      "Dense administration tables",
    ],
    solution: "I organised provisioning and monitoring around the decisions operators make at each stage, using Carbon layouts, progressive disclosure, and telemetry visualisation.",
    designWork: [
      "Structured cluster, workload, and resource information into clear groups.",
      "Used progressive disclosure to make configuration steps easier to follow.",
      "Designed observability views that bring health and utilisation signals together.",
    ],
    results: "Operators review cluster health, workload status, and resource signals in one operations view, on a scalable, developer-aware visual foundation.",
    facts: [
      { label: "Role", value: "UX Lead" },
      { label: "Users", value: "Platform & DevOps engineers" },
      { label: "Domain", value: "Kubernetes, GPU, observability" },
      { label: "System", value: "Carbon Design System" },
    ],
    outcomes: [
      "Guided provisioning instead of raw configuration",
      "Health and utilisation signals in one place",
      "Reusable patterns for future AI infrastructure features",
    ],
    image: "/images/developer-experience-dashboard.png",
    images: [
      "/images/developer-experience-dashboard.png",
      "/images/developer-experience-infra.png",
      "/images/developer-experience-workloads.png",
      "/images/developer-experience-monitoring.png",
    ],
    imageNames: [
      "Overview Dashboard",
      "Infrastructure Clusters View",
      "Workloads Management View",
      "Observability & Monitoring View",
    ],
    tags: ["Kubernetes UX", "GPU Workloads", "Information Architecture", "AI Orchestration"],
  },
];

export function getProject(id: string) {
  return projectsData.find((project) => project.id === id);
}

export function getNextProject(id: string) {
  const index = projectsData.findIndex((project) => project.id === id);
  return projectsData[(index + 1) % projectsData.length];
}
