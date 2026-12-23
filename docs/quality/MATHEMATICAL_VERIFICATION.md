# MATHVERSE — Mathematical Verification

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Related:** `CONTENT_ARCHITECTURE.md` (review records, test vectors), `CONTENT_GUIDELINES.md` (section 12), `ANIMATION_ARCHITECTURE.md` (visual verification), `TESTING_STRATEGY.md`

---

## 1. Principles

1. **Mathematical correctness outranks everything.** Nothing is published on the strength of "it looks right".
2. **Exact results and numerical approximations are different things** and are verified, stored and displayed differently.
3. **A visual observation is never a proof.** A picture, a table of numbers or an animation can suggest and illustrate. Only a proof establishes.
4. **Independence.** The person or process that wrote a claim is never its only verifier, and an expected value is never produced by the code it tests.
5. **No probabilistic source of truth.** No language model, search result or recollection is accepted as the authority for a mathematical fact. Facts are verified against reliable sources, independent derivation or independent computation.
6. **Every defect becomes a test.** When an error is found, a test vector or rule is added so it cannot return.

## 2. What is verified, and how

| Item | Methods (at least one **independent** of the author) | Evidence kept |
|---|---|---|
| **Formulas** | Source cross-check (locator); independent derivation; numeric spot checks at exact rational inputs; symbolic check | Source locators; vector IDs; derivation record |
| **Definitions** | Cross-check against two tier A or B sources; record convention differences | Source locators; convention note |
| **Properties** | Proof or cited proof; property-based tests over many inputs; counterexample search | Proof ID or citation; test results |
| **Numerical examples** | Independent recomputation with exact arithmetic; test vectors | Vector IDs with oracle recorded |
| **Symbolic calculations** | Re-derivation by hand or by a computer algebra system; check by substituting numbers | CAS output stored as text; vectors |
| **Derivations** | Step-by-step rule check; final formula verified numerically at several points | Step justifications; vectors |
| **Proofs** | Statement precision; every step justified; hypotheses all used; no circularity; edge cases; comparison with a source proof; human expert review; formal proof tools for key lemmas where practical | Review record; notes |
| **Algorithms** | Documented behaviour; comparison with an independent implementation; convergence-order check; boundary and invalid-input tests | Algorithm document; vectors; convergence data |
| **Visual representations** | Data-level assertions on the computed scene; agreement with vectors; review checklist (section 9) | Golden scene data; test results; animation review |
| **Numerical approximations** | Stated tolerance with justification; error bound or convergence evidence; precision-limit tests | Tolerance record; convergence data |
| **Boundary conditions** | Systematic catalogue of boundary and invalid inputs (section 10) | Vectors flagged `boundary` or `invalid` |

## 3. Independence rules

1. **Oracle independence.** The expected value in a test vector comes from an *oracle* that is not the function under test. Permitted oracle kinds:

   | Oracle kind | Meaning |
   |---|---|
   | `hand-derivation` | Derived on paper or in a recorded derivation |
   | `source-locator` | Taken from a cited source (chapter, theorem, table, page) |
   | `closed-form` | Computed from a known closed-form expression using exact arithmetic |
   | `independent-implementation` | Computed by a separately written implementation (for example exact rational or integer arithmetic) |
   | `cas-output` | Output of a computer algebra system, stored as text |
   | `known-constant` | A defined mathematical constant at stated precision |

   **Not permitted:** `llm`, "recalled", or the output of the function being tested.
2. **Authorship independence.** A mathematical review (`CONTENT_ARCHITECTURE.md` section 9.2) needs at least one method independent of how the claim was produced. The author cannot be the sole reviewer.
3. **Library independence.** Math.js and other libraries used for evaluation are *not* the oracle for tests of code that uses them. Tests use exact arithmetic written for the test (integers, rationals, big integers) or stated closed forms.
4. **Human responsibility.** Proofs, subtle definitions and applications receive a human review, as set by L-06 and L-12.

## 4. Test-vector format

Language-neutral JSON (`packages/test-vectors`), consumed by web tests now and Flutter tests later. Each file carries a `license` header (CC BY 4.0, original content, per `CONTENT_ARCHITECTURE.md` section 9.3).

| Field | Meaning |
|---|---|
| `id` | Stable ID, for example `vector.calculus.derivative-x2-at-3` |
| `domain` | Algebra, geometry, trigonometry, calculus, linear algebra, probability, statistics, number theory |
| `operation` | Documented operation under test, for example `derivative.at-point` |
| `description` | What is being checked, in one sentence |
| `inputs` | Inputs as typed values (exact values as strings) |
| `expected` | `{ kind: "exact" | "approximate" | "error" | "undefined", value, tolerance }` |
| `oracle` | `{ kind, locator or derivation note }` (section 3) |
| `assumptions` | Conditions (for example "uniform 365-day year") |
| `category` | `normal`, `boundary`, `invalid`, `precision`, `property` |
| `tags` | For selection and traceability to concepts and examples |

**Example (illustrative of the format):**

```json
{
  "id": "vector.calculus.derivative-x2-at-3",
  "domain": "calculus",
  "operation": "derivative.at-point",
  "description": "Derivative of f(x) = x^2 at x = 3",
  "inputs": { "f": "x^2", "x": "3" },
  "expected": { "kind": "exact", "value": "6" },
  "oracle": { "kind": "hand-derivation", "note": "f'(x) = 2x, so f'(3) = 6" },
  "category": "normal"
}
```

**Tolerance policy for `approximate`:** a value `v` passes when `|v − expected| ≤ max(absTol, relTol × |expected|)`. Each tolerance carries a one-line justification (for example "double precision, accumulated rounding over 4 operations"). A tolerance is never widened to make a failing test pass; the cause is investigated first.

**Typed numbers:** exact values are strings (`"1/3"`, `"sqrt(2)"`, `"6"`), never bare floats (decision C-05). Integer arithmetic beyond 2^53 uses big integers.

## 5. Exact versus approximate

| Aspect | Exact | Approximate |
|---|---|---|
| Representation | Integers, rationals, named constants, symbolic forms | IEEE 754 double-precision numbers (about 15 to 17 significant decimal digits) |
| Comparison | Equality (rational or symbolic) | Within a stated tolerance |
| Display | `6`, `1/3`, `√2` | `≈ 6.001`, with the precision stated |
| Risk | Slow or unsupported operations | Rounding, cancellation, overflow |

Rules:
- The result type travels with the value (`exact` or `approximate`) through the whole pipeline.
- An approximate result is **never** displayed as exact, and an exact result is **never** replaced by its floating-point value in text.
- A floating-point result that is "almost" an exact value is shown with its exact value where one exists (for example, tan(π/4) is exactly 1, while the double-precision computation gives 0.9999999999999999).
- Display rounding is separate from stored precision.

## 6. Representative test cases by domain

These are **verified designs** for the Phase 2 vector set, not published content. Each value below was recomputed with exact rational or integer arithmetic on 2026-12-20 during Phase 0, independent of any implementation. They are re-entered and re-verified as vectors in Phase 2.

### 6.1 Algebra

| Case | Expected | Kind | Category |
|---|---|---|---|
| Roots of x² − 5x + 6 = 0 | 2 and 3 (discriminant 1) | exact | normal |
| Roots of x² − 2 = 0 | ±√2; double-precision value 1.4142135623730951 within 1e-15 | exact and approximate | normal |
| (3 + 4)² versus 3² + 2·3·4 + 4² | both 49 | exact | property |
| x² − 2x + 1 = 0 | double root 1 (discriminant 0) | exact | boundary |
| a = 0 in "quadratic" ax² + bx + c | not quadratic: typed error or linear-case handling, never a division by zero | error | invalid |

### 6.2 Geometry

| Case | Expected | Kind | Category |
|---|---|---|---|
| Right triangle with legs 3 and 4 | hypotenuse 5 | exact | normal |
| Triangle with sides 13, 14, 15 (Heron: s = 21, 21·8·7·6 = 7056) | area 84 | exact | normal |
| Circle of radius 3 | area 9π; ≈ 28.274333882308 within 1e-12 | exact and approximate | normal |
| Hexagon interior angle sum, (n − 2)·180° | 720° | exact | normal |
| Sides 1, 2, 3 (1 + 2 = 3) | degenerate: rejected as not a triangle | error | boundary |

### 6.3 Trigonometry

| Case | Expected | Kind | Category |
|---|---|---|---|
| sin(π/6) | exactly 1/2; double-precision computation gives 0.49999999999999994, within 1e-15 | exact and approximate | precision |
| tan(π/4) | exactly 1; double-precision computation gives 0.9999999999999999, within 1e-15 | exact and approximate | precision |
| tan(π/2) | **undefined**. The floating-point computation returns about 1.6e16, which must **not** be presented as a value | undefined | boundary |
| sin²x + cos²x at x = 0.7 | 1 within 1e-14 | approximate | property |
| 180° in radians | π | exact | normal |

### 6.4 Calculus

| Case | Expected | Kind | Category |
|---|---|---|---|
| d/dx x² | 2x | exact | normal |
| Derivative of x² at 3 | 6 | exact | normal (benchmark) |
| Tangent to y = x² at x = 3 | y = 6x − 9 (passes through (3, 9)) | exact | normal (benchmark) |
| Secant slope of x² from 3 to 3 + h | 2·3 + h: h = 1 gives 7 (line y = 7x − 12); h = 1/2 gives 13/2 (line y = 6.5x − 10.5) | exact | normal |
| Same secant slope at h = 0.001 in double precision | 6.001 within 1e-9 (computed value 6.000999999999479) | approximate | precision |
| Central difference of x² at 3, h = 0.001 | 6 within 1e-9 (computed 5.999999999999339; truncation error is zero for a quadratic, so this is pure rounding) | approximate | precision |
| ∫₀¹ x² dx | 1/3 | exact | normal |
| Riemann sums of x² on [0, 1], n = 4 | left 7/32 = 0.21875; right 15/32 = 0.46875; midpoint 21/64 = 0.328125; trapezoid 11/32 | exact | normal |
| sin(x)/x at x = 0.001 | ≈ 0.99999983333 within 1e-12. This illustrates the limit 1; it does **not** prove it | approximate | property |
| Derivative of \|x\| at 0 | **does not exist**: one-sided slopes are −1 and +1. A symmetric central difference returns 0 and would be **wrong**; the algorithm must check both sides | undefined | boundary hazard |

### 6.5 Linear algebra

| Case | Expected | Kind | Category |
|---|---|---|---|
| det [[1, 2], [3, 4]] | −2 | exact | normal |
| Inverse of [[1, 2], [3, 4]] | [[−2, 1], [3/2, −1/2]]; product with the original is the identity | exact | normal |
| [[1, 2], [3, 4]] · [[0, 1], [1, 0]] | [[2, 1], [4, 3]] | exact | normal |
| Eigenvalues of [[2, 1], [1, 2]] (λ² − 4λ + 3 = 0) | 1 and 3 | exact | normal |
| det [[1, 2], [2, 4]] | 0; no inverse: typed error | error | boundary |

### 6.6 Probability

| Case | Expected | Kind | Category |
|---|---|---|---|
| Two fair dice sum to 7 | 6/36 = 1/6 | exact | normal |
| Binomial, n = 5, p = 1/2, k = 2 | 10/32 = 5/16 = 0.3125 | exact | normal |
| Bayes: prevalence 1%, sensitivity 90%, false-positive rate 10% | P(disease given positive) = 0.009 / 0.108 = 1/12 ≈ 0.0833 | exact | normal |
| Birthday problem, 23 people, 365 equally likely days, ignoring leap years | P(some shared birthday) ≈ 0.50729723432 within 1e-10 | approximate | normal |
| p = 1.2 or p = −0.1 | invalid probability: typed error | error | invalid |

### 6.7 Statistics

Data set 2, 4, 4, 4, 5, 5, 7, 9:

| Case | Expected | Kind | Category |
|---|---|---|---|
| Mean | 5 | exact | normal |
| Median | 9/2 = 4.5 | exact | normal |
| Population variance and standard deviation | 4 and 2 | exact | normal |
| Sample variance | 32/7; sample standard deviation ≈ 2.1380899353 within 1e-9 | exact and approximate | normal |
| Sample variance of 1000000004, 1000000007, 1000000013, 1000000016 | exactly 30. The naive formula (mean of squares minus square of mean) in double precision returned **0.0** in verification; a stable single-pass method (Welford) returned 30 | exact | precision |
| Empty data set; sample variance of a single value | undefined (division by zero is a typed error, not a number) | undefined | boundary |

### 6.8 Number theory

| Case | Expected | Kind | Category |
|---|---|---|---|
| gcd(48, 18) and lcm(48, 18) | 6 and 144 | exact | normal |
| Is 97 prime? Is 91 prime? | yes; no (91 = 7 × 13) | exact | normal |
| Extended Euclid for 240 and 46 | gcd 2, with 240·(−9) + 46·47 = 2 | exact | normal |
| 3⁴ mod 5 | 1 | exact | normal |
| 2⁵³ + 1 | 9007199254740993 exactly. A double-precision number cannot hold it (it rounds to 9007199254740992), so integer arithmetic must use big integers | exact | precision |

## 7. Verifying derivations and proofs

**Derivations.** Check every step names its rule or identity; check validity conditions; verify the final formula numerically at several exact inputs; where practical, check the algebra with a computer algebra system and store the output text as evidence.

**Proofs.** The reviewer works through this checklist and records the outcome:

1. The statement is precise: hypotheses, quantifiers and conclusion are explicit.
2. Every step is justified by a definition, axiom, earlier result, hypothesis or computation.
3. Every hypothesis is used; if one is not, explain why or find the gap.
4. No circularity: dependencies form an acyclic graph (validated by tooling).
5. Edge cases (empty, zero, degenerate, boundary) are handled.
6. A counterexample search was tried for any claim that could fail.
7. Compared with a proof in a cited source; differences understood.
8. The proof idea matches the proof.
9. A diagram used is labelled illustration or argument component; it never replaces a step.
10. A human expert review is recorded, and for key lemmas a formal proof tool is used where practical.

## 8. Verifying algorithms and approximations

Each algorithm in `math-core` has a short document: inputs, outputs, domain, complexity, **error behaviour**, failure modes and references. Verification:

- **Independent comparison** with exact arithmetic or a second implementation on many inputs.
- **Property-based tests** (a library selected in Phase 2 after licence review): for example, an inverse matrix multiplied by its matrix is the identity; gcd divides both inputs; a root, substituted back, gives (near) zero.
- **Convergence order.** For a method with order *p*, halving the step should reduce the error by about 2^p; the test checks the measured slope.
- **Error-behaviour facts to check against a cited numerical-analysis text when implemented:** for smooth functions the central difference [f(x + h) − f(x − h)] / (2h) has truncation error of order h², the forward difference of order h, and rounding error grows like 1/h; so there is an optimal step size, about the cube root of machine epsilon (roughly 6e-6) for central differences and its square root (roughly 1.5e-8) for forward differences in double precision.
- **Conditioning.** Document inputs where the answer is sensitive and test them.
- **Meta-test (mutation check).** Deliberately break an implementation; the vector set must fail. This proves the vectors can detect errors.

**Numerical approximation rules:**
1. Name the method and tolerance on every approximate result.
2. Justify each tolerance with a bound or measured convergence.
3. Where a floating-point limit stops accuracy (for example deep fractal zoom), the interface says so rather than presenting rounding artefacts as mathematics.
4. Never use a numerical table or trend as evidence for a limit, identity or theorem.

## 9. Verifying visual representations

1. Visualizations draw from the **same computed values** as the vectors (`ANIMATION_ARCHITECTURE.md`). Tests assert on the computed scene data (points, lines, values), not on pixels alone.
2. Each visualization specification carries verification cases. Example: the secant-to-tangent visualization for f(x) = x² at a = 3 must produce slope 7 at h = 1, 13/2 at h = 1/2, and approach the tangent y = 6x − 9 as h approaches 0.
3. Live numeric values shown must equal the computed values, with exact versus approximate marked.
4. Reviewer checklist:
   - Axes, scales, units and aspect ratio are honest (equal scaling where geometry matters).
   - Sampling is adequate near sharp features; curves are **not** joined across discontinuities or asymptotes.
   - Default viewport and parameter ranges are meaningful and correct.
   - Domain restrictions and undefined points are shown, not hidden.
   - Labels and captions state only what is true.
   - What looks true on screen is actually true, or is labelled an illustration.
5. Pixel-based visual regression guards layout. It is **never** evidence of mathematical correctness.

## 10. Boundary conditions and invalid input

Every public function and every visitor-entered expression is tested against this catalogue where relevant:

| Category | Examples | Required behaviour |
|---|---|---|
| Zero and sign | 0, negative, −0 | Defined result or typed error |
| Division and domain | division by zero, log of 0 or a negative, square root of a negative (real mode), tan at π/2 | `undefined` or typed error. Never a huge or `NaN` number shown as an answer |
| Extremes | very large, very small, overflow, underflow | Detected; no silent wrong result |
| Special values | NaN, ±Infinity | Rejected or handled explicitly |
| Empty and singleton | empty list, one element | Defined result or typed error |
| Type | non-integer where an integer is required | Typed error |
| Degenerate | collinear "triangle", singular matrix | Detected and reported |
| Parser | malformed, over-long, deeply nested, forbidden function, unsafe constructs | Rejected safely; never evaluated as code |
| Resources | expression or loop too costly | Stopped within a documented limit |

Rule: **a function never returns a plausible-looking wrong number for invalid input.**

## 11. Test-case strategy and coverage rules

1. Each public `math-core` operation has at least one normal vector, one boundary vector and one invalid-input vector, and exact/approximate cases where both apply.
2. Every worked example has at least one vector that checks the final result and key intermediates.
3. Every formula used in computation or plotting has vectors.
4. Every visualization has verification cases.
5. Property tests for identities and algorithms.
6. Regression: every defect adds a vector.
7. Cross-implementation: the same vectors must pass on the future Flutter implementation.
8. Mutation meta-test on a schedule.

## 12. Verification records and process

1. **Author self-check** against the concept template.
2. **Mathematical review** by a different person or an independent method, using the checklists above. The record names methods, outcome and the content hash (`CONTENT_ARCHITECTURE.md` section 9.2).
3. **Evidence package** stored with the concept: vector IDs, source locators, CAS output text, derivation notes, reviewer notes.
4. Any later edit changes the content hash, which invalidates the review until it is repeated.
5. Mathematical errors found after publication follow `CONTENT_GUIDELINES.md` section 16.

## 13. Benchmark: derivatives

The first complete concept must pass at least:

- d/dx x² = 2x; f′(3) = 6; tangent y = 6x − 9 (exact).
- Secant slopes 7 (h = 1) and 13/2 (h = 1/2) (exact), and 6.001 at h = 0.001 within 1e-9 (approximate).
- |x| at 0: reported as not differentiable, with one-sided slopes −1 and +1.
- Visualization agreement with all of the above.
- Exact and approximate behaviour tested separately.

## 14. Decisions arising

| ID | Decision |
|---|---|
| MV-01 | Oracle independence: expected values never come from the code under test or from a language model |
| MV-02 | Language-neutral JSON test vectors with typed expected values and a recorded oracle |
| MV-03 | Tolerances are justified and never widened to force a pass |
| MV-04 | Property-based tests and mutation meta-tests complement fixed vectors |

## 15. Open points

- Property-based testing library (Phase 2, with licence review).
- Computer algebra tool used for evidence (Phase 2; output stored as text; licence reviewed).
- Final operation names and vector ID conventions (Phase 2).
