# MATHVERSE — Phase 1 Specification: Technical Foundation

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0 deliverable (specifies Phase 1)
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval). It will be re-checked against `DEVELOPMENT_ROADMAP.md` and the Phase 0 completion review when those are written.
**Related:** `SYSTEM_ARCHITECTURE.md`, `PROJECT_STRUCTURE.md`, `CONTENT_ARCHITECTURE.md`, `docs/legal/CONTENT_LICENSING.md`, `docs/DECISIONS.md`

---

## 1. Purpose

Establish the technical foundation **and the licensing and publication controls** before any mathematical content exists, so that nothing can ever be published without verified ownership, permissions, attribution and licence compatibility.

Phase 1 does **not** build the website. It builds the empty, correct, tested, deployable foundation.

## 2. Entry conditions

| # | Condition | Status |
|---|---|---|
| 1 | Phase 0 documents reviewed and approved by the owner | **Done (2026-12-22)** |
| 2 | Licensing and ownership decisions final (L-01 to L-09) | Done |
| 3 | Package manager decision (A-13, pnpm recommended) | Pending, confirm on the owner's machine |
| 4 | Static host chosen (H-01), or the deployment task deferred to the end of Phase 1 | Pending |
| 5 | Node.js LTS available on the owner's Windows 11 machine | To verify at the first step |
| 6 | Deferred legal and operational tasks (contributor agreement, trademark, legal advice, monitored contact address) | **Not entry conditions.** They do not block Phase 1 (section 11) |

## 3. Scope

**In scope**
- Monorepo skeleton as in `PROJECT_STRUCTURE.md` (only the entries marked Phase 1).
- React, TypeScript (strict), Vite, Tailwind CSS.
- Routing, base design tokens, basic component primitives.
- Responsive application shell and light, dark and system theme architecture.
- Testing setup: Vitest, Playwright, automated accessibility checks.
- Repository legal files and licence metadata infrastructure.
- Publication gate, documentation classification check and dependency licence check.
- Continuous integration and a static deployment pipeline.

**Out of scope** (belongs to later phases)
- Any mathematical content, concept pages, search, My Universe, visualizations, workers, service worker and offline caching, KaTeX integration beyond verifying it installs.
- Placeholder pages presented as finished features. Routes exist only if real.
- Backend of any kind, accounts, analytics, AI features.

## 4. Dependency selection protocol

Phase 0 does not pin versions. At the start of Phase 1, for **every** dependency:

1. Check the current stable release and its release date.
2. Check peer-dependency compatibility with the rest of the stack (React, Vite, Tailwind, TypeScript, Vitest, Playwright).
3. Check maintenance status (recent releases, open security advisories).
4. Check the **licence** against the approved list (`THIRD_PARTY_ATTRIBUTION.md` section 7) and record it.
5. Estimate bundle-size impact.
6. State its purpose.
7. Record the selection rationale (purpose, maintenance, size) in `docs/architecture/DEPENDENCY_REVIEW.md`, and the **licence inventory record** (package name, version, licence, source, relevant obligations, compatibility verdict) in `docs/legal/DEPENDENCY_INVENTORY.md`, in the same change. Add it to the generated third-party notices.

No dependency is added without that record. Prefer fewer dependencies.

Compatibility with the MIT-licensed source and with the distribution plans (a static site whose bundled dependency code reaches every visitor, and later Flutter distribution) follows `docs/legal/DEPENDENCY_INVENTORY.md` section 3. A dependency with an unknown or incompatible licence is not introduced without review. This is resolved **during Phase 1, after** dependencies are selected (decision L-15).

## 5. Work packages

### WP1 — Repository bootstrap and legal files
- Create the repository skeleton, root configuration (`package.json`, workspace file, `tsconfig.base.json`, `.editorconfig`, `.gitignore`, `.nvmrc`).
- Commit the legal files created in Phase 0: `LICENSE` (MIT), `LICENSE-CONTENT` (CC BY 4.0 notice), `COPYRIGHT`, `CREDITS.md`, `CONTRIBUTING.md`, and `docs/legal/*`.
- Add the SPDX identifier header convention for source files (`SPDX-License-Identifier: MIT`).
- **Acceptance:** all seven required licence and legal files exist at the specified paths; a CI check confirms their presence.

### WP2 — Toolchain
- React + TypeScript (strict) + Vite application in `apps/web`.
- ESLint and a formatter, including the dependency-direction rules from `PROJECT_STRUCTURE.md` section 4.
- Root scripts: `dev`, `build`, `preview`, `lint`, `typecheck`, `test`, `test:e2e`, `validate:content`, `check:licenses`, `check:size`, `check:release-gates`.
- **Acceptance:** `lint`, `typecheck` (`tsc --noEmit`) and `build` pass on a clean checkout.

### WP3 — Styling and design tokens
- Tailwind CSS configured to read **design tokens** (CSS custom properties, `--mv-<category>-<name>`).
- Token set: colour, typography, spacing, radius, elevation, motion, breakpoints, focus ring, visualization roles. Values follow `DESIGN_SYSTEM.md`.
- Tokens are stored as data in `packages/design-tokens/tokens.json` and **generated** into CSS custom properties (decision DS-01). Components use semantic and component tokens only (lint rule).
- Fonts are **self-hosted and subset** (decision DS-02). Before any font file is committed, its licence is read from the file and recorded in `docs/legal/DEPENDENCY_INVENTORY.md`.
- **Acceptance:** tokens exist for both themes; automated tests check the measured pairs in `DESIGN_SYSTEM.md` section 3.3 (text at least 4.5:1, essential graphics and control borders at least 3:1) in both themes; font licences recorded; a colour-vision and greyscale simulation check is run on the shell and reported.

### WP4 — Routing (real routes only)
- Client-side routing with clean URLs, code-split route modules.
- Routes created: `/` (minimal honest home shell), `/credits` (generated Credits and Licensing page), `/privacy` (privacy notice stating only what is currently true; host-specific wording added after H-01), `/accessibility` (accessibility statement that does not claim conformance before an audit), and a not-found route.
- Other routes from `SYSTEM_ARCHITECTURE.md` section 8 are **not** created until their phase.
- **Acceptance:** deep links to each route work with the host's SPA fallback; unknown paths show the not-found route.

### WP5 — Component primitives
- Primitives only: button, link, visually-hidden, skip link, focus-visible styles, layout containers, dialog and tooltip primitives only if the shell needs them.
- **Acceptance:** each primitive is keyboard-operable, has a unit test, and passes automated accessibility checks.

### WP6 — Responsive shell and theme architecture
- Header, navigation (only to routes that exist), main region, footer with copyright notice and a link to `/credits`.
- Theme: light, dark and system, stored as a small LocalStorage preference; respects `prefers-color-scheme` and `prefers-reduced-motion`; no flash of the wrong theme on load.
- **Acceptance:** shell is usable at phone, tablet and desktop widths; theme switching works; reduced motion is respected; keyboard and screen-reader basics pass.

### WP7 — Testing setup
- Vitest (unit, component), Playwright (end-to-end, responsive projects, accessibility checks), visual-regression baseline mechanism.
- **Acceptance:** at least one meaningful test per work package runs in continuous integration; the test commands are documented in `README.md`.

### WP8 — Licence metadata validation and publication controls

This work package implements `CONTENT_ARCHITECTURE.md` section 9.3 and validation rules V-23 to V-28 **before any content exists.**

**8a. Schemas (licensing and provenance subset of `packages/schemas`)**
- `license` object, `thirdPartyMaterial` record, `aiAssistance` and `humanContribution` provenance fields, `rightsVerification`, `publicationApproval`, review-record shape, documentation classification header.
- JSON Schema generated from the Zod definitions.

**8b. Validator (`tools/validate-content`, licensing rules)**

| Rule | Behaviour |
|---|---|
| V-23 | Fails if any entity, asset, visualization spec or test-vector file lacks a complete `license` object; `origin: original` must be `CC-BY-4.0` with holder `Karthikeyan` |
| V-24 | Fails on incomplete third-party records, unknown commercial reuse or redistribution, relabelled licences, or non-allow-listed licences without `approvedBy` |
| V-25 | Fails if a published item has no current human rights review, or the review hash does not match the content hash |
| V-26 | Fails if AI assistance is not declared, or is declared without human contribution, a human author or editor and an approved human review |
| V-27 | Fails if a published item lacks owner publication approval for its current hash |
| V-28 | Fails if a document under `docs/` lacks a valid classification header, or if Internal or Confidential documents are referenced in public output |

**8c. Publication gate in the build**
- A production build **fails** if any item marked `published` fails any rule above.
- Items not marked published are excluded from the production output.
- Development builds may display unpublished items with a visible "not published" marker.
- A missing or unverified licence **always** blocks publication.

**8d. Credits generation**
- Generate `credits.json` from content metadata (including the AI-assistance disclosure, decision P-03); render `/credits` from it.
- With no content, the page states honestly that nothing is published and no third-party material is included. No invented entries.

**8e. Dependency licence check (`check:licenses`)**
- Reads dependency licences from package metadata, compares with the approved list, fails on unknown or non-approved licences, and writes the third-party notices file used by `/credits`.

**8f. Repository checks**
- CI verifies presence and non-emptiness of the seven legal files, the copyright notice text in `LICENSE` and `COPYRIGHT`, and that **public output and public-facing files** make no registered-trademark claim and no claim of exclusive trademark protection for MATHVERSE (decision L-11). Internal policy documents that discuss the topic are not scanned.

**8g. Test fixtures**
- Gate tests need sample records. These are **synthetic test fixtures** under the test directories, each marked `fixture: true`, and are **never** shipped, never counted as content, and never mistaken for educational material. The validator rejects `fixture: true` records outside test directories.

**8h. Contact configuration and gate (V-29, decision L-13)**
- Site configuration record `rightsContact` with state `pending` (default) or `active`, as specified in `docs/legal/RIGHTS_AND_CORRECTIONS_CONTACT.md`.
- `/credits` shows a clear "pending" notice while pending, and the real address plus the report checklist when active. **No address is ever invented, generated or defaulted.**
- A production build with any published item fails unless the state is `active` with a valid address and a recorded confirmation. Builds with no published content, and development builds, are unaffected.

**8i. Dependency inventory (decision L-15)**
- Create and populate `docs/legal/DEPENDENCY_INVENTORY.md` with package name, version, licence, source, shipped or build-only, obligations and verdict for every dependency, generated from the lockfile and reviewed by a person.
- `check:licenses` fails on a missing inventory record, an unknown licence, or a licence not on the approved list; the compatibility rules in the inventory document apply.

**8j. Release-gate report**
- A script `check:release-gates` lists the status of gates FP-01 to FP-10, LG-01, LG-02 and CG-01 using facts from the repository. It **informs**; the build fails only where a gate is automated by a validation rule (V-23 to V-29).

**Acceptance for WP8**
- Each of V-23 to V-28 has at least one failing-case test and one passing-case test.
- A deliberately broken fixture proves the production build fails; a corrected fixture proves it passes.
- `/credits` renders correctly in the empty state.
- `check:licenses` passes on the chosen dependencies and fails when a disallowed licence is simulated.
- V-29 tested: with a published fixture and the contact `pending`, the production build fails; with a valid active configuration it passes; example or placeholder addresses are rejected.
- The dependency inventory exists and every dependency has all required fields.
- `check:release-gates` runs and reports each gate's status.

### WP9 — Continuous integration and static deployment
- CI pipeline order (fail-fast): install with lockfile, lint, typecheck, validate legal files and docs classification, validate content, unit tests, `check:licenses`, build, `check:size`, end-to-end and accessibility tests against the built output.
- Static deployment pipeline to the chosen host (after H-01), with HTTPS, SPA fallback, and the target security headers from `SYSTEM_ARCHITECTURE.md` section 17 and `docs/quality/SECURITY_AND_PRIVACY.md` section 8; CI builds from tagged commits with least-privilege deploy credentials and protected branches.
- **Acceptance:** a push to the main branch builds and deploys a site whose `/` and `/credits` routes work; a failing check prevents deployment; rollback by redeploying an earlier build is documented and tested once.

### WP10 — Documentation
- `README.md` at the root: what the project is, how to run, scripts, structure, licensing summary (pointing to `COPYRIGHT`).
- Update `docs/DECISIONS.md` for every choice made (versions, state library, host, package manager, prerender evaluation A-12).
- Create `DEPENDENCY_REVIEW.md` (selection rationale) and populate `docs/legal/DEPENDENCY_INVENTORY.md` (section 4, WP8).
- **Acceptance:** a person new to the repository can run the project from the README alone.

## 6. Parallelism and order

```
WP1 ─▶ WP2 ─┬─▶ WP3 ─▶ WP5 ─▶ WP6 ──────────┐
            ├─▶ WP4 ──────────────────────────┤
            ├─▶ WP7 ──────────────────────────┼─▶ WP9 ─▶ WP10
            └─▶ WP8 (schemas, validator, gate)┘
```

- WP3, WP4, WP7 and WP8 can proceed in parallel after WP2.
- WP8 is **on the critical path for Phase 2**: no content work starts until the gate exists.
- WP9 needs the host decision for the deployment step; the CI steps can be built earlier.

## 7. Phase 1 completion checklist

**Foundation**
- [ ] Dependency review complete; versions verified compatible; each licence recorded.
- [ ] `lint`, `tsc --noEmit`, unit tests and `build` pass from a clean checkout.
- [ ] Strict TypeScript, no `any` escape hatches without a documented reason.

**Application**
- [ ] `/`, `/credits`, `/privacy`, `/accessibility` and not-found routes work, including direct deep links, and make no claim that is not currently true.
- [ ] Responsive shell verified at phone, tablet and desktop widths.
- [ ] Light, dark and system themes work; no wrong-theme flash; reduced motion respected.
- [ ] Keyboard navigation and skip link work; automated accessibility checks pass.
- [ ] Token contrast tests pass for both themes.

**Licensing and publication controls**
- [ ] Seven legal files present and verified in CI.
- [ ] Licence, provenance and classification schemas implemented.
- [ ] V-23 to V-28 each tested with failing and passing cases.
- [ ] Production build fails on a deliberately non-compliant published fixture.
- [ ] Synthetic fixtures cannot appear in production output.
- [ ] `/credits` generated from metadata and correct in the empty state.
- [ ] `check:licenses` passes; third-party notices generated.
- [ ] Public output and public-facing files make no registered-trademark or exclusive-protection claim.
- [ ] V-29 contact gate tested; contact state is `pending` and no address is shown.
- [ ] Dependency inventory complete (package, version, licence, source, obligations) and verified compatible with MIT and the distribution plan.
- [ ] `check:release-gates` reports the status of FP, LG and CG gates.

**Pipeline**
- [ ] CI runs all steps in the specified order and blocks on failure.
- [ ] Static deployment works over HTTPS with SPA fallback and the target headers.
- [ ] Production headers per `docs/quality/SECURITY_AND_PRIVACY.md` section 8 verified on the deployed site by an automated test, including the content security policy validated with the chosen libraries.
- [ ] Network guard and storage guard run in the browser tests.
- [ ] Rollback procedure documented and tested once.

**Documentation**
- [ ] README complete; `DECISIONS.md` updated; Phase 1 completion note written.

## 8. Risks

| Risk | Mitigation |
|---|---|
| Incompatible dependency versions | Dependency selection protocol; compatibility check before coding |
| Licence gate becomes an obstacle and is bypassed | Keep rules automated and clear; no bypass flag in production builds |
| Test fixtures mistaken for content | `fixture: true` marker; validator rejects fixtures outside test directories |
| Over-engineering the shell | Only primitives and routes that exist; defer everything else |
| Host decision delays deployment | Deployment step is last; CI work proceeds first |
| Copyright and AI-assisted material questions unresolved | Tracked as LO-03 and L-12; records captured by schema from the start; does not block Phase 1 |
| Deferred legal tasks mistaken for blockers, or forgotten | Register with milestones and gates (`LEGAL_OPERATIONAL_RISK_REGISTER.md`); gates apply at publication, launch and external contribution, not at development |

## 9. Execution method

Phase 1 is carried out **one small step at a time**. Each step gives: the exact terminal and folder (Windows 11, PowerShell, Visual Studio Code), the full command, what it does, and what success looks like. The next step begins only after the owner confirms the result. After every meaningful change, `lint`, `tsc --noEmit` and `build` are run and reported. No functionality is claimed that has not been run, and no content is invented.

## 10. Definition of done

Phase 1 is complete when every box in section 7 is checked, the results are recorded in a short Phase 1 completion note, and the owner approves moving to Phase 2 (content infrastructure).

## 11. Deferred legal and operational tasks: Phase 1 proceeds without waiting

Decisions L-10 to L-17 make these **tracked tasks, not blockers**. Phase 1 does not wait for any of them.

| Task | Effect on Phase 1 | Milestone or gate |
|---|---|---|
| Contributor agreement (LO-01) | None. No external contributions are accepted | CG-01 |
| Trademark (LO-02) | None. Name and proposed logo usable; no registration claims | LG-01 |
| Legal advice on AI-assisted copyright (LO-03) | None. Provenance schema and V-26 are built in Phase 1 | LG-02 |
| Monitored contact address (LO-04) | Phase 1 builds the `pending` state and the V-29 gate. The owner supplies the address before first public content release | FP-01 |
| Public vs internal documentation (LO-05) | Classification check V-28 built in Phase 1 | FP-08 |
| Dependency licences (LO-06) | **Is** Phase 1 work: WP8 (8i) | FP-06 |
| Privacy notice and host data practices (LO-07) | Phase 1 builds `/privacy` with accurate current statements; host-specific wording follows the host decision (H-01) | FP-11 |

Priorities during Phase 1 remain reliable software development, accessibility, privacy and correctness of the foundation.
