import type { MetadataRoute } from "next";

import { staticPages } from "../content/pages";
import { publishedProjects } from "../content/projects";
import { siteConfig } from "../content/site";
import { SOLUTIONS_PATHS } from "../lib/i18n";

const absolute = (path: string) => `${siteConfig.canonicalOrigin}${path}`;

const solutionsLanguages = {
  en: absolute(SOLUTIONS_PATHS.en),
  es: absolute(SOLUTIONS_PATHS.es),
  "x-default": absolute(SOLUTIONS_PATHS.en),
};

const isSolutions = (path: string) => path === SOLUTIONS_PATHS.en || path === SOLUTIONS_PATHS.es;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticPages.map(({ path, updatedAt }) => ({
      url: `${siteConfig.canonicalOrigin}${path}`,
      lastModified: new Date(updatedAt),
      changeFrequency: path === "" ? "monthly" as const : "yearly" as const,
      priority: path === "" ? 1 : 0.8,
      ...(isSolutions(path) ? { alternates: { languages: solutionsLanguages } } : {}),
    })),
    ...publishedProjects.map((project) => ({
      url: `${siteConfig.canonicalOrigin}/work/${project.slug}`,
      lastModified: new Date(project.updatedAt),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
