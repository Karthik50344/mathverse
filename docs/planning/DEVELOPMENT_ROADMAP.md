# MATHVERSE — Development Roadmap

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0 deliverable
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval). Re-checked in the Phase 0 completion review.
**Related:** `PRODUCT_REQUIREMENTS.md`, `PHASE_1_SPECIFICATION.md`, `LEGAL_OPERATIONAL_RISK_REGISTER.md`

The roadmap is organized by **milestones and acceptance criteria, not calendar dates or durations.** No dates are promised because none have been estimated.

---

## 1. Ground rules

1. **Priority order:** mathematical accuracy, content quality, animation quality, interactive experimentation, visual experience, navigation, performance and accessibility. Privacy and reliable engineering apply throughout.
2. **Legal and operational tasks are tracked, not blocking.** They attach to specific milestones and release gates (section 4). Development continues around them.
3. **One complete experience before breadth.** Derivatives is the benchmark.
4. **A phase is finished only when its completion definition is met and recorded.**
5. **Nothing is published** until the first-publication gates (section 4.1) are met.

## 2. Phase overview

| Phase | Name | Outcome |
|---|---|---|
| 0 | Planning and foundation | Complete, reviewed specifications |
| 1 | Technical foundation | Empty, tested, deployable application; licence and publication controls working |
| 2 | Content infrastructure | Schemas, validation, build pipeline, math core, test vectors |
| 3 | Animation engine | Specification-driven visualization engine with SVG and Canvas renderers |
| 4 | First complete experience | Derivatives, fully verified |
| 5 | Core modules | Discover, Explore, Concept Explorer, Visual Lab, Search, My Universe, offline |
| 6 | Content expansion | Toward 60–100 reviewed concepts |
| 7 | Advanced mathematical experiences | 3D, complex functions, topology, fractals at depth |
| 8 | Production readiness | Performance, accessibility audit, launch gates |

## 3. Phases

### Phase 0 — Planning and foundation
- **Objectives:** eliminate ambiguity; define product, architecture, content, animation, design, quality and legal foundations.
- **Tasks:** repository assessment, requirements, UX, psychological design, architecture, structure, content model and guidelines, licensing, decisions, legal register, Phase 1 specification; **all written (including the risk register, `docs/README.md` and the completion report); approved by the owner on 2026-12-22.**
- **Dependencies:** none.
- **Deliverables:** the document set in the Phase 0 prompt, section 24, plus legal documents under `docs/legal/`.
- **Risks:** inconsistency between documents; scope creep.
- **Acceptance criteria:** all required documents exist; cross-document review finds no contradiction with the master prompt; Phase 0 completion report written.
- **Completion definition:** the owner approves the Phase 0 deliverables. **Met on 2026-12-22.**
- **Parallel:** quality documents, design documents and animation documents can be written independently once architecture is fixed.

### Phase 1 — Technical foundation
- **Objectives:** build the foundation and the licence and publication controls before any content exists. Details: `PHASE_1_SPECIFICATION.md`.
- **Tasks:** WP1 to WP10 (repository and legal files; toolchain; tokens; routing; primitives; shell and themes; test setup; licence validation and publication gate; CI and deployment; documentation); dependency inventory; contact configuration (pending state) and gate.
- **Dependencies:** Phase 0 approved. **Does not depend on** the deferred legal tasks.
- **Deliverables:** working skeleton; schemas (licence and provenance subset); validator; gate; credits generation; dependency inventory; CI; deployed shell.
- **Risks:** incompatible dependency versions; gate bypassed or over-engineered; host decision delay.
- **Acceptance criteria:** the Phase 1 completion checklist (`PHASE_1_SPECIFICATION.md` section 7).
- **Completion definition:** all boxes checked and recorded; owner approves Phase 2.
- **Parallel:** WP3, WP4, WP7 and WP8 after WP2.

### Phase 2 — Content infrastructure
- **Objectives:** a validated, platform-independent content pipeline and a trustworthy mathematics core.
- **Tasks:** full schemas and generated JSON Schema; complete validation rules (V-01 to V-29); content build (chunks, index, manifest, redirects); search index build; `math-core` basics (constrained parser, exact and approximate result types, first algorithms); `test-vectors` infrastructure and shared test runner; completeness profiles; notation register; review-record tooling bound to content hashes.
- **Dependencies:** Phase 1 complete (especially the publication gate).
- **Deliverables:** schemas, validators, build tools, `math-core`, test vectors, synthetic test fixtures (marked and never shipped).
- **Risks:** over-complex schemas; parser safety; precision handling.
- **Acceptance criteria:** invalid content fails the build for every rule; parser rejects unsafe input; test vectors pass in Node; exact and approximate results are distinguished.
- **Completion definition:** a sample validated build runs end to end using fixtures only.
- **Parallel:** `math-core` and content tooling.

### Phase 3 — Animation engine
- **Objectives:** a reusable, specification-driven visualization engine.
- **Tasks:** specification format and schema; controller (time, parameters, playback); SVG and Canvas renderers; parameter controls; timeline and stepping; reduced-motion alternatives; text and data-table alternatives; Web Worker integration; verification harness comparing visuals to computed values; performance tests; Three.js strategy designed and prototyped only if needed.
- **Dependencies:** Phase 2 (spec schema, `math-core`).
- **Deliverables:** engine, renderers, controls, test harness, documentation.
- **Risks:** rendering inconsistency; main-thread blocking; accessibility gaps.
- **Acceptance criteria:** every engine feature has automated tests; visuals match computed numbers within stated tolerances; reduced-motion and keyboard operation verified.
- **Completion definition:** a verification-only test visualization passes all checks (not published content).
- **Parallel:** SVG and Canvas renderers; controls and accessibility work.

### Phase 4 — First complete experience (derivatives)
- **Objectives:** one exceptional, fully verified concept experience. Benchmark: f(x) = x² gives f′(x) = 2x, f′(3) = 6, tangent y = 6x − 9, with the visualization agreeing exactly.
- **Tasks:** research and write the concept at its required depths (`CONTENT_GUIDELINES.md`); worked examples with test vectors; derivation and proof material; interactive experiment (secant to tangent); applications with sources; misconceptions; references; verification and review records; rights review.
- **Dependencies:** Phases 2 and 3.
- **Deliverables:** the derivative concept, its visualizations and its verification evidence.
- **Risks:** mathematical or pedagogical error; scope growth.
- **Acceptance criteria:** all concept completeness requirements met; mathematical, editorial and animation reviews recorded; accessibility checks pass.
- **Completion definition:** the concept passes every publication check. It is **publicly released only when the first-publication gates are met** (section 4.1).
- **Parallel:** content writing and visualization development.

### Phase 5 — Core modules
- **Objectives:** the working product modules.
- **Tasks:** Discover, Explore Mathematics, Concept Explorer, Visual Lab, Search (local index), My Universe (local data, export, import, delete), offline support (service worker, cache versioning), depth selector, themes finalized.
- **Dependencies:** Phase 4.
- **Deliverables:** the modules at a working level, offline-capable.
- **Risks:** generic page layouts; offline cache bugs; bundle growth.
- **Acceptance criteria:** per-module criteria in `MODULE_SPECIFICATIONS.md`; offline tests pass; budgets met.
- **Completion definition:** a visitor can discover, explore, experiment, search and save locally, with and without a connection.
- **Parallel:** modules after the shared components are stable.

### Phase 6 — Content expansion
- **Objectives:** grow the reviewed concept set toward 60–100, according to `INITIAL_CONTENT_ROADMAP.md`.
- **Tasks:** concept production through the full pipeline; notation register upkeep; connections and applications; real-world and proofs modules fed by content.
- **Dependencies:** Phase 5 recommended; can start earlier for concepts not needing new modules.
- **Deliverables:** reviewed concepts and their evidence.
- **Risks:** quality dilution; reviewer bottleneck; third-party licensing complexity.
- **Acceptance criteria:** each concept meets the publication checklist; quality takes priority over count.
- **Completion definition:** the agreed concept set is published, and any shortfall against the 60–100 target is documented honestly.
- **Parallel:** many concepts in parallel, limited by review capacity.

### Phase 7 — Advanced mathematical experiences
- **Objectives:** 3D and advanced experiences.
- **Tasks:** Three.js renderer, surfaces, parametric curves, vector fields, complex functions, topology, fractals and chaos, Patterns and Fractals module.
- **Dependencies:** Phase 3 engine; Phase 6 as needed.
- **Deliverables:** advanced experiences with verification.
- **Risks:** mobile 3D performance; accessibility of 3D; numerical precision.
- **Acceptance criteria:** performance on representative mobile devices; lazy loading; alternatives for non-visual access.
- **Completion definition:** advanced experiences pass animation verification and performance budgets.
- **Parallel:** independent experiences.

### Phase 8 — Production readiness
- **Objectives:** a reliable, accessible, performant, legally clean launch.
- **Tasks:** full accessibility audit; performance tuning; cross-browser and device testing; offline hardening; security review; dependency and licence re-review; documentation; launch-gate work.
- **Dependencies:** previous phases.
- **Deliverables:** release candidate, audit reports, launch checklist.
- **Risks:** late discovery of accessibility or performance problems; unresolved legal items.
- **Acceptance criteria:** budgets and accessibility targets met; all launch gates (section 4.2) met.
- **Completion definition:** the owner approves the launch.
- **Parallel:** audits and performance work.

## 4. Release gates

Gates are mandatory conditions on **publishing**, **launching** and **accepting contributions**. They do not block development. Evidence and status are tracked in `LEGAL_OPERATIONAL_RISK_REGISTER.md`.

### 4.1 First-publication gates (before any content is publicly released)

FP-01 monitored rights, corrections and takedown contact active; FP-02 Credits page accurate; FP-03 human rights review for every item; FP-04 AI-assisted content human-verified and provenance complete; FP-05 mathematical, editorial, animation, accessibility and technical checks passed; FP-06 dependency inventory complete and licences verified; FP-07 legal files correct; FP-08 documentation classification valid; FP-09 no registered-trademark or exclusive-protection claim; FP-10 owner approval recorded; FP-11 accurate privacy notice published and the host's data practices reviewed.

### 4.2 Launch gates (before significant public or commercial launch)

LG-01 trademark position revisited and recorded; LG-02 qualified legal advice obtained on AI-assisted copyright ownership before relying on it commercially.

### 4.3 Contribution gate

CG-01 contributor agreement prepared before accepting any external contribution for publication.

## 5. Legal and operational milestones

| Milestone | Meaning | Phase | Related item |
|---|---|---|---|
| M1.1 | Repository bootstrapped; legal files committed | 1 | WP1 |
| M1.2 | Dependencies selected; dependency inventory created and reviewed | 1 | LO-06 |
| M1.3 | Shell, routes, themes working | 1 | WP3–WP6 |
| M1.4 | Test setup running in CI | 1 | WP7 |
| M1.5 | Licence metadata validation, publication gate, classification check, dependency licence check, contact configuration (pending state) | 1 | WP8; LO-03, LO-04, LO-05, LO-06 |
| M1.6 | CI and static deployment working | 1 | WP9 |
| M1.7 | Phase 1 completion recorded | 1 | WP10 |
| M-FIRSTPUB | First public content release: **all FP gates met**, including FP-01 (real monitored contact supplied by the owner) | Earliest at Phase 4; otherwise at Phase 5 | LO-04 |
| M-CONTRIB | First external contribution accepted: **CG-01 met** | Not scheduled | LO-01 |
| M-LAUNCH | Significant public or commercial launch: **FP and LG gates met** | Phase 8 | LO-02, LO-03 |

M-FIRSTPUB is triggered by the **decision to publish**, not by a phase ending. Completing Phase 4 does not require publishing.

## 6. Critical path

```
Phase 0 ─▶ Phase 1 (incl. publication gate) ─▶ Phase 2 ─▶ Phase 3 ─▶ Phase 4 ─▶ Phase 5 ─▶ Phase 6 ─▶ Phase 8
                                                                              └────────▶ Phase 7 ─────────┘
```

Phase 6 and Phase 7 overlap where concepts do not need new infrastructure.

## 7. Parallel work summary

| Window | Tasks that can run together |
|---|---|
| Phase 0 | Quality, design and animation documents |
| Phase 1 | WP3, WP4, WP7, WP8 |
| Phase 2 | `math-core`; content tooling; test vectors |
| Phase 3 | SVG renderer; Canvas renderer; controls and accessibility |
| Phase 4 | Writing and visualization development |
| Phase 5 | Modules once shared components are stable |
| Phase 6 | Concepts, limited by review capacity |
| Any time | Owner-side legal tasks: contact address, contributor agreement, trademark review, legal advice |
