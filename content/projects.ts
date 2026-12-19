import type { CaseMetric } from "../lib/case-metrics";
import { experience, formatPeriod } from "./career";
import { profile } from "./profile";

export type ProjectLifecycle = "draft" | "review" | "published" | "archived";

export interface ProjectDecision {
  readonly title: string;
  readonly context: string;
  readonly decision: string;
  readonly tradeoff: string;
}

export interface ProjectOutcome {
  readonly label: string;
  readonly detail: string;
  readonly qualification: string;
}

export interface CaseDiagram {
  /** Read by screen readers in place of the drawing. */
  readonly label: string;
  readonly layers: readonly (readonly string[])[];
}

/** Filter chips on /work. A project can belong to more than one. */
export type ProjectKind = "mobile" | "web" | "ai" | "fullstack";

/** Client work is bound by NDAs; own products are described from their code. */
export interface CaseCover {
  /** 1344×756 WebP; a 672w variant sits next to it as `<name>-672.webp`. */
  readonly src: string;
  readonly small: string;
  readonly alt: string;
  /** Shown under the cover. Omitted for Ask Tito, whose cover is its real pipeline. */
  readonly caption?: string;
}

const NDA_CAPTION = "Illustration — production screens are under NDA.";

export type ProjectOwnership = "client" | "own";

export interface Project {
  readonly ownership: ProjectOwnership;
  readonly kinds: readonly ProjectKind[];
  /** "What I'd do next". Hidden until Tito writes it: TODO(tito). */
  readonly next?: string;
  readonly metrics: readonly CaseMetric[];
  /** Omitted until confirmed. */
  readonly teamSize?: string;
  readonly diagram: CaseDiagram;
  /** Cover illustration (not a production screenshot). Projects without one keep the architecture sketch. */
  readonly cover?: CaseCover;
  readonly slug: string;
  readonly title: string;
  readonly organization: string;
  readonly summary: string;
  readonly result: string;
  readonly role: string;
  readonly timeframe: string;
  readonly platforms: readonly string[];
  readonly technologies: readonly string[];
  readonly capabilityIds: readonly string[];
  readonly challenge: string;
  readonly constraints: readonly string[];
  readonly approach: readonly string[];
  readonly decisions: readonly ProjectDecision[];
  readonly implementation: readonly string[];
  readonly outcomes: readonly ProjectOutcome[];
  readonly lessons: readonly string[];
  /** Required for client work. Own products leave it out. */
  readonly confidentialityNote?: string;
  readonly featured: boolean;
  readonly lifecycle: ProjectLifecycle;
  /** ISO date of the last visible change; feeds the sitemap. */
  readonly updatedAt: string;
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
}

const confidentialityNote =
  "This case study is intentionally limited to role-level patterns and publicly shareable context. It excludes internal metrics, customer data, proprietary algorithms, and confidential implementation detail.";

export const projects: readonly Project[] = [
  {
    slug: "gametime-mobile-ticketing",
    cover: { src: "/images/projects/gametime.webp", small: "/images/projects/gametime-672.webp", alt: "Illustration of a mobile ticketing app onboarding flow, from web to app", caption: NDA_CAPTION },
    ownership: "client",
    kinds: ["mobile", "web"],
    // TODO(tito): add `next` ("What I'd do next") for this case study.
    title: "Turning new users into mobile app users",
    organization: "Gametime",
    summary: "New-user activation work on a mobile-first ticket marketplace: helping people who had just arrived adopt the Gametime app and keep using it.",
    result: "Built and shipped activation experiences aimed at a funnel of 40–60k new users, with experimentation and messaging to support app adoption.",
    role: profile.role,
    timeframe: formatPeriod(experience.find(({ id }) => id === "gametime")!),
    platforms: ["Mobile", "Web"],
    technologies: ["React Native", "TypeScript", "Statsig", "Braze", "Bitrise"],
    capabilityIds: ["react-native", "performance", "testing", "typescript"],
    challenge: "A new visitor is not yet a user. The work was to give new people a clear reason and an easy path to install the app, finish onboarding, and come back.",
    constraints: ["Engineering and marketing shared the same journey, so changes had to serve both.", "Permission and age-related prompts had to respect platform and policy requirements.", "Experiments had to ship to iOS and Android without destabilizing the core product."],
    approach: ["Treat activation as a funnel and work on the steps where new users decide whether to continue.", "Ship changes behind feature flags so ideas could be compared before being rolled out.", "Connect messaging and deep links so a returning user lands where the message promised."],
    decisions: [
      {
        title: "Experiment before rolling out",
        context: "Opinions about onboarding are easy to hold and hard to verify.",
        decision: "Put activation changes behind Statsig flags and A/B tests.",
        tradeoff: "More setup per change in exchange for safer releases.",
      },
      {
        title: "Treat deep links as part of onboarding",
        context: "Messages only help adoption if they open the right place in the app.",
        decision: "Integrate Braze messaging, deep linking, and event tracking together.",
        tradeoff: "More integration work across app and marketing in exchange for a continuous journey.",
      },
    ],
    implementation: ["Onboarding, push notification enrollment, and permission flows in React Native.", "Statsig feature flags and A/B testing, with analytics events on key flows.", "Bitrise pipelines for automated builds, tests, and releases."],
    outcomes: [
      { label: "Activation experiments", detail: "The team could ship and compare activation ideas on a regular cadence.", qualification: "Team effort; experiment results are not disclosed." },
      { label: "Connected journey", detail: "Messaging, deep links, and onboarding were handled as one path into the app.", qualification: "Qualitative contribution within product, growth, and design collaboration." },
    ],
    lessons: ["Activation is shared work: engineering, marketing, and design each own part of the same funnel.", "A flag and an event on every change make growth work something you can check instead of argue about."],
    metrics: [
      // TODO(tito): state the time period behind the 40–60k figure.
      { value: "40–60k", label: "New users in the activation funnel", note: "The audience this work targeted, not a measured uplift" },
      { label: "Activation rate change", note: "Needs a shareable figure" },
      { label: "App adoption or retention change", note: "Needs a shareable figure" },
    ],
    // TODO(tito): add teamSize for Gametime.
    diagram: {
      label: "Gametime activation flow: new users arrive from web and campaigns, deep links open the React Native app, onboarding is varied by feature flags, and analytics and lifecycle messaging bring users back.",
      layers: [["Web and campaigns"], ["Deep links"], ["App onboarding", "Feature flags"], ["Analytics", "Messaging"]],
    },
    confidentialityNote,
    featured: true,
    lifecycle: "published",
    updatedAt: "2026-12-08",
    seo: {
      title: "Gametime New-User Activation Case Study",
      description: "An NDA-safe case study on new-user activation and mobile app adoption at Gametime: onboarding, experimentation, deep links, and lifecycle messaging.",
    },
  },
  {
    slug: "fanatics-trading-tower",
    cover: { src: "/images/projects/fanatics.webp", small: "/images/projects/fanatics-672.webp", alt: "Illustration of data-heavy trading dashboards with charts and tables", caption: NDA_CAPTION },
    ownership: "client",
    kinds: ["web"],
    // TODO(tito): add `next` ("What I'd do next") for this case study.
    title: "Data-heavy interfaces for Trading Tower",
    organization: "Fanatics",
    summary: "Frontend engineering for Trading Tower: React and Ant Design interfaces with interactive charts, integrated with Go-based APIs.",
    result: "Delivered typed, chart-driven product screens connected to backend and machine-learning-related functionality.",
    role: profile.role,
    timeframe: "2024",
    platforms: ["Web"],
    technologies: ["React", "TypeScript", "Ant Design", "OpenAPI", "Go APIs"],
    capabilityIds: ["frontend-architecture", "react", "typescript"],
    challenge: "Complex, data-driven information had to be readable and usable, while the interface stayed in step with the contracts of Go-based services.",
    constraints: ["Dense information had to stay clear in charts and data components.", "Frontend code depended on backend contracts owned in another language.", "The product combined several technologies, including machine-learning-related features."],
    approach: ["Build screens from reusable components on top of Ant Design.", "Use OpenAPI specifications to keep frontend types consistent with the backend.", "Investigate problems across both the interface and the API integration layer."],
    decisions: [
      {
        title: "Generate the contract instead of copying it",
        context: "Hand-written types drift from backend services.",
        decision: "Use OpenAPI specifications with generated API clients and types.",
        tradeoff: "A generation step to maintain in exchange for consistency between frontend and backend.",
      },
      {
        title: "Compose on an established component library",
        context: "Data-heavy tools need many consistent controls.",
        decision: "Build on Ant Design with reusable frontend components.",
        tradeoff: "Less visual freedom in exchange for faster, consistent screens.",
      },
    ],
    implementation: ["React and TypeScript features with Ant Design components.", "Interactive charts and data visualization for complex information.", "Integration with Go-based APIs using OpenAPI-generated types."],
    outcomes: [
      { label: "Readable data", detail: "Complex information was presented through interactive charts and data-driven components.", qualification: "Qualitative contribution; internal metrics are not disclosed." },
      { label: "Typed integration", detail: "Frontend and backend stayed aligned through shared API specifications.", qualification: "Delivered as part of a cross-functional team." },
    ],
    lessons: ["In data-heavy products, the API contract is part of the interface design.", "Working next to a Go backend rewards reading both sides of a problem before changing either."],
    metrics: [
      { label: "Screens or features shipped", note: "Needs a shareable figure" },
      { label: "Chart or data load time", note: "Needs a shareable figure" },
      { label: "API surface covered by generated types", note: "Needs a shareable figure" },
    ],
    // TODO(tito): add teamSize for Fanatics.
    diagram: {
      label: "Trading Tower architecture: a React interface built with Ant Design components and charts uses API clients generated from OpenAPI specifications to call Go services and machine-learning-related features.",
      layers: [["Ant Design UI", "Charts"], ["Generated API client"], ["Go APIs", "ML features"]],
    },
    confidentialityNote,
    featured: true,
    lifecycle: "published",
    updatedAt: "2026-12-08",
    seo: {
      title: "Fanatics Trading Tower Case Study",
      description: "An NDA-safe case study on Trading Tower at Fanatics: React and Ant Design interfaces, data visualization, and typed integration with Go APIs.",
    },
  },
  {
    slug: "taskrabbit-react-native",
    cover: { src: "/images/projects/taskrabbit.webp", small: "/images/projects/taskrabbit-672.webp", alt: "Illustration of a React Native app migrated to TypeScript with Jest and Detox tests", caption: NDA_CAPTION },
    ownership: "client",
    kinds: ["mobile"],
    // TODO(tito): add `next` ("What I'd do next") for this case study.
    title: "Moving a live React Native app to TypeScript",
    organization: "TaskRabbit",
    summary: "Mobile engineering on an established React Native app: product features, a JavaScript-to-TypeScript migration, and automated tests with Jest and Detox.",
    result: "Improved type safety in a production mobile codebase and added automated tests while product work continued.",
    role: profile.role,
    timeframe: "2020",
    platforms: ["Mobile"],
    technologies: ["React Native", "TypeScript", "Jest", "Detox", "REST APIs"],
    capabilityIds: ["react-native", "typescript", "testing"],
    challenge: "A mature app used by a large customer base needed stronger typing and safer changes without pausing feature delivery.",
    constraints: ["The migration could not disrupt ongoing development.", "Existing architecture and patterns had to be understood before changing them.", "The app depended on backend REST APIs and real-time services."],
    approach: ["Migrate incrementally, adding types where the code was already being understood and changed.", "Cover behavior with Jest and Detox tests.", "Share the work through code review."],
    decisions: [
      {
        title: "Migrate in steps",
        context: "A single rewrite would stall a product in active use.",
        decision: "Move JavaScript to TypeScript incrementally alongside feature work.",
        tradeoff: "A mixed codebase for a while in exchange for continuous delivery.",
      },
      {
        title: "Test on the device flows",
        context: "Unit tests alone do not show that a mobile journey still works.",
        decision: "Use Detox for end-to-end flows and Jest for logic.",
        tradeoff: "Slower end-to-end runs in exchange for more confidence in releases.",
      },
    ],
    implementation: ["React Native features and maintenance.", "JavaScript-to-TypeScript migration.", "Jest and Detox tests, REST and real-time integrations."],
    outcomes: [
      { label: "Safer changes", detail: "Types made the codebase easier to understand, maintain, and extend.", qualification: "Qualitative contribution within an established team." },
      { label: "Automated checks", detail: "Jest and Detox tests were written and maintained alongside the app.", qualification: "Internal quality metrics are not disclosed." },
    ],
    lessons: ["A migration succeeds when it moves with the product instead of competing with it.", "Types and end-to-end tests catch different mistakes; a live app needs both."],
    metrics: [
      { label: "Share of codebase migrated", note: "Needs a shareable figure" },
      { label: "Detox flows covered", note: "Needs a shareable figure" },
      { label: "Crash or regression change", note: "Needs a shareable figure" },
    ],
    // TODO(tito): add teamSize for TaskRabbit.
    diagram: {
      label: "TaskRabbit mobile architecture: React Native screens written in TypeScript call REST APIs and real-time services, with Jest tests for logic and Detox tests for end-to-end flows.",
      layers: [["React Native screens"], ["TypeScript modules", "Jest and Detox"], ["REST APIs", "Real-time"]],
    },
    confidentialityNote,
    featured: true,
    lifecycle: "published",
    updatedAt: "2026-12-08",
    seo: {
      title: "TaskRabbit React Native Case Study",
      description: "An NDA-safe case study on TaskRabbit's React Native app: incremental TypeScript migration, Jest and Detox testing, and production code quality.",
    },
  },
  {
    slug: "ask-tito-rag-assistant",
    cover: { src: "/images/projects/ask-tito.webp", small: "/images/projects/ask-tito-672.webp", alt: "Ask Tito RAG pipeline: question, scope check, Gemini embeddings, pgvector retrieval, LLM answer and citations" },
    ownership: "own",
    kinds: ["ai", "fullstack"],
    // TODO(tito): add `next` ("What I'd do next") for Ask Tito.
    title: "A RAG assistant that answers from my career record",
    organization: "Ask Tito",
    summary: "A grounded assistant on this site: visitors ask about my experience and get an answer built only from a curated knowledge base, with the sources it used.",
    result: "Designed, built and run end to end: ingestion, vector retrieval, scope checks, streamed answers with citations, and an evaluation script for near-miss questions.",
    role: "Solo builder — product, design, code and deploy",
    timeframe: "Own product, live on tito.website",
    platforms: ["Web"],
    technologies: ["Next.js", "TypeScript", "Supabase pgvector", "Gemini embeddings", "OpenRouter"],
    capabilityIds: ["ai-assisted-engineering", "typescript", "testing"],
    challenge: "A career assistant is only useful if it never makes things up. The work was to answer from my real record, refuse what it cannot support, and let a visitor check every claim.",
    constraints: [
      "Answers must come only from the knowledge base, so retrieval has to say when nothing relevant exists.",
      "The knowledge base is built from the same content files as the site and the résumé, so it cannot drift from them.",
      "The endpoint is public and calls paid model APIs, so it needs scope checks and a request limit.",
    ],
    approach: [
      "Turn the career content into Markdown, split it into overlapping chunks, embed each with Gemini and store them in Supabase pgvector.",
      "Check each question for scope and prompt-injection patterns before any model call.",
      "Embed the question, retrieve the closest passages within a maximum cosine distance, and stop with a fixed reply when none qualify.",
      "Stream the answer from the language model through OpenRouter, sending the sources first so the interface can show citations.",
      "Run a near-miss evaluation that sends tricky questions through the real route and checks the answers against the retrieved passages.",
    ],
    decisions: [
      {
        title: "Cut off weak matches instead of always answering",
        context: "Vector search always returns something, even for an unrelated question.",
        decision: "The retrieval function takes a maximum cosine distance (0.35), chosen after probing real on-topic and off-topic questions with a script.",
        tradeoff: "A strict cutoff sometimes refuses a borderline question in exchange for far fewer confident wrong answers.",
      },
      {
        title: "Separate document and query embeddings",
        context: "Questions and passages are phrased differently, and one embedding task type serves neither well.",
        decision: "Indexed chunks use the retrieval-document task type and visitor questions use the retrieval-query type.",
        tradeoff: "Two code paths to keep in sync, covered by a test.",
      },
      {
        title: "Evaluate the near misses, not only the happy path",
        context: "Questions that almost match my career are where an assistant is most tempted to invent.",
        decision: "A script sends a fixed set of near-miss questions through the real route and fails if an answer does not refuse or states a number missing from the passages.",
        tradeoff: "It calls live model APIs, so it runs on demand rather than in every test run.",
      },
    ],
    implementation: [
      "Next.js route handler with a scope and injection classifier, a short retrieval cache and a per-client request limit.",
      "Supabase Postgres function over pgvector that returns the closest chunks within a distance limit.",
      "Chunking and ingestion scripts, plus a content sync that keeps the knowledge base in step with the site.",
      "Streaming responses that send the sources first, then the answer, with answers in English or Spanish to match the question.",
      "Unit tests for chunking, scope classification, grounding and embedding task types.",
    ],
    outcomes: [
      { label: "Answers with sources", detail: "Every answer arrives with the passages it was built from, so a reader can check it.", qualification: "Own product: behaviour described from the code in this repository." },
      { label: "Refusal as a feature", detail: "Off-topic or unsupported questions get a fixed reply instead of a guess.", qualification: "Own product: behaviour described from the code in this repository." },
    ],
    lessons: [
      "The distance cutoff matters more than the model: choose it from real questions, not by feel.",
      "Keeping one source of truth for the site, the résumé and the knowledge base removes a whole class of stale answers.",
    ],
    metrics: [
      { value: "5", label: "Passages retrieved per question", note: "Closest chunks sent to the model" },
      { value: "0.35", label: "Maximum cosine distance", note: "Matches farther away are dropped" },
      { value: "10 / min", label: "Questions per client", note: "In-memory request limit on the chat route" },
    ],
    diagram: {
      label: "Ask Tito pipeline: a question passes a scope check, is embedded with Gemini, matched against career passages in Supabase pgvector within a distance limit, and answered by a language model that streams the answer with its sources.",
      layers: [["Question"], ["Scope check"], ["Gemini embeddings"], ["pgvector retrieval"], ["LLM answer", "Citations"]],
    },
    featured: true,
    lifecycle: "published",
    updatedAt: "2026-12-17",
    seo: {
      title: "Ask Tito: A RAG Assistant Case Study",
      description: "How Ask Tito answers questions from a curated career record: pgvector retrieval with a distance limit, scope checks, streamed citations and near-miss evaluation.",
    },
  },
  {
    slug: "work-tito-website-lead-capture",
    cover: { src: "/images/projects/work-tito-website.webp", small: "/images/projects/work-tito-website-672.webp", alt: "work.tito.website landing page: chat-style intro for local businesses in Spanish" },
    ownership: "own",
    kinds: ["web", "fullstack"],
    // TODO(tito): add `next` ("What I'd do next") for work.tito.website.
    title: "Lead capture for local businesses, shipped in a week",
    organization: "work.tito.website",
    summary: "A Spanish landing page, a six-step request form and a private admin pipeline for selling websites and AI help to local businesses in Colombia.",
    result: "Designed, built and shipped end to end in a week: subdomain routing, a chat-style landing, a request form that stores leads and emails me, and an admin to follow each lead.",
    role: "Solo builder — product, design, code and deploy",
    timeframe: "Dec 2026 · Live",
    platforms: ["Web"],
    technologies: ["Next.js App Router", "TypeScript", "Supabase", "Resend", "Node test runner"],
    capabilityIds: ["typescript", "testing"],
    challenge: "Local business owners do not read engineering portfolios. They needed a page in their language and a request form short enough to finish on a phone, and I needed every request stored and followed up.",
    constraints: [
      "It lives in the same codebase as tito.website but must read as a separate site on its own subdomain.",
      "Lead data is personal, so the database must not be readable from the browser.",
      "The form has to be short and friendly: the audience is not technical.",
    ],
    approach: [
      "Route the work subdomain to its own pages in middleware, and redirect those paths on the main domain to the subdomain so there is one canonical address.",
      "Tell the offer as a chat-style conversation in Spanish, with the plans and a call to action to the form.",
      "Split the request into six short steps, with a honeypot field against bots.",
      "Store each lead in Supabase with row level security on and no public policies, so only the server can read or write.",
      "Email me through Resend and give myself a password-protected admin with statuses and notes for each lead.",
    ],
    decisions: [
      {
        title: "One codebase, two hosts",
        context: "A separate project would duplicate tooling, deployment and design tokens.",
        decision: "Middleware rewrites the work host to the landing and sends work-only paths on the main host to the subdomain.",
        tradeoff: "Routing rules live in middleware and need tests, in exchange for a single deploy.",
      },
      {
        title: "Row level security with no policies",
        context: "Leads contain names, phone numbers and budgets.",
        decision: "Tables enable row level security with no policies, and only the server uses the service role key.",
        tradeoff: "Every read goes through server code, in exchange for no accidental public access.",
      },
      {
        title: "Six short steps instead of one long form",
        context: "Most visitors arrive from a phone and leave long forms unfinished.",
        decision: "One question per step with a progress bar, and optional business details last.",
        tradeoff: "More screens to build in exchange for a form people finish.",
      },
    ],
    implementation: [
      "Host-aware middleware and a sitemap and robots file per host.",
      "Request form with validation, a honeypot and email delivery through Resend.",
      "Supabase schema for leads and notes, with a migration that grants the service role access.",
      "Admin panel with login, lead list, statuses and notes, protected by a signed session.",
      "Unit tests for lead validation, pricing and admin authentication.",
    ],
    outcomes: [
      { label: "Idea to production in a week", detail: "Landing, form, storage, email and admin were shipped together.", qualification: "Own product: timeline reported by me." },
      { label: "Every request is stored and followed", detail: "Each request is saved, emailed to me, and moves through statuses in the admin.", qualification: "Own product: behaviour described from the code in this repository." },
    ],
    lessons: [
      "Writing for the audience's language and phone habits mattered as much as the stack.",
      "Deciding access rules in the database first made the rest of the backend smaller.",
    ],
    metrics: [
      { value: "1 week", label: "From start to production", note: "Reported by me" },
      { value: "6", label: "Steps in the request form", note: "One question per step" },
      { value: "7", label: "Lead statuses in the admin", note: "From new to won, in progress, finished or lost" },
    ],
    diagram: {
      label: "work.tito.website architecture: middleware routes the work subdomain to a Spanish landing and a six-step request form, which stores leads in Supabase with row level security, emails me through Resend and feeds a private admin.",
      layers: [["Middleware routing"], ["Spanish landing", "Request form"], ["Supabase (RLS)", "Resend email"], ["Admin pipeline"]],
    },
    featured: true,
    lifecycle: "published",
    updatedAt: "2026-12-17",
    seo: {
      title: "work.tito.website: Lead Capture Case Study",
      description: "A Spanish landing, six-step request form and private admin pipeline for local businesses: subdomain routing, Supabase row level security and Resend, shipped end to end in a week.",
    },
  },
];

export interface AdditionalWork {
  readonly id: string;
  readonly organization: string;
  readonly title: string;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly kinds: readonly ProjectKind[];
  /** Shown on the card. Omitted when not confirmed. */
  readonly period?: string;
}

export const additionalWork: readonly AdditionalWork[] = [
  {
    id: "agility-insurance",
    organization: "Agility Insurance",
    title: "MyAdmin: a role-based insurance portal",
    summary: "A role-based insurance portal built with Next.js and GraphQL, delivered through Azure Pipelines.",
    technologies: ["Next.js", "GraphQL", "Azure Pipelines"],
    kinds: ["web", "fullstack"],
    // TODO(tito): add the end date to content/career.ts when the engagement ends.
    period: "2025 – Present",
  },
  {
    id: "epam",
    organization: "EPAM Systems",
    title: "Lead Software Engineer",
    summary: "Technical leadership as a Lead Software Engineer, with infrastructure as code in Terraform.",
    technologies: ["React", "Node.js", "Terraform"],
    kinds: ["web", "fullstack"],
    period: "2023 – 2025",
  },
  {
    id: "google-fiber",
    organization: "Google Fiber",
    title: "Website redesign with Web Components",
    summary: "A redesign of the Google Fiber website built with Web Components and JavaScript.",
    technologies: ["Web Components", "JavaScript"],
    kinds: ["web"],
    period: "2017",
  },
  {
    id: "with-your-tribe",
    organization: "With Your Tribe",
    title: "A communication platform for remote teams in LATAM",
    summary: "A cross-platform communication product for remote teams in Latin America: product demos, mobile and web messaging protocols, and new features.",
    technologies: ["React Native", "Node.js", "React"],
    kinds: ["mobile", "fullstack"],
    // TODO(tito): add the end date (it started in June 2022) and add this engagement to content/career.ts.
    period: "2022",
  },
  {
    id: "food-is-good",
    organization: "Food is Good",
    title: "Startup product delivery from MVP foundations",
    summary: "Full-stack work across ordering, restaurant integrations, and customer-facing workflows in a small, fast-moving product team.",
    technologies: ["React", "Node.js", "PostgreSQL", "Express"],
    kinds: ["web", "fullstack"],
  },
  {
    id: "igrafx",
    organization: "iGrafx",
    title: "ML-powered suggestions for process work",
    summary: "An ML-powered suggestions dashboard that learns as the process runs, with a live history of previous results, using iGrafx as the data source.",
    technologies: ["Python", "FastAPI", "pandas", "OpenAI API", "Agentic evaluation engine"],
    kinds: ["ai"],
  },
];

export const publishedProjects = projects.filter((project) => project.lifecycle === "published");
export const featuredProjects = publishedProjects.filter((project) => project.featured);

export function getPublishedProject(slug: string): Project | undefined {
  return publishedProjects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  const index = publishedProjects.findIndex((project) => project.slug === slug);
  if (index < 0 || publishedProjects.length < 2) return undefined;
  return publishedProjects[(index + 1) % publishedProjects.length];
}

export const projectKindLabels: Readonly<Record<ProjectKind, string>> = {
  mobile: "Mobile",
  web: "Web",
  ai: "AI",
  fullstack: "Full-stack",
};

export interface AtAGlance {
  readonly problem: string;
  readonly role: string;
  readonly built: string;
  readonly result: string;
}

/** Four short lines for the top of a case study, taken from text already on the project. */
export function getAtAGlance(project: Project): AtAGlance {
  return {
    problem: project.challenge,
    role: project.role,
    built: project.implementation.slice(0, 2).join(" "),
    result: project.result,
  };
}
