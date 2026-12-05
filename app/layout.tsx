import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Libre_Franklin } from "next/font/google";
import { siteConfig } from "./data/site";
import { projectsData } from "./data/projects";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
// Editorial (Hallmark's Brutal theme) sets everything in Libre Franklin at 400, 700 and 900.
const franklin = Libre_Franklin({ subsets: ["latin"], weight: ["400", "700", "900"], variable: "--font-franklin", display: "swap" });
// Glass sets its display type in Bricolage Grotesque, a grotesk with enough character to carry maximalism.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: "variable", axes: ["opsz", "wdth"], variable: "--font-bricolage", display: "swap" });

// Runs before first paint: picks the saved art direction (or ?style=…) so nothing flashes.
const styleInitScript = `(function(){try{var q=new URLSearchParams(location.search).get('style');var ok=['editorial','midnight','glass'];var s=ok.indexOf(q)>-1?q:localStorage.getItem('site-style');if(ok.indexOf(q)>-1)localStorage.setItem('site-style',q);document.documentElement.dataset.style=ok.indexOf(s)>-1?s:'editorial';}catch(e){}})();`;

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
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0c10" },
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
  sameAs: siteConfig.socials.map((social) => social.href),
  knowsAbout: ["Enterprise UX", "Infrastructure UX", "AI-assisted UX workflows", "Design systems", "Accessibility"],
  subjectOf: projectsData.map((project) => ({ "@type": "CreativeWork", name: project.title, url: `${siteConfig.url}/projects/${project.id}` })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-style="editorial" className={`${sans.variable} ${mono.variable} ${franklin.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: styleInitScript }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
