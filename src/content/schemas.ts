// Metadata schemas for rules V-23 to V-29 (CONTENT_ARCHITECTURE.md 9 and 11).
// Full educational entity schemas are not written yet.
import * as z from "zod/v4";

const text = z.string().trim().min(1);
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const person = z.strictObject({ name: text, role: text });
const triState = z.enum(["yes", "no", "unknown"]);

export const licenseSchema = z.strictObject({
  origin: z.enum(["original", "third-party"]),
  copyrightHolder: text,
  creators: z.array(person).min(1),
  copyrightNotice: text,
  id: text,
  url: z.url(),
  attribution: text,
  ownershipBasis: z.enum([
    "owner-authored",
    "owner-edited-ai-assisted",
    "licensed-in",
    "permission-granted",
    "public-domain",
    "contributor-agreement",
  ]),
});

export const thirdPartySchema = z.strictObject({
  title: text,
  creatorOrRightsHolder: text,
  source: text,
  licenseId: text,
  licenseUrl: z.url(),
  requiredAttribution: text,
  permissionEvidence: text.optional(),
  modifications: text,
  commercialReuse: triState,
  redistribution: triState,
  retrieved: date,
  compatibility: z.enum(["compatible", "separate"]),
  approvedBy: text.optional(),
});

export const reviewSchema = z.strictObject({
  kind: z.enum(["mathematical", "editorial", "animation", "rights"]),
  reviewer: text,
  reviewerIsHuman: z.boolean(),
  date,
  reviewedRevision: z.int().positive(),
  reviewedHash: text,
  outcome: z.enum(["approved", "changes-requested"]),
});

export const itemSchema = z.strictObject({
  id: text,
  status: z.enum(["draft", "in-review", "published"]),
  title: text,
  license: licenseSchema,
  aiAssistance: z.strictObject({ used: z.boolean(), description: text.optional(), scope: text.optional() }),
  humanContribution: text.optional(),
  authors: z.array(person),
  thirdPartyMaterials: z.array(thirdPartySchema),
  reviews: z.array(reviewSchema),
  publicationApproval: z.strictObject({
    status: z.enum(["not-requested", "pending", "approved", "withdrawn"]),
    approvedBy: text.optional(),
    date: date.optional(),
    approvedHash: text.optional(),
  }),
});

export const siteConfigSchema = z.strictObject({
  siteName: text,
  rightsContact: z.strictObject({
    status: z.enum(["pending", "active"]),
    address: z.string(),
    confirmedMonitoredBy: z.string(),
    confirmedDate: z.string(),
  }),
});

export type Item = z.infer<typeof itemSchema>;
export type SiteConfig = z.infer<typeof siteConfigSchema>;
