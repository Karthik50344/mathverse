/* SPDX-License-Identifier: MIT */
// Production content gate. Exits with code 1 on any problem.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { validateAll, validateSite, type Problem, type Source } from "../src/content/validate.ts";

const dir = process.argv[2] ?? "content";
const problems: Problem[] = [];
const sources: Source[] = [];

const files = existsSync(dir)
  ? (readdirSync(dir, { recursive: true }) as string[]).filter((f) => f.endsWith(".json")).sort()
  : [];
for (const file of files) {
  const where = join(dir, file);
  try {
    sources.push({ raw: JSON.parse(readFileSync(where, "utf8")), where });
  } catch (e) {
    problems.push({ rule: "V-01", where, message: (e as Error).message });
  }
}
const published = sources.filter(
  (s) => (s.raw as { status?: unknown } | null)?.status === "published",
).length;
problems.push(...validateAll(sources, dir));
problems.push(...validateSite(JSON.parse(readFileSync("src/app/config/site.json", "utf8")), published));

for (const p of problems) console.error(`${p.rule} ${p.where}: ${p.message}`);
console.log(`Content items: ${files.length}, published: ${published}, problems: ${problems.length}`);
process.exitCode = problems.length ? 1 : 0;
