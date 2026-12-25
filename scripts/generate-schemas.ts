/* SPDX-License-Identifier: MIT */
// Writes JSON Schema from the Zod definitions. Cross-field rules stay in the validator.
import { mkdirSync, writeFileSync } from "node:fs";
import * as z from "zod/v4";
import { entitySchema } from "../src/content/entities.ts";
import { siteConfigSchema } from "../src/content/schemas.ts";

mkdirSync("schemas", { recursive: true });
for (const [name, schema] of [
  ["entity", entitySchema],
  ["site-config", siteConfigSchema],
] as const) {
  writeFileSync(`schemas/${name}.schema.json`, JSON.stringify(z.toJSONSchema(schema), null, 2) + "\n");
  console.log(`Wrote schemas/${name}.schema.json`);
}
