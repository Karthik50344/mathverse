// Synthetic records used only by these tests. They are not site content.
import { test } from "node:test";
import assert from "node:assert/strict";
import { contentHash, validateItem, validateSite } from "../../src/content/validate.ts";
import type { Item } from "../../src/content/schemas.ts";

function base(): Item {
  return {
    id: "test.item",
    status: "draft",
    title: "Test record",
    license: {
      origin: "original",
      copyrightHolder: "Karthikeyan",
      creators: [{ name: "Tester", role: "author" }],
      copyrightNotice: "Test notice",
      id: "CC-BY-4.0",
      url: "https://creativecommons.org/licenses/by/4.0/",
      attribution: "Test attribution",
      ownershipBasis: "owner-authored",
    },
    aiAssistance: { used: false },
    authors: [{ name: "Tester", role: "author" }],
    thirdPartyMaterials: [],
    reviews: [],
    publicationApproval: { status: "not-requested" },
  };
}

function approved(item: Item): Item {
  item.status = "published";
  const hash = contentHash(item);
  item.reviews = [
    {
      kind: "rights",
      reviewer: "Tester",
      reviewerIsHuman: true,
      date: "2026-01-01",
      reviewedRevision: 1,
      reviewedHash: hash,
      outcome: "approved",
    },
  ];
  item.publicationApproval = { status: "approved", approvedHash: hash };
  return item;
}

const rules = (raw: unknown) => validateItem(raw, "t").map((p) => p.rule);

test("a draft and a fully approved item pass", () => {
  assert.deepEqual(rules(base()), []);
  assert.deepEqual(rules(approved(base())), []);
});
test("missing licence fails V-01", () => {
  const { license, ...rest } = base();
  assert.ok(rules(rest).includes("V-01"));
});
test("wrong holder fails V-23", () => {
  const i = base();
  i.license.copyrightHolder = "Someone";
  assert.ok(rules(i).includes("V-23"));
});
test("unknown redistribution blocks publication (V-24)", () => {
  const i = base();
  i.thirdPartyMaterials = [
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
  assert.ok(rules(approved(i)).includes("V-24"));
});
test("editing after approval fails V-25 and V-27", () => {
  const i = approved(base());
  i.title = "Changed";
  assert.ok(rules(i).includes("V-25"));
  assert.ok(rules(i).includes("V-27"));
});
test("AI assistance without human contribution fails V-26", () => {
  const i = base();
  i.aiAssistance = { used: true, description: "drafting" };
  assert.ok(rules(approved(i)).includes("V-26"));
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
