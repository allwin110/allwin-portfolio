// Case study copy is taken from the Obsidian vault: Cloud Orchestration Story,
// Cloud Orchestration Case Study, Global Resume V2 (Key Projects), Metrics Bank
// and Master Narrative. Nothing here is invented beyond light editing.

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectSection {
  label: string;
  title: string;
  body?: string[];
  list?: string[];
  image?: ProjectImage;
}

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  cover: ProjectImage;
  facts: { label: string; value: string }[];
  metric?: { value: string; label: string };
  sections: ProjectSection[];
  outcomes: string[];
  learnings?: string[];
  tags: string[];
}

const co = "/images/cloud-orchestration";

export const projectsData: Project[] = [
  {
    id: "cloud-orchestration",
    title: "Cloud Orchestration Platform",
    shortTitle: "Cloud Orchestration",
    category: "Enterprise infrastructure",
    summary:
      "Centralising provisioning, deployment monitoring, workload orchestration, RBAC and cluster visibility into one enterprise platform for infrastructure teams.",
    cover: { src: `${co}/workspace-overview.png`, alt: "Cloud Orchestration workspace overview dashboard", caption: "Workspace overview: deployment state, environments and notifications at a glance." },
    facts: [
      { label: "Role", value: "End-to-end UX lead" },
      { label: "Users", value: "Infra admins, DevOps engineers, platform operators" },
      { label: "Collaboration", value: "PMs, engineers, stakeholders" },
      { label: "Delivery", value: "React-aware implementation" },
    ],
    sections: [
      {
        label: "Background",
        title: "One platform for a moving system.",
        body: [
          "The platform was designed to simplify infrastructure provisioning, orchestration management and operational visibility for enterprise IT administrators and infrastructure teams.",
          "The objective: reduce operational friction for teams managing large-scale cloud environments while improving scalability, workflow clarity and deployment efficiency.",
        ],
      },
      {
        label: "The problem",
        title: "Fragmented, configuration-heavy workflows.",
        body: ["Operational visibility was limited, making it hard to understand deployment states, orchestration progress or tenant-level infrastructure conditions. New users struggled to onboard; experienced admins slowed down."],
        list: ["Deeply nested configuration structures", "Inconsistent workflow sequences", "Unclear infrastructure states", "Overloaded admin interfaces", "Complex RBAC hierarchy management", "Difficult provisioning flows"],
        image: { src: `${co}/catalogue.png`, alt: "Template catalogue listing deployment, container, VM and pipeline templates", caption: "Provisioning starts from a curated template catalogue instead of nested configuration." },
      },
      {
        label: "The people",
        title: "Highly technical users, many layers at once.",
        body: ["Users managed multiple infrastructure layers simultaneously while staying aware of system states, deployment dependencies and permission hierarchies. Large tables and high-density information raised cognitive load during critical work."],
        list: ["Infrastructure administrators", "DevOps engineers", "Platform operators", "Enterprise IT teams"],
      },
      {
        label: "My role",
        title: "From discovery to production collaboration.",
        list: ["UX research and workflow analysis", "Information architecture and workflow restructuring", "UX strategy, wireframing and interaction design", "AI-assisted research synthesis", "Responsive enterprise interface design", "Stakeholder and engineering collaboration", "Implementation-aware UX validation"],
      },
      {
        label: "AI-assisted workflow",
        title: "AI for synthesis. Cursor for validation.",
        body: [
          "AI tools summarised large PRDs, clustered infrastructure workflow patterns, identified repeated pain points and surfaced edge cases earlier in the process.",
          "Cursor-assisted workflows validated layout structures, responsive behaviour and enterprise table patterns, while GitLab preview deployments let stakeholders review production-like flows early.",
        ],
        image: { src: `${co}/cursor-workflow.png`, alt: "Workspace overview being built in Cursor next to its code", caption: "Cursor-assisted validation: the workspace layout tested in code, not just in frames." },
      },
      {
        label: "UX strategy",
        title: "Reduce complexity without removing capability.",
        list: ["Progressive disclosure for configuration-heavy workflows", "Less unnecessary hierarchy exposure", "Clearer infrastructure state visibility", "Simplified RBAC navigation", "Restructured provisioning sequences", "Optimised large enterprise data tables"],
        image: { src: `${co}/workspace-resources.png`, alt: "Workspace resources table with status, type and owner columns", caption: "Enterprise tables designed for scanning: status, type and ownership in predictable columns." },
      },
      {
        label: "Access control",
        title: "RBAC that reads like a sentence.",
        body: ["Role and permission hierarchies were flattened into a single readable view, so admins can see who has access to what without drilling through nested settings."],
        image: { src: `${co}/user-management-rbac.png`, alt: "User management screen showing roles and permissions per resource", caption: "User management: roles and permissions per resource in one table." },
      },
      {
        label: "Operational visibility",
        title: "Know what is running, and what failed.",
        body: ["Jobs, statuses and timestamps were brought into one monitoring view, improving orchestration state awareness for operators managing many tenants."],
        image: { src: `${co}/jobs-monitoring.png`, alt: "Jobs monitoring table with status badges", caption: "Jobs monitoring: orchestration progress and failures surfaced in one place." },
      },
      {
        label: "Systems & accessibility",
        title: "A foundation built to scale.",
        body: ["Reusable enterprise components, standardised interactions and predictable navigation created a UX foundation for future orchestration features. Accessibility work focused on visual hierarchy, scanning efficiency, table readability and reducing operational fatigue."],
      },
    ],
    outcomes: [
      "Clearer orchestration workflows",
      "Improved operational visibility",
      "Simplified provisioning experiences",
      "Improved workflow consistency",
      "Better stakeholder alignment",
      "Faster validation cycles through AI-assisted workflows and deployment previews",
    ],
    learnings: [
      "Enterprise UX is fundamentally about operational clarity.",
      "Workflow architecture matters more than visual polish.",
      "Progressive disclosure is critical in infrastructure-heavy platforms.",
    ],
    tags: ["Information architecture", "RBAC", "AI-assisted workflow", "Enterprise tables"],
  },
  {
    id: "ai-onboarding",
    title: "AI-Assisted Onboarding Platform",
    shortTitle: "AI Onboarding",
    category: "AI workflows",
    summary:
      "Enterprise onboarding reimagined through AI-assisted UX workflows and implementation-aware prototyping, reducing onboarding complexity by nearly 70%.",
    cover: { src: "/images/onboarding-dashboard.png", alt: "Onboarding executive dashboard", caption: "Executive onboarding dashboard." },
    metric: { value: "~70%", label: "less onboarding complexity" },
    facts: [
      { label: "Role", value: "Lead product designer" },
      { label: "Problem", value: "Slow onboarding process" },
      { label: "Approach", value: "AI-assisted UX, implementation-aware prototyping" },
      { label: "Impact", value: "~70% faster onboarding" },
    ],
    sections: [
      {
        label: "The problem",
        title: "A slow, complex onboarding process.",
        body: ["Onboarding was slow and complex for the teams running it, delaying adoption and stakeholder alignment across operational platforms."],
        image: { src: "/images/onboarding-tracker.png", alt: "New hire journey tracker", caption: "New-hire journey tracker." },
      },
      {
        label: "The approach",
        title: "AI-assisted workflows, validated in code.",
        body: ["I used AI-assisted UX processes to map the workflow and implementation-aware prototyping to validate it early, so the onboarding experience was tested in realistic conditions before handoff."],
        image: { src: "/images/onboarding-assistant.png", alt: "AI onboarding assistant interface", caption: "AI onboarding assistant." },
      },
      {
        label: "The workspace",
        title: "One place to run onboarding.",
        image: { src: "/images/onboarding-workspace.png", alt: "HR operations workspace", caption: "Operations workspace." },
      },
    ],
    outcomes: ["Onboarding complexity reduced by nearly 70%", "Faster user adoption timelines", "Better stakeholder alignment across operational platforms"],
    tags: ["AI workflows", "Dashboards", "Prototyping"],
  },
  {
    id: "cloud-director",
    title: "Enterprise Cloud Administration Platform",
    shortTitle: "Cloud Administration",
    category: "Design systems",
    summary:
      "UX modernisation and workflow restructuring through a Carbon Design System migration, improving accessibility, operational consistency and scalable interaction patterns.",
    cover: { src: "/images/cloud-director-dashboard.png", alt: "Cloud administration overview dashboard", caption: "Overview dashboard." },
    facts: [
      { label: "Role", value: "UX lead" },
      { label: "Problem", value: "Inconsistent UX patterns" },
      { label: "Action", value: "Carbon Design System migration" },
      { label: "Impact", value: "Improved accessibility" },
    ],
    sections: [
      {
        label: "The problem",
        title: "Inconsistent patterns across the platform.",
        body: ["Inconsistent UX patterns made the platform harder to learn and harder to make accessible, and created rework for teams."],
        image: { src: "/images/cloud-director-create.png", alt: "Create environment workflow", caption: "Create-environment workflow." },
      },
      {
        label: "The approach",
        title: "Migrate to Carbon, restructure the workflows.",
        body: ["I led UX modernisation and enterprise workflow restructuring on the Carbon Design System, contributing to design system alignment and implementation-aware workflow refinement."],
        image: { src: "/images/cloud-director-infra.png", alt: "Infrastructure view", caption: "Infrastructure view." },
      },
      {
        label: "Consistency",
        title: "Scalable interaction patterns.",
        image: { src: "/images/cloud-director-workloads.png", alt: "Workloads view", caption: "Workloads view." },
      },
    ],
    outcomes: ["Improved accessibility", "Operational consistency across the platform", "Scalable enterprise interaction patterns"],
    tags: ["Carbon Design System", "Accessibility", "Modernisation"],
  },
  {
    id: "developer-experience",
    title: "Developer Experience Platform",
    shortTitle: "Developer Experience",
    category: "Developer tooling",
    summary:
      "Developer-focused operational workflows and platform experiences supporting scalable infrastructure tooling, Kubernetes workloads and operational usability.",
    cover: { src: "/images/developer-experience-dashboard.png", alt: "Developer experience overview dashboard", caption: "Overview dashboard." },
    facts: [
      { label: "Role", value: "UX lead" },
      { label: "Users", value: "DevOps & platform engineers" },
      { label: "Focus", value: "Workflow clarity, responsive behaviour" },
      { label: "Delivery", value: "Implementation collaboration" },
    ],
    sections: [
      {
        label: "The focus",
        title: "Workflow clarity for infrastructure tooling.",
        body: ["The work focused on workflow clarity, responsive behaviour, enterprise usability and close implementation collaboration for developer-facing operational platforms."],
        image: { src: "/images/developer-experience-infra.png", alt: "Infrastructure clusters view", caption: "Infrastructure clusters." },
      },
      {
        label: "Workloads",
        title: "Operational usability at scale.",
        image: { src: "/images/developer-experience-workloads.png", alt: "Workloads management view", caption: "Workloads management." },
      },
      {
        label: "Observability",
        title: "Signals in one view.",
        image: { src: "/images/developer-experience-monitoring.png", alt: "Observability and monitoring view", caption: "Observability & monitoring." },
      },
    ],
    outcomes: ["Clearer developer workflows", "Responsive enterprise behaviour", "Scalable foundation for infrastructure tooling"],
    tags: ["Kubernetes", "Developer tooling", "Observability"],
  },
];

export function getProject(id: string) {
  return projectsData.find((project) => project.id === id);
}

export function getNextProject(id: string) {
  const index = projectsData.findIndex((project) => project.id === id);
  return projectsData[(index + 1) % projectsData.length];
}
