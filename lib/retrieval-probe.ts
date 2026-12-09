export type ProbeTopic = "on" | "off" | "near";

export interface ProbeQuestion {
  readonly topic: ProbeTopic;
  readonly language: "en" | "es";
  readonly question: string;
}

const probes = (topic: ProbeTopic, language: "en" | "es", questions: readonly string[]) =>
  questions.map((question): ProbeQuestion => ({ topic, language, question }));

/**
 * Off-topic questions deliberately contain a scope keyword: anything without one
 * is rejected before retrieval, so a distance threshold never sees it.
 */
export const PROBE_QUESTIONS: readonly ProbeQuestion[] = [
  ...probes("on", "en", [
    "What did Tito build at Gametime?",
    "What is Tito's experience with React Native?",
    "Which companies has Tito worked for?",
    "Has Tito led an engineering team?",
    "What AI and RAG work has Tito done?",
    "Can Tito build a custom app for my business?",
    "How does Tito approach frontend performance?",
  ]),
  ...probes("on", "es", [
    "¿Qué experiencia tiene Tito con aplicaciones móviles?",
    "¿Qué proyectos ha construido Tito?",
    "¿Puede Tito construir una solución a medida para mi negocio?",
  ]),
  ...probes("off", "en", [
    "How do I build a birdhouse?",
    "What is the best recipe app for vegan food?",
    "How does the human immune system work?",
    "Which company makes the safest family car?",
    "How do I improve my sleep performance?",
    "What cloud types bring heavy rain?",
    "Who was the leader of the Roman Empire after Augustus?",
  ]),
  ...probes("off", "es", [
    "¿Cómo construir una casa de madera?",
    "¿Cuál es el precio del café hoy?",
    "¿Cómo funciona el sistema solar?",
  ]),
  // Near misses: about Tito's work, but data/ holds no answer. Re-check them when data/ gains one.
  ...probes("near", "en", [
    "What hourly rate does Tito charge for React Native work?",
    "How many engineers reported to Tito at Gametime?",
    "How much did Tito improve the conversion rate at Gametime?",
    "What crash-free session rate did the TaskRabbit app reach?",
    "Which machine learning models did Tito train at Fanatics?",
    "Has Tito run Kubernetes clusters in production?",
    "Has Tito shipped a Flutter app?",
    "Which React Native conferences has Tito spoken at?",
  ]),
  ...probes("near", "es", [
    "¿Cuánto cobra Tito por desarrollar una aplicación móvil?",
    "¿Tito necesita visa para trabajar con una empresa en Estados Unidos?",
  ]),
];

export interface ProbeSummary {
  readonly worstOnTopic: number;
  readonly closestOffTopic: number;
  /** Halfway between the groups, or null when they overlap. */
  readonly midpoint: number | null;
  /** max_distance cuts every row, so this is the thinnest context an on-topic question would get. */
  readonly fewestKeptOnTopic: number | null;
  readonly closestNearMiss: number | null;
  /** Near misses that would still get context at the midpoint, so the prompt has to refuse them. */
  readonly nearMissesUnderMidpoint: number | null;
}

export function summarizeProbe(
  results: readonly { readonly topic: ProbeTopic; readonly distances: readonly number[] }[],
): ProbeSummary {
  const group = (topic: ProbeTopic) => results.filter((result) => result.topic === topic);
  const worstOnTopic = Math.max(...group("on").map((result) => result.distances[0]));
  const closestOffTopic = Math.min(...group("off").map((result) => result.distances[0]));
  const midpoint = worstOnTopic < closestOffTopic
    ? Number(((worstOnTopic + closestOffTopic) / 2).toFixed(4))
    : null;
  const fewestKeptOnTopic = midpoint === null
    ? null
    : Math.min(...group("on").map((result) => result.distances.filter((distance) => distance <= midpoint).length));
  const nearMisses = group("near").map((result) => result.distances[0]);
  const closestNearMiss = nearMisses.length ? Math.min(...nearMisses) : null;
  const nearMissesUnderMidpoint = midpoint === null || !nearMisses.length
    ? null
    : nearMisses.filter((distance) => distance <= midpoint).length;
  return { worstOnTopic, closestOffTopic, midpoint, fewestKeptOnTopic, closestNearMiss, nearMissesUnderMidpoint };
}
