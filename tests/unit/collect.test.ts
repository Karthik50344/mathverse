/* SPDX-License-Identifier: MIT */
import { test } from "node:test";
import assert from "node:assert/strict";
import { collectContent } from "../../src/content/collect.ts";
import { record } from "../helpers.ts";

test("drafts never reach public output", () => {
  assert.deepEqual(collectContent([record()]), { manifest: { items: [] }, credits: [] });
});
test("published items are listed with a hash", () => {
  const { manifest } = collectContent([{ ...record("pub"), status: "published" }]);
  assert.equal(manifest.items[0]?.id, "relationship.pub");
  assert.match(manifest.items[0]!.hash, /^[0-9a-f]{64}$/);
});

test("AI assistance is disclosed in credits", () => {
  const item = { ...record("ai"), status: "published" };
  item.provenance.aiAssistance = { used: true, description: "drafting" };
  assert.match(collectContent([item]).credits[0]!.attribution, /AI assistance: drafting/);
});
