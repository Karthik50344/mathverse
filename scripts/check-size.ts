/* SPDX-License-Identifier: MIT */
// First-view size budgets (PERFORMANCE_AND_ACCESSIBILITY.md 3.3). Run after the build.
import { readdirSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const assets = readdirSync("dist/assets");
const gzip = (path: string) => gzipSync(readFileSync(path)).length / 1000;
const sum = (match: RegExp, size = gzip) =>
  assets.filter((f) => match.test(f)).reduce((total, f) => total + size(`dist/assets/${f}`), 0);

const js = sum(/\.js$/) + gzip("dist/theme-init.js");
const css = sum(/\.css$/);
// WOFF2 is already compressed.
const fonts = sum(/-latin-wght-normal-.*\.woff2$/, (path) => readFileSync(path).length / 1000);
const total = js + css + fonts + gzip("dist/index.html");

let failed = false;
for (const [name, value, limit] of [
  ["JavaScript", js, 150],
  ["CSS", css, 30],
  ["Fonts", fonts, 150],
  ["Total", total, 350],
] as const) {
  const ok = value > 0 && value <= limit;
  failed ||= !ok;
  console.log(`${ok ? "OK  " : "FAIL"} ${name}: ${value.toFixed(1)} KB (limit ${limit})`);
}
process.exitCode = failed ? 1 : 0;
