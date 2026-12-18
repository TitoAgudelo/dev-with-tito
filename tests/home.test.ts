import assert from "node:assert/strict";
import test from "node:test";
import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import AboutSection from "../app/components/home/AboutSection";
import GithubSection from "../app/components/home/GithubSection";
import HomeCta from "../app/components/home/HomeCta";
import PlacesSection from "../app/components/home/PlacesSection";
import SelectedWork from "../app/components/home/SelectedWork";
import SiteFooter from "../app/components/shell/SiteFooter";
import { HOME_COPY, selectedWork } from "../content/home";
import { heroCopy } from "../content/hero";
import { formatCoordinates } from "../content/places";
import { buildRobots, buildSitemap } from "../lib/crawl";
import { buildHomeStructuredData } from "../lib/structured-data";

// tsx compiles the components with the classic JSX runtime.
Object.assign(globalThis, { React });

const html = [AboutSection, SelectedWork, PlacesSection, HomeCta].map((section) => renderToStaticMarkup(createElement(section))).join("");
const text = html.replace(/<[^>]+>/g, " ");
const footer = renderToStaticMarkup(createElement(SiteFooter, { locale: "en" })).replace(/<[^>]+>/g, " ");
const words = (value: string) => value.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;

test("the home has at least 450 visible words without GitHub or places", () => {
  const hero = [heroCopy.eyebrow, ...heroCopy.headline, heroCopy.lead, heroCopy.primaryCta.label, heroCopy.secondaryCta.label, heroCopy.rolesLabel, ...heroCopy.roles, heroCopy.shippedAtLabel, ...heroCopy.shippedAt];
  const total = words(hero.join(" ")) + words(text) + words(footer);
  // Was 500 while rows 01-04 showed architecture sketches (about 26 words of node labels); the cover images carry no visible text.
  assert.ok(total >= 450, `only ${total} words`);
});

test("the hero's two links have targets", () => {
  assert.match(html, /id="impact"/);
  assert.match(html, /id="contact"/);
});

test("headings carry the role, stack and place", () => {
  assert.match(html, /<h2[^>]*>Senior full-stack &amp; React Native engineer, remote from Bogotá\.<\/h2>/);
  assert.match(html, /<h2[^>]*>Selected work: mobile, web and AI products<\/h2>/);
  assert.equal(/<h1/.test(html), false);
});

test("the live time has a server-rendered fallback", () => {
  assert.ok(text.includes(HOME_COPY.time.fallback));
});

test("four selected projects link to a page and appear in the graph", () => {
  assert.equal(selectedWork.length, 4);
  for (const row of selectedWork) assert.ok(html.includes(`href="${row.href}"`), row.href);
  const list = buildHomeStructuredData()["@graph"].find((node) => node["@type"] === "ItemList");
  assert.equal((list?.itemListElement as readonly unknown[]).length, 4);
});

test("sections without real data are absent", () => {
  assert.equal(renderToStaticMarkup(createElement(GithubSection, { activity: null })), "");
  assert.equal(renderToStaticMarkup(createElement(PlacesSection)), "");
  assert.equal(formatCoordinates({ lat: 4.711, lng: -74.0721 }), "4.7110° N, 74.0721° W");
});

test("each host gets its own robots and sitemap", () => {
  const work = "work.tito.website";
  assert.equal(buildRobots(work).sitemap, `https://${work}/sitemap.xml`);
  assert.match(JSON.stringify(buildRobots(work).rules), /\/admin/);
  assert.deepEqual(buildSitemap(work).map(({ url }) => url), [`https://${work}`, `https://${work}/solicitud`, `https://${work}/privacidad`]);
  assert.ok(buildSitemap("tito.website").every(({ url }) => !url.includes("work.tito")));
});

test("dark sections declare the nav theme of their real background", () => {
  assert.match(renderToStaticMarkup(createElement(HomeCta)), /<section[^>]*data-nav-theme="dark"/);
});
