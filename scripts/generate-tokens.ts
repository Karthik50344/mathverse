/* SPDX-License-Identifier: MIT */
import { writeFileSync } from "node:fs";
import { renderTokensCss } from "../src/design/tokens.ts";

writeFileSync(new URL("../src/styles/tokens.css", import.meta.url), renderTokensCss());
console.log("Wrote src/styles/tokens.css");
