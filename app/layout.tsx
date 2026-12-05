import type { Metadata, Viewport } from "next";
import { Wix_Madefor_Display, Wix_Madefor_Text } from "next/font/google";
import { GlassLight } from "@/components/glass-light";
import { siteConfig } from "./data/site";
import { projectsData } from "./data/projects";
import "./globals.css";
import "./scenes.css";

// Hallmark's Dusk theme: Wix Madefor Display at a quiet weight over Wix Madefor Text.
const display = Wix_Madefor_Display({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-wix-display", display: "swap" });
const text = Wix_Madefor_Text({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-wix-text", display: "swap" });

// Runs before first paint: picks the saved mode (or ?style=…) so nothing flashes.
const styleInitScript = `(function(){try{var ok=['dusk','dawn'];var q=new URLSearchParams(location.search).get('style');var s=ok.indexOf(q)>-1?q:localStorage.getItem('site-style');if(ok.indexOf(q)>-1)localStorage.setItem('site-style',q);document.documentElement.dataset.style=ok.indexOf(s)>-1?s:'dusk';}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: `${siteConfig.name} Portfolio`,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  keywords: ["Allwin Alex", "enterprise product designer", "UX lead", "enterprise UX", "SaaS UX", "infrastructure UX", "cloud orchestration", "AI-assisted UX", "design systems", "Chennai"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: siteConfig.url, siteName: `${siteConfig.name} Portfolio`, title: siteConfig.title, description: siteConfig.description, locale: "en_US" },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f0eb" },
    { media: "(prefers-color-scheme: dark)", color: "#12151b" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  url: siteConfig.url,
  email: `mailto:${siteConfig.email}`,
  worksFor: { "@type": "Organization", name: "Aziro Technologies" },
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  // Naukri has no public profile page, so it is no identity link for search engines.
  sameAs: siteConfig.socials.filter((social) => social.label !== "Naukri").map((social) => social.href),
  knowsAbout: ["Enterprise UX", "Infrastructure UX", "AI-assisted UX workflows", "Design systems", "Accessibility"],
  subjectOf: projectsData.map((project) => ({ "@type": "CreativeWork", name: project.title, url: `${siteConfig.url}/projects/${project.id}` })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-style="dusk" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: styleInitScript }} />
      </head>
      <body>
        {children}
        <GlassLight />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
