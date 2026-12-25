/* SPDX-License-Identifier: MIT */
import { contentHash } from "./validate.ts";
import { entitySchema } from "./entities.ts";

export interface Credit {
  title: string;
  creator: string;
  source: string;
  licenseId: string;
  licenseUrl: string;
  attribution: string;
}

/** Only published items reach public output. */
export function collectContent(raw: unknown[]) {
  const published = raw
    .map((r) => entitySchema.parse(r))
    .filter((i) => i.status === "published")
    .sort((a, b) => (a.id < b.id ? -1 : 1));
  const manifest = { items: published.map((i) => ({ id: i.id, hash: contentHash(i) })) };
  const credits: Credit[] = published.flatMap((i) =>
    i.provenance.thirdPartyMaterials.map((m) => ({
      title: m.title,
      creator: m.creatorOrRightsHolder,
      source: m.source,
      licenseId: m.licenseId,
      licenseUrl: m.licenseUrl,
      attribution: m.requiredAttribution,
    })),
  );
  return { manifest, credits };
}
