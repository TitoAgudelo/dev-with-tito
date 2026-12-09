import type { Locale } from "./i18n";

/** Common words that do not exist in the other language, stored without accents. */
const SPANISH_WORDS: ReadonlySet<string> = new Set([
  "que", "el", "la", "los", "las", "de", "del", "con", "para", "por", "una", "como", "cual",
  "cuales", "cuanto", "cuantos", "donde", "quien", "tiene", "puede", "sabe", "trabaja", "cobra",
  "sobre", "experiencia", "proyectos", "necesito", "necesita", "su", "ha", "en", "habla", "conoce",
  "usa", "esta", "trabajo", "trabajado", "un", "dame", "escribe",
]);

const ENGLISH_WORDS: ReadonlySet<string> = new Set([
  "the", "what", "how", "has", "have", "does", "did", "is", "are", "of", "with", "for", "can",
  "which", "who", "where", "why", "his", "he", "do", "and", "to", "at",
]);

/**
 * English unless the question has ¿ or ¡, more Spanish than English words, or Spanish
 * accents and no English word at all (so "Bogotá" in an English question stays English).
 */
export function detectLanguage(question: string): Locale {
  if (/[¿¡]/.test(question)) return "es";
  const words = question.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().match(/[a-z]+/g) ?? [];
  const count = (vocabulary: ReadonlySet<string>) => words.filter((word) => vocabulary.has(word)).length;
  const spanish = count(SPANISH_WORDS);
  const english = count(ENGLISH_WORDS);
  if (spanish !== english) return spanish > english ? "es" : "en";
  return english === 0 && /[áíóúñ]/i.test(question) ? "es" : "en";
}
