import type { MetadataRoute } from "next";

import { NEGOCIOS_ORIGIN } from "../content/negocios";
import { staticPages, workPages } from "../content/pages";
import { publishedProjects } from "../content/projects";
import { siteConfig } from "../content/site";
import { SOLUTIONS_PATHS } from "./i18n";

export const isWorkHost = (host: string | null): boolean => (host ?? "").toLowerCase().startsWith("work.");

const absolute = (path: string) => `${siteConfig.canonicalOrigin}${path}`;

const solutionsLanguages = {
  en: absolute(SOLUTIONS_PATHS.en),
  es: absolute(SOLUTIONS_PATHS.es),
  "x-default": absolute(SOLUTIONS_PATHS.en),
};

const isSolutions = (path: string) => path === SOLUTIONS_PATHS.en || path === SOLUTIONS_PATHS.es;

/** tito.website and work.tito.website are separate sites to a crawler. */
export function buildRobots(host: string | null): MetadataRoute.Robots {
  const work = isWorkHost(host);
  const origin = work ? NEGOCIOS_ORIGIN : siteConfig.canonicalOrigin;
  return {
    rules: { userAgent: "*", allow: "/", disallow: work ? ["/admin", "/api/"] : ["/api/"] },
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}

export function buildSitemap(host: string | null): MetadataRoute.Sitemap {
  if (isWorkHost(host)) {
    return workPages.map(({ path, updatedAt }) => ({
      url: `${NEGOCIOS_ORIGIN}${path}`,
      lastModified: new Date(updatedAt),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.6,
    }));
  }
  return [
    ...staticPages.map(({ path, updatedAt }) => ({
      url: absolute(path),
      lastModified: new Date(updatedAt),
      changeFrequency: path === "" ? "monthly" as const : "yearly" as const,
      priority: path === "" ? 1 : 0.8,
      ...(isSolutions(path) ? { alternates: { languages: solutionsLanguages } } : {}),
    })),
    ...publishedProjects.map((project) => ({
      url: absolute(`/work/${project.slug}`),
      lastModified: new Date(project.updatedAt),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
