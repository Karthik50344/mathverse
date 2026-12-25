/* SPDX-License-Identifier: MIT */
// Synthetic records used only by tests. They are not site content.
import { contentHash } from "../src/content/validate.ts";
import { entitySchema } from "../src/content/entities.ts";

export function record(name = "a-b") {
  return {
    id: `relationship.${name}`,
    type: "relationship",
    from: "concept.a",
    to: "concept.b",
    relationType: "uses",
    schemaVersion: 1,
    lang: "en",
    revision: 1,
    status: "draft",
    provenance: {
      authors: [{ name: "Tester", role: "author" }],
      sources: [] as unknown[],
      reviews: [] as unknown[],
      changeLog: [] as unknown[],
      aiAssistance: { used: false } as { used: boolean; description?: string },
      thirdPartyMaterials: [] as unknown[],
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
    publicationApproval: { status: "not-requested" } as { status: string; approvedHash?: string },
  };
}

export function approve(r: ReturnType<typeof record>) {
  r.status = "published";
  const hash = contentHash(entitySchema.parse(r));
  r.provenance.reviews = ["mathematical", "editorial", "rights"].map((kind) => ({
    kind,
    reviewer: "Tester",
    reviewerIsHuman: true,
    date: "2026-01-01",
    reviewedRevision: 1,
    reviewedHash: hash,
    outcome: "approved",
  }));
  r.publicationApproval = { status: "approved", approvedHash: hash };
  return r;
}
