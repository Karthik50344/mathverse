/* SPDX-License-Identifier: MIT */
import { test } from "node:test";
import assert from "node:assert/strict";
import { matchPath } from "../../src/app/routes.ts";

test("known, unknown and trailing-slash paths", () => {
  assert.equal(matchPath("/"), "/");
  assert.equal(matchPath("/about/"), "/about");
  assert.equal(matchPath("/nope"), null);
  assert.equal(matchPath("/toString"), null);
});
