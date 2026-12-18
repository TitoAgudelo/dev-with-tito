import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { buildSitemap } from "../lib/crawl";
import { additionalWork, projects } from "../content/projects";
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
  const published = projects.filter(({ ownership }) => ownership === "client").flatMap((project) => visibleMetrics(project.metrics, true));
  assert.deepEqual(published.map(({ value }) => value), ["40–60k"]);
  assert.doesNotMatch(text(published), /per (month|week|year|day)|monthly|launch/i);
  assert.doesNotMatch(text(published), /TODO/);
});

test("missing metrics show as TODOs in development only", () => {
  for (const project of projects.filter(({ ownership }) => ownership === "client")) {
    assert.ok(project.metrics.length >= 3 && project.metrics.length <= 4, project.slug);
    assert.ok(visibleMetrics(project.metrics, false).some(({ value }) => value.startsWith("[[TODO:")), project.slug);
  }
});

test("own products show only real numbers, no TODOs and no NDA note", () => {
  const own = projects.filter(({ ownership }) => ownership === "own");
  assert.deepEqual(own.map(({ slug }) => slug), ["ask-tito-rag-assistant", "work-tito-website-lead-capture"]);
  for (const project of own) {
    assert.ok(project.metrics.every(({ value }) => Boolean(value)), project.slug);
    assert.doesNotMatch(text(project), /TODO|confidential|NDA/i, project.slug);
    assert.equal(project.confidentialityNote, undefined, project.slug);
  }
});

test("Ask Tito's numbers match the live route's code", async () => {
  const ask = projects.find(({ slug }) => slug === "ask-tito-rag-assistant")!;
  const source = await read("lib/rag.ts");
  const chat = await read("app/api/chat/route.ts");
  const values = Object.fromEntries(ask.metrics.map(({ label, value }) => [label, value]));
  assert.equal(values["Passages retrieved per question"], source.match(/const TOP_K = (\d+)/)![1]);
  assert.equal(values["Maximum cosine distance"], source.match(/MAX_DISTANCE = ([\d.]+)/)![1]);
  assert.equal(values["Questions per client"], `${chat.match(/RATE_LIMIT = (\d+)/)![1]} / min`);
});

test("work.tito.website's numbers match its code", async () => {
  const work = projects.find(({ slug }) => slug === "work-tito-website-lead-capture")!;
  const { FORM_STEPS } = await import("../content/solicitud");
  const { LEAD_STATUSES } = await import("../lib/leads");
  const values = Object.fromEntries(work.metrics.map(({ label, value }) => [label, value]));
  assert.equal(values["Steps in the request form"], String(FORM_STEPS.length));
  assert.equal(values["Lead statuses in the admin"], String(LEAD_STATUSES.length));
  assert.equal(values["From start to production"], "1 week");
});

test("every project and card is filterable and cards carry no invented dates", () => {
  const kinds = new Set(["mobile", "web", "ai", "fullstack"]);
  for (const item of [...projects, ...additionalWork]) {
    assert.ok(item.kinds.length > 0 && item.kinds.every((kind) => kinds.has(kind)));
  }
  const tribe = additionalWork.find(({ id }) => id === "with-your-tribe")!;
  assert.equal(tribe.period, "2022");
  assert.deepEqual(tribe.technologies, ["React Native", "Node.js", "React"]);
  const igrafx = additionalWork.find(({ id }) => id === "igrafx")!;
  assert.deepEqual(igrafx.kinds, ["ai"]);
  assert.equal(additionalWork.filter(({ id }) => id === "igrafx").length, 1);
  assert.deepEqual(additionalWork.map(({ id }) => id), ["agility-insurance", "epam", "google-fiber", "with-your-tribe", "food-is-good", "igrafx"]);
});

test('"What I\'d do next" stays hidden until it is written', () => {
  for (const project of projects) assert.ok(project.next === undefined || project.next.length > 20, project.slug);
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
