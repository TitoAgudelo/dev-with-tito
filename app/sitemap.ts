import type { MetadataRoute } from "next";

import { staticPages } from "../content/pages";
import { publishedProjects } from "../content/projects";
import { siteConfig } from "../content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticPages.map(({ path, updatedAt }) => ({
      url: `${siteConfig.canonicalOrigin}${path}`,
      lastModified: new Date(updatedAt),
      changeFrequency: path === "" ? "monthly" as const : "yearly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...publishedProjects.map((project) => ({
      url: `${siteConfig.canonicalOrigin}/work/${project.slug}`,
      lastModified: new Date(project.updatedAt),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
