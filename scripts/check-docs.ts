/* SPDX-License-Identifier: MIT */
// V-28: every document under docs/ needs a classification line.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const files = (readdirSync("docs", { recursive: true }) as string[]).filter((f) => f.endsWith(".md"));
const bad = files.filter((f) => {
  const head = readFileSync(join("docs", f), "utf8").split("\n").slice(0, 8).join("\n");
  return !/\*\*Classification:\*\*\s*(Internal|Public|Confidential)/.test(head);
});
for (const f of bad) console.error(`V-28 docs/${f}: missing classification`);
console.log(`Documents: ${files.length}, missing classification: ${bad.length}`);
process.exitCode = bad.length ? 1 : 0;
