/** Copy for the About page additions (docs/home-redesign/DESIGN.md, sections 10–11). */
import { experience } from "./career";
import { yearsExperience } from "./profile";
import { SHELL_COPY } from "./shell";

const freelance = experience.find(({ id }) => id === "freelance");
/** Toptal membership began in January 2016 (data/projects/toptal.md); freelance work starts the same month. */
const toptalSince = freelance?.start?.slice(0, 4) ?? "2016";

export const ABOUT_COPY = {
  glance: {
    label: "Career at a glance",
    items: [
      { value: `${yearsExperience} years`, label: "building software" },
      { value: `Toptal since ${toptalSince}`, label: "freelance network" },
      { value: "15+ engineers", label: "mentored through Toptal" },
      { value: "React Native · TypeScript · Node.js · AI", label: "core stack" },
    ],
  },
  timeline: {
    now: "Now",
    caseStudy: "Read the case study",
    moreWork: "More work on the Work page",
    engagements: "Engagements",
    concurrent: "Concurrent",
  },
  openTo: {
    eyebrow: "Open to",
    heading: "Roles and contracts I’m looking for",
    availability: SHELL_COPY.en.availability,
    items: [
      "Senior / Staff full-stack, React Native or AI engineering roles",
      "Full-time remote or contract",
      "Overlapping US time zones",
      "Spanish native, professional English",
    ],
    resume: "Download résumé",
    contact: "Work with me",
  },
} as const;
