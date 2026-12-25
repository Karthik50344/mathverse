/* SPDX-License-Identifier: MIT */
// Reports the release gates (LEGAL_OPERATIONAL_RISK_REGISTER.md section 3). It informs and never blocks.
import { readFileSync } from "node:fs";

const site = JSON.parse(readFileSync("src/app/config/site.json", "utf8"));
const inventory = readFileSync("docs/legal/DEPENDENCY_LIST.md", "utf8");
const contact = site.rightsContact.status === "active" ? "MET" : "NOT MET";
const review = inventory.includes("Owner review: pending") ? "NOT MET" : "CHECK";

const gates = [
  ["FP-01", contact, "Monitored rights and corrections contact"],
  ["FP-02", "PARTLY", "Credits page is generated; no items to list yet"],
  ["FP-03", "BUILD RULE", "Human rights review of each published item"],
  ["FP-04", "BUILD RULE", "Human review of AI-assisted material"],
  ["FP-05", "NOT MET", "Maths, editorial, animation, accessibility and quality reviews"],
  ["FP-06", review, "Dependency inventory and owner review"],
  ["FP-07", "CI CHECK", "Legal files (pnpm check:legal)"],
  ["FP-08", "PARTLY", "Classification checked; public output exclusion not tested"],
  ["FP-09", "CI CHECK", "No trademark claims (pnpm check:legal)"],
  ["FP-10", "BUILD RULE", "Owner approval of each published item"],
  ["FP-11", "NOT MET", "Privacy notice review, host data practices, correspondence"],
  ["LG-01", "NOT MET", "Trademark investigation and decision (owner)"],
  ["LG-02", "NOT MET", "Legal advice on AI-assisted copyright (owner)"],
  ["CG-01", "NOT MET", "Contributor agreement before external contributions"],
];
for (const [id, status, text] of gates) console.log(`${id}  ${status!.padEnd(10)}  ${text}`);
