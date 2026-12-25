/* SPDX-License-Identifier: MIT */
// Checks that the live site sends the headers configured in vercel.json, including on deep links.
import { readFileSync } from "node:fs";

const site = process.argv[2] ?? "https://mathverse-theta.vercel.app";
const expected: { key: string; value: string }[] = JSON.parse(readFileSync("vercel.json", "utf8")).headers[0]
  .headers;
let problems = 0;

for (const path of ["/", "/credits", "/accessibility"]) {
  const response = await fetch(site + path);
  if (!response.ok) {
    console.error(`${path}: status ${response.status}`);
    problems++;
  }
  for (const { key, value } of expected)
    if (response.headers.get(key) !== value) {
      console.error(`${path}: header ${key} is missing or different`);
      problems++;
    }
}
console.log(`Headers checked: ${expected.length} on 3 pages, problems: ${problems}`);
process.exitCode = problems ? 1 : 0;
