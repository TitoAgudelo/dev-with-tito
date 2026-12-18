import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { buildSitemap } from "../lib/crawl";
import { SHELL_COPY, shellNavigation } from "../content/shell";
import { SOLUTIONS_COPY } from "../content/solutions";
import { createPageMetadata } from "../lib/metadata";

const read = (relative: string) => readFile(new URL(`../${relative}`, import.meta.url), "utf8");

test("the Spanish menu is translated and keeps visitors on Spanish pages where one exists", () => {
  const items = shellNavigation("es");
  assert.deepEqual(items.map(({ label }) => label), [
    "Proyectos", "Experiencia", "Sobre mí", "Soluciones", "Ask Tito", "Contacto",
  ]);
  const href = (id: string) => items.find((item) => item.id === id)?.href;
  assert.equal(href("solutions"), "/es/soluciones");
  assert.equal(href("contact"), "/es/soluciones#solutions-contact");
});

test("no shell string falls back to English in Spanish", () => {
  const { nav: enNav, ...en } = SHELL_COPY.en;
  const { nav: esNav, ...es } = SHELL_COPY.es;
  for (const key of Object.keys(en) as (keyof typeof en)[]) assert.notEqual(es[key], en[key], key);
  assert.deepEqual(Object.keys(esNav), Object.keys(enNav));
});

test("each language has its own root layout that sets the document language", async () => {
  assert.match(await read("app/(en)/layout.tsx"), /<SiteDocument locale="en">/);
  assert.match(await read("app/(es)/layout.tsx"), /<SiteDocument locale="es">/);
  assert.match(await read("app/components/shell/SiteDocument.tsx"), /<html lang=\{locale\}/);
});

test("Spanish pages describe the share image in Spanish", () => {
  const metadata = createPageMetadata({ title: "t", description: "d", path: "/es/soluciones", ogLocale: "es_CO" });
  assert.match(JSON.stringify(metadata.openGraph), /Ingeniero de software senior/);
});

test("both Solutions URLs declare their alternates in the sitemap", () => {
  const entries = buildSitemap(null).filter(({ url }) => /\/(solutions|es\/soluciones)$/.test(url));
  assert.equal(entries.length, 2);
  for (const entry of entries) {
    assert.deepEqual(entry.alternates?.languages, {
      en: "https://tito.website/solutions",
      es: "https://tito.website/es/soluciones",
      "x-default": "https://tito.website/solutions",
    });
  }
});

test("the Solutions page speaks in the first person singular", () => {
  assert.equal(SOLUTIONS_COPY.es.process.kicker, "Cómo trabajo");
  assert.equal(SOLUTIONS_COPY.en.process.kicker, "How I work");
  const { offers, hero, proof, process, engagement, contact, teaser } = SOLUTIONS_COPY.es;
  const visible = JSON.stringify([hero, proof, process, engagement, contact, teaser, offers.items.map(({ title, summary, examples }) => [title, summary, examples])]);
  assert.doesNotMatch(visible, /trabajamos|Escríbele a Tito|[Uu]n ingeniero senior/);
});

test("unknown URLs still render the styled 404 inside a full document", async () => {
  assert.match(await read("next.config.ts"), /globalNotFound: true/);
  assert.match(await read("app/global-not-found.tsx"), /<SiteDocument locale="en">/);
});
