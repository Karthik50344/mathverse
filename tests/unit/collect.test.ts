import { test } from "node:test";
import assert from "node:assert/strict";
import { collectContent } from "../../src/content/collect.ts";

// Synthetic record, used only by this test.
const draft = {
  id: "test.draft",
  status: "draft",
  title: "Test",
  license: {
    origin: "original",
    copyrightHolder: "Karthikeyan",
    creators: [{ name: "T", role: "author" }],
    copyrightNotice: "N",
    id: "CC-BY-4.0",
    url: "https://creativecommons.org/licenses/by/4.0/",
    attribution: "A",
    ownershipBasis: "owner-authored",
  },
  aiAssistance: { used: false },
  authors: [],
  thirdPartyMaterials: [],
  reviews: [],
  publicationApproval: { status: "not-requested" },
};

test("drafts never reach public output", () => {
  assert.deepEqual(collectContent([draft]), { manifest: { items: [] }, credits: [] });
});
test("published items are listed with a hash", () => {
  const { manifest } = collectContent([{ ...draft, id: "test.pub", status: "published" }]);
  assert.equal(manifest.items[0]?.id, "test.pub");
  assert.match(manifest.items[0]!.hash, /^[0-9a-f]{64}$/);
});
