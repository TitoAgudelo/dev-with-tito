import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

import { experience, formatPeriod } from "../content/career";
import { languages, profile } from "../content/profile";
import { projects } from "../content/projects";
import { buildResume, resumeFingerprint } from "../content/resume";
import { siteConfig } from "../content/site";
import { chunkMarkdown } from "../lib/chunking";
import { syncedBlocks } from "../lib/sync-data";
import { buildHomeStructuredData } from "../lib/structured-data";

const root = new URL("../", import.meta.url);
const read = (relative: string) => readFile(new URL(relative, root), "utf8");

const entry = (id: string) => {
  const found = experience.find((item) => item.id === id);
  assert.ok(found, id);
  return found;
};

test("the timeline lists the verified roles in order", () => {
  assert.deepEqual(experience.map(({ id }) => id), ["independent", "gametime", "myadmin", "freelance", "frontend"]);
  assert.deepEqual(experience.map(formatPeriod), [
    "Current",
    "12/2025 – 10/2026",
    "03/2025 – Present",
    "01/2016 – 12/2025",
    "01/2013 – 01/2016",
  ]);
  assert.equal(entry("independent").role, profile.currentRole);
  assert.match(entry("gametime").organization ?? "", /Gametime \(via Sombra\)/);
});

test("every role states one to three achievements", () => {
  for (const item of experience) {
    assert.ok(item.highlights.length >= 1 && item.highlights.length <= 3, item.id);
  }
});

test("overlapping work is marked, and Fanatics leads the freelance engagements with its real year", () => {
  assert.equal(entry("myadmin").concurrent, true);
  const [fanatics, epam] = entry("freelance").engagements ?? [];
  assert.deepEqual([fanatics?.id, fanatics?.period, fanatics?.concurrent], ["fanatics", "2024", true]);
  assert.equal(epam?.id, "epam");
});

test("MyAdmin is described without its AI search", () => {
  assert.doesNotMatch(JSON.stringify(entry("myadmin")), /AI|search|OpenAI|impersonation/);
});

test("case study dates agree with the timeline", () => {
  assert.deepEqual(projects.filter(({ ownership }) => ownership === "client").map(({ timeframe }) => timeframe), ["12/2025 – 10/2026", "2024", "2020"]);
  const own = projects.filter(({ ownership }) => ownership === "own").map(({ timeframe }) => timeframe);
  assert.deepEqual(own, ["Own product, live on tito.website", "Dec 2026 · Live"]);
});

test("no surface claims Gametime is the current employer", async () => {
  assert.doesNotMatch(JSON.stringify(buildHomeStructuredData()), /worksFor/);
  for (const file of ["data/experience.md", "data/resume.md"]) {
    const text = await read(file);
    assert.doesNotMatch(text, /Gametime is Tito's current|\*\*Current\*\*|## Current Role\n\n\*\*Senior Software Engineer at Gametime/, file);
  }
});

test("Ask Tito documents match what the content sources generate", async () => {
  for (const { file, id, body } of syncedBlocks()) {
    const text = await read(file);
    assert.ok(text.includes(`<!-- sync:${id} -->\n${body}\n<!-- /sync:${id} -->`), `${file} is stale: run npm run sync:data`);
  }
});

test("the résumé is built from the timeline and carries no personal identifiers", () => {
  const resume = buildResume();
  assert.deepEqual(resume.experience, experience);
  assert.equal(resume.title, profile.role);
  assert.doesNotMatch(JSON.stringify(resume), /\+57|301\s?202|1989|\bMale\b/);
  assert.deepEqual(resume.contacts.map(({ label }) => label), ["Email", "Website", "LinkedIn", "GitHub", "Calendly"]);
});

test("the published PDF was generated from the current content", async () => {
  const pdf = await readFile(new URL(`public${siteConfig.resume.url}`, root), "latin1");
  assert.ok(pdf.includes(resumeFingerprint()), "run npm run build:resume");
});

test("knowledge/ is gone and AGENTS.md names content/ as the source of truth", async () => {
  await assert.rejects(access(new URL("knowledge", root)));
  const agents = await read("AGENTS.md");
  assert.doesNotMatch(agents, /knowledge\//);
  assert.match(agents, /content\/\*\.ts/);
});

test("sync markers never reach the search index", () => {
  const chunks = chunkMarkdown("## Role\n\n<!-- sync:timeline -->\nBody text.\n<!-- /sync:timeline -->");
  assert.doesNotMatch(chunks.map(({ content }) => content).join("\n"), /<!--|sync:/);
});

test("the current-role statement only calls an ended role ended", () => {
  const block = syncedBlocks().find(({ id }) => id === "current-role");
  assert.match(block?.body ?? "", /Gametime \(via Sombra\), 12\/2025 – 10\/2026\. That role has ended\./);
  assert.doesNotMatch(block?.body ?? "", /Present/);
});

test("case studies label their dates as a period", async () => {
  assert.match(await read("app/components/work/CaseStudyHero.tsx"), /<dt>Period<\/dt><dd>\{project\.timeframe\}/);
});

test("Ask Tito knows the degree the résumé states", async () => {
  const degree = buildResume().sections.find(({ title }) => title === "Education")!.lines[0];
  assert.match(degree, /Computer Science, Universidad Piloto de Colombia/);
  assert.ok((await readFile("data/resume.md", "utf8")).includes(degree));
});

test("Terraform is stated as EPAM infrastructure-as-code experience", async () => {
  const epam = experience.flatMap((item) => item.engagements ?? []).find((item) => item.id === "epam");
  assert.match(epam!.summary, /infrastructure-as-code experience with Terraform/i);
  for (const file of ["data/experience.md", "data/resume.md", "data/skills.md"]) {
    assert.match(await read(file), /Terraform/, file);
  }
  assert.match((await read("data/experience.md")).split("## EPAM Systems")[1].split("\n## ")[0], /Terraform/);
});

test("Ask Tito's documents name every tool the owner confirmed", async () => {
  const skills = await read("data/skills.md");
  const confirmed = [
    "MySQL", "NextAuth", "Cognito", "AWS Bedrock", "LangChain", "CrewAI", "n8n",
    "React Query", "Playwright", "Vercel", "Xcode", "Android Studio", "TestFlight", "React Native CLI",
  ];
  for (const tool of confirmed) assert.ok(skills.includes(tool), tool);
});

test("With Your Tribe is on the timeline with only its year", () => {
  const tribe = experience.flatMap((item) => item.engagements ?? []).find((item) => item.id === "with-your-tribe");
  assert.equal(tribe?.period, "2022");
  assert.deepEqual(tribe?.stack, ["React Native", "Node.js", "React"]);
  const surfaces = JSON.stringify([buildResume(), syncedBlocks()]);
  assert.match(surfaces, /With Your Tribe/);
  assert.doesNotMatch(JSON.stringify(tribe), /TODO|\?|Present/);
});

test("About: glance strip, concurrent rows, case study links and Open to", async () => {
  const { ABOUT_COPY } = await import("../content/about");
  assert.deepEqual(ABOUT_COPY.glance.items.map(({ value }) => value).slice(0, 3), ["13+ years", "Toptal since 2016", "15+ engineers"]);
  assert.match(JSON.stringify(entry("freelance")), /Mentored 15\+ engineers/);
  const timeline = await read("app/components/about/VisualTimeline.tsx");
  assert.match(timeline, /tl-items--concurrent/);
  assert.match(timeline, /caseStudy/);
  const slugs = new Set(projects.map(({ slug }) => slug));
  for (const item of experience.flatMap((e) => [e, ...(e.engagements ?? [])])) {
    if (item.caseStudy) assert.ok(slugs.has(item.caseStudy), item.caseStudy);
  }
  assert.ok(ABOUT_COPY.openTo.items.includes("Spanish native, professional English"));
  assert.deepEqual(languages, ["Spanish (native)", "English (professional, B2)"]);
  assert.deepEqual(buildResume().sections.find(({ title }) => title === "Languages")!.lines, languages);
  assert.match(await read("app/components/about/OpenTo.tsx"), /href="\/contact"/);
});

test("hiring CTAs say Work with me, except Solutions which speaks to clients", async () => {
  assert.match(await read("app/components/content/ContactCTA.tsx"), /action = "Work with me"/);
  assert.match(await read("content/solutions.ts"), /primaryCta: "Start a conversation"/);
});
