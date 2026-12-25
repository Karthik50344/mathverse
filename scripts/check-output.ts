/* SPDX-License-Identifier: MIT */
// V-28: text from Internal or Confidential documents must not appear in the build output.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const files = (dir: string) =>
  (readdirSync(dir, { recursive: true }) as string[])
    .map((f) => join(dir, f))
    .filter((f) => statSync(f).isFile());

const output = files("dist")
  .filter((f) => /\.(html|js|css|json|txt)$/.test(f))
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");
const internal = files("docs").filter((f) =>
  /\*\*Classification:\*\*\s*(Internal|Confidential)/.test(readFileSync(f, "utf8")),
);
let leaks = 0;
for (const doc of internal)
  for (const line of readFileSync(doc, "utf8").split(/\r?\n/))
    if (line.trim().length >= 60 && output.includes(line.trim())) {
      console.error(`${doc}: found in the build output: ${line.trim().slice(0, 50)}`);
      leaks++;
    }
if (!output || !internal.length) leaks++;
console.log(`Internal documents checked: ${internal.length}, problems: ${leaks}`);
process.exitCode = leaks ? 1 : 0;
