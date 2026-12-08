import type { Metadata } from "next";

import { profile } from "../content/profile";
import { seo } from "../content/seo";
import { siteConfig } from "../content/site";

/** A page-level openGraph object drops the file-based image, so subpages name it. */
const openGraphImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — ${profile.role}`,
} as const;

/**
 * Inherited by every route, so nothing page-specific belongs here: a canonical
 * in this object would mark each child route as a duplicate of the homepage.
 */
export const rootMetadata: Metadata = {
  metadataBase: new URL(siteConfig.canonicalOrigin),
  title: { default: seo.title, template: `%s | ${siteConfig.name}` },
  description: seo.description,
  keywords: [...seo.keywords],
  authors: [{ name: siteConfig.name, url: siteConfig.canonicalOrigin }],
  creator: siteConfig.name,
  applicationName: siteConfig.siteName,
  openGraph: {
    title: seo.title,
    description: seo.description,
    siteName: siteConfig.siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
};

/** Leaves `title` unset: a page-level title would replace the layout default. */
export const homeMetadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: siteConfig.canonicalOrigin,
    siteName: siteConfig.siteName,
    locale: "en_US",
    type: "profile",
    firstName: "Tito",
    lastName: "Agudelo",
    username: "titoagudelo",
  },
};

interface PageMetadataInput {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  /** hreflang → path. Include `x-default` to name the fallback. */
  readonly languages?: Readonly<Record<string, string>>;
  readonly ogLocale?: "en_US" | "es_CO";
}

export function createPageMetadata({
  title,
  description,
  path,
  languages,
  ogLocale = "en_US",
}: PageMetadataInput): Metadata {
  const canonical = new URL(path, siteConfig.canonicalOrigin).toString();

  return {
    title,
    description,
    alternates: { canonical: path, ...(languages ? { languages: { ...languages } } : {}) },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.siteName,
      locale: ogLocale,
      type: "website",
      images: [openGraphImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [openGraphImage.url],
    },
  };
}
