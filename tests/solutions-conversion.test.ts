import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { siteConfig } from "../content/site";
import { SOLUTIONS_COPY } from "../content/solutions";

const source = (path: string) => readFile(new URL(path, import.meta.url), "utf8");

test("both languages offer the 30-minute call", () => {
  assert.equal(SOLUTIONS_COPY.en.hero.bookCta, "Book a 30-min call");
  assert.equal(SOLUTIONS_COPY.es.hero.bookCta, "Agenda una llamada de 30 min");
  assert.match(siteConfig.calendly.url, /\/30min$/);
});

test("the booking button sits next to the primary hero button", async () => {
  const page = await source("../app/components/solutions/SolutionsPage.tsx");
  assert.match(page, /\{copy\.hero\.primaryCta\}<\/a>\s*<a className="btn-outline" href=\{siteConfig\.calendly\.url\}>\{copy\.hero\.bookCta\}<\/a>/);
});

test("no reference price is published until Tito provides one", async () => {
  assert.equal(SOLUTIONS_COPY.en.engagement.referencePrice, null);
  assert.equal(SOLUTIONS_COPY.es.engagement.referencePrice, null);
  assert.match(await source("../content/solutions.ts"), /TODO\(tito\): reference price/);
  assert.match(await source("../app/components/solutions/SolutionsPage.tsx"), /referencePrice \? /);
});
