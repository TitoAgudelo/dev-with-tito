import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { buildEmbeddingRequest } from "../lib/gemini-embeddings";

const source = (path: string) => readFile(new URL(path, import.meta.url), "utf8");

test("documents and questions are embedded with their own task type", () => {
  assert.equal(buildEmbeddingRequest("a chunk").config.taskType, "RETRIEVAL_DOCUMENT");
  assert.equal(buildEmbeddingRequest("a question", "RETRIEVAL_QUERY").config.taskType, "RETRIEVAL_QUERY");
  assert.equal(buildEmbeddingRequest("a chunk").config.outputDimensionality, 768);
});

test("retrieval embeds the question as a query; ingestion keeps the document default", async () => {
  assert.match(await source("../lib/rag.ts"), /generateGeminiEmbedding\(question, "RETRIEVAL_QUERY"\)/);
  assert.doesNotMatch(await source("../scripts/ingest-gemini.ts"), /RETRIEVAL_QUERY/);
});
