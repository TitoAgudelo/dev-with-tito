/** Everything the résumé PDF prints. Regenerate it with `npm run build:resume`. */
import { createHash } from "node:crypto";

import { experience, type ExperienceEntry } from "./career";
import { profile, yearsExperience } from "./profile";
import { siteConfig } from "./site";

export interface ResumeContact {
  readonly label: string;
  readonly text: string;
  readonly href: string;
}

export interface ResumeSection {
  readonly title: string;
  readonly lines: readonly string[];
}

export interface Resume {
  readonly name: string;
  readonly title: string;
  readonly location: string;
  readonly contacts: readonly ResumeContact[];
  readonly summary: string;
  readonly experience: readonly ExperienceEntry[];
  readonly sections: readonly ResumeSection[];
}

export const education: ResumeSection = {
  title: "Education",
  lines: ["Bachelor's degree in Computer Science, Universidad Piloto de Colombia, 2007 – 2012"],
};

export const skills: ResumeSection = {
  title: "Skills",
  lines: [
    "Frontend: React, Next.js, TypeScript, Vue, Nuxt, Angular, Redux, Zustand, Tailwind CSS, Ant Design",
    "Mobile: React Native, Expo, React Native CLI, Detox, TestFlight, Android Studio, Xcode",
    "Backend and APIs: Node.js, Express, GraphQL, REST, OpenAPI Codegen, Go, Python (FastAPI), Prisma",
    "Data and auth: PostgreSQL, MySQL, Supabase, Firebase, NextAuth, Cognito",
    "AI and automation: OpenAI API, Claude, AWS Bedrock, LangChain, CrewAI, n8n, RAG pipelines",
    "Testing and delivery: Jest, Cypress, Bitrise, Azure Pipelines, AWS, Vercel",
  ],
};

/** Used and confirmed by the owner, but not printed in the résumé's skill lines. */
export const otherTools = ["React Query", "Playwright"] as const;
export const infrastructureAsCode = "Infrastructure as code: Terraform (EPAM Systems, 2023 – 2025)";

const sections: readonly ResumeSection[] = [
  skills,
  education,
  {
    title: "Mentoring",
    lines: ["Toptal Global Mentors, 2016 – Present", "The Collab Lab, 2020"],
  },
  { title: "Languages", lines: ["Spanish (native)", "English (professional, B2)"] },
];

const link = (label: string, href: string): ResumeContact => ({
  label,
  href,
  text: href.replace(/^(https:\/\/(www\.)?|mailto:)/, "").replace(/\/$/, ""),
});

export function buildResume(): Resume {
  const social = (id: "github" | "linkedin") => siteConfig.socialProfiles.find((item) => item.id === id)!;
  return {
    name: siteConfig.name,
    title: profile.role,
    location: siteConfig.location,
    contacts: [
      link("Email", `mailto:${siteConfig.email}`),
      link("Website", siteConfig.canonicalOrigin),
      link("LinkedIn", social("linkedin").url),
      link("GitHub", social("github").url),
      link("Calendly", siteConfig.calendly.url),
    ],
    summary: `${profile.role} with ${yearsExperience} years building web, mobile, and platform products. ${profile.summary}`,
    experience,
    sections,
  };
}

/** Stored in the PDF's metadata so a stale file fails the tests. */
export function resumeFingerprint(): string {
  return `content-${createHash("sha256").update(JSON.stringify(buildResume())).digest("hex").slice(0, 16)}`;
}
