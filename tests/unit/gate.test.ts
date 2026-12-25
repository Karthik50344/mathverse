/* SPDX-License-Identifier: MIT */
// Runs the real build gate on synthetic fixtures. They are not site content.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { entitySchema } from "../../src/content/entities.ts";
import { contentHash, validateAll, validateSite } from "../../src/content/validate.ts";
import { record } from "../helpers.ts";

function reference() {
  const { from, to, relationType, ...shared } = record();
  const item = {
    ...shared,
    fixture: true as const,
    id: "reference.fixture",
    type: "reference",
    slug: "fixture",
    summary: "s",
    names: { primary: "Fixture", alternatives: [], notationSynonyms: [] },
    kind: "textbook",
    authors: ["Tester"],
    title: "Fixture",
    identifier: "none",
    reliabilityTier: "C",
    licenseNotes: "none",
  };
  item.status = "published";
  const hash = contentHash(entitySchema.parse(item));
  item.provenance.reviews = ["mathematical", "editorial", "rights"].map((kind) => ({
    kind,
    reviewer: "Tester",
    reviewerIsHuman: true,
    date: "2026-01-01",
    reviewedRevision: 1,
    reviewedHash: hash,
    outcome: "approved",
  }));
  item.publicationApproval = { status: "approved", approvedHash: hash };
  return item;
}

function gate(item: unknown) {
  const dir = mkdtempSync(join(tmpdir(), "mv-"));
  try {
    writeFileSync(join(dir, "item.json"), JSON.stringify(item));
    return spawnSync(process.execPath, ["scripts/validate-content.ts", dir], { encoding: "utf8" });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("a compliant published reference passes with an active contact", () => {
  assert.deepEqual(validateAll([{ raw: reference(), where: "t" }]), []);
  // Non-routable address used only by this test.
  const site = {
    siteName: "X",
    rightsContact: {
      status: "active",
      address: "fixture@mathverse.localdomain",
      confirmedMonitoredBy: "Tester",
      confirmedDate: "2026-01-01",
    },
  };
  assert.deepEqual(validateSite(site, 1), []);
});
test("the gate fails on a non-compliant published item", () => {
  const item = reference();
  item.publicationApproval.status = "pending";
  const run = gate(item);
  assert.equal(run.status, 1);
  assert.match(run.stderr, /V-27/);
});
test("the gate rejects fixtures outside tests and publication without a contact", () => {
  const run = gate(reference());
  assert.equal(run.status, 1);
  assert.match(run.stderr, /FIXTURE/);
  assert.match(run.stderr, /V-29/);
});
