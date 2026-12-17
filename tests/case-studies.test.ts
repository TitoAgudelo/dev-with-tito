import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { buildSitemap } from "../lib/crawl";
import { projects } from "../content/projects";
import { visibleMetrics } from "../lib/case-metrics";
import nextConfig from "../next.config";

const read = (relative: string) => readFile(new URL(`../${relative}`, import.meta.url), "utf8");
const [gametime, fanatics, taskrabbit] = projects;
const text = (value: unknown) => JSON.stringify(value);

test("each case study describes the real work", () => {
  assert.match(text(gametime), /activation/i);
  assert.match(text(fanatics), /Trading Tower/);
  assert.deepEqual(fanatics!.technologies, ["React", "TypeScript", "Ant Design", "OpenAPI", "Go APIs"]);
  assert.doesNotMatch(text({ ...fanatics, slug: "" }), /Kubernetes|checkout|commerce experience|peak/i);
  assert.deepEqual(taskrabbit!.technologies, ["React Native", "TypeScript", "Jest", "Detox", "REST APIs"]);
  assert.doesNotMatch(text(taskrabbit), /Rails|Redis|PostgreSQL|two-sided/i);
});

test("the only published number is the activation funnel, with no time period", () => {
  const published = projects.flatMap((project) => visibleMetrics(project.metrics, true));
  assert.deepEqual(published.map(({ value }) => value), ["40–60k"]);
  assert.doesNotMatch(text(published), /per (month|week|year|day)|monthly|launch/i);
  assert.doesNotMatch(text(published), /TODO/);
});

test("missing metrics show as TODOs in development only", () => {
  for (const project of projects) {
    assert.ok(project.metrics.length >= 3 && project.metrics.length <= 4, project.slug);
    assert.ok(visibleMetrics(project.metrics, false).some(({ value }) => value.startsWith("[[TODO:")), project.slug);
  }
});

test("each case has a described diagram, a team slot and a Solutions link", async () => {
  for (const project of projects) assert.ok(project.diagram.label.length > 60, project.slug);
  assert.match(await read("app/components/work/ArchitectureDiagram.tsx"), /role="img"[\s\S]*aria-label=\{diagram\.label\}/);
  assert.match(await read("app/(en)/work/[slug]/page.tsx"), /secondary=\{\{ href: "\/solutions"/);
});

test("renamed case study URLs redirect permanently to published pages", async () => {
  const redirects = (await nextConfig.redirects?.()) ?? [];
  const published = buildSitemap(null).map(({ url }) => new URL(url).pathname);
  for (const old of ["/work/fanatics-peak-commerce", "/work/taskrabbit-marketplace"]) {
    const redirect = redirects.find(({ source }) => source === old);
    assert.equal(redirect && "permanent" in redirect && redirect.permanent, true, old);
    assert.ok(published.includes(redirect!.destination), old);
    assert.ok(!published.includes(old), old);
  }
});
