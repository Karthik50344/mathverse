import { createHash } from "node:crypto";
import { itemSchema, siteConfigSchema, type Item } from "./schemas.ts";

export interface Problem {
  rule: string;
  where: string;
  message: string;
}

const ALLOWED_LICENSES = ["CC-BY-4.0", "CC0-1.0", "MIT", "OFL-1.1"];

function stable(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stable).join(",")}]`;
  if (v && typeof v === "object")
    return `{${Object.entries(v)
      .filter(([, x]) => x !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([k, x]) => `${JSON.stringify(k)}:${stable(x)}`)
      .join(",")}}`;
  return JSON.stringify(v);
}

/** Hash of the content. Reviews, approval and status are left out so approving does not change it. */
export function contentHash(item: Item): string {
  const { reviews, publicationApproval, status, ...content } = item;
  return createHash("sha256").update(stable(content)).digest("hex");
}

export function validateItem(raw: unknown, where: string): Problem[] {
  const parsed = itemSchema.safeParse(raw);
  if (!parsed.success)
    return parsed.error.issues.map((i) => ({
      rule: "V-01",
      where,
      message: `${i.path.join(".")}: ${i.message}`,
    }));
  const item = parsed.data;
  const out: Problem[] = [];
  const fail = (rule: string, message: string) => out.push({ rule, where, message });
  const published = item.status === "published";

  if (
    item.license.origin === "original" &&
    (item.license.id !== "CC-BY-4.0" || item.license.copyrightHolder !== "Karthikeyan")
  )
    fail("V-23", "Original material must be CC-BY-4.0 with copyright holder Karthikeyan");

  for (const m of item.thirdPartyMaterials) {
    if (published && (m.redistribution === "unknown" || m.commercialReuse === "unknown"))
      fail("V-24", `"${m.title}": reuse or redistribution is unknown`);
    if (!ALLOWED_LICENSES.includes(m.licenseId) && !m.approvedBy)
      fail("V-24", `"${m.title}": licence ${m.licenseId} needs approvedBy`);
  }

  if (item.aiAssistance.used) {
    if (!item.aiAssistance.description) fail("V-26", "aiAssistance.description is required");
    if (published) {
      if (!item.humanContribution) fail("V-26", "humanContribution is required");
      if (item.authors.length === 0) fail("V-26", "A human author or editor is required");
      if (!item.reviews.some((r) => r.reviewerIsHuman && r.outcome === "approved"))
        fail("V-26", "An approved human review is required");
    }
  }

  if (published) {
    const hash = contentHash(item);
    if (
      !item.reviews.some(
        (r) =>
          r.kind === "rights" && r.reviewerIsHuman && r.outcome === "approved" && r.reviewedHash === hash,
      )
    )
      fail("V-25", "No current human rights review for this content");
    const a = item.publicationApproval;
    if (a.status !== "approved" || a.approvedHash !== hash)
      fail("V-27", "Publication is not approved for this content");
  }
  return out;
}

export function validateSite(raw: unknown, publishedCount: number): Problem[] {
  const where = "src/app/config/site.json";
  const parsed = siteConfigSchema.safeParse(raw);
  if (!parsed.success)
    return parsed.error.issues.map((i) => ({
      rule: "V-01",
      where,
      message: `${i.path.join(".")}: ${i.message}`,
    }));
  const c = parsed.data.rightsContact;
  const out: Problem[] = [];
  const fail = (message: string) => out.push({ rule: "V-29", where, message });
  if (c.status === "active") {
    const okEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c.address);
    const fake =
      /@(.+\.)?(example\.(com|org|net)|[^@]*\.(test|invalid|example|localhost))$|placeholder|changeme|your[-_.]?(name|email)/i;
    if (!okEmail || fake.test(c.address)) fail("Active contact needs a real address");
    if (!c.confirmedMonitoredBy.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(c.confirmedDate))
      fail("Active contact needs confirmedMonitoredBy and confirmedDate");
  } else if (publishedCount > 0) {
    fail("Content is published but the rights contact is still pending");
  }
  return out;
}
