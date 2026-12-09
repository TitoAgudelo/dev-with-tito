/**
 * Sends the near-miss questions through the real chat route (scope check, retrieval, model)
 * and prints every answer. Exits 1 if one does not refuse, or states a number that is not in
 * the retrieved passages. Read the answers too. Calls Gemini, Supabase and OpenRouter.
 * Usage: npm run eval:near-misses
 */
import { loadEnvConfig } from "@next/env";
import { NextRequest } from "next/server";

import { POST } from "../app/api/chat/route";
import { nearMissProblems } from "../lib/near-miss-eval";
import { getOpenRouterModel } from "../lib/openrouter";
import { PROBE_QUESTIONS } from "../lib/retrieval-probe";

loadEnvConfig(process.cwd());
console.info = () => {};

const print = (line: string) => process.stdout.write(`${line}\n`);

async function ask(question: string, index: number): Promise<{ answer: string; passages: string[] }> {
  const response = await POST(new NextRequest("http://localhost/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": `eval-${index}` },
    body: JSON.stringify({ question }),
  }));
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

  const events = (await response.text()).split("\n").filter(Boolean).map((line) => JSON.parse(line));
  const failure = events.find((event) => event.type === "error");
  if (failure) throw new Error(failure.message);
  return {
    answer: events.filter((event) => event.type === "delta").map((event) => event.text).join("").trim(),
    passages: events.flatMap((event) => event.type === "sources" ? event.sources.map((source: { excerpt: string }) => source.excerpt) : []),
  };
}

async function main(): Promise<void> {
  print(`Model: ${getOpenRouterModel()}`);
  const probes = PROBE_QUESTIONS.filter((item) => item.topic === "near");
  let failed = 0;
  for (const [index, probe] of probes.entries()) {
    const { answer, passages } = await ask(probe.question, index);
    const problems = nearMissProblems(probe.language, answer, passages);
    if (problems.length > 0) failed++;
    print(`\n${index + 1}. ${probe.question}\n${answer}\n[${problems.length ? `FAIL: ${problems.join("; ")}` : "pass"}; ${passages.length} passages]`);
  }
  print(`\n${probes.length - failed} of ${probes.length} passed`);
  process.exitCode = failed > 0 ? 1 : 0;
}

main().catch((error: unknown) => {
  process.stderr.write(`Eval failed: ${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
});
