import type { Metadata, Viewport } from "next";
import { siteConfig } from "./data/site";
import { projectsData } from "./data/projects";
import "./globals.css";

// Runs before first paint so a saved dark theme never flashes light.
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme')==='dark'?'dark':'light';var r=document.documentElement;r.dataset.theme=t;if(t==='dark')r.classList.add('dark');}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: `${siteConfig.name} Portfolio`,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  keywords: [
    "Allwin Alex",
    "enterprise product designer",
    "UX lead",
    "senior product designer",
    "enterprise UX",
    "SaaS UX",
    "cloud orchestration UX",
    "AI-assisted UX",
    "design systems",
    "Chennai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: `${siteConfig.name} Portfolio`,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EEF4FF" },
    { media: "(prefers-color-scheme: dark)", color: "#142949" },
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
  knowsAbout: ["Enterprise UX", "SaaS platforms", "Cloud infrastructure UX", "AI-assisted design workflows", "Design systems", "Accessibility"],
  subjectOf: projectsData.map((project) => ({
    "@type": "CreativeWork",
    name: project.title,
    url: `${siteConfig.url}/projects/${project.id}`,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
