import type { Locale } from "./i18n";

const REFUSAL: Readonly<Record<Locale, RegExp>> = {
  en: /^I don't have (that )?information/i,
  es: /^No tengo (esa )?información/i,
};

const numbers = (text: string) => text.match(/\d+(?:[.,]\d+)*/g) ?? [];

/**
 * What is mechanically wrong with an answer to a question data/ cannot answer.
 * It cannot judge invented facts that carry no number: read the answers too.
 */
export function nearMissProblems(language: Locale, answer: string, passages: readonly string[]): string[] {
  const other: Locale = language === "en" ? "es" : "en";
  const supported = new Set(passages.flatMap(numbers));
  const unsupported = numbers(answer).filter((value) => !supported.has(value));
  const mixed = new RegExp(REFUSAL[other].source.slice(1), "i").test(answer);

  return [
    ...(!REFUSAL[language].test(answer) || mixed ? [`does not refuse in "${language}" only`] : []),
    ...(unsupported.length > 0 ? [`numbers not in the passages: ${unsupported.join(", ")}`] : []),
  ];
}
