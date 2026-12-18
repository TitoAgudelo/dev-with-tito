export interface MetricData {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly qualification?: string;
}

export interface Principle {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
}

/** Single source for the public experience claim. Change it here and every surface follows. */
export const yearsExperience = "13+";

export const currentRole = "Independent — direct engagements and Toptal";

export interface ProfilePhotoSource {
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

// TODO(tito): add the portrait to public/ and set { src, width, height } here.
const photo: ProfilePhotoSource | null = null;

/** Single source for the languages line (About, résumé). */
export const languages = ["Spanish (native)", "English (professional, B2)"] as const;

export const profile = {
  role: "Senior Software Engineer",
  currentRole,
  photo: photo as ProfilePhotoSource | null,
  positioning: "Systems-minded engineering across web, mobile, platform, and pragmatic AI.",
  summary:
    "I help teams turn complex product requirements into reliable software: clear interfaces, maintainable architecture, accessible experiences, and delivery systems that hold up beyond launch.",
  shortBiography:
    "My career has moved from hands-on frontend delivery into full-stack architecture and technical leadership. I have worked across marketplaces, commerce, event ticketing, food technology, and enterprise process software.",
  collaboration:
    "I work best in small, accountable groups where product, design, and engineering share context early. I write decisions down, surface tradeoffs before they become surprises, and keep progress visible across distributed teams.",
  leadership:
    "My leadership style is clarity over ceremony: define the outcome, make ownership explicit, reduce avoidable coupling, and give engineers enough context to make good local decisions.",
} as const;

export function getImpactMetrics(): readonly MetricData[] {
  return [
    {
      id: "experience",
      value: `${yearsExperience} years`,
      label: "building production software",
      qualification: "Across web, mobile, and AI products",
    },
    {
      id: "contexts",
      value: "5 contexts",
      label: "across consumer and enterprise products",
      qualification: "Publicly summarized portfolio experience",
    },
    {
      id: "surfaces",
      value: "3 surfaces",
      label: "web, mobile, and platform delivery",
      qualification: "Cross-functional product engineering",
    },
  ];
}

export const principles: readonly Principle[] = [
  {
    id: "boundaries",
    title: "Make boundaries explicit",
    summary:
      "Stable contracts and clear ownership let teams change one part of a system without creating surprises elsewhere.",
  },
  {
    id: "quality",
    title: "Build quality into the path",
    summary:
      "Accessibility, performance, security, and testing work best as delivery constraints—not cleanup after launch.",
  },
  {
    id: "feedback",
    title: "Shorten the feedback loop",
    summary:
      "Small releases, observable failure modes, and direct product feedback reduce risk faster than speculative complexity.",
  },
];
