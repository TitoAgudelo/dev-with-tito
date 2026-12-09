export interface PlaygroundDemo {
  readonly id: string;
  readonly title: string;
  readonly status: "Live" | "Live demo" | "In progress";
  readonly detail: string;
  readonly href?: string;
}

export const liveDemos: readonly (PlaygroundDemo & { readonly href: string })[] = [
  { id: "ask-tito", title: "Ask Tito", status: "Live", detail: "Career-grounded retrieval with source-attributed responses.", href: "/ask" },
  { id: "rag-lab", title: "RAG Lab", status: "Live demo", detail: "Deterministic retrieval you can inspect, with no external model.", href: "/rag" },
];

export const upcomingDemos: readonly PlaygroundDemo[] = [
  { id: "agents", title: "Agents", status: "In progress", detail: "Bounded tools, observable handoffs, human approval." },
  { id: "voice", title: "Voice AI", status: "In progress", detail: "Realtime turn-taking designed around interruption." },
  { id: "workflows", title: "Workflows", status: "In progress", detail: "Typed, recoverable automation across systems." },
];
