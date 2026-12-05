export const siteConfig = {
  name: "Allwin Alex",
  url: "https://allwin-portfolio-one.vercel.app",
  title: "Allwin Alex | Enterprise Product Designer",
  role: "Enterprise Product Designer",
  description:
    "Enterprise product designer with 9+ years turning complex cloud, SaaS and infrastructure systems into clear, efficient experiences, using AI-assisted UX workflows. UX Lead at Aziro, Chennai.",
  email: "allwin110@live.in",
  location: "Chennai, India",
  resume: "/Allwin_Alex_Resume.pdf",
  socials: [
    { label: "Naukri", href: "https://www.naukri.com/mnjuser/profile" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/allwin-alex91/" },
    { label: "Behance", href: "https://www.behance.net/allwinalex" },
  ],
} as const;

/** One design, two hours of the day: slate and smoked glass, or bone and frosted glass. */
export const styleOptions = [
  { id: "dusk", label: "Dusk", hint: "Slate and smoked glass" },
  { id: "dawn", label: "Dawn", hint: "Bone and frosted glass" },
] as const;

export type StyleId = (typeof styleOptions)[number]["id"];
