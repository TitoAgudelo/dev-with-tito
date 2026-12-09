/**
 * Audits a running production build: Lighthouse, axe, console, overflow and screenshots.
 * Exits 1 on a failed page, a serious or critical axe violation, a console message or sideways scroll.
 * Accepted findings are listed in audit-exceptions.mjs; they are printed but do not fail the run.
 * It cannot see elements overlapping each other: read the screenshots too.
 * Usage: node scripts/audit-site.mjs <baseUrl> <outputDir> [--skip-lighthouse]
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import AxeBuilder from "@axe-core/playwright";
import * as chromeLauncher from "chrome-launcher";
import lighthouse, { desktopConfig } from "lighthouse";
import { chromium } from "playwright";

import { splitKnownExceptions } from "./audit-exceptions.mjs";

const [base, output, ...flags] = process.argv.slice(2);
if (!base || !output) throw new Error("Usage: node scripts/audit-site.mjs <baseUrl> <outputDir>");

const PAGES = { home: "/", about: "/about", solutions: "/solutions", case: "/work/gametime-mobile-ticketing" };
/** Lighthouse measures PAGES; the browser checks also cover these. */
const MORE_PAGES = {
  work: "/work", fanatics: "/work/fanatics-trading-tower", taskrabbit: "/work/taskrabbit-react-native",
  expertise: "/expertise", ask: "/ask", rag: "/rag", contact: "/contact", soluciones: "/es/soluciones",
};
const WIDTHS = [375, 768, 1024, 1440];
const CHAT_REPLY = [
  { type: "sources", sources: [{ id: "1", source: "Resume", title: "Sample", category: "Experience", chunkIndex: 0, excerpt: "Sample.", distance: 0.2 }] },
  { type: "delta", text: "Sample answer." },
  { type: "done" },
].map((event) => JSON.stringify(event)).join("\n");
const LIGHTHOUSE_RUNS = 3;
const log = (line) => process.stdout.write(`${line}\n`);
const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

async function runLighthouse() {
  const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new"] });
  const results = {};
  try {
    for (const [name, route] of Object.entries(PAGES)) {
      for (const mode of ["mobile", "desktop"]) {
        const runs = [];
        for (let run = 0; run < LIGHTHOUSE_RUNS; run++) {
          const { lhr } = await lighthouse(base + route, { port: chrome.port, logLevel: "error" }, mode === "desktop" ? desktopConfig : undefined);
          runs.push({
            performance: Math.round(lhr.categories.performance.score * 100),
            accessibility: Math.round(lhr.categories.accessibility.score * 100),
            bestPractices: Math.round(lhr.categories["best-practices"].score * 100),
            seo: Math.round(lhr.categories.seo.score * 100),
            lcp: Math.round(lhr.audits["largest-contentful-paint"].numericValue),
            cls: Number(lhr.audits["cumulative-layout-shift"].numericValue.toFixed(3)),
            tbt: Math.round(lhr.audits["total-blocking-time"].numericValue),
          });
        }
        results[`${name} ${mode}`] = Object.fromEntries(Object.keys(runs[0]).map((key) => [key, median(runs.map((run) => run[key]))]));
        log(`${name} ${mode} ${JSON.stringify(results[`${name} ${mode}`])}`);
      }
    }
  } finally {
    await chrome.kill();
  }
  return results;
}

const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

async function checkAxe(page, tag, report) {
  const { violations, incomplete } = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  for (const violation of violations) {
    report.axe.push({ tag, id: violation.id, impact: violation.impact, nodes: violation.nodes.map((node) => ({ target: node.target.join(" "), summary: node.failureSummary })) });
  }
  for (const result of incomplete) report.incomplete.add(result.id);
}

/** Wheels to the real bottom (smooth scrolling moves less than asked), running axe on the way. */
async function scrollThrough(page, tag, report) {
  const atBottom = () => page.evaluate(() => window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2);
  for (let step = 1; step <= 200 && !(await atBottom()); step++) {
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(80);
    if (step % 8 === 0) {
      await page.waitForTimeout(1400);
      await checkAxe(page, tag, report);
    }
  }
  await page.waitForTimeout(1400);
}

function findOverflow() {
  const label = (element) => `${element.tagName}.${element.className}: ${element.textContent.trim().slice(0, 40)}`;
  const text = [...document.querySelectorAll("h1,h2,h3,h4,p,a,button,li,strong,small,dt,dd")]
    .filter((element) => !element.closest(".visually-hidden,.sr-only,[aria-hidden='true'],[hidden]") && element.clientWidth > 1);
  return {
    wide: document.documentElement.scrollWidth - window.innerWidth,
    clipped: text.filter((element) => ["hidden", "clip"].includes(getComputedStyle(element).overflowX) && element.scrollWidth > element.clientWidth + 1).map(label),
    offscreen: text.filter((element) => { const box = element.getBoundingClientRect(); return box.right > window.innerWidth + 1 || box.left < -1; }).map(label),
    spilling: text.filter((element) => /^H[1-3]$/.test(element.tagName) && element.scrollWidth > element.clientWidth + 2).map(label),
  };
}

async function openPage(browser, { tag, route, width, motion }, report) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: motion });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type())) report.console.push(`${tag}: ${message.type()}: ${message.text()} ${message.location().url ?? ""}`);
  });
  page.on("pageerror", (error) => report.console.push(`${tag}: pageerror: ${error.message}`));
  const response = await page.goto(base + route, { waitUntil: "networkidle" });
  if (!response?.ok()) report.failed.push(`${tag}: HTTP ${response?.status()}`);
  return { context, page };
}

/** The chat panel with an answer in it; the reply is faked, so no live service is called. */
async function checkChat(browser, width, report) {
  const tag = `chat panel ${width} reduce`;
  const { context, page } = await openPage(browser, { tag, route: "/about", width, motion: "reduce" }, report);
  await page.route("**/api/chat", (route) => route.fulfill({ contentType: "application/x-ndjson", body: `${CHAT_REPLY}\n` }));
  await page.getByRole("button", { name: /ask tito/i }).last().click();
  await checkAxe(page, tag, report);
  await page.locator(".ask-suggestions button").first().click();
  await page.getByText("Sample answer.").waitFor();
  await checkAxe(page, tag, report);
  await context.close();
}

async function runBrowserChecks() {
  const browser = await chromium.launch({ channel: "chrome" });
  const report = { axe: [], console: [], overflow: [], failed: [], incomplete: new Set() };
  try {
    for (const motion of ["reduce", "no-preference"]) {
      for (const width of WIDTHS) {
        for (const [name, route] of Object.entries({ ...PAGES, ...MORE_PAGES })) {
          const tag = `${name} ${width} ${motion}`;
          const { context, page } = await openPage(browser, { tag, route, width, motion }, report);
          await page.waitForTimeout(500);
          await checkAxe(page, tag, report);
          await scrollThrough(page, tag, report);
          await checkAxe(page, tag, report);

          const overflow = await page.evaluate(findOverflow);
          if (overflow.wide > 0 || overflow.clipped.length || overflow.offscreen.length || overflow.spilling.length) report.overflow.push({ tag, ...overflow });

          if (motion === "reduce") {
            await page.evaluate(() => window.scrollTo(0, 0));
            await page.waitForTimeout(300);
            await page.screenshot({ path: path.join(output, `${name}-${width}.png`), fullPage: true });
          }
          await context.close();
        }
      }
    }
    for (const width of [375, 1440]) await checkChat(browser, width, report);
  } finally {
    await browser.close();
  }
  return { ...report, incomplete: [...report.incomplete] };
}

await mkdir(output, { recursive: true });
const report = await runBrowserChecks();
const scores = flags.includes("--skip-lighthouse") ? null : await runLighthouse();
const { violations, known } = splitKnownExceptions(report.axe);
await writeFile(path.join(output, "report.json"), JSON.stringify({ scores, ...report, axe: violations, known }, null, 2));

const byRule = new Map();
for (const violation of violations) {
  const key = `${violation.impact} ${violation.id}`;
  byRule.set(key, [...(byRule.get(key) ?? []), violation]);
}
log("\nAXE");
for (const [rule, found] of byRule) log(`  ${rule}: ${new Set(found.map((v) => v.tag)).size} page/viewport runs, e.g. ${found[0].tag} -> ${[...new Set(found.flatMap((v) => v.nodes.map((n) => n.target)))].slice(0, 6).join(" | ")}`);
log(`  needs a human look (axe could not decide): ${report.incomplete.join(", ") || "nothing"}`);
log(`KNOWN EXCEPTIONS (${known.length})`);
for (const line of new Set(known.map((finding) => `${finding.id}: ${finding.tag}`))) log(`  ${line}`);
log(`FAILED PAGES (${report.failed.length})`);
for (const line of report.failed.slice(0, 8)) log(`  ${line}`);
log(`CONSOLE (${report.console.length})`);
for (const line of [...new Set(report.console.map((entry) => entry.replace(/^\S+ \d+ \S+: /, "")))].slice(0, 15)) log(`  ${line.slice(0, 220)}`);
log(`OVERFLOW (${report.overflow.length})`);
for (const item of report.overflow.slice(0, 12)) log(`  ${item.tag}: wide=${item.wide} clipped=${JSON.stringify(item.clipped.slice(0, 3))} offscreen=${JSON.stringify(item.offscreen.slice(0, 3))} spilling=${JSON.stringify(item.spilling.slice(0, 3))}`);

const blocking = violations.some((violation) => ["serious", "critical"].includes(violation.impact))
  || report.failed.length > 0
  || report.console.length > 0
  || report.overflow.some((item) => item.wide > 0);
process.exitCode = blocking ? 1 : 0;
