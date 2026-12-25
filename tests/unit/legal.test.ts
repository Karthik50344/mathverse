/* SPDX-License-Identifier: MIT */
import { test } from "node:test";
import assert from "node:assert/strict";
import { findTrademarkClaims } from "../../src/content/legal.ts";

test("trademark claims are flagged and denials are not", () => {
  assert.equal(findTrademarkClaims("MATHVERSE\u00ae").length, 1);
  assert.equal(findTrademarkClaims("MATHVERSE is a registered trademark").length, 1);
  assert.deepEqual(findTrademarkClaims("No trademark registration is claimed."), []);
});
