// Production content gate. Exits with code 1 on any problem.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { validateItem, validateSite, type Problem } from "../src/content/validate.ts";

const dir = process.argv[2] ?? "content";
const problems: Problem[] = [];
let total = 0;
let published = 0;

const files = existsSync(dir)
  ? (readdirSync(dir, { recursive: true }) as string[]).filter((f) => f.endsWith(".json"))
  : [];
for (const file of files) {
  total++;
  try {
    const raw = JSON.parse(readFileSync(join(dir, file), "utf8"));
    if (raw.status === "published") published++;
    problems.push(...validateItem(raw, join(dir, file)));
  } catch (e) {
    problems.push({ rule: "V-01", where: join(dir, file), message: (e as Error).message });
  }
}
problems.push(...validateSite(JSON.parse(readFileSync("src/app/config/site.json", "utf8")), published));

for (const p of problems) console.error(`${p.rule} ${p.where}: ${p.message}`);
console.log(`Content items: ${total}, published: ${published}, problems: ${problems.length}`);
process.exitCode = problems.length ? 1 : 0;
