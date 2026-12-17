import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = (path: string) => readFile(new URL(path, import.meta.url), "utf8");

type Rgb = readonly [number, number, number];

const rgb = (hex: string): Rgb => [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16)) as unknown as Rgb;

function luminance(color: Rgb): number {
  const [r, g, b] = color.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrast of text drawn at the given opacity over a solid background. */
function fadedContrast(text: string, background: string, opacity: number): number {
  const base = rgb(background);
  const blended = rgb(text).map((channel, index) => channel * opacity + base[index] * (1 - opacity)) as unknown as Rgb;
  const [light, dark] = [luminance(blended), luminance(base)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

test("suggested question numbers meet AA on the dark chat surface", async () => {
  const stylesheet = await source("../app/globals.css");
  const color = stylesheet.match(/\.ask-suggestions button>span \{\s*color: (#[0-9a-f]{6});/)?.[1];
  assert.ok(color && fadedContrast(color, "#111111", 1) >= 4.5, `color ${color}`);
});

test("the chat panel heading is not a second banner landmark", async () => {
  const launcher = await source("../app/components/ask-tito/AskTitoLauncher.tsx");
  assert.doesNotMatch(launcher, /<header/);
});

test("the RAG Lab decoration cannot widen the page", async () => {
  assert.match(await source("../app/(en)/rag/page.tsx"), /<div className="overflow-x-clip">/);
});

test("no chat text uses a grey that fails AA on the dark surfaces", async () => {
  const stylesheet = await source("../app/globals.css");
  for (const grey of ["#716f6a", "#817f7a", "#777570"]) {
    assert.ok(fadedContrast(grey, "#181818", 1) < 4.5);
    assert.ok(!stylesheet.includes(`color: ${grey};`), grey);
  }
  assert.ok(fadedContrast("#85837f", "#181818", 1) >= 4.5);
});

test("the wider Spanish menu stays collapsed until it fits", async () => {
  const stylesheet = await source("../app/site-header.css");
  const rule = stylesheet.slice(stylesheet.indexOf("@media (min-width: 48rem) and (max-width: 63.99rem)"));
  assert.match(rule, /html\[lang="es"\] \.desktop-nav \{\s*display: none;/);
  assert.match(rule, /html\[lang="es"\] \.mobile-nav \{\s*display: block;/);
  assert.match(await source("../app/components/shell/MobileNav.tsx"), /lang === "es" \? "\(min-width: 64rem\)" : "\(min-width: 48rem\)"/);
});

test("orbit labels keep equal spacing, so they do not pile up on phones", async () => {
  const stylesheet = await source("../app/globals.css");
  assert.doesNotMatch(stylesheet, /animation-delay: calc\(var\(--node-index\)/);
});

test("the floating chat reads at 14px with a 1.5 line height, and the full page keeps its larger text", async () => {
  const stylesheet = await source("../app/globals.css");
  assert.match(stylesheet, /\.ask-console--panel \.ask-message__body p,\s*\.ask-console--panel \.ask-message--user \.ask-message__body p \{\s*font-size: 0\.875rem;\s*letter-spacing: 0;\s*line-height: 1\.5;/);
  assert.match(stylesheet, /\.ask-message__body p \{[^}]*font-size: clamp\(1\.1rem, 2\.2vw, 1\.5rem\);/);
  assert.match(stylesheet, /\.ask-message--user \.ask-message__body p \{[^}]*font-size: clamp\(0\.95rem, 1\.8vw, 1\.15rem\);/);
});

test("the floating chat keeps its message padding at 24px instead of growing with the viewport", async () => {
  const stylesheet = await source("../app/globals.css");
  assert.match(stylesheet, /\.ask-console--panel \.ask-message \{\s*padding: 1\.5rem;\s*\}/);
  assert.match(stylesheet, /\.ask-message \{[^}]*padding: clamp\(1\.5rem, 4vw, 3\.5rem\);/);
});
