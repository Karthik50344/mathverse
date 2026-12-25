/* SPDX-License-Identifier: MIT */
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateAll, validateEntity, validateSite } from "../../src/content/validate.ts";
import { approve, record } from "../helpers.ts";

const rules = (raw: unknown) => validateEntity(raw, "t").map((p) => p.rule);
const all = (...raws: unknown[]) => validateAll(raws.map((raw) => ({ raw, where: "t" }))).map((p) => p.rule);

test("a draft and a fully approved record pass the single-file checks", () => {
  assert.deepEqual(rules(record()), []);
  assert.deepEqual(rules(approve(record())), []);
});
test("missing licence fails V-01 and wrong holder fails V-23", () => {
  assert.ok(rules({ ...record(), license: undefined }).includes("V-01"));
  const r = record();
  r.license.copyrightHolder = "Someone";
  assert.ok(rules(r).includes("V-23"));
});
test("unknown redistribution blocks publication (V-24)", () => {
  const r = record();
  r.provenance.thirdPartyMaterials = [
    {
      title: "T",
      creatorOrRightsHolder: "C",
      source: "S",
      licenseId: "MIT",
      licenseUrl: "https://opensource.org/license/mit",
      requiredAttribution: "A",
      modifications: "none",
      commercialReuse: "yes",
      redistribution: "unknown",
      retrieved: "2026-01-01",
      compatibility: "separate",
    },
  ];
  assert.ok(rules(approve(r)).includes("V-24"));
});
test("editing after approval invalidates reviews and approval", () => {
  const r = approve(record());
  r.to = "concept.c";
  for (const rule of ["V-17", "V-25", "V-27"]) assert.ok(rules(r).includes(rule), rule);
});
test("AI assistance without human contribution fails V-26", () => {
  const r = record();
  r.provenance.aiAssistance = { used: true, description: "drafting" };
  assert.ok(rules(approve(r)).includes("V-26"));
});
test("links between files: missing targets and duplicate ids", () => {
  assert.ok(all(record()).includes("V-04"));
  assert.ok(all(record(), record()).includes("V-02"));
  assert.ok(all(record("a"), record("b")).includes("V-05"));
});
test("publishing is blocked while required checks are missing", () => {
  assert.ok(all(approve(record())).includes("GATE"));
});
test("V-29 contact rules", () => {
  const site = (status: "pending" | "active", address = "") => ({
    siteName: "X",
    rightsContact: { status, address, confirmedMonitoredBy: "T", confirmedDate: "2026-01-01" },
  });
  assert.equal(validateSite(site("pending"), 0).length, 0);
  assert.equal(validateSite(site("pending"), 1)[0]?.rule, "V-29");
  assert.equal(validateSite(site("active", "a@example.com"), 1)[0]?.rule, "V-29");
});
