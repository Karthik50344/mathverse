/* SPDX-License-Identifier: MIT */
// Publishing checks (CONTENT_ARCHITECTURE.md sections 8, 9 and 11).
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { checkEntity, entitySchema, type Entity } from "./entities.ts";
import { siteConfigSchema } from "./schemas.ts";

export interface Problem {
  rule: string;
  where: string;
  message: string;
}
export interface Source {
  raw: unknown;
  where: string;
}

const ALLOWED_LICENSES = ["CC-BY-4.0", "CC0-1.0", "MIT", "OFL-1.1"];
const ID =
  /^(domain|subject|concept|definition|axiom|result|proof|derivation|example|application|visualization|relationship|reference)\.[a-z0-9]+(-[a-z0-9]+)*$/;

function strings(v: unknown): string[] {
  if (typeof v === "string") return [v];
  return v && typeof v === "object" ? Object.values(v).flatMap(strings) : [];
}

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

/** Covers the entity and its Markdown files. Reviews, approval and status are left out. */
export function contentHash(entity: Entity, root = "content"): string {
  const { publicationApproval, status, provenance, ...rest } = entity;
  const { reviews, ...origin } = provenance;
  const markdown = strings(rest)
    .filter((s) => s.endsWith(".md") && !/\s/.test(s))
    .sort()
    .map((path) => [path, readFileSync(join(root, path), "utf8").replace(/\r\n/g, "\n")]);
  return createHash("sha256")
    .update(stable({ ...rest, provenance: origin, markdown }))
    .digest("hex");
}

export function validateEntity(raw: unknown, where: string, root = "content"): Problem[] {
  const out: Problem[] = [];
  const fail = (rule: string, message: string) => out.push({ rule, where, message });
  for (const m of checkEntity(raw)) fail(/^V-\d\d/.exec(m)?.[0] ?? "V-01", m.replace(/^V-\d\d: /, ""));
  const parsed = entitySchema.safeParse(raw);
  if (!parsed.success) return out;
  const e = parsed.data;
  const p = e.provenance;
  const published = e.status === "published";

  if (
    e.license.origin === "original" &&
    (e.license.id !== "CC-BY-4.0" || e.license.copyrightHolder !== "Karthikeyan")
  )
    fail("V-23", "Original material must be CC-BY-4.0 with copyright holder Karthikeyan");

  for (const m of p.thirdPartyMaterials) {
    if (published && (m.redistribution === "unknown" || m.commercialReuse === "unknown"))
      fail("V-24", `"${m.title}": reuse or redistribution is unknown`);
    if (!ALLOWED_LICENSES.includes(m.licenseId) && !m.approvedBy)
      fail("V-24", `"${m.title}": licence ${m.licenseId} needs approvedBy`);
  }

  if (p.aiAssistance.used) {
    if (!p.aiAssistance.description) fail("V-26", "aiAssistance.description is required");
    if (published) {
      if (!p.humanContribution) fail("V-26", "humanContribution is required");
      if (!p.reviews.some((r) => r.reviewerIsHuman && r.outcome === "approved"))
        fail("V-26", "An approved human review is required");
    }
  }

  if (published) {
    let hash: string;
    try {
      hash = contentHash(e, root);
    } catch (error) {
      fail("V-04", `Markdown file cannot be read: ${(error as Error).message}`);
      return out;
    }
    const has = (kind: string) =>
      p.reviews.some(
        (r) => r.kind === kind && r.reviewerIsHuman && r.outcome === "approved" && r.reviewedHash === hash,
      );
    for (const kind of ["mathematical", "editorial"])
      if (!has(kind)) fail("V-17", `No current human ${kind} review`);
    if (e.type === "visualization" && !has("animation")) fail("V-17", "No current human animation review");
    if (!has("rights")) fail("V-25", "No current human rights review for this content");
    const a = e.publicationApproval;
    if (a.status !== "approved" || a.approvedHash !== hash)
      fail("V-27", "Publication is not approved for this content");
  }
  return out;
}

/** Checks each file, then the links between them. */
export function validateAll(sources: Source[], root = "content"): Problem[] {
  const out = sources.flatMap((s) => validateEntity(s.raw, s.where, root));
  const items = sources.flatMap((s) => {
    const r = entitySchema.safeParse(s.raw);
    return r.success ? [{ e: r.data, where: s.where }] : [];
  });
  const byId = new Map<string, Entity>();
  const slugs = new Set<string>();
  const edges = new Set<string>();
  const next = new Map<string, string[]>();

  for (const { e, where } of items) {
    const fail = (rule: string, message: string) => out.push({ rule, where, message });
    if (byId.has(e.id)) fail("V-02", `Duplicate id ${e.id}`);
    byId.set(e.id, e);
    if ("slug" in e)
      for (const slug of [e.slug, ...(e.previousSlugs ?? [])]) {
        if (slugs.has(`${e.type}/${slug}`)) fail("V-03", `Slug "${slug}" is already used`);
        slugs.add(`${e.type}/${slug}`);
      }
    if (e.type === "relationship") {
      const key = `${e.from} ${e.relationType} ${e.to}`;
      if (edges.has(key)) fail("V-05", "Duplicate relationship");
      edges.add(key);
      if (e.relationType === "prerequisite-of") next.set(e.from, [...(next.get(e.from) ?? []), e.to]);
    }
  }

  for (const { e, where } of items) {
    const fail = (rule: string, message: string) => out.push({ rule, where, message });
    for (const ref of new Set(strings(e))) {
      if (!ID.test(ref) || ref === e.id || ref === e.license.id) continue;
      const target = byId.get(ref);
      if (!target) fail("V-04", `${ref} does not exist`);
      else {
        if (e.status === "published" && target.status !== "published")
          fail("V-18", `${ref} is not published`);
        if (target.supersededBy && e.supersededBy !== ref) fail("V-19", `${ref} has been superseded`);
      }
    }
    // Fail closed. Only references need none of the missing checks (V-06 to V-11, V-15, V-16).
    if (e.status === "published" && e.type !== "reference")
      fail("GATE", `Publishing a ${e.type} is not enabled: required checks are not implemented`);
  }

  const done = new Set<string>();
  const path = new Set<string>();
  const cyclic = (node: string): boolean => {
    if (path.has(node)) return true;
    if (done.has(node)) return false;
    path.add(node);
    const found = (next.get(node) ?? []).some(cyclic);
    path.delete(node);
    done.add(node);
    return found;
  };
  if ([...next.keys()].some(cyclic))
    out.push({ rule: "V-05", where: "content", message: "The prerequisite graph has a cycle" });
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
