# MATHVERSE — Project Structure

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Related:** `SYSTEM_ARCHITECTURE.md`, `CONTENT_ARCHITECTURE.md`

---

## 1. Goals

- Separate **content**, **mathematics**, **schemas**, **tools**, **tests**, **documentation** and the **web app**, so that a future Flutter app can reuse everything except the web UI.
- Stay practical for a small team (or one person) with no unnecessary abstraction.
- Create directories **only when they have a current purpose**. Phase 1 creates only the entries marked *Phase 1*.

## 2. Repository layout

A single Git repository using workspaces (monorepo). The package manager is pnpm unless Phase 1 verification finds a reason to change (see Open points).

```
mathverse/
├── apps/
│   ├── web/                      Phase 1   React web application
│   └── flutter/                  Later     Reserved; NOT created until Flutter work starts
├── packages/
│   ├── schemas/                  Phase 1/2   Content and spec schemas (Phase 1: licence and provenance subset) (single source of truth for shapes)
│   ├── math-core/                Phase 2   Framework-free mathematical computation
│   ├── design-tokens/            Phase 1   Design tokens as data (generates CSS variables; later Dart constants)
│   └── test-vectors/             Phase 2   Language-neutral mathematical test cases (JSON)
├── content/                      Phase 2   All mathematical content (data only; layout in CONTENT_ARCHITECTURE.md §12)
│   ├── domains/  subjects/  concepts/  definitions/  axioms/  results/
│   ├── proofs/  derivations/  examples/  applications/
│   ├── visualizations/           Visualization specifications (data, not code)
│   ├── relationships/  references/  assets/
├── tools/                        Phase 1/2   Build-time scripts (Phase 1: licence validation, publication gate)
│   ├── validate-content/
│   ├── build-content/
│   ├── build-search-index/
│   └── check-vectors/
├── e2e/                          Phase 1   Playwright end-to-end, accessibility, visual tests
├── docs/                         Phase 0   Planning and reference documentation (Internal by default); docs/legal/ holds licensing policy
├── .github/workflows/            Phase 1   Continuous integration and deployment
├── package.json                  Phase 1   Workspace root
├── pnpm-workspace.yaml           Phase 1
├── tsconfig.base.json            Phase 1   Shared strict TypeScript settings
├── LICENSE                       Phase 1   MIT licence, original website source code
├── LICENSE-CONTENT               Phase 1   CC BY 4.0 notice, original educational content
├── COPYRIGHT                     Phase 1   Ownership notice, licence map, brand reservation
├── CREDITS.md                    Phase 1   Third-party attributions (no invented entries)
├── CONTRIBUTING.md               Phase 1   Contributor ownership and licensing requirements
├── .editorconfig, .gitignore, .nvmrc   Phase 1
└── README.md                     Phase 1
```

## 3. Responsibility of each directory

### `apps/web`
The React web application. Contains UI, routing, feature modules, the visualization **renderers** (SVG, Canvas, Three.js), persistence, service worker configuration and design tokens.
- **May depend on:** `schemas`, `math-core`, generated content output.
- **Must not contain:** mathematical content, schema definitions, or core algorithms.

Suggested internal layout (created progressively, not all at once):

```
apps/web/src/
├── app/           App entry, providers, router
├── routes/        One folder per route family (the ten modules)
├── components/    primitives/ and patterns/
├── features/      Module-specific logic (lab, concept, search, my-universe …)
├── viz/           Visualization controller and renderers (svg/, canvas/, three/)
├── content-client/  Loading and resolving built content
├── persistence/   IndexedDB repository and preferences
├── workers/       Web Worker entry points
├── styles/        Tailwind entry and design-token CSS
└── test/          Test utilities
```

### `apps/flutter` (reserved)
Future Flutter mobile and desktop apps. **Not created** in Phases 0–1. It will consume `content` build output, formula strings, visualization specs and `test-vectors`. Reserved so nothing in other packages assumes the web is the only client.

### `packages/schemas`
Zod schemas for every content entity and for visualization specs, plus generated JSON Schema files for non-TypeScript consumers (including Dart tooling).
- Single source of truth for data shapes.
- No UI, no runtime dependencies beyond the schema library.

### `packages/math-core`
Pure TypeScript mathematics: constrained expression parsing, exact/approximate result types, algorithms (difference quotients, root finding, numerical integration, iteration schemes, etc.), and Worker-safe computation functions.
- **Must not import:** React, the DOM, or anything browser-only (so it runs in Node tests and Workers).
- Each algorithm is documented (inputs, outputs, error behaviour) so it can be reimplemented in Dart.

### `packages/test-vectors`
JSON files of mathematical test cases: input, expected output, whether the expectation is exact or approximate (with tolerance), and the source of the expected value. Consumed by `math-core` tests now and by Flutter tests later.
- Data only. No code.

### `packages/design-tokens`
Design tokens (colour, typography, spacing, radius, elevation, motion, breakpoints, focus, visualization roles) stored as platform-independent data in the W3C Design Tokens Community Group style, and **generated** into CSS custom properties for the web app. A small package because the master specification requires future Flutter parity; a single data source lets Dart constants be generated later. MIT-licensed. Specification: `docs/design/DESIGN_SYSTEM.md` section 13.

### `content`
The authoritative mathematical knowledge base. Data only: JSON and Markdown.
- No React imports, no application code.
- Every entity has a canonical ID and a status.
- Visualization **specifications** live here (separate from the renderers in `apps/web`).
- Structure per entity type is defined in `CONTENT_ARCHITECTURE.md`.
- Licensed separately from code: original content is CC BY 4.0 (root `LICENSE-CONTENT`); code is MIT (root `LICENSE`). Third-party assets keep their own licences, recorded in their metadata and in `CREDITS.md`. Every content file and asset carries its own licence metadata (`CONTENT_ARCHITECTURE.md` section 9.3).

### `tools`
Scripts run at development and build time. They are not shipped to visitors.
- `validate-content`: schema validation, unique IDs, relationship target existence, status rules, reference presence, orphan detection.
- `build-content`: generate per-concept chunks, global index, manifest with content hashes.
- `build-search-index`: generate the FlexSearch index.
- `check-vectors`: verify test vectors are well-formed and referenced.

### `e2e`
Playwright projects: user journeys, responsive layouts, offline behaviour, accessibility checks and visual regression. Runs against the built site.

### `docs`
Planning and reference documentation (the Phase 0 deliverables), decision records and, later, per-algorithm documentation.

### `.github/workflows`
Continuous integration (lint, type-check, validate, test, build, size budgets, e2e) and deployment to the chosen static host. (If the repository is hosted elsewhere, an equivalent pipeline replaces this.)

## 4. Dependency rules

Allowed import direction (arrows mean "may import"):

```
apps/web ──▶ math-core ──▶ (nothing project-internal)
    │
    ├──────▶ schemas ◀── tools
    │
    └──────▶ built content output (generated, not source imports)

content ──(validated by)──▶ schemas
test-vectors ──(consumed by)──▶ math-core tests, future Flutter tests
```

Hard rules, enforced by lint configuration or a dependency-check tool:
1. `math-core` and `schemas` never import from `apps/*`.
2. `content` and `test-vectors` contain no executable code.
3. `apps/web` reads content only through generated build output, not by importing source files directly.
4. Nothing outside `apps/web` imports React or DOM APIs.

## 5. Naming conventions

| Item | Convention | Example |
|---|---|---|
| Canonical IDs | `<type>.<name>`, lowercase, domain-free, stable, never reused | `concept.derivative` |
| Slugs | Lowercase kebab-case, human-readable, may change (with redirect) | `derivative` |
| Content files | Named by the stable ID name part. Concepts get a folder: `concepts/<name>/concept.json` plus `depth.<level>.md` | `concepts/derivative/concept.json`, `concepts/derivative/depth.intuitive.md` |
| TypeScript files | `kebab-case.ts`; React components `PascalCase.tsx` | `difference-quotient.ts`, `DepthSelector.tsx` |
| Tests | Next to source as `*.test.ts` or in `e2e/` | `difference-quotient.test.ts` |
| Design tokens | `--mv-<category>-<name>` | `--mv-color-surface` |

The ID grammar is defined in `CONTENT_ARCHITECTURE.md` section 3. IDs deliberately do not contain the domain, because one concept may belong to several domains.

## 6. Configuration files at the root

| File | Purpose |
|---|---|
| `package.json` / workspace file | Declares workspaces and shared scripts |
| `tsconfig.base.json` | Strict TypeScript settings shared by packages |
| ESLint and formatter config | Consistent code style and rule enforcement, including dependency-direction rules |
| `.nvmrc` | Pins the Node.js version |
| `.editorconfig` | Editor consistency |
| Lockfile | Reproducible installs (committed) |

## 7. Scripts (conventions, defined in Phase 1)

A small, consistent set of root scripts, for example: `dev`, `build`, `preview`, `lint`, `typecheck`, `test`, `test:e2e`, `validate:content`, `check:size`. Each does one thing; `build` composes the pipeline in `SYSTEM_ARCHITECTURE.md` section 16.

## 8. What is intentionally not created yet

| Not created | Reason |
|---|---|
| `apps/flutter` | Flutter is a later phase |
| A shared UI-component package | Only one client exists; premature abstraction |
| A separate `viz-engine` package | Renderers are web-specific; the *spec* is what is shared. Extract only if a second web consumer appears |
| A backend or `api/` folder | Out of scope by requirement |
| Per-module packages | One web app is enough for a small team |

## 9. Growth path

- **Second client (Flutter):** add `apps/flutter`; it reads `content` output and `test-vectors`.
- **Large content growth:** `content` may be split into a separate repository referenced as a Git submodule or package, **only if** content and code release cycles diverge. Not planned now.
- **Heavy computation reuse:** if `math-core` grows large, split into focused packages (for example, `math-core-algebra`) only when build or test times justify it.

## 10. Open points

- Package manager: pnpm is recommended for workspace efficiency and strict dependency resolution; to be confirmed against the owner's environment and verified in Phase 1.
- Whether the owner prefers content in the same repository (recommended) or separately.
- Repository hosting platform and CI provider.
