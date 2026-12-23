# MATHVERSE — Testing Strategy

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval). Choices were made on the owner's delegation and are recorded in `docs/DECISIONS.md` (TS-01 to TS-06).
**Related:** `MATHEMATICAL_VERIFICATION.md`, `ANIMATION_ARCHITECTURE.md` (section 20), `PERFORMANCE_AND_ACCESSIBILITY.md`, `SECURITY_AND_PRIVACY.md`, `PHASE_1_SPECIFICATION.md`

> Tool names below are **candidates**. A tool is adopted only after Phase 1 or Phase 2 selection with compatibility, maintenance and licence review (`DEPENDENCY_INVENTORY.md`). The stack's approved test tools are Vitest and Playwright; everything else is proposed.

---

## 1. Principles

1. **Mathematical correctness is tested first and most.** Most test effort is in `math-core`, vectors and visualization data, not in pixels.
2. **Tests are independent of the thing they test.** Expected values come from independent oracles (`MATHEMATICAL_VERIFICATION.md` section 3), never from the implementation.
3. **Exact and approximate behaviour are tested separately.**
4. **Tests run on the built product,** not only on source, for browser, offline, accessibility and security checks.
5. **Deterministic by default.** Fixed seeds, fixed time, fixed viewport, no network.
6. **A failing test is a stop sign.** Failures block merging; skipped tests are tracked and never silently ignored.
7. **Tests prove the tests work.** Mutation meta-tests show the suites can fail.
8. **No fake coverage.** Coverage numbers are a signal for gaps, not a goal.

## 2. Test layers

| Layer | Purpose | Tool (candidate) | Runs on |
|---|---|---|---|
| **Unit** | Pure functions, utilities, stores, state machines | Vitest | Source |
| **Mathematical** | `math-core` operations, algorithms, parser, exact and approximate behaviour | Vitest + shared vectors | Source |
| **Property-based** | Identities and invariants over generated inputs | A property-testing library selected in Phase 2 | Source |
| **Content validation** | Every content file and every validation rule V-01 to V-29 | Project validator | Source and built output |
| **Visualization** | Specs, model output, scenes, controller, renderers | Vitest; Playwright for renderers | Source and built output |
| **Component** | UI primitives and patterns in a DOM test environment | Vitest | Source |
| **Integration** | Loader, router, persistence, search, credits, publication gate | Vitest and Playwright | Built output |
| **Browser end-to-end** | User journeys in real browsers | Playwright (Chromium, Firefox, WebKit) | Built output |
| **Responsive** | Layout at defined widths, zoom, orientation, touch | Playwright | Built output |
| **Accessibility** | Automated rules, keyboard journeys, reduced motion, contrast | Playwright with an accessibility rules engine; manual passes | Built output |
| **Visual regression** | Layout and styling stability | Playwright screenshots | Built output |
| **Offline** | Caching, versioning, offline use | Playwright (network off) | Built output |
| **Performance** | Budgets, lab audits, interaction traces | Size-budget tool; lab audit tool; traces | Built output |
| **Security and privacy** | Parser fuzzing, header checks, no external requests, storage contents | Vitest; Playwright | Source and built output |
| **Licensing and legal checks** | Legal files, licence metadata, publication gate, dependency licences, classification, brand-claim scan | Project tools | Repository and built output |

## 3. Unit tests

- Pure functions and state machines (controller transitions, parameter validation, URL encoding and decoding, persistence repository logic).
- Table-driven tests with explicit cases.
- Named by behaviour ("rejects a zero step for a nonzero-constrained parameter").
- Fast: the whole unit suite should run in a short, interactive time (a budget set at Phase 1).

## 4. Mathematical tests

### 4.1 Vectors

All numerical and symbolic behaviour is checked with the shared **test vectors** (`packages/test-vectors`, format in `MATHEMATICAL_VERIFICATION.md` section 4). The runner loads vectors, executes the named operation and compares by kind:

| Expected kind | Comparison |
|---|---|
| `exact` | Equality of exact values (integers, rationals, named constants, symbolic forms) |
| `approximate` | Within the stated tolerance (`max(absTol, relTol × |expected|)`) |
| `error` | The documented typed error is thrown, never a number |
| `undefined` | The operation reports "undefined" with a reason, never `NaN` or a huge number |

### 4.2 Coverage rules (mathematical coverage)

1. Every public `math-core` operation has at least one **normal**, one **boundary** and one **invalid** vector, plus exact and approximate cases where both apply. This is enforced by a checker; an operation without vectors fails the build.
2. Every worked example has a vector for its final result and key intermediates.
3. Every formula used in computation or plotting has vectors.
4. Every defect adds a regression vector.
5. Vector files are validated against their schema and must carry an `oracle`; the oracle kind `llm` or an implementation self-reference is rejected.

### 4.3 Property-based tests

Examples of properties: an inverse matrix times its matrix is the identity (exact rationals); gcd divides both inputs and the result is invariant under swapping them; a root substituted back gives zero (exact) or near zero (within a justified tolerance); sorting does not change the multiset; parsing and printing an expression round-trips; interval arithmetic bounds contain the exact value. Failing cases are shrunk and added as vectors.

### 4.4 Parser tests

The constrained expression parser (`SECURITY_AND_PRIVACY.md` section 5) has its own suite:
- Grammar acceptance and rejection tables.
- Precedence and associativity.
- Exact versus approximate evaluation of the same expression.
- **Fuzzing and hostile inputs**: very long input, deep nesting, huge exponents, huge integers, forbidden identifiers, unusual Unicode, and prototype-pollution-style names. Expected result: a safe, typed rejection within the documented limits; never evaluation as code.

### 4.5 Mutation meta-tests

On a schedule and before each release candidate, a tool or script deliberately mutates `math-core` (for example, flips an operator, changes a boundary, drops a sign) and confirms that **vectors fail**. Surviving mutants indicate missing vectors and are triaged.

### 4.6 Cross-implementation

The same vectors and golden scenes are the acceptance suite for the future Flutter implementation (`ANIMATION_ARCHITECTURE.md` section 22). The vector runner format is documented so a Dart runner can be written without reading TypeScript.

## 5. Content validation tests

- Every validation rule V-01 to V-29 has at least one **failing** fixture (the validator must reject it with the right message) and one **passing** fixture.
- Phase 1 covers the licensing and provenance rules (V-23 to V-29); Phase 2 covers the rest.
- Fixtures are **synthetic test data** marked `fixture: true`, stored only under test directories, never shipped and never counted as content. The validator rejects fixture records outside test directories (`PHASE_1_SPECIFICATION.md` WP8g).
- Build-level tests: a deliberately non-compliant published fixture makes the production build **fail**; the corrected fixture makes it pass.
- Completeness-profile tests: a concept missing a required section, without an explicit `notApplicable` reason, fails.

## 6. Visualization tests

| Test | What it checks |
|---|---|
| Spec validation | Schema and semantic rules (defaults inside limits, references resolve, constraints satisfiable, reduced-motion mode present) |
| Model | `math-core` model output against vectors at the spec's `expected` points |
| Scene assertions | Statements about the computed `SceneData`, such as "the tangent line passes through P" or "the displayed secant slope equals the model value" |
| Golden scenes | Serialized `SceneData` for stated parameters compared with approved files; changes need review |
| Live values | Displayed numbers equal model values; exact versus approximate marking correct |
| Controller | State machine transitions, seek, speed, reset, stale-result discarding, cancellation |
| Renderer smoke | Each renderer draws a known scene without error and exposes the expected elements |
| Cross-renderer | The same scene drawn by two renderers has equivalent projected coordinates |
| Reduced motion | With the setting on, sequences are stepwise, static frames match the spec, nothing autoplays |
| Keyboard | Every control and handle operable; documented key map works |
| Disposal | Repeated mount and dispose leaves no leaked elements, listeners, workers or GPU resources |
| Failure fallback | A forced renderer, worker or WebGL failure shows the text alternative and data table |

Pixel comparison is never used as evidence of mathematical correctness.

## 7. Integration tests

- Content loader with a fixture build: concept chunk loading, redirects (renamed slugs), hidden unpublished links (V-18).
- Router: deep links, unknown paths, state in the URL (depth, parameters, steps) round-tripping.
- Depth switching preserves position and parameters.
- Persistence: favourites, notes, saved experiments; schema migration; **export, delete all, import restores identical data**; malformed or oversized imports rejected without partial application; storage unavailable handled.
- Search: index built from a fixture set; names, alternative names and notation synonyms are found; no network request after the index is cached; ranking is by relevance and editor weights.
- Credits generation: empty state; fixture with third-party items; generated attribution text matches metadata.
- Publication gate: see section 5.
- Rights contact gate (V-29): pending state fails a build with published fixtures; active valid state passes; placeholder or example addresses are rejected.

## 8. Browser end-to-end tests

- Run in **Chromium, Firefox and WebKit** against the production build served by a static server that applies the production headers (`SECURITY_AND_PRIVACY.md` section 8).
- Journeys from `USER_EXPERIENCE.md`: first visit, concept exploration, Visual Lab, proof reading (when built), search, saved experiment.
- A **network guard** fails any test that causes a request to another origin (privacy and content-security check).
- A **storage guard** checks that only the documented keys and databases are written (`SECURITY_AND_PRIVACY.md` section 4).
- Tests use accessible locators (roles and labels), which doubles as a check on accessible names.

## 9. Responsive tests

| Dimension | Values |
|---|---|
| Widths (CSS px) | 320, 375, 768, 1024, 1280, 1536 |
| Orientation | Portrait and landscape for phone and tablet sizes |
| Zoom | 200% (and 400% text zoom where supported) |
| Touch | Touch emulation for gestures, scroll protection and handle dragging |
| Text spacing | Overrides applied to check for clipping |
| Reflow | No horizontal page scroll at 320 px except inside formulas and tables |

Real-device checks on the reference profiles (`PERFORMANCE_AND_ACCESSIBILITY.md` section 3.2) complement emulation, because emulation does not reproduce real performance.

## 10. Accessibility tests

Per `PERFORMANCE_AND_ACCESSIBILITY.md` section 4.7: automated rules on every key page and component state; contrast token tests; keyboard-only scripted journeys; reduced-motion; forced-colours and colour-vision checks; manual screen-reader passes (NVDA, VoiceOver, TalkBack) before each release candidate; a checklist audit. Automation alone never establishes conformance.

## 11. Visual regression tests

- Playwright screenshot comparison for layout and styling of key pages, component states, light and dark themes, and the design-system gallery.
- **Deterministic rendering:** self-hosted fonts loaded before capture, fixed viewport, reduced motion, animations disabled, seeded content, dynamic regions masked.
- Baselines are stored per browser and updated only through a reviewed change that explains why.
- Thresholds are low and fixed; a failing diff is inspected by a person, not auto-accepted.
- Visual regression is a guard for **layout stability only**.

## 12. Offline tests

| Check | Detail |
|---|---|
| Install | Service worker installs and precaches the shell and global index |
| Visited content | A concept opened online opens offline |
| Search | Works offline once the index is cached |
| My Universe | Reads and writes work offline |
| Versioning | A new build with changed content hashes replaces old caches; the visitor is told an update is available and applies it deliberately |
| Integrity | A tampered or mismatched cache entry is not served as current |
| Quota | Quota exhaustion is handled and reported |
| Clear | "Clear offline content" removes caches |
| No stale mix | The shell and content from different builds are never combined |

## 13. Performance tests

As defined in `PERFORMANCE_AND_ACCESSIBILITY.md` section 3.10: lab audits on the mobile reference profile, bundle budgets in the build, interaction traces, soak and memory tests, worker latency, offline load, and comparison against the previous release. Results are recorded with date, device profile and tool version. Budgets are starting points until baselines exist.

## 14. Security and privacy tests

- Parser fuzzing and hostile-input suite (section 4.4).
- **Header check** on the built output served with production headers: content security policy, referrer policy, content-type options, frame protections, permissions policy.
- **No external requests** (network guard) and **no cookies** set (assertion).
- **Storage contents** limited to documented keys.
- A scan for forbidden raw HTML injection APIs, and a test that content cannot inject markup (content-tree rendering escapes text).
- Import-file attacks: oversized, deeply nested, prototype-pollution-style keys, wrong schema versions.
- Dependency advisory scan and licence check in CI.
- Secret scanning of the repository.

## 15. Licensing and legal checks (automated)

From `PHASE_1_SPECIFICATION.md` WP8 and `LEGAL_OPERATIONAL_RISK_REGISTER.md`: legal files present and correct; licence and provenance metadata complete; publication gate; dependency licence check against the approved list; documentation classification headers; scan of public output and public-facing files for registered-trademark or exclusive-protection claims; release-gate report.

## 16. Test data and determinism

| Topic | Rule |
|---|---|
| Fixtures | Synthetic, marked `fixture: true`, test directories only |
| Randomness | Seeded generators; the seed is part of the test name or data |
| Time | Fake timers and fixed clocks; animation tests drive logical time directly |
| Viewport and DPR | Fixed per test project |
| Network | None except the local static server; external requests fail the test |
| Locale and time zone | Fixed |
| Fonts | Self-hosted fonts awaited before screenshots |
| Golden files | Stored in the repository, updated through review |

## 17. Continuous integration

| Stage | Contents | When |
|---|---|---|
| 1. Static checks | Install with lockfile, lint, `tsc --noEmit`, legal-file and classification checks | Every push |
| 2. Fast tests | Unit, mathematical, parser, content validation, component | Every push |
| 3. Build | Production build with the publication gate; `check:licenses`; `check:size` | Every push |
| 4. Browser | Integration, end-to-end, responsive, accessibility, offline, header and network checks on the built output | Pull requests and main branch |
| 5. Visual | Visual regression | Pull requests and main branch |
| 6. Extended | Mutation meta-tests, soak and memory tests, full browser matrix with larger suites, dependency advisory scan | Nightly and before release candidates |
| 7. Release | Lab performance audits, manual accessibility and screen-reader passes, device checks, release-gate report | Release candidates |

Fail-fast order matches the build pipeline in `SYSTEM_ARCHITECTURE.md` section 16. Test reports, traces and screenshots for failures are kept as build artifacts.

## 18. Quality management of the tests

- **Review.** Tests are reviewed like code. Mathematical tests are additionally reviewed for **oracle independence**.
- **Flaky tests.** A flaky test is a defect. It is quarantined only with a recorded owner and reason, quarantined tests are reported on every run, and they do not count as passing.
- **Skipped tests.** Listed in CI output with reasons; each skip needs a tracking note.
- **Speed.** Slow tests move to later stages instead of being dropped.
- **Coverage.** Line and branch coverage for `math-core` and the controller is reported as a signal; thresholds are set after Phase 1 and 2 baselines and may rise but never be lowered without a recorded reason. Mathematical coverage (section 4.2) is a hard rule.
- **Maintenance.** Golden scenes, vectors and visual baselines have owners and change only through reviewed changes.

## 19. Definition of done by kind of change

| Change | Needs |
|---|---|
| Math algorithm | Documented behaviour, vectors (normal, boundary, invalid, exact, approximate), property tests, mutation check |
| Visualization | Spec validation, scene assertions, golden scene, reduced-motion, keyboard, disposal, accessibility, performance trace |
| Content (concept) | All validation rules, test vectors for examples, reviews recorded, rights review, owner approval |
| UI component | Unit and component tests, keyboard, accessibility, both themes, visual baseline, responsive |
| Route or module | End-to-end journey, accessibility, responsive, offline, performance budget |
| Build or tooling | Pipeline still green; budgets; licence check |
| Dependency | Licence and compatibility review, inventory entry, size impact, advisory check |
| Bug fix | A regression test that failed before the fix |

## 20. Acceptance criteria for the first complete mathematical concept: derivatives

The derivative concept is the benchmark. It may not be published until **all** of the following are true. Values were verified with exact arithmetic during Phase 0.

### 20.1 Exact mathematical behaviour (tested separately from approximation)

| # | Check | Expected | Kind |
|---|---|---|---|
| E1 | Derivative of f(x) = x² | 2x | exact (symbolic) |
| E2 | f′(3) for f(x) = x² | 6 | exact |
| E3 | Tangent line to y = x² at x = 3 | y = 6x − 9, passing through (3, 9) | exact |
| E4 | Secant slope of x² from 3 to 3 + h equals 2·3 + h: h = 1 gives 7; h = 1/2 gives 13/2; h = −1 gives 5; h = 1/10 gives 61/10; h = 1/100 gives 601/100 | as listed | exact |
| E5 | Secant lines through (3, 9): h = 1 gives y = 7x − 12; h = 1/2 gives y = (13/2)x − 21/2 | as listed | exact |
| E6 | Derivative of x³ at 2 | 12 | exact |
| E7 | Tangent line to y = x² at x = −1 | y = −2x − 1, passing through (−1, 1) | exact |
| E8 | The slope for h = 0 is **rejected** (secant undefined; `nonzero` constraint) | typed error | error |
| E9 | Derivative of \|x\| at 0 | **does not exist**: one-sided slopes −1 and +1; never reported as 0 | undefined |

### 20.2 Numerical behaviour (separate suite)

| # | Check | Expected | Kind |
|---|---|---|---|
| N1 | Secant slope of x² at a = 3, h = 0.001 in double precision | 6.001 within 1e-9 (computed value 6.000999999999479) | approximate |
| N2 | Central difference of x² at 3, h = 0.001 | 6 within 1e-9 (computed value 5.999999999999339; rounding only, because truncation error is zero for a quadratic) | approximate |
| N3 | The interface displays N1 as an approximation (≈), and E2 as exact | marking correct | display |
| N4 | Convergence: as h decreases through 1, 1/10, 1/100, the secant slope approaches 6 monotonically from above | table values 7, 61/10, 601/100 | exact sequence |
| N5 | A symmetric difference at 0 for \|x\| gives 0 and is **not** used as the derivative; the one-sided check reports non-differentiability | behaviour verified | hazard test |

### 20.2a Property tests

For polynomials up to a stated degree, the difference-quotient limit computed exactly agrees with the symbolic derivative at random rational points; the tangent line at a equals y = f(a) + f′(a)(x − a).

### 20.3 Visualization agreement

- Scene assertions: P = (3, 9); the secant passes through P and Q; the tangent passes through P with slope 6; displayed slope equals the model value at each step.
- Live values: secant slope, tangent slope and difference match the exact values in E4 at the sequence steps.
- Golden scenes approved for the four static frames (h = 1, 1/2, 1/10, 1/100).
- The data table lists h, Q, secant slope, tangent slope and difference with the exact values above.
- Reduced-motion mode shows the four static frames and the table, and nothing autoplays.
- The caption states that the animation **illustrates** and the text **proves**; h never reaches 0.

### 20.4 Content and process

- All content validation rules pass; completeness profile for a computational concept satisfied (at least two worked examples, derivation, proof or cited proof, experiment, sourced applications, misconceptions, assumptions and limitations, references).
- Every worked example has passing vectors with recorded independent oracles.
- At least two tier A or B sources for the definition; locators recorded.
- Mathematical, editorial and animation reviews recorded for the current content hash; **human** review of the proof or cited proof and of the applications; rights review current; owner approval recorded.
- Licence metadata complete; no third-party material without records; AI assistance and human contribution recorded.

### 20.5 Interface, accessibility, offline and performance

- Journey test (arrive, change depth, use the experiment, read the formal definition, follow a related concept) passes in three browsers at all responsive widths.
- Keyboard-only and screen-reader walkthroughs pass; formulas have speech text; data table and text alternative present.
- Works at 200% zoom and reflow at 320 px; contrast in both themes.
- Works offline after being opened.
- Within the performance budgets on the reference profiles, or an owner-approved recorded exception.
- Mount and dispose tests show no leaks.

## 21. Decisions arising

| ID | Decision |
|---|---|
| TS-01 | Tests run on the built output, served with production headers |
| TS-02 | Exact and approximate behaviour are separate suites; vectors must declare an oracle and cannot self-reference |
| TS-03 | A mutation meta-test and property tests complement fixed vectors |
| TS-04 | A network guard and storage guard in every browser test enforce the privacy rules |
| TS-05 | Visual regression guards layout only; baselines change by reviewed commits |
| TS-06 | Flaky tests are defects: quarantine needs a recorded owner and reason, and never counts as passing |

## 22. Open points

| # | Item |
|---|---|
| 1 | Candidate tool selection and licence review: property-testing library, accessibility rules engine, size-budget tool, lab audit tool (Phase 1 and 2) |
| 2 | Unit-suite speed budget and coverage thresholds (after baselines) |
| 3 | Real-device pool for performance and screen-reader checks (depends on owner access) |
| 4 | Dart test runner for vectors (when Flutter work starts) |
