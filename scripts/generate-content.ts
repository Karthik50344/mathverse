/* SPDX-License-Identifier: MIT */
// Generates the content manifest, content credits and software notices from real records.
import { existsSync, readdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { collectContent } from "../src/content/collect.ts";

const dir = "content";
const files = existsSync(dir)
  ? (readdirSync(dir, { recursive: true }) as string[]).filter((f) => f.endsWith(".json")).sort()
  : [];
const { manifest, credits } = collectContent(
  files.map((f) => JSON.parse(readFileSync(join(dir, f), "utf8"))),
);
writeFileSync("public/content-manifest.json", JSON.stringify(manifest, null, 2) + "\n");
writeFileSync("src/app/credits.generated.json", JSON.stringify(credits, null, 2) + "\n");

function find(name: string, from: string): string {
  for (let d = from; ; d = dirname(d)) {
    const p = join(d, "node_modules", name);
    if (existsSync(join(p, "package.json"))) return realpathSync(p);
    if (d === dirname(d)) throw new Error(`Package not installed: ${name}`);
  }
}

const seen = new Map<string, string>();
const queue: [string, string][] = Object.keys(
  JSON.parse(readFileSync("package.json", "utf8")).dependencies,
).map((n) => [n, resolve(".")]);
while (queue.length) {
  const [name, from] = queue.pop()!;
  const at = find(name, from);
  const pkg = JSON.parse(readFileSync(join(at, "package.json"), "utf8"));
  const key = `${pkg.name}@${pkg.version}`;
  if (seen.has(key)) continue;
  const licenseFile = readdirSync(at).find((f) => /^(licen[cs]e|copying)/i.test(f));
  if (!licenseFile) throw new Error(`${key} has no licence file; review it before shipping`);
  seen.set(
    key,
    `${key} (${pkg.license})\n\n${readFileSync(join(at, licenseFile), "utf8").replace(/\r\n/g, "\n").trim()}\n`,
  );
  for (const n of Object.keys(pkg.dependencies ?? {})) queue.push([n, at]);
}
const notices = [...seen.keys()]
  .sort()
  .map((k) => seen.get(k))
  .join("\n----------\n\n");
writeFileSync(
  "public/third-party-notices.txt",
  `Third-party software notices\n\nSource Serif 4 font: (c) 2014-2021 Adobe Systems Incorporated (http://www.adobe.com/), with Reserved Font Name "Source". Copyright 2014 The Source Serif 4 Project Authors (https://github.com/adobe-fonts/source-serif).\n\n${notices}`,
);
console.log(
  `Manifest items: ${manifest.items.length}, content credits: ${credits.length}, software notices: ${seen.size}`,
);
