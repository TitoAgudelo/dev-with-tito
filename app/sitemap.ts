import type { MetadataRoute } from "next";
import { headers } from "next/headers";

import { buildSitemap } from "../lib/crawl";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return buildSitemap((await headers()).get("host"));
}
