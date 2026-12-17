// Every line of copy below comes from the "Career Operating System" Obsidian vault:
// Master Narrative, Global Resume V2, Global Positioning, Metrics Bank,
// AI Workflows notes, Cloud Orchestration Story and the Website Hero Images drafts.

export const hero = {
  headline: ["Turning complex", "systems into clear,", "efficient experiences"],
  // One sentence, cut down from the vault's positioning line (Hallmark: hero sentence ≤ 12 words).
  intro: "I help product and engineering teams simplify operational complexity.",
  role: "UX Lead at Aziro Technologies",
};

export const metrics = [
  { value: "9+", label: "Years designing enterprise platforms" },
  { value: "~70%", label: "Less onboarding complexity through AI-assisted UX" },
  { value: "~30%", label: "Fewer stakeholder revision cycles" },
  { value: "~90%", label: "User satisfaction on the CSAT platform" },
];

// Each capability opens a small infographic on hover, focus or tap. The proof lines and
// figures restate what the case studies and metrics above already say; nothing new is claimed.
export const capabilities = [
  { label: "Enterprise product design", viz: "untangle", proof: "Four enterprise platforms taken from tangled requirements to calm, shippable flows." },
  { label: "Infrastructure & ops UX", viz: "cluster", proof: "Cloud consoles that answer one question fast: what is running, and what broke.", figure: { value: "Strong", label: "usability audit scores" } },
  { label: "AI-assisted UX workflows", viz: "pipeline", proof: "PRD synthesis, workflow mapping and Cursor builds, with AI doing the sorting.", figure: { value: "~70%", label: "less onboarding complexity" } },
  { label: "Information architecture", viz: "tree", proof: "Nested configuration flattened into structures people can scan in one pass." },
  { label: "Design systems", viz: "tokens", proof: "Led a Carbon Design System migration; reusable patterns cut UI rework." },
  { label: "Accessibility", viz: "contrast", proof: "Accessibility made the default through the Carbon migration, not an audit afterthought.", figure: { value: "WCAG", label: "by default" } },
  { label: "RBAC & multi-tenant admin", viz: "matrix", proof: "Roles and permissions flattened into one view that reads like a sentence." },
  { label: "React-aware prototyping", viz: "code", proof: "Layouts validated in real React code and GitLab previews before handoff.", figure: { value: "~30%", label: "fewer revision cycles" } },
] as const;

export type CapabilityViz = (typeof capabilities)[number]["viz"];

export const workflow = {
  title: "From PRD to production, without the guesswork.",
  intro:
    "My process moved from static handoff to validated, buildable flows. AI handles the synthesis; I keep the judgement, the people and the craft.",
  stages: [
    {
      name: "Old workflow",
      flow: ["PRD", "Figma", "Static handoff"],
      note: "Slow iteration, limited realism, developer interpretation gaps, late usability validation.",
    },
    {
      name: "Transitional",
      flow: ["PRD", "AI-assisted research", "Figma", "Interactive prototypes"],
      note: "Research synthesis sped up, but prototypes still stopped short of the real product.",
    },
    {
      name: "Current workflow",
      flow: ["PRD", "AI synthesis", "Workflow mapping", "Cursor scaffolding", "React-aware build", "GitLab preview", "Stakeholder validation"],
      note: "Faster feedback cycles, better engineering alignment, more realistic UX validation.",
    },
  ],
  practices: [
    { title: "PRD analysis", body: "AI summarises large infrastructure PRDs into workflow clusters, surfacing repeated patterns and edge-case configuration paths before wireframing." },
    { title: "Workflow mapping", body: "Repeated operational sequences and redundant states are detected and clustered, reducing complexity before design begins." },
    { title: "Research synthesis", body: "Stakeholder feedback and recurring pain points are summarised and compared, accelerating discovery and validation." },
    { title: "Cursor workflow", body: "React-aware layouts, enterprise table structures and responsive patterns are scaffolded and tested early." },
    { title: "GitLab previews", body: "Production-like previews collect stakeholder feedback sooner and remove ambiguity at handoff." },
  ],
  benefits: {
    ux: ["Faster iteration cycles", "Better workflow clarity", "Earlier edge-case discovery", "Improved stakeholder validation"],
    engineering: ["Reduced implementation ambiguity", "More realistic design validation", "Faster collaboration cycles", "Better alignment with frontend constraints"],
  },
};

export const narrative = [
  { phase: "Past", title: "Traditional UX / product designer", body: "Focused on UI, flows, dashboards and stakeholder collaboration." },
  { phase: "Transition", title: "From static handoff to AI-assisted delivery", body: "Integrated AI-assisted research, Cursor workflows, React-aware prototyping, GitLab deployment previews and design systems governance." },
  { phase: "Now", title: "Enterprise product designer", body: "AI-assisted UX workflows, infrastructure platforms, enterprise SaaS, accessibility modernisation, design systems and product delivery collaboration." },
  { phase: "Next", title: "AI-native enterprise product systems", body: "Bridging UX, engineering, AI workflows, developer experience and scalable design systems." },
];

export const differentiators = [
  "Enterprise infrastructure UX",
  "AI-assisted design workflow",
  "PRD-to-production collaboration",
  "Carbon Design System migration",
  "Accessibility modernisation",
  "Technical workflow understanding",
  "Multi-tenant enterprise systems",
];

export const toolkit = [
  { group: "Design & research", items: ["Figma", "FigJam", "Adobe XD", "Miro"] },
  { group: "AI-assisted workflow", items: ["Cursor", "Claude", "ChatGPT", "Gemini"] },
  { group: "Build & collaboration", items: ["React-aware prototyping", "GitLab Pages", "Git workflows"] },
  { group: "Systems & knowledge", items: ["Carbon Design System", "Obsidian", "Research synthesis"] },
];

export const quote = "Good design isn’t just about how it looks. It’s about how seamlessly it works in the real world.";

export const alsoWork = [
  { title: "CSAT Survey Platform", detail: "Designed and launched at Aziro; contributed to white-label readiness and ~90% user satisfaction in evaluation cycles." },
  { title: "Design system governance", detail: "Introduced reusable patterns and governance that reduced UI rework and inconsistency across enterprise apps; mentored designers into the practice." },
  { title: "HRIS dashboard", detail: "Dashboard workflows for COVID-era office seating." },
];
