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
    { label: "LinkedIn", href: "https://www.linkedin.com/in/allwin-alex91/" },
    { label: "Behance", href: "https://www.behance.net/allwinalex" },
  ],
} as const;

export const styleOptions = [
  { id: "editorial", label: "Editorial", hint: "Ruled grid, heavy type, light paper" },
  { id: "midnight", label: "Midnight", hint: "Editorial with the lights off" },
  { id: "glass", label: "Glass", hint: "Frosted panels over saturated colour, everything turned up" },
] as const;

export type StyleId = (typeof styleOptions)[number]["id"];
