/** Copy for /work (docs/home-redesign/DESIGN.md, section 9.3). */
import { projectKindLabels } from "./projects";

export const WORK_PAGE = {
  meta: {
    title: "Software Engineering Work: Mobile, Web and AI Products",
    description:
      "Case studies and project summaries across mobile ticketing, data-heavy web tools, marketplaces, AI assistants and lead-capture products, by senior engineer Tito Agudelo.",
  },
  eyebrow: "Selected work",
  title: "Software engineering work: mobile, web and AI products",
  description:
    "Each case study covers the problem, my contribution, the constraints and the outcomes I can discuss publicly. Client work stays NDA-safe, and my own products are described from their code.",
  filterLabel: "Filter projects by type",
  featuredHeading: "Case studies",
  compactHeading: "More work",
  compactIntro: "Shorter summaries where a full case study would add detail I cannot responsibly share.",
  caseStudyAction: "Read the case study",
  ownProduct: "own product",
  showing: "Showing",
  projectOne: "project",
  projectMany: "projects",
  filters: [
    { id: "all", label: "All" },
    { id: "mobile", label: projectKindLabels.mobile },
    { id: "web", label: projectKindLabels.web },
    { id: "ai", label: projectKindLabels.ai },
    { id: "fullstack", label: projectKindLabels.fullstack },
  ],
  cta: "Looking for an engineer who ships mobile, web and AI products?",
} as const;
