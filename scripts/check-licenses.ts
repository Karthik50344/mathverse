/* SPDX-License-Identifier: MIT */
// Licence policy check (DEPENDENCY_INVENTORY.md). Shipped packages must be on the allow-list.
// Build-only packages outside it are listed for owner review.
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const ALLOWED = new Set([
  "MIT",
  "ISC",
  "BSD-2-Clause",
  "BSD-3-Clause",
  "Apache-2.0",
  "0BSD",
  "CC0-1.0",
  "Unlicense",
  "OFL-1.1",
  "MIT OR Apache-2.0",
]);
const root = JSON.parse(readFileSync("package.json", "utf8"));

function find(name: string, from: string): string | null {
  for (let d = from; ; d = dirname(d)) {
    const p = join(d, "node_modules", name);
    if (existsSync(join(p, "package.json"))) return realpathSync(p);
    if (d === dirname(d)) return null;
  }
}

function walk(names: string[]): Map<string, string> {
  const seen = new Map<string, string>();
  const queue = names.map((n) => [n, resolve("."), "required"]);
  while (queue.length) {
    const [name, from, kind] = queue.pop()!;
    const dir = find(name!, from!);
    if (!dir) {
      if (kind === "required") seen.set(name!, "NOT INSTALLED");
      continue;
    }
    const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    const key = `${pkg.name}@${pkg.version}`;
    if (seen.has(key)) continue;
    seen.set(key, typeof pkg.license === "string" ? pkg.license.replace(/^\((.*)\)$/, "$1") : "UNKNOWN");
    for (const n of Object.keys(pkg.dependencies ?? {})) queue.push([n, dir, "required"]);
    for (const n of Object.keys(pkg.optionalDependencies ?? {})) queue.push([n, dir, "optional"]);
  }
  return seen;
}

const shipped = walk(Object.keys(root.dependencies ?? {}));
const all = walk(Object.keys({ ...root.dependencies, ...root.devDependencies }));
let failures = 0;
for (const [pkg, license] of shipped)
  if (!ALLOWED.has(license)) {
    console.error(`BLOCKED (shipped) ${pkg}: ${license}`);
    failures++;
  }
for (const [pkg, license] of all)
  if (!shipped.has(pkg) && !ALLOWED.has(license)) console.warn(`REVIEW (build only) ${pkg}: ${license}`);
console.log(`Packages: ${all.size}, shipped: ${shipped.size}, blocked: ${failures}`);
process.exitCode = failures ? 1 : 0;

// Shipped and directly used packages must have a record.
const record = readFileSync("docs/legal/DEPENDENCY_LIST.md", "utf8");
const names = [...shipped.keys()].map((key) => key.slice(0, key.lastIndexOf("@")));
for (const name of new Set([...names, ...Object.keys(root.devDependencies ?? {})]))
  if (!record.includes(`| ${name} |`)) {
    console.error(`NO RECORD ${name}`);
    process.exitCode = 1;
  }
