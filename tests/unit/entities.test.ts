/* SPDX-License-Identifier: MIT */
// Synthetic records used only by these tests. They are not site content.
import { test } from "node:test";
import assert from "node:assert/strict";
import { checkEntity } from "../../src/content/entities.ts";

const base = {
  schemaVersion: 1,
  lang: "en",
  revision: 1,
  status: "draft",
  provenance: {
    authors: [{ name: "Tester", role: "author" }],
    sources: [],
    reviews: [],
    changeLog: [],
    aiAssistance: { used: false },
    thirdPartyMaterials: [],
  },
  license: {
    origin: "original",
    copyrightHolder: "Karthikeyan",
    creators: [{ name: "Tester", role: "author" }],
    copyrightNotice: "N",
    id: "CC-BY-4.0",
    url: "https://creativecommons.org/licenses/by/4.0/",
    attribution: "A",
    ownershipBasis: "owner-authored",
  },
  publicationApproval: { status: "not-requested" },
};
const relationship = {
  ...base,
  id: "relationship.a-b",
  type: "relationship",
  from: "concept.a",
  to: "concept.b",
  relationType: "uses",
};
const step = (stepId: string, ref: string) => ({
  stepId,
  claim: { text: "t" },
  justifications: [{ kind: "previous-step", ref }],
});

test("a valid record passes", () => {
  assert.deepEqual(checkEntity(relationship), []);
});
test("unknown fields and a missing licence are rejected", () => {
  assert.notDeepEqual(checkEntity({ ...relationship, extra: 1 }), []);
  assert.notDeepEqual(checkEntity({ ...relationship, license: undefined }), []);
});
test("id prefix and self-relationship rules", () => {
  assert.match(checkEntity({ ...relationship, id: "concept.a-b" }).join(), /V-02/);
  assert.match(checkEntity({ ...relationship, to: "concept.a" }).join(), /V-05/);
});
test("a proof step cannot depend on itself or a later step", () => {
  const proof = {
    ...base,
    id: "proof.p",
    type: "proof",
    slug: "p",
    summary: "s",
    resultId: "result.r",
    method: "direct",
    proofIdea: "i",
    steps: [step("1", "2")],
    assumptions: [],
    sourceRefs: [{ referenceId: "reference.x", locator: "1" }],
  };
  assert.match(checkEntity(proof).join(), /V-12/);
});
