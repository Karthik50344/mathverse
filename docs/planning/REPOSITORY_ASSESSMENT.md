# MATHVERSE — Repository Assessment

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0 (Planning and foundation)
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Date:** 2026-12-20

---

## 1. Purpose

Phase 0 requires an inspection of the existing repository before any planning artifact is created, so that existing work is never overwritten without being understood. This document records what was found.

## 2. What was inspected

| Item | Finding |
|---|---|
| Project source code | None |
| `package.json` / lockfiles | None |
| Existing dependencies | None |
| Existing documentation | None |
| Configuration (TypeScript, Vite, ESLint, Tailwind, CI) | None |
| Existing design decisions | None |
| Git history | Not available in the inspected environment |
| Provided inputs | Two specification documents: the *MATHVERSE Master Project Prompt* and the *MATHVERSE Phase 0 Execution Prompt* |

## 3. Conclusion

The repository is **empty** (greenfield). There is nothing to reuse, migrate or protect.

Consequences:

- The clean architecture proposed in `docs/architecture/PROJECT_STRUCTURE.md` can be adopted without compromise.
- No dependency conflicts or legacy constraints exist.
- No existing design language constrains `docs/design/DESIGN_SYSTEM.md`.

## 4. Limits of this assessment

- This assessment covers only what was visible when it was written. If the owner already has a local folder, a Git repository or earlier notes that were not shared, they must be reviewed before Phase 0 is declared complete, and this document must be updated.
- No claims are made about the owner's local machine, installed tooling (Node.js version, package manager) or hosting accounts. These are listed as open questions below.

## 5. Constraints taken from the specifications

These are inherited from the Master Project Prompt and treated as fixed:

1. Free, no login, no subscription, no advertisements.
2. No AI features, no AI-generated content, no AI APIs. *(Clarified by the owner on 2026-12-20: this applies to the product, meaning no AI at runtime. Development and content authoring may use AI assistance under human review; see decision P-01.)*
3. No mandatory backend; static-first; core computation in the browser.
4. Desktop, tablet and mobile browsers; offline support for cached content.
5. Stack: React, TypeScript, Vite, Tailwind CSS, Motion, D3, SVG, Canvas, JSXGraph, Three.js, KaTeX, Math.js, Web Workers, Zod or JSON Schema, a local search engine, IndexedDB, Service Workers, Vitest, Playwright.
6. Platform-independent content, prepared for future Flutter applications.

## 5a. Open questions for the owner

These cannot be resolved from the specification alone. Each has a recommendation, to be recorded in `docs/DECISIONS.md` once approved.

| # | Question | Recommendation |
|---|---|---|
| Q1 | **Who authors the mathematical content?** | **RESOLVED by owner (2026-12-20).** The "no AI" rule applies to the *product*: no AI chat, AI features, AI APIs or AI-generated runtime content. It does not restrict how the project is built. Claude may develop code, documentation and mathematical content. Correctness is still enforced by the verification process: every formula and example is covered by automated tests, every claim cites a reliable source, and nothing is marked *Published* without passing the review statuses. The owner remains the final approver. |
| Q2 | Is the project solo or a team? | Plan for a small team, but make every process workable by one person. |
| Q3 | Which package manager and Node.js version? | pnpm with a pinned Node.js LTS version, recorded in `.nvmrc` and `package.json` `engines`. To be confirmed against what is installed on the owner's machine in Phase 1. |
| Q4 | Which static host? | Undecided. Any static host works. Evaluation criteria go in `SYSTEM_ARCHITECTURE.md`. |
| Q5 | What licence for code and for content? | **RESOLVED and FINALIZED by owner (2026-12-20).** Copyright holder Karthikeyan (personal ownership). Original content, visualization specs, test vectors and public educational documentation: CC BY 4.0. Original website code: MIT. Brand reserved. Third-party material keeps its own licence. See `docs/legal/CONTENT_LICENSING.md` and `docs/DECISIONS.md` (L-01 to L-09). |
| Q6 | Is the repository a new standalone repository? | Yes. It should be separate from any other project. |

## 6. Next step

Proceed to `docs/product/PRODUCT_REQUIREMENTS.md`.
