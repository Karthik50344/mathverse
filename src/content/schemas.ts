/* SPDX-License-Identifier: MIT */
// Licence, review and site configuration schemas. Entity schemas are in entities.ts.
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

export const siteConfigSchema = z.strictObject({
  siteName: text,
  rightsContact: z.strictObject({
    status: z.enum(["pending", "active"]),
    address: z.string(),
    confirmedMonitoredBy: z.string(),
    confirmedDate: z.string(),
  }),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
