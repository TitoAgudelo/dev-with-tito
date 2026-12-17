/** Copy for the "Field Log" home below the hero (docs/home-redesign/DESIGN.md, sections 2–6). */
import { NEGOCIOS_ORIGIN, NEGOCIOS_WHATSAPP } from "./negocios";
import { profile, yearsExperience } from "./profile";
import { getPublishedProject, type CaseDiagram } from "./projects";
import { SHELL_COPY } from "./shell";
import { siteConfig } from "./site";

export interface SelectedWorkRow {
  readonly id: string;
  readonly href: string;
  readonly organization: string;
  readonly title: string;
  readonly outcome: string;
  readonly context: string;
  readonly tags: readonly string[];
  /** NDA-safe drawing used until there is a real screenshot. */
  readonly diagram: CaseDiagram;
  /** TODO(tito): add a real screenshot here ({ src, alt }) to replace the drawing. */
  readonly image?: { readonly src: string; readonly alt: string };
}

function caseStudy(slug: string, outcome: string, tags: readonly string[]): SelectedWorkRow {
  const project = getPublishedProject(slug);
  if (!project) throw new Error(`Unknown case study: ${slug}`);
  return {
    id: slug,
    href: `/work/${slug}`,
    organization: project.organization,
    title: project.title,
    outcome,
    context: project.summary,
    tags,
    diagram: project.diagram,
  };
}

const askTitoRow: SelectedWorkRow = {
  id: "ask-tito",
  // Points at the live assistant until its case study exists.
  href: "/ask",
  organization: "Ask Tito · own product",
  title: "A RAG assistant that answers from my career record",
  outcome: "A grounded AI assistant on this site, with retrieval, citations and near-miss evaluation.",
  context: "Ask it about my experience: it retrieves from a curated knowledge base and shows the sources it used, instead of guessing.",
  tags: ["Next.js", "Supabase pgvector", "Gemini embeddings", "TypeScript"],
  diagram: {
    label: "Ask Tito pipeline: a question is embedded, matched against a knowledge base in Supabase pgvector, and answered by a language model with citations.",
    layers: [["Question"], ["Gemini embeddings"], ["pgvector retrieval"], ["LLM answer", "Citations"]],
  },
};

export const selectedWork: readonly SelectedWorkRow[] = [
  caseStudy("gametime-mobile-ticketing", "Activation flows for a funnel of 40–60k new users, with experiments and messaging.", ["React Native", "TypeScript", "Statsig", "Braze"]),
  caseStudy("fanatics-trading-tower", "Typed, chart-driven screens wired to Go APIs and machine-learning-related features.", ["React", "TypeScript", "OpenAPI", "Go APIs"]),
  caseStudy("taskrabbit-react-native", "Type safety and automated tests added while product work kept shipping.", ["React Native", "TypeScript", "Jest", "Detox"]),
  askTitoRow,
];

export const HOME_COPY = {
  availability: SHELL_COPY.en.availability,
  time: {
    fallback: "Bogotá · UTC−5 · overlaps the US Eastern workday",
    inCity: "in Bogotá",
    suffix: "UTC−5 · overlaps the full US Eastern workday",
    timeZone: "America/Bogota",
  },
  about: {
    heading: "Senior full-stack & React Native engineer, remote from Bogotá.",
    paragraph: `${profile.summary} ${profile.shortBiography.split(". ")[0]}.`,
    howIWork: profile.collaboration,
    facts: [
      { value: yearsExperience, label: "years shipping production software" },
      { value: "2016", label: "Toptal network member since" },
    ],
    more: "More about me",
  },
  work: {
    log: "// selected work",
    heading: "Selected work: mobile, web and AI products",
    all: "See all projects",
    imageFallback: "Architecture sketch",
  },
  github: {
    log: "// github.com/TitoAgudelo",
    heading: "Building in the open on GitHub",
    totals: { contributions: "contributions", activeDays: "active days", longestStreak: "longest streak (days)", publicRepos: "public repos" },
    less: "Less",
    more: "More",
    calendarLabel: (total: number, year: number) => `${total} GitHub contributions in ${year}`,
    languages: "Top languages",
  },
  places: {
    log: "// worked from",
    heading: "Remote software engineer, working from Colombia",
    viewPhotos: "View photos",
    nextStops: "Next stops",
    photoAlt: (city: string, country: string) => `${city}, ${country}`,
  },
  cta: {
    log: "// let's talk",
    heading: "Let’s build something that holds up.",
    lead: "Hire a remote senior engineer for React Native apps, web platforms and AI products — available for contracts and full-time roles, overlapping US time zones.",
    work: "Work with me",
    whatsapp: "WhatsApp",
    resume: siteConfig.resume.label,
    business: { title: "¿Tienes un negocio en Colombia?", link: "Mira mis servicios → work.tito.website", href: NEGOCIOS_ORIGIN, lang: "es" },
    whatsappHref: NEGOCIOS_WHATSAPP ? `https://wa.me/${NEGOCIOS_WHATSAPP}` : null,
  },
} as const;
