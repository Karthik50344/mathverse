# MATHVERSE — Dependency Licence Inventory

> **Classification:** Internal policy document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `CONTENT_LICENSING.md` section 11).

**Status:** Format and rules defined. **Inventory is empty:** no dependencies have been selected yet. It is populated in Phase 1 (milestones M1.2 and M1.5).
**Related:** `THIRD_PARTY_ATTRIBUTION.md` section 7, `docs/planning/PHASE_1_SPECIFICATION.md` (section 4 and WP8), `docs/planning/LEGAL_OPERATIONAL_RISK_REGISTER.md` (LO-06, FP-06)

> Procedure document. It is not legal advice. Entries are recorded from package metadata and the licence texts themselves, never from memory.

---

## 1. Purpose

Know exactly what third-party code and assets ship with MATHVERSE, under which licences, with which obligations, and confirm they are compatible with:

1. The **MIT licence** of MATHVERSE's own source code.
2. The project's **distribution plans**: a static website delivered to visitors' browsers (so dependency code that is bundled is distributed to every visitor), and later Flutter applications, which may be distributed through app stores and have different constraints.

## 2. Inventory record (one per package, font or asset)

| Field | Content |
|---|---|
| Package name | Exact name |
| Version | Exact version used (from the lockfile) |
| Licence | SPDX identifier read from package metadata, and confirmed against the licence file |
| Source | Registry page and source repository URL |
| Shipped or build-only | Whether it is bundled into the delivered site or used only in development and build tooling |
| Direct or transitive | And, if transitive, which direct dependency brings it in |
| Relevant obligations | For example: keep the copyright and licence notice; include notices in distributed files; provide source for modifications; other conditions in the licence |
| Compatibility verdict | Compatible, needs review, or not allowed, with the reason |
| Approved by | Owner approval, required for anything outside the default list |
| Date reviewed | When the licence was last checked |

Generated from the lockfile and package metadata by `check:licenses`, then **reviewed by a person** for the fields a tool cannot judge (obligations and verdict).

## 3. Compatibility rules (project procedure; the owner may adjust)

| Category | Examples | Treatment |
|---|---|---|
| Permissive | MIT, BSD, ISC, Apache-2.0 | Allowed. Preserve required notices in the distributed site |
| Permissive for fonts and assets | SIL Open Font License, other permissive font and asset licences | Allowed after checking that embedding and redistribution are permitted |
| Public domain or equivalent | CC0, Unlicense | Allowed |
| Weak copyleft | MPL, LGPL | **Needs review** and owner approval before use in shipped code |
| Strong copyleft | GPL, AGPL | **Not allowed in shipped code** without explicit review and owner approval. Build-only tools are assessed individually |
| Restricted or custom | Non-commercial, no-derivatives, source-available, custom terms | **Not allowed** without explicit review and owner approval |
| Unknown or missing licence | No licence file, ambiguous metadata | **Blocked** until resolved |

Build-only tools (linters, test runners) are inventoried too, because their licences can still matter, but obligations differ from shipped code.

## 4. Process

1. **Before adding a dependency:** check its licence (Phase 1 dependency selection protocol).
2. **Add** it to the inventory in the same change that adds it to the lockfile.
3. **Automated check** (`check:licenses`) fails the build on an unknown licence, a licence not on the approved list, or a missing inventory record.
4. **Notices:** generate the third-party notices file shipped with the site and linked from the Credits page.
5. **Re-check** when a dependency is upgraded (the licence can change between versions) and before each release.
6. **Flutter:** when Flutter work starts, repeat the review against that distribution route before adding or reusing dependencies.

## 5. Inventory

*(empty: no dependencies selected as of 2026-12-20)*

| Package | Version | Licence | Source | Shipped / build-only | Obligations | Verdict | Approved by | Reviewed |
|---|---|---|---|---|---|---|---|---|
| *(none)* | | | | | | | | |

## Phase 1 records (23 December 2026)

| Package | Version | Licence | Use | Status |
|---|---|---|---|---|
| @fontsource-variable/inter | 5.3.2 | OFL-1.1 | Shipped font | Licence file checked |
| @fontsource-variable/source-serif-4 | 5.3.2 | OFL-1.1 | Shipped font | Licence file names Google Inc.; Adobe credit added to notices |

Build-only packages under MPL-2.0, BlueOak-1.0.0 and CC-BY-4.0 are listed by `pnpm check:licenses`. Owner approved for build and test use only (23 December 2026).
