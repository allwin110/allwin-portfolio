// Case study copy is taken from the Obsidian vault: Cloud Orchestration Story,
// Cloud Orchestration Case Study, Global Resume V2 (Key Projects), Metrics Bank
// and Master Narrative. Each case is told as a story: the moment, the insight,
// the moves, what changed. Nothing here is invented beyond light editing; the
// scenes that illustrate it are recreated in code, with illustrative names and
// numbers, because the shipped products are under NDA.

import type { SceneId } from "@/components/scenes/scenes";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectScene {
  id: SceneId;
  /** What the scene shows, for the caption and for assistive tech. */
  caption: string;
}

export interface ProjectSection {
  label: string;
  title: string;
  body?: string[];
  list?: string[];
  scene?: ProjectScene;
  image?: ProjectImage;
}

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  /** The story in one line. */
  hook: string;
  summary: string;
  /** The share image, from the shipped product. */
  cover: ProjectImage;
  /** The moment that opens the case, recreated in code. */
  coverScene: ProjectScene;
  facts: { label: string; value: string }[];
  metric?: { value: string; label: string };
  sections: ProjectSection[];
  /** Sanitised screens from the shipped product, where they can be shown. */
  shipped?: ProjectImage[];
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
    hook: "From a maze of nested config to a calm control room.",
    summary:
      "Centralising provisioning, deployment monitoring, workload orchestration, RBAC and cluster visibility into one enterprise platform for infrastructure teams.",
    cover: { src: `${co}/workspace-overview.png`, alt: "Cloud Orchestration workspace overview dashboard", caption: "Workspace overview: deployment state, environments and notifications at a glance." },
    coverScene: { id: "co-workspace", caption: "The workspace: every environment and its state on one screen, with a new one provisioning in place." },
    facts: [
      { label: "Role", value: "End-to-end UX lead" },
      { label: "Users", value: "Infra admins, DevOps engineers, platform operators" },
      { label: "Collaboration", value: "PMs, engineers, stakeholders" },
      { label: "Delivery", value: "React-aware implementation" },
    ],
    sections: [
      {
        label: "The moment",
        title: "Every deploy started in a maze.",
        body: [
          "Infrastructure teams were running large cloud estates through configuration-heavy workflows. Settings sat several levels deep, the same task followed a different sequence in different places, and the state of a deployment was often a guess.",
          "New users found the Kubernetes setup intimidating. Experienced admins slowed down. Both were doing critical work with the least clarity at exactly the moments that mattered.",
        ],
        list: ["Deeply nested configuration", "Inconsistent workflow sequences", "Unclear infrastructure states", "Overloaded admin interfaces", "Complex RBAC hierarchies", "Difficult provisioning flows"],
      },
      {
        label: "The people",
        title: "Experts, holding many layers at once.",
        body: ["Infrastructure admins, DevOps engineers and platform operators managed several layers at the same time while tracking system state, deployment dependencies and permission hierarchies. Large tables and dense information raised the load during the most critical work."],
      },
      {
        label: "The insight",
        title: "The complexity lived in the structure, not the screens.",
        body: [
          "I used AI tools to summarise large PRDs and cluster the workflow patterns inside them. The same pain points kept surfacing across different features, and they fell into four themes: provisioning, access, visibility and navigation.",
          "That changed the brief. Polishing screens would not fix it; the workflow architecture had to change. Four themes became the moves that follow.",
        ],
        scene: { id: "co-synthesis", caption: "PRD synthesis: scattered pain points sorted into the four themes the redesign answered." },
      },
      {
        label: "Move one",
        title: "Start from a template, not a tree.",
        body: [
          "Provisioning was restructured around progressive disclosure. A curated template sets the shape, the user fills in what is theirs to decide, and everything else waits behind advanced settings with sensible defaults.",
          "Capability stayed. Exposure went down.",
        ],
        scene: { id: "co-provision", caption: "Provisioning, before and after: nested configuration becomes a template, three fields and the rest tucked away." },
      },
      {
        label: "Move two",
        title: "Access that reads like a sentence.",
        body: ["Role and permission hierarchies were flattened into one readable view. Instead of drilling through nested settings to work out who can do what, an admin reads it: a person, an action, a place."],
        scene: { id: "co-rbac", caption: "Access: one person, one action, one workspace, read straight off a flat grid." },
      },
      {
        label: "Move three",
        title: "Know what is running, and why it failed.",
        body: ["Jobs, states and timestamps came together in one monitoring view, so operators managing many tenants can follow orchestration progress at a glance. When something fails, the state is plain and the next step is close by."],
        scene: { id: "co-jobs", caption: "Jobs: progress, a failure and its retry in one list, with the reason in words." },
      },
      {
        label: "Validated in code",
        title: "Tested where it would live.",
        body: [
          "Cursor-assisted workflows validated layout structures, responsive behaviour and enterprise table patterns in real code, not only in frames.",
          "GitLab preview deployments let stakeholders review production-like flows early, so decisions were made on the thing itself.",
        ],
        image: { src: `${co}/cursor-workflow.png`, alt: "Workspace overview being built in Cursor next to its code", caption: "Cursor-assisted validation: the workspace layout tested in code." },
      },
      {
        label: "Built to scale",
        title: "A foundation for what came next.",
        body: ["Reusable enterprise components, standard interactions and predictable navigation gave future orchestration features somewhere to land. Accessibility work focused on visual hierarchy, scanning, table readability and less operational fatigue."],
      },
    ],
    shipped: [
      { src: `${co}/catalogue.png`, alt: "Template catalogue listing deployment, container, VM and pipeline templates", caption: "Template catalogue" },
      { src: `${co}/workspace-resources.png`, alt: "Workspace resources table with status, type and owner columns", caption: "Workspace resources" },
      { src: `${co}/user-management-rbac.png`, alt: "User management screen showing roles and permissions per resource", caption: "User management" },
      { src: `${co}/jobs-monitoring.png`, alt: "Jobs monitoring table with status badges", caption: "Jobs monitoring" },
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
    hook: "The first week shouldn’t need a manual.",
    summary:
      "Enterprise onboarding reimagined through AI-assisted UX workflows and implementation-aware prototyping, reducing onboarding complexity by nearly 70%.",
    cover: { src: "/images/onboarding-dashboard.png", alt: "Onboarding executive dashboard", caption: "Executive onboarding dashboard." },
    coverScene: { id: "ob-journey", caption: "The journey tracker: every new hire, where they are, and who owns the next step." },
    metric: { value: "~70%", label: "less onboarding complexity" },
    facts: [
      { label: "Role", value: "Lead product designer" },
      { label: "Problem", value: "Slow onboarding process" },
      { label: "Approach", value: "AI-assisted UX, implementation-aware prototyping" },
      { label: "Impact", value: "~70% faster onboarding" },
    ],
    sections: [
      {
        label: "The moment",
        title: "Onboarding was slow, and everyone felt it.",
        body: ["Onboarding ran slowly and with too many moving parts for the teams running it. Adoption stalled, and stakeholders across operational platforms were rarely looking at the same picture of where a new hire stood."],
      },
      {
        label: "The insight",
        title: "Map the whole journey before drawing a screen.",
        body: [
          "I used AI-assisted UX processes to map the onboarding workflow end to end: every hand-off, every wait, every place a new hire could get stuck.",
          "Seen as one journey, most of the complexity sat in the joins between teams rather than in any single task. That is where the design went to work.",
        ],
        scene: { id: "ob-collapse", caption: "The same onboarding as a chain of hand-offs, then as one journey. The steps are illustrative; the reduction is the measured one." },
      },
      {
        label: "Move one",
        title: "One journey, one place.",
        body: ["Onboarding became a single tracker: who is starting, where they are, and who owns the next step. The question of where a new hire is up to gets answered on one screen, the one at the top of this page."],
      },
      {
        label: "Move two",
        title: "An assistant that knows the journey.",
        body: ["An AI assistant sits on the journey itself, so the people running onboarding can ask in plain language what is open, what is late and what to do next, and act straight from the answer."],
        scene: { id: "ob-assistant", caption: "The assistant: a plain question, the journey’s real state, and the next move." },
      },
      {
        label: "Move three",
        title: "Validated in code before handoff.",
        body: ["Implementation-aware prototyping meant the experience was tested in realistic conditions early. Engineering saw working flows, not frames, and stakeholders aligned on the thing they would ship."],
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
    hook: "One language for a sprawling cloud console.",
    summary:
      "UX modernisation and workflow restructuring through a Carbon Design System migration, improving accessibility, operational consistency and scalable interaction patterns.",
    cover: { src: "/images/cloud-director-dashboard.png", alt: "Cloud administration overview dashboard", caption: "Overview dashboard." },
    coverScene: { id: "cd-wizard", caption: "Create environment: six steps, one at a time, always showing where you are and what is left." },
    facts: [
      { label: "Role", value: "UX lead" },
      { label: "Problem", value: "Inconsistent UX patterns" },
      { label: "Action", value: "Carbon Design System migration" },
      { label: "Impact", value: "Improved accessibility" },
    ],
    sections: [
      {
        label: "The moment",
        title: "The same control, drawn many ways.",
        body: ["The platform had grown feature by feature, and its patterns had drifted with it. The same control looked and behaved differently from screen to screen, which made the console harder to learn, harder to make accessible and slower to build on."],
      },
      {
        label: "The insight",
        title: "Consistency is an accessibility feature.",
        body: ["Every inconsistency is something a user has to relearn and something assistive technology has to cope with. Fixing accessibility screen by screen would never hold; the patterns themselves had to become one system."],
      },
      {
        label: "Move one",
        title: "Migrate to Carbon.",
        body: ["I led UX modernisation onto IBM’s Carbon Design System: mapping the platform’s patterns to Carbon components and keeping design and engineering aligned on one set of building blocks."],
        scene: { id: "cd-carbon", caption: "A component audit: the same controls drawn three ways, then drawn once." },
      },
      {
        label: "Move two",
        title: "Accessible by default.",
        body: ["With one system underneath, accessibility stopped being a per-screen fix. Focus order, contrast and error messages follow the same rules everywhere."],
        scene: { id: "cd-a11y", caption: "Keyboard first: focus follows the reading order, and errors arrive in words." },
      },
      {
        label: "Move three",
        title: "Restructured, not reskinned.",
        body: ["The migration was the moment to restructure the long enterprise workflows too. Creating an environment became a guided sequence, one decision at a time, with where you are and what is left always in view, as at the top of this page."],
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
    hook: "Clusters, workloads and signals in one glance.",
    summary:
      "Developer-focused operational workflows and platform experiences supporting scalable infrastructure tooling, Kubernetes workloads and operational usability.",
    cover: { src: "/images/developer-experience-dashboard.png", alt: "Developer experience overview dashboard", caption: "Overview dashboard." },
    coverScene: { id: "dx-signals", caption: "Signals beside the work: an alert names the workload it is hurting, one step away." },
    facts: [
      { label: "Role", value: "UX lead" },
      { label: "Users", value: "DevOps & platform engineers" },
      { label: "Focus", value: "Workflow clarity, responsive behaviour" },
      { label: "Delivery", value: "Implementation collaboration" },
    ],
    sections: [
      {
        label: "The moment",
        title: "Developer platforms carry a lot of state.",
        body: ["DevOps and platform engineers run Kubernetes workloads across many clusters. The tooling around them has to show a great deal of state without becoming one more thing to manage."],
      },
      {
        label: "The focus",
        title: "Clarity first, at every width.",
        body: ["The work focused on workflow clarity, responsive behaviour, enterprise usability and close implementation collaboration for developer-facing operational platforms."],
      },
      {
        label: "Move one",
        title: "Workloads you can act on.",
        body: ["Workload views were shaped around the questions engineers ask: is it healthy, is it scaling, and why. State, replicas and the reason for a change sit together."],
        scene: { id: "dx-workloads", caption: "A workload scaling up pod by pod, with the reason beside it." },
      },
      {
        label: "Move two",
        title: "Signals next to the work.",
        body: ["Observability lives beside the clusters and workloads it describes, so an alert leads straight to what it affects, as at the top of this page."],
      },
      {
        label: "Move three",
        title: "Responsive by design.",
        body: ["Enterprise tables do not shrink politely. The same workloads were designed to work as a dense table on a desk and as stacked cards on a phone."],
        scene: { id: "dx-responsive", caption: "The same workloads at two widths: a table on the desk, cards in the hand." },
      },
      {
        label: "Delivery",
        title: "Built with engineering, not handed to it.",
        body: ["I worked closely with engineers through implementation, refining behaviour against the real components rather than ending at a handoff file."],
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
