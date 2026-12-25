/* SPDX-License-Identifier: MIT */
// Legal files must exist; public-facing files must make no trademark claim.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { findTrademarkClaims } from "../src/content/legal.ts";

const root = ["LICENSE", "LICENSE-CONTENT", "COPYRIGHT", "CREDITS.md", "CONTRIBUTING.md"];
const required = [
  ...root,
  ...[
    "CONTENT_LICENSING",
    "DEPENDENCY_INVENTORY",
    "RIGHTS_AND_CORRECTIONS_CONTACT",
    "THIRD_PARTY_ATTRIBUTION",
  ].map((n) => `docs/legal/${n}.md`),
];
const problems: string[] = [];

for (const file of required)
  if (!existsSync(file) || !readFileSync(file, "utf8").trim()) problems.push(`${file}: missing or empty`);
for (const file of ["LICENSE", "COPYRIGHT"])
  if (existsSync(file) && !/Copyright (\u00a9|\(c\)) 2026 Karthikeyan/i.test(readFileSync(file, "utf8")))
    problems.push(`${file}: copyright notice not found`);

const app = (readdirSync("src/app", { recursive: true }) as string[])
  .filter((f) => /\.(tsx?|json)$/.test(f))
  .map((f) => `src/app/${f}`);
for (const file of [...root, "README.md", "index.html", ...app])
  if (existsSync(file))
    for (const claim of findTrademarkClaims(readFileSync(file, "utf8")))
      problems.push(`${file}: trademark claim "${claim}"`);

for (const p of problems) console.error(p);
console.log(`Legal files required: ${required.length}, problems: ${problems.length}`);
process.exitCode = problems.length ? 1 : 0;
