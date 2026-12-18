import { selectedWork } from "../content/home";
import { profile } from "../content/profile";
import { seo } from "../content/seo";
import { siteConfig } from "../content/site";

type JsonValue = string | number | readonly JsonValue[] | { readonly [key: string]: JsonValue };

export type StructuredDataNode = {
  readonly "@type": "WebSite" | "Person" | "ProfilePage" | "Service" | "ItemList";
  readonly "@id": string;
  readonly [key: string]: JsonValue;
};

export type StructuredDataGraph = {
  readonly "@context": "https://schema.org";
  readonly "@graph": readonly StructuredDataNode[];
};

const origin = siteConfig.canonicalOrigin;
const websiteId = `${origin}/#website`;

export const personId = `${origin}/#person`;

function buildPerson(): StructuredDataNode {
  return {
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    givenName: "Tito",
    familyName: "Agudelo",
    jobTitle: profile.role,
    description: seo.personDescription,
    url: origin,
    ...(profile.photo ? { image: `${origin}${profile.photo.src}` } : {}),
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Piloto de Colombia" },
    address: { "@type": "PostalAddress", addressLocality: "Bogotá", addressCountry: "CO" },
    knowsAbout: seo.knowsAbout,
    knowsLanguage: ["es", "en"],
    sameAs: [...siteConfig.socialProfiles.map(({ url }) => url), siteConfig.toptalUrl],
  };
}

export function buildHomeStructuredData(): StructuredDataGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteConfig.name,
        url: origin,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      buildPerson(),
      {
        "@type": "ProfilePage",
        "@id": `${origin}/#profilepage`,
        url: origin,
        name: seo.title,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Service",
        "@id": `${origin}/#consulting`,
        name: `${siteConfig.name} — Engineering Consulting`,
        description: seo.serviceDescription,
        url: `${origin}/contact`,
        serviceType: seo.services,
        areaServed: "Worldwide",
        provider: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": `${origin}/#selected-work`,
        name: "Selected work",
        itemListElement: selectedWork.map((row, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@type": "CreativeWork", name: row.title, url: `${origin}${row.href}`, author: { "@id": personId } },
        })),
      },
    ],
  };
}
