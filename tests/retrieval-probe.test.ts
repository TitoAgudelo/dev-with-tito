import assert from "node:assert/strict";
import test from "node:test";

import { classifyQuestion } from "../lib/rag";
import { PROBE_QUESTIONS, summarizeProbe } from "../lib/retrieval-probe";

const questions = (topic: "on" | "off") => PROBE_QUESTIONS.filter((probe) => probe.topic === topic);

test("the probe has ten on-topic and ten off-topic questions, in both languages", () => {
  for (const topic of ["on", "off"] as const) {
    assert.equal(questions(topic).length, 10);
    assert.ok(questions(topic).some((probe) => probe.language === "es"));
  }
});

test("every probe question passes the keyword filter, so it would reach retrieval", () => {
  for (const probe of PROBE_QUESTIONS) assert.equal(classifyQuestion(probe.question), "allowed", probe.question);
});

test("a gap between the groups yields a threshold inside it", () => {
  const summary = summarizeProbe([
    { topic: "on", distances: [0.2, 0.35] }, { topic: "on", distances: [0.3, 0.45] },
    { topic: "off", distances: [0.5] }, { topic: "off", distances: [0.6] },
  ]);
  assert.equal(summary.worstOnTopic, 0.3);
  assert.equal(summary.closestOffTopic, 0.5);
  assert.equal(summary.midpoint, 0.4);
  assert.equal(summary.fewestKeptOnTopic, 1);
});

test("overlapping groups yield no threshold", () => {
  const summary = summarizeProbe([{ topic: "on", distances: [0.5] }, { topic: "off", distances: [0.4] }]);
  assert.equal(summary.midpoint, null);
  assert.equal(summary.fewestKeptOnTopic, null);
});
