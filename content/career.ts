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
    highlights: ["Role-based insurance portal built with Next.js, GraphQL, and Azure Pipelines."],
  },
  {
    id: "freelance",
    role: "Lead / Senior Software Engineer",
    organization: "Freelance — Toptal, BrainTrust, The X-Team, Truelogic, GlobeDesk",
    start: "2016-01",
    end: "2025-12",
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
        summary: "React and Ant Design interfaces with charts, integrated with Go-based APIs.",
      },
      {
        id: "epam",
        name: "EPAM Systems — Lead Software Engineer",
        period: "2023 – 2025",
        summary: "Technical leadership as a Lead Software Engineer. Infrastructure-as-code experience with Terraform.",
      },
      {
        id: "taskrabbit",
        name: "TaskRabbit — Mobile engineering",
        period: "2020",
        summary: "React Native features, TypeScript migration, and Detox tests.",
      },
      {
        id: "google-fiber",
        name: "Google Fiber — Web",
        period: "2017",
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
    highlights: [
      "Built frontends for Tribune Publishing, Bizagi, Gimnasio La Montaña, and Aranda Software with AngularJS, Angular 2, and Backbone.js.",
      "Developed REST API services with Django and Python.",
    ],
  },
];
