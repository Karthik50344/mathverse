/* SPDX-License-Identifier: MIT */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { palette, renderTokensCss, type ColorToken } from "../../src/design/tokens.ts";
import { contrast } from "../../src/design/contrast.ts";

const backgrounds: ColorToken[] = ["bg", "surface", "surface-sunken", "surface-charcoal"];
const textTokens: ColorToken[] = ["text", "text-secondary", "text-muted", "accent-blue"];

for (const [i, theme] of (["dark", "light"] as const).entries()) {
  const get = (t: ColorToken) => palette[t][i]!;
  test(`${theme}: text and link colours reach 4.5:1`, () => {
    for (const f of textTokens)
      for (const b of backgrounds)
        assert.ok(contrast(get(f), get(b)) >= 4.5, `${f} on ${b}: ${contrast(get(f), get(b)).toFixed(2)}`);
  });
  test(`${theme}: control borders and focus ring reach 3:1`, () => {
    for (const f of ["border-control", "focus"] as const)
      for (const b of ["bg", "surface", "surface-charcoal"] as const)
        assert.ok(contrast(get(f), get(b)) >= 3, `${f} on ${b}: ${contrast(get(f), get(b)).toFixed(2)}`);
  });
}

test("committed tokens.css matches the source", () => {
  const css = readFileSync(new URL("../../src/styles/tokens.css", import.meta.url), "utf8");
  assert.equal(css.replace(/\r\n/g, "\n"), renderTokensCss());
});
