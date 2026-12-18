/**
 * The one career timeline. The About page, the résumé PDF and Ask Tito's
 * documents are all built from this file.
 */
import { currentRole } from "./profile";

export interface Engagement {
  readonly id: string;
  readonly name: string;
  readonly period: string;
  readonly summary: string;
  /** Ran alongside another engagement. */
  readonly concurrent?: boolean;
  /** Technologies named in the summary, shown as chips on About. */
  readonly stack?: readonly string[];
  /** Slug of the case study for this work, when one is published. */
  readonly caseStudy?: string;
}

export interface ExperienceEntry {
  readonly id: string;
  readonly role: string;
  readonly organization?: string;
  /** `YYYY-MM`. Omitted when no start date has been confirmed. */
  readonly start?: string;
  /** `YYYY-MM`. Omitted while the role is ongoing. */
  readonly end?: string;
  readonly concurrent?: boolean;
  readonly stack?: readonly string[];
  readonly caseStudy?: string;
  readonly highlights: readonly string[];
  readonly engagements?: readonly Engagement[];
}

const monthYear = (date: string): string => {
  const [year, month] = date.split("-");
  return `${month}/${year}`;
};

export function formatPeriod({ start, end }: Pick<ExperienceEntry, "start" | "end">): string {
  if (!start) return "Current";
  return `${monthYear(start)} – ${end ? monthYear(end) : "Present"}`;
}

export const experience: readonly ExperienceEntry[] = [
  {
    id: "independent",
    role: currentRole,
    highlights: [
      "Available for React Native, mobile architecture, AI product, and full-stack work.",
    ],
  },
  {
    id: "gametime",
    role: "Senior Software Engineer",
    organization: "Gametime (via Sombra)",
    start: "2025-12",
    end: "2026-10",
    stack: ["React Native", "React", "Astro", "Node.js", "Bitrise", "Statsig", "Braze"],
    caseStudy: "gametime-mobile-ticketing",
    highlights: [
      "Designed and led frontend and mobile architecture for core products with React, React Native, Astro, and Node.js.",
      "Improved load and app startup times through code splitting, caching, and state management refactors.",
      "Built Bitrise release pipelines, Statsig experimentation, and Braze messaging and deep linking.",
    ],
  },
  {
    id: "myadmin",
    role: "MyAdmin",
    organization: "Agility Insurance",
    start: "2025-03",
    concurrent: true,
    stack: ["Next.js", "GraphQL", "Azure Pipelines"],
    highlights: ["Role-based insurance portal built with Next.js, GraphQL, and Azure Pipelines."],
  },
  {
    id: "freelance",
    role: "Lead / Senior Software Engineer",
    organization: "Freelance — Toptal, BrainTrust, The X-Team, Truelogic, GlobeDesk",
    start: "2016-01",
    end: "2025-12",
    stack: ["Nuxt", "Next.js", "React Native", "Node.js"],
    highlights: [
      "Delivered web and mobile products with Nuxt, Next.js, React Native, and Node.js for enterprise and startup clients.",
      "Integrated authentication, payments, and OpenAPI and GraphQL code generation for typed contracts.",
      "Mentored 15+ engineers through the Toptal Mentor Network.",
    ],
    engagements: [
      {
        id: "fanatics",
        name: "Fanatics — Trading Tower",
        period: "2024",
        concurrent: true,
        stack: ["React", "Ant Design", "Go APIs"],
        caseStudy: "fanatics-trading-tower",
        summary: "React and Ant Design interfaces with charts, integrated with Go-based APIs.",
      },
      {
        id: "epam",
        name: "EPAM Systems — Lead Software Engineer",
        period: "2023 – 2025",
        stack: ["Terraform"],
        summary: "Technical leadership as a Lead Software Engineer. Infrastructure-as-code experience with Terraform.",
      },
      {
        id: "with-your-tribe",
        name: "With Your Tribe — Communication platform for remote teams in LATAM",
        // TODO(tito): add the end date. It started in June 2022; until then only the year is shown.
        period: "2022",
        stack: ["React Native", "Node.js", "React"],
        summary: "Cross-platform communication product for remote teams in Latin America: product demos, mobile and web messaging protocols, and new features.",
      },
      {
        id: "taskrabbit",
        name: "TaskRabbit — Mobile engineering",
        period: "2020",
        stack: ["React Native", "TypeScript", "Detox"],
        caseStudy: "taskrabbit-react-native",
        summary: "React Native features, TypeScript migration, and Detox tests.",
      },
      {
        id: "google-fiber",
        name: "Google Fiber — Web",
        period: "2017",
        stack: ["Web Components", "JavaScript"],
        summary: "Website redesign with Web Components and JavaScript.",
      },
    ],
  },
  {
    id: "frontend",
    role: "Frontend Engineer",
    organization: "Aranda, Globant, GLM School",
    start: "2013-01",
    end: "2016-01",
    stack: ["AngularJS", "Angular", "Backbone.js", "Django", "Python"],
    highlights: [
      "Built frontends for Tribune Publishing, Bizagi, Gimnasio La Montaña, and Aranda Software with AngularJS, Angular 2, and Backbone.js.",
      "Developed REST API services with Django and Python.",
    ],
  },
];
