/**
 * Read-only: prints retrieval distances from the live match_career_documents so a
 * max_distance threshold can be chosen from data. Uses one embedding per question.
 */
import { loadEnvConfig } from "@next/env";

import { GEMINI_EMBEDDING_MODEL, generateGeminiEmbedding } from "../lib/gemini-embeddings";
import { loadIngestionRecords } from "../lib/ingestion";
import { PROBE_QUESTIONS, summarizeProbe, type ProbeTopic } from "../lib/retrieval-probe";
import { getSupabaseAdmin } from "../lib/supabase-admin";

loadEnvConfig(process.cwd());

const REQUEST_DELAY_MS = 750;
const print = (line: string) => process.stdout.write(`${line}\n`);

/** What is in the index today: model tags, stale chunks and orphaned files. */
async function reportIndex(): Promise<void> {
  const { data, error } = await getSupabaseAdmin()
    .from("documents")
    .select("chunk_id, source_path, embedding_model")
    .not("embedding_gemini", "is", null)
    .limit(1_000);
  if (error) throw new Error(`Could not read documents: ${error.message}`);

  const rows = data ?? [];
  const records = await loadIngestionRecords();
  const currentIds = new Set(records.map((record) => record.id));
  const currentPaths = new Set(records.map((record) => record.sourcePath));
  const models = [...new Set(rows.map((row) => String(row.embedding_model)))];
  const orphaned = [...new Set(rows.map((row) => String(row.source_path)).filter((path) => !currentPaths.has(path)))];

  print(`Indexed rows: ${rows.length}`);
  for (const model of models) print(`  embedding_model ${model}: ${rows.filter((row) => String(row.embedding_model) === model).length}`);
  print(`  rows that no longer match data/: ${rows.filter((row) => !currentIds.has(String(row.chunk_id))).length}`);
  print(`  files indexed but gone from data/: ${orphaned.join(", ") || "none"}\n`);
}

async function main(): Promise<void> {
  await reportIndex();

  const results: { topic: ProbeTopic; distances: number[] }[] = [];
  print("topic lang best   5th    top match             question");

  for (const probe of PROBE_QUESTIONS) {
    const { data, error } = await getSupabaseAdmin().rpc("match_career_documents", {
      query_embedding: await generateGeminiEmbedding(probe.question, "RETRIEVAL_QUERY"),
      query_model: GEMINI_EMBEDDING_MODEL,
      match_count: 5,
    });
    if (error) throw new Error(`Search failed: ${error.message}`);

    const rows = (data ?? []) as { title: string; distance: number }[];
    if (rows.length === 0) throw new Error("The search returned no rows.");

    results.push({ topic: probe.topic, distances: rows.map((row) => row.distance) });
    print(`${probe.topic.padEnd(5)} ${probe.language.padEnd(4)} ${rows[0].distance.toFixed(4)} ${rows[rows.length - 1].distance.toFixed(4)} ${rows[0].title.slice(0, 21).padEnd(21)} ${probe.question}`);

    await new Promise((resolve) => setTimeout(resolve, REQUEST_DELAY_MS));
  }

  const summary = summarizeProbe(results);
  print(`\nWorst on-topic best match:    ${summary.worstOnTopic.toFixed(4)}`);
  print(`Closest off-topic best match: ${summary.closestOffTopic.toFixed(4)}`);
  print(summary.midpoint === null
    ? "The groups overlap: no single threshold separates them."
    : `Midpoint between the groups:  ${summary.midpoint}\nAt that value, the thinnest on-topic question keeps ${summary.fewestKeptOnTopic} of 5 passages.`);
  if (summary.closestNearMiss !== null) print(`Closest near-miss best match: ${summary.closestNearMiss.toFixed(4)}`);
  if (summary.nearMissesUnderMidpoint !== null) print(`Near misses still getting context at the midpoint: ${summary.nearMissesUnderMidpoint}`);
}

main().catch((error: unknown) => {
  process.stderr.write(`Probe failed: ${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
});
