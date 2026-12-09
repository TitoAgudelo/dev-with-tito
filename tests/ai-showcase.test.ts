import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { liveDemos, upcomingDemos } from "../content/ai-playground";
import { capabilities, getCapability } from "../content/expertise";
import { MAX_QUESTION_LENGTH } from "../lib/rag";

const source = (path: string) => readFile(new URL(path, import.meta.url), "utf8");

test("Ask Tito and the RAG Lab are the featured demos", () => {
  assert.deepEqual(liveDemos.map((demo) => demo.href), ["/ask", "/rag"]);
  assert.equal(liveDemos[0].status, "Live");
});

test("unbuilt demos are labelled in progress and link nowhere", () => {
  assert.deepEqual(upcomingDemos.map((demo) => demo.title), ["Agents", "Voice AI", "Workflows"]);
  for (const demo of upcomingDemos) {
    assert.equal(demo.status, "In progress");
    assert.equal(demo.href, undefined);
  }
});

test("in-progress cards use the secondary style", async () => {
  const playground = await source("../app/components/experience/AIPlayground.tsx");
  const stylesheet = await source("../app/globals.css");
  assert.match(playground, /playground-card--progress/);
  assert.match(stylesheet, /\.playground-card--progress/);
  assert.doesNotMatch(playground, /Architecture ready/);
});

test("AI-assisted engineering carries the Ask Tito mini case", async () => {
  const miniCase = getCapability("ai-assisted-engineering")?.miniCase;
  assert.ok(miniCase);
  assert.deepEqual(miniCase.points.map((point) => point.label), ["Architecture", "Retrieval", "Guardrails", "Limits"]);
  assert.deepEqual(miniCase.links.map((link) => link.href), ["/ask", "/rag"]);
  assert.equal(capabilities.filter((capability) => capability.miniCase).length, 1);
  assert.match(await source("../app/components/expertise/CapabilityGroup.tsx"), /miniCase/);
});

test("the mini case numbers match the running code", async () => {
  const text = JSON.stringify(getCapability("ai-assisted-engineering")?.miniCase);
  const route = await source("../app/api/chat/route.ts");
  const rag = await source("../lib/rag.ts");
  const embeddings = await source("../lib/gemini-embeddings.ts");

  assert.match(rag, /const TOP_K = 5;/);
  assert.match(text, /five closest/);
  assert.match(embeddings, /EMBEDDING_DIMENSIONS = 768;/);
  assert.match(text, /768/);
  assert.match(route, /const RATE_LIMIT = 10;/);
  assert.match(text, /10 questions a minute/);
  assert.ok(text.includes(`${MAX_QUESTION_LENGTH} characters`));
  assert.doesNotMatch(text, /MyAdmin/i);
});
