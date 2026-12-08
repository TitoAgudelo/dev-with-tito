import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { profile } from "../content/profile";
import { shellNavigation } from "../content/shell";
import { CHAT_STORAGE_KEY, loadTranscript, saveTranscript } from "../lib/chat-storage";
import { syncedBlocks } from "../lib/sync-data";

function memory(initial?: string) {
  const values = new Map<string, string>(initial === undefined ? [] : [[CHAT_STORAGE_KEY, initial]]);
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
  };
}

test("the current role says Toptal work is ongoing", () => {
  assert.equal(profile.currentRole, "Independent — direct engagements and Toptal");
  const body = syncedBlocks().find(({ id }) => id === "current-role")?.body ?? "";
  assert.match(body, /through Toptal since 2016, and that is ongoing/);
});

test("a finished conversation survives a reload and half-streamed answers do not", () => {
  const storage = memory();
  saveTranscript(() => storage, [
    { id: "1", role: "user", content: "Hi" },
    { id: "2", role: "assistant", content: "Hello", status: "complete" },
    { id: "3", role: "assistant", content: "", status: "streaming" },
  ]);
  assert.deepEqual(loadTranscript(() => storage).map(({ id }) => id), ["1", "2"]);
});

test("corrupt, foreign or blocked storage yields an empty chat", () => {
  assert.deepEqual(loadTranscript(() => memory("{nope")), []);
  assert.deepEqual(loadTranscript(() => memory('[{"id":1}]')), []);
  const blocked = () => { throw new Error("SecurityError"); };
  assert.deepEqual(loadTranscript(blocked), []);
  assert.doesNotThrow(() => saveTranscript(blocked, []));
});

test("Spanish links to English pages are flagged", async () => {
  assert.deepEqual(shellNavigation("es").filter((item) => item.englishOnly).map(({ id }) => id), ["work", "expertise", "about"]);
  assert.ok(shellNavigation("en").every((item) => !item.englishOnly));
  assert.match(await readFile(new URL("../app/components/shell/EnglishBadge.tsx", import.meta.url), "utf8"), /role="img" aria-label="Página en inglés"/);
});
