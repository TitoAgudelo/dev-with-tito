import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import test from "node:test";

import { buildSitemap } from "../lib/crawl";
import { profile, yearsExperience } from "../content/profile";
import { projects } from "../content/projects";
import { siteConfig } from "../content/site";
import nextConfig from "../next.config";

const root = new URL("../", import.meta.url);
const read = (relative: string) => readFile(new URL(relative, root), "utf8");

async function sourceFiles(directory: string): Promise<string[]> {
  const entries = await readdir(new URL(`${directory}/`, root), { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const relative = `${directory}/${entry.name}`;
    if (entry.isDirectory()) return sourceFiles(relative);
    return /\.(tsx?|css|md)$/.test(entry.name) ? [relative] : [];
  }));
  return nested.flat();
}

async function publicSources(): Promise<{ file: string; text: string }[]> {
  const directories = ["app", "content", "lib", "data"];
  const files = (await Promise.all(directories.map(sourceFiles))).flat();
  return Promise.all(files.map(async (file) => ({ file, text: await read(file) })));
}

test("every case study uses the one professional title", () => {
  assert.deepEqual(projects.filter(({ ownership, role }) => ownership === "client" && role !== profile.role).map(({ slug }) => slug), []);
});

test("the assistant has one name", async () => {
  const offenders = (await publicSources()).filter(({ text }) => /Tito( \/)? (AI|IA)\b/.test(text));
  assert.deepEqual(offenders.map(({ file }) => file), []);
});

test("every stated experience length matches the central figure", async () => {
  const expected = Number.parseInt(yearsExperience, 10);
  const claim = /\b(\d{2})\+? (?:years|años)\b/g;
  const wrong = (await publicSources()).flatMap(({ file, text }) =>
    [...text.matchAll(claim)].filter((match) => Number(match[1]) !== expected).map((match) => `${file}: ${match[0]}`));
  assert.deepEqual(wrong, []);
});

test("the résumé lives at an undated path and the old link redirects to it", async () => {
  assert.equal(siteConfig.resume.url, "/docs/Tito-Agudelo-Resume.pdf");
  await access(new URL(`public${siteConfig.resume.url}`, root));
  const redirects = await nextConfig.redirects?.();
  assert.deepEqual(redirects?.find(({ source }) => source === "/docs/Tito-Agudelo-Resume-2025.pdf"), {
    source: "/docs/Tito-Agudelo-Resume-2025.pdf",
    destination: siteConfig.resume.url,
    permanent: true,
  });
  const linking = (await sourceFiles("app")).concat(await sourceFiles("content"));
  for (const file of linking) assert.doesNotMatch(await read(file), /Resume-2025/, file);
});

test("sitemap entries carry their own dates, none in the future", () => {
  const dates = buildSitemap(null).map(({ lastModified }) => new Date(lastModified as string).getTime());
  assert.ok(dates.every((date) => Number.isFinite(date) && date <= Date.now()));
  assert.ok(new Set(dates).size > 1);
});
