/** Keeps the Ask Tito transcript for one browser tab, so a full reload keeps it. */
import type { AskTitoMessage } from "../types/ask-tito";

export const CHAT_STORAGE_KEY = "ask-tito:transcript";
const MAX_MESSAGES = 20;

type ReadableStorage = Pick<Storage, "getItem">;
type WritableStorage = Pick<Storage, "setItem">;

function isMessage(value: unknown): value is AskTitoMessage {
  if (typeof value !== "object" || value === null) return false;
  const message = value as Record<string, unknown>;
  return typeof message.id === "string"
    && (message.role === "user" || message.role === "assistant")
    && typeof message.content === "string"
    && (message.sources === undefined || Array.isArray(message.sources));
}

/** `getStorage` is a thunk because merely reading `sessionStorage` can throw. */
export function loadTranscript(getStorage: () => ReadableStorage): readonly AskTitoMessage[] {
  try {
    const parsed: unknown = JSON.parse(getStorage().getItem(CHAT_STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isMessage) : [];
  } catch {
    // Blocked or corrupt storage only costs the visitor their history.
    return [];
  }
}

export function saveTranscript(getStorage: () => WritableStorage, messages: readonly AskTitoMessage[]): void {
  const finished = messages.filter((message) => message.status !== "streaming").slice(-MAX_MESSAGES);
  try {
    getStorage().setItem(CHAT_STORAGE_KEY, JSON.stringify(finished));
  } catch {
    // Full or blocked storage: the chat keeps working in memory.
  }
}
