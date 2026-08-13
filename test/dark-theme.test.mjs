import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");
const css = readFileSync(join(root, "styles.css"), "utf8");
const js = readFileSync(join(root, "app.js"), "utf8");

function cssVar(name) {
  const match = css.match(new RegExp(`${name}:\\s*([^;]+);`));
  assert.ok(match, `Expected CSS variable ${name}`);
  return match[1].trim();
}

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  assert.match(hex, /^#[0-9a-fA-F]{6}$/, `Expected hex color, got ${hex}`);
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}

function relativeLuminance({ r, g, b }) {
  const channel = (value) => {
    const srgb = value / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(hexA, hexB) {
  const a = relativeLuminance(hexToRgb(hexA));
  const b = relativeLuminance(hexToRgb(hexB));
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}

function isNearBlack(hex) {
  const { r, g, b } = hexToRgb(hex);
  return r < 40 && g < 40 && b < 40;
}

function isLightText(hex) {
  return relativeLuminance(hexToRgb(hex)) > 0.6;
}

describe("KAN-10 dark mode", () => {
  it("defaults the document to dark color-scheme with no light-theme leftover", () => {
    assert.match(html, /<meta name="color-scheme" content="dark"/);
    assert.match(html, /<meta name="theme-color" content="#070b0e"/);
    assert.match(css, /color-scheme:\s*dark/);
    assert.doesNotMatch(css, /color-scheme:\s*light/);
    assert.doesNotMatch(html, /theme-color" content="#eef3f6"/);
    assert.doesNotMatch(html + css, /prefers-color-scheme/);
    assert.doesNotMatch(html + js, /theme-toggle|dark-mode-toggle|data-theme/);
  });

  it("uses a dark palette for page, header, panel, and map chrome", () => {
    assert.ok(isNearBlack(cssVar("--bg")), `--bg should be near-black, got ${cssVar("--bg")}`);
    assert.ok(isLightText(cssVar("--text")), `--text should be light, got ${cssVar("--text")}`);
    assert.match(css, /\.topbar[\s\S]*linear-gradient\(180deg,\s*#121a20/);
    assert.match(css, /\.sidebar[\s\S]*background:\s*var\(--bg-elev\)/);
    assert.match(css, /#map[\s\S]*background:\s*#0b1216/);
    assert.match(css, /\.map-legend[\s\S]*background:\s*rgba\(10,\s*16,\s*20/);
    assert.match(css, /\.leaflet-control-zoom a[\s\S]*background:\s*#121a20/);
    assert.match(css, /\.leaflet-control-attribution[\s\S]*background:\s*rgba\(10,\s*16,\s*20/);
    assert.match(css, /\.truck-label[\s\S]*background:\s*rgba\(8,\s*14,\s*18/);
    assert.match(css, /\.detail[\s\S]*background:\s*#0c1317/);
    assert.doesNotMatch(css, /#eef3f6|#f4f8fa|#f7fafb|#dce6eb/);
    assert.doesNotMatch(css, /background:\s*#ffffff/);
    assert.doesNotMatch(css, /rgba\(255,\s*255,\s*255/);
  });

  it("keeps primary text readable against dark backgrounds", () => {
    const bg = cssVar("--bg");
    const elev = cssVar("--bg-elev");
    const text = cssVar("--text");
    assert.ok(contrastRatio(text, bg) >= 7, `text on bg contrast ${contrastRatio(text, bg).toFixed(2)}`);
    assert.ok(contrastRatio(text, elev) >= 7, `text on elev contrast ${contrastRatio(text, elev).toFixed(2)}`);
    assert.ok(contrastRatio(cssVar("--muted"), bg) >= 4.5, "muted text should remain readable");
  });

  it("avoids a light-theme flash on first paint", () => {
    const head = html.slice(0, html.indexOf("</head>"));
    const inline = head.match(/<style>([\s\S]*?)<\/style>/);
    assert.ok(inline, "inline first-paint style should exist in <head>");
    assert.match(inline[1], /background:\s*#070b0e/);
    assert.match(inline[1], /color:\s*#e7eef2/);
    assert.match(inline[1], /color-scheme:\s*dark/);
    assert.ok(
      head.indexOf("<style>") < head.indexOf("styles.css"),
      "dark first-paint style must precede styles.css"
    );
    assert.ok(
      head.indexOf("color-scheme") < head.indexOf("https://fonts.googleapis.com"),
      "color-scheme hint must precede render-blocking font CSS"
    );
  });

  it("keeps status colors distinct and moving vehicles light blue", () => {
    assert.equal(cssVar("--moving"), "#38bdf8");
    assert.match(js, /\[STATUS\.MOVING\]:\s*"#38bdf8"/);
    assert.match(js, /dark_all\/\{z\}\/\{x\}\/\{y\}/);
    assert.doesNotMatch(js, /light_all/);

    const moving = hexToRgb(cssVar("--moving"));
    const idle = hexToRgb(cssVar("--idle"));
    const offline = hexToRgb(cssVar("--offline"));
    assert.notEqual(cssVar("--moving"), cssVar("--idle"));
    assert.notEqual(cssVar("--moving"), cssVar("--offline"));
    assert.notEqual(cssVar("--idle"), cssVar("--offline"));
    assert.ok(moving.b > moving.r, "moving should stay light blue");
    assert.ok(idle.r > idle.b, "idle should stay warm/amber, not inverted");
    assert.ok(
      Math.abs(moving.b - idle.b) > 80 && Math.abs(moving.r - idle.r) > 80,
      "moving vs idle should stay visually distinct hues"
    );
    assert.ok(contrastRatio(cssVar("--moving"), cssVar("--bg")) >= 3, "moving blue should remain visible on dark UI");
    assert.ok(offline.r < 140 && offline.g < 150, "offline should stay muted gray");
  });

  it("styles scrollbars and borders for the dark palette", () => {
    assert.match(css, /scrollbar-color:\s*#3a4a54\s*#10171c/);
    assert.match(css, /::-webkit-scrollbar-track[\s\S]*background:\s*#10171c/);
    assert.match(css, /--line:\s*rgba\(180,\s*220,\s*230/);
    assert.doesNotMatch(css, /border:\s*1px solid\s*#fff/);
  });

  it("keeps the static GitHub Pages root index.html setup", () => {
    assert.match(html, /<link rel="stylesheet" href="styles.css"/);
    assert.match(html, /<script src="app.js"/);
    assert.doesNotMatch(html, /<base |webpack|vite|parcel/);
  });
});
