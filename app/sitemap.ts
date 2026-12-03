import type { MetadataRoute } from "next";
import { projectsData } from "./data/projects";
import { siteConfig } from "./data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteConfig.url, lastModified, changeFrequency: "monthly", priority: 1 },
    ...projectsData.map((project) => ({
      url: `${siteConfig.url}/projects/${project.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
