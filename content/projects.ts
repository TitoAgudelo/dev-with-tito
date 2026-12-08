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

export interface Project {
  readonly metrics: readonly CaseMetric[];
  /** Omitted until confirmed. */
  readonly teamSize?: string;
  readonly diagram: CaseDiagram;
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
  readonly confidentialityNote: string;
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
];

export const additionalWork = [
  {
    id: "food-is-good",
    organization: "Food is Good",
    title: "Startup product delivery from MVP foundations",
    summary:
      "Full-stack work across ordering, restaurant integrations, and customer-facing workflows in a small, fast-moving product team.",
    technologies: ["React", "Node.js", "PostgreSQL", "Express"],
  },
  {
    id: "igrafx",
    organization: "iGrafx",
    title: "Complex interfaces for enterprise process work",
    summary:
      "Interface and integration work for process modelling, analytics dashboards, and enterprise operational workflows.",
    technologies: ["React", "TypeScript", "Java", ".NET"],
  },
] as const;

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
