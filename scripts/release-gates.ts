/* SPDX-License-Identifier: MIT */
// Reports first-public-release gates. It never marks a human task as done.
import { readFileSync } from "node:fs";

const site = JSON.parse(readFileSync("src/app/config/site.json", "utf8"));
const pending = [
  site.rightsContact.status === "active" ? null : "Rights and corrections contact",
  "Name and trademark check (owner)",
  "Legal review of privacy and licensing (owner)",
  "Hosting provider chosen and its logging reviewed (owner)",
  "Manual screen reader and real device testing (owner)",
].filter(Boolean);
console.log("Pending before first public release:");
for (const p of pending) console.log(`- ${p}`);
process.exitCode = 1;
