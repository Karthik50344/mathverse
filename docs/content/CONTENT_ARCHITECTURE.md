# MATHVERSE — Content Architecture

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Related:** `CONTENT_GUIDELINES.md`, `ANIMATION_ARCHITECTURE.md`, `MATHEMATICAL_VERIFICATION.md`, `PROJECT_STRUCTURE.md`

This document defines the platform-independent content model. It is a **specification of shapes and rules**. The actual schemas are implemented in `packages/schemas` in Phase 2, and must match this document.

---

## 1. Design principles

1. **Content is data.** JSON for structure, Markdown for prose. No React, HTML or platform-specific markup in content.
2. **One canonical concept, one file.** No duplication. Multiple classifications are references, not copies.
3. **IDs are identity; slugs are addresses.** IDs never change. Slugs may change, with redirects.
4. **Everything is typed and validated.** Invalid content fails the build.
5. **Claims are labelled and sourced.** Epistemic status and references are part of the model.
6. **Review is recorded and bound to content.** A review applies to a specific version of the content, and editing after review invalidates it.
7. **Portable.** Everything must be consumable by a Dart/Flutter client without a JavaScript runtime.

## 2. Entity types

| Type | Purpose |
|---|---|
| `domain` | Top-level field (for example, Calculus, Algebra) |
| `subject` | Subdivision within one or more domains |
| `concept` | The central explanatory unit |
| `definition` | A formal definition |
| `axiom` | A foundational assumption |
| `result` | A theorem, lemma, corollary, or conjecture (see 2.1) |
| `proof` | A proof of a result |
| `derivation` | A step-by-step derivation of a formula or relation |
| `example` | A worked example |
| `application` | A real-world or cross-field use |
| `visualization` | A visualization specification |
| `relationship` | A typed edge between two entities |
| `reference` | A bibliographic source |

### 2.1 Results: theorem, lemma, corollary, conjecture

The master specification lists theorems, lemmas and corollaries, and requires conjectures to be distinguished from proven results. These are modelled as one entity type, `result`, with a `kind` field:

`kind ∈ { theorem, lemma, corollary, conjecture }`

Build rule: a `result` whose `kind` is theorem, lemma or corollary must have `epistemicStatus: proven` and at least one linked proof (or a reference to a published proof in a cited source for results whose full proof is out of scope, flagged `proofLevel: cited`). A `conjecture` must have `epistemicStatus: conjecture` and must never have a proof link. *(Recorded as decision C-01.)*

## 3. Identifiers

### 3.1 Canonical ID grammar

```
<type>.<name>
type  := domain | subject | concept | definition | axiom | result | proof
       | derivation | example | application | visualization | relationship | reference
name  := lowercase letters and digits, words separated by single hyphens
regex := ^(domain|subject|concept|definition|axiom|result|proof|derivation|example|application|visualization|relationship|reference)\.[a-z0-9]+(-[a-z0-9]+)*$
```

Examples: `concept.derivative`, `result.fundamental-theorem-of-calculus`, `domain.calculus`.

Rules:
- **IDs contain no classification.** Classification (domain/subject) can change; identity cannot. This is why `concept.derivative`, not `concept.calculus.derivative`.
- **IDs are never reused or renamed.** If a concept is merged into another, its ID is kept as an alias (see 6.3).
- **Ambiguous terms** use a qualifying phrase in the name, for example `concept.limit-of-a-function` rather than `concept.limit`, where another meaning of "limit" exists.
- IDs are lowercase ASCII. Display names (which may contain any characters) are separate.
- A claim about uniqueness: the full set of IDs must be globally unique (validated).

### 3.2 Slugs
- Human-readable, kebab-case, unique within their entity type.
- Default to the name part of the ID. May change; every previous slug is stored in `previousSlugs` and redirects.

## 4. Common envelope

Every entity has these fields.

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | string | yes | Canonical ID |
| `type` | enum | yes | Must match the ID prefix |
| `schemaVersion` | integer | yes | Version of the schema this file conforms to |
| `slug` | string | yes (except relationship) | |
| `previousSlugs` | string[] | no | For redirects |
| `names` | object | yes (except relationship, proof) | `primary`, `alternatives[]`, `notationSynonyms[]` |
| `lang` | string | yes | BCP 47 tag, initially `en` |
| `summary` | string | yes (except relationship) | One or two plain sentences, no markup |
| `status` | enum | yes | See section 8 |
| `revision` | integer | yes | Increments on every substantive change |
| `contentHash` | string | generated | Computed at build time over the entity and its Markdown files |
| `provenance` | object | yes | Authors, sources, reviews (section 9) |
| `supersededBy` | ID | no | Set when merged or replaced (section 6.3) |
| `license` | object | yes | Licence and rights record (section 9.3). Original content uses `CC-BY-4.0` |

All text is UTF-8. Dates are ISO 8601. No HTML. Markdown is a restricted subset (section 7).

## 5. Entity schemas

Field tables list entity-specific fields beyond the common envelope. "Required" means required for the entity to pass validation at status *Draft* or later, unless stated.

### 5.1 `domain`

| Field | Type | Required | Notes |
|---|---|---|---|
| `subjectIds` | ID[] | yes | Subjects belonging to this domain |
| `order` | integer | no | Suggested display order (editorial; not a learning path) |
| `overviewMarkdown` | path | no | Short overview text |
| `visual` | object | no | Illustration reference and alt text |

### 5.2 `subject`

| Field | Type | Required | Notes |
|---|---|---|---|
| `domainIds` | ID[] | yes | One or more parent domains |
| `conceptIds` | ID[] | derived | Generated from concept classifications |

### 5.3 `concept`

| Field | Type | Required | Notes |
|---|---|---|---|
| `conceptKind` | enum | yes | `structural`, `computational`, `foundational`, `geometric`, `probabilistic`, `applied`. Selects the completeness profile (see 5.3.2) |
| `classification.primary` | subject ID | yes | Used as the default breadcrumb context |
| `classification.additional` | subject ID[] | no | Other subjects; no duplication of the concept |
| `depths` | object | yes | Keys `intuitive`, `beginner`, `intermediate`, `advanced`, `research`; each is `{ file, status }` or `{ notApplicable: true, reason }` |
| `why` | path | no* | "Why it matters" Markdown |
| `definitionIds` | ID[] | no* | Formal definitions |
| `notation` | object[] | no* | Symbols and meanings (section 5.3.3) |
| `properties` | object[] | no* | Each is a claim (5.3.1) |
| `exampleIds` | ID[] | no* | |
| `derivationIds` | ID[] | no* | |
| `resultIds` | ID[] | no | Theorems etc. associated with the concept |
| `visualizationIds` | ID[] | no* | Interactive experiments |
| `applicationIds` | ID[] | no* | |
| `misconceptions` | object[] | no* | `{ misconception, correction, refs[] }` |
| `assumptions` | object[] | no* | Assumptions and limitations |
| `advanced` | path | no* | Advanced exploration Markdown |
| `discovery` | object | no | Discovery prompt for the Discover module: `{ question, visualizationId, revealDepth, editorialWeight }`. The answer is always reachable in one interaction (`docs/product/MODULE_SPECIFICATIONS.md`, module 1) |
| `referenceIds` | ID[] | yes | At least one at Draft or later |
| `completeness` | object | generated | Result of the profile check |

\* Required or "not applicable" depends on `conceptKind` (5.3.2). Master specification section 7 states "do not force every section onto every concept"; each section is therefore either present or **explicitly** marked `notApplicable` with a reason. Silent omission is a validation error.

#### 5.3.1 Claim object

Any statement made as a claim in structured content has:

| Field | Notes |
|---|---|
| `text` | Plain text or restricted Markdown |
| `formula` | Optional formula object (5.3.4) |
| `epistemicStatus` | `definition`, `axiom`, `proven`, `conjecture`, `hypothesis`, `approximation`, `heuristic`, `numerical-observation` |
| `scope` | Conditions under which the claim holds (for example, "for differentiable f") |
| `sourceRefs` | `{ referenceId, locator }[]` where locator is a chapter, theorem number or page |
| `supportedBy` | Optional ID of a proof/result/derivation/vector |

Rules: `proven` claims require `supportedBy` or `sourceRefs`. `approximation` claims must state the error behaviour or tolerance. A `numerical-observation` must never be presented with proof wording.

#### 5.3.2 Completeness profiles

Each `conceptKind` has a profile that says which sections are *required*, *recommended* or *usually not applicable*. Illustrative initial profile for `computational` (for example, derivative):

| Section | Requirement |
|---|---|
| Introduction, why it matters, intuitive explanation | Required |
| Visual explanation (visualization) | Required |
| Formal definition, notation, properties | Required |
| Worked examples (at least 2, with exact/approximate labelled) | Required |
| Derivation | Required if a standard formula is stated |
| Proof | Required for a stated theorem; may be cited |
| Interactive experiment | Required |
| Applications (sourced) | Required |
| Common misconceptions | Required |
| Assumptions and limitations | Required |
| Advanced exploration | Recommended |
| References | Required |
| Minimum depths present | Intuitive or Beginner, plus at least one of Intermediate or Advanced |

Profiles for other kinds (for example, `foundational` concepts such as axioms-based topics, which may have few visualizations) are defined in Phase 2 with the same mechanism. A concept is **never** considered complete merely because it has an introduction and a formula.

#### 5.3.3 Notation entry
`{ symbol (LaTeX), meaning, readAloud, firstUseDepth, conflictsWith? }`, so that symbols are explained at first use and conflicts between conventions are documented.

#### 5.3.4 Formula object

A formula is stored in a portable, platform-independent form:

| Field | Required | Notes |
|---|---|---|
| `id` | no | Local ID for referencing within an entity |
| `latex` | yes | Restricted to the KaTeX-supported subset; validated by parsing at build time |
| `speech` | yes | Plain-text reading of the formula for assistive technology |
| `expression` | no | Machine-evaluable string in the project's constrained expression grammar, used where the formula is computed or plotted |
| `variables` | no | `{ name, meaning, domain, unit? }[]` |
| `vectorIds` | no | Test vector IDs that verify this formula |

Rule: if `expression` is present, it must parse with the constrained parser and every referenced test vector must pass. *(No `eval`, ever.)*

#### 5.3.5 Numeric value object
To avoid precision loss, exact and approximate numbers are stored as strings with an explicit kind:

`{ "kind": "exact", "value": "1/3" }` or `{ "kind": "approximate", "value": "0.333333", "tolerance": "1e-6" }`.

Plain JSON numbers are not used for mathematically significant values.

### 5.4 `definition`

| Field | Notes |
|---|---|
| `term` | The defined term |
| `statement` | Formal statement (Markdown with LaTeX) plus formula objects |
| `conceptIds` | Concepts this defines |
| `dependsOn` | Definitions/axioms used |
| `variantOf` | If one of several equivalent or competing definitions |
| `sourceRefs` | Required |

### 5.5 `axiom`
`statement`, `framework` (for example, a named axiom system), `notes`, `sourceRefs` (required).

### 5.6 `result`

| Field | Notes |
|---|---|
| `kind` | `theorem`, `lemma`, `corollary`, `conjecture` |
| `hypotheses` | Claims: assumptions |
| `conclusion` | Claim |
| `plainLanguage` | Short restatement without notation |
| `epistemicStatus` | `proven` or `conjecture` (see 2.1) |
| `proofIds` | One or more (not allowed for conjectures) |
| `proofLevel` | `full` or `cited` |
| `dependsOn` | Definitions, axioms, other results |
| `consequences` | Corollaries and applications (derived from relationships) |
| `history` | Short, sourced notes on origin; every claim has a reference |
| `openStatus` | For conjectures: known partial results, with references |
| `sourceRefs` | Required |

### 5.7 `proof`

| Field | Notes |
|---|---|
| `resultId` | The result proved |
| `method` | `direct`, `contradiction`, `contrapositive`, `induction`, `construction`, `case-analysis`, `other` |
| `proofIdea` | Short overview, in plain language |
| `steps` | Ordered list (below) |
| `assumptions` | Assumptions used |
| `visualAids` | Optional visualization IDs; labelled `illustration` or `argument-component` |
| `sourceRefs` | Required |

Each step: `{ stepId, claim (formula + text), justifications: [{ kind, ref }] }` where `kind ∈ { definition, axiom, result, previous-step, computation, hypothesis }`. Validation: every `ref` exists; a `previous-step` ref points to an earlier step in the same proof; the final step states the result's conclusion; the dependency list is generated from justifications and compared with the result's `dependsOn`.

### 5.8 `derivation`
Same step structure as `proof`, with `startFormula`, `resultFormula`, `assumptions`, and `validity` conditions. Each step names the rule or identity used.

### 5.9 `example`

| Field | Notes |
|---|---|
| `conceptIds` | Concepts illustrated |
| `depth` | Lowest depth for which it is appropriate |
| `problem` | Statement |
| `solution` | Steps, each with formula and justification |
| `result` | Numeric value objects (5.3.5) with exact/approximate kind |
| `vectorIds` | Test vectors that verify the result (required) |
| `commonErrors` | Optional |
| `variantOf` | Optional |

Rule: **every example has at least one test vector** that independently checks its final numerical result and key intermediate values.

### 5.10 `application`

| Field | Notes |
|---|---|
| `conceptIds` | Concepts applied |
| `field` | Where it is used |
| `description` | Accurate description |
| `model` | The mathematical model, labelled as a model |
| `assumptions`, `limitations` | Required |
| `sourceRefs` | Required, at least one reliable source |
| `accuracyNote` | How faithfully the model matches reality |

### 5.11 `visualization`

The envelope and summary fields are defined here. The full specification format (parameters, sequence, controls, verification) is defined in `ANIMATION_ARCHITECTURE.md`.

| Field | Notes |
|---|---|
| `conceptIds` | Concepts explained (required) |
| `learningObjective` | Required; what the visitor should understand |
| `level` | `essential`, `interactive`, `immersive` |
| `renderType` | `svg`, `canvas`, `three` |
| `spec` | The specification, **embedded** in this entity file (`docs/animation/ANIMATION_ARCHITECTURE.md` section 4) |
| `textAlternative` | Required; accessible description |
| `dataTableSpec` | Alternative data representation (defined inside `spec.accessibility.dataTable`) |
| `reducedMotion` | Static or stepwise alternative (defined inside `spec.accessibility.reducedMotion`) |
| `vectorIds` | Verification cases |

### 5.12 `relationship`

A relationship is a standalone edge record (not embedded), so that links are explicit, typed and validated.

| Field | Notes |
|---|---|
| `from`, `to` | Entity IDs |
| `relationType` | See section 6 |
| `note` | Optional short explanation |
| `sourceRefs` | Required for non-trivial claims (for example, equivalence) |

### 5.13 `reference`

| Field | Notes |
|---|---|
| `kind` | `textbook`, `journal-article`, `lecture-notes`, `reference-work`, `website`, `historical-source`, `dataset` |
| `authors`, `title`, `year`, `edition`, `publisher`, `venue` | As applicable |
| `identifier` | ISBN, DOI, or URL |
| `accessed` | Date, required for URLs |
| `reliabilityTier` | `A` (standard textbook, peer-reviewed), `B` (university lecture notes, established reference works), `C` (other, needs corroboration) |
| `licenseNotes` | What may be reproduced and how it is credited |

### 5.14 Curation lists

Editorial selections (for example, which discovery prompts are featured and in what order) are **data files**, not entity types, to keep the model small.

| Field | Notes |
|---|---|
| `id` | `curation.<name>` |
| `purpose` | `discover`, `featured` and similar |
| `items` | Ordered list of entity IDs with optional editor notes |
| `license` | Standard licence object (original content, CC BY 4.0) |

Rules: items must exist and be **published** (V-04, V-18); lists are never ordered by popularity or any tracking signal; a list with no published items is not rendered in production (decision MOD-01).

## 6. Classification and relationships

### 6.1 Classification rules
1. Every concept has exactly **one primary subject** and any number of additional subjects.
2. Subjects belong to one or more domains. Domain membership of a concept is derived from its subjects.
3. A concept is stored **once**. Appearing in several domains is done by classification, never by copying.
4. Duplicate detection: names and alternative names are normalized (case, punctuation, spacing, diacritics) and checked for collisions across all concepts; a collision fails validation unless an explicit `distinctFrom` relationship documents that they are different.

### 6.2 Relationship types

Direction is from → to. Inverses are **derived at build time**, never stored twice.

| Type | Meaning | Inverse |
|---|---|---|
| `prerequisite-of` | Understanding *from* helps with *to* (advisory only) | `has-prerequisite` |
| `generalizes` | *from* is a generalization of *to* | `specializes` |
| `special-case-of` | Alias of `specializes`; normalized at build | |
| `uses` | *from* relies on *to* | `used-by` |
| `implies` | *from* implies *to* (proven) | `implied-by` |
| `equivalent-to` | Equivalent statements (symmetric) | itself |
| `applied-in` | *from* is applied in *to* | `applies` |
| `illustrates` | *from* (example/visualization) illustrates *to* | `illustrated-by` |
| `proves` | Proof *from* proves result *to* | `proved-by` |
| `motivated-by` | Historical or conceptual motivation | `motivates` |
| `contrasts-with` | Commonly confused or opposed ideas | itself |
| `distinct-from` | Different despite similar names | itself |
| `related` | Weak association (use sparingly; requires a note) | itself |

Rules:
- `prerequisite-of` edges are **advisory** and displayed to visitors; they never block access (product requirement).
- The `prerequisite-of` graph must be **acyclic** (validated).
- No self-relationships. No duplicate edges. Both endpoints must exist and, for published content, be published.
- `implies` and `equivalent-to` require `sourceRefs` or a linked proof.

### 6.3 Merges and retirement
There is no `deleted` status. If an entity is merged or replaced:
- Its file stays, with `supersededBy` pointing to the new ID.
- It is excluded from search and listings, and its URL redirects.
- Nothing may link to it except `supersededBy` records (validated).

## 7. Markdown rules (restricted subset)

Allowed: headings (levels 2–4), paragraphs, emphasis, ordered/unordered lists, tables, blockquotes (short, attributed), inline and display math using `$…$` and `$$…$$` (KaTeX subset), and the project directives below.

Not allowed: raw HTML, scripts, iframes, arbitrary components.

Directives (resolved at build time against validated IDs):
- Link to an entity: `[[concept.limit-of-a-function]]` (optionally with display text).
- Embed a visualization: `::visualization{id="visualization.secant-to-tangent"}`.
- Embed a formula object by local ID: `::formula{id="f1"}`.
- Cite: `[@reference.stewart-calculus-ch2]` (resolved to the reference list).
- Callout types: `definition`, `theorem`, `intuition`, `warning`, `misconception`, `limitation`, `note`.

Images require `alt` text and a licence. A missing target of any directive fails the build.

## 8. Status model

### 8.1 Statuses (master specification)

`researching` → `draft` → `mathematically-verified` → `editorially-reviewed` → `animation-verified` → `published`
with `needs-revision` reachable from any status.

- `animation-verified` applies only to entities that have visualizations. Entities with none record `animationReview: not-applicable` and move from `editorially-reviewed` to `published`.
- Status is **recorded**, not asserted: each transition requires a review record (section 9.2).

### 8.2 Publication rules (enforced at build time)

An entity appears in the production build only if **all** are true:
1. `status` is `published`.
2. Required review records exist for every status step passed.
3. The review records' `reviewedHash` equals the current `contentHash`. Any later edit to the entity or its Markdown files automatically fails this check, so the entity returns to `needs-revision` until re-reviewed.
4. All entities it links to (other than references) are also published.
5. Completeness profile satisfied.
6. All validation rules in section 11 pass.
7. A current **rights** review exists (section 9.3): ownership, permissions, attribution and licence compatibility verified, and the licence metadata is complete.
8. `publicationApproval.status` is `approved` for the current content hash (section 9.3).

Development builds may show non-published content, visibly marked with its status.

## 9. Provenance

### 9.1 Provenance object

| Field | Notes |
|---|---|
| `authors` | `{ name, role }[]`. At least one **human** author or editor is required |
| `sources` | `{ referenceId, usedFor }[]` |
| `reviews` | Review records (9.2) |
| `notes` | Optional editorial notes (for example, choices between conventions) |
| `changeLog` | Short entries, `{ revision, date, summary }` |
| `aiAssistance` | Required. `{ used: boolean, description, scope }`. `description` is required when `used` is true |
| `humanContribution` | Required when AI assistance was used: the human creative contribution, revisions and decisions |
| `originalSourceMaterial` | Reference IDs and notes for source material the work is based on |
| `mathematicalVerificationStatus` | Derived from the review records, never typed by hand |

### 9.2 Review record

| Field | Notes |
|---|---|
| `kind` | `mathematical`, `editorial`, `animation`, `rights` |
| `reviewer` | Name or role. Must be a **human** for `rights` reviews and for the human review of AI-assisted content |
| `date` | ISO date |
| `reviewedRevision` | Integer |
| `reviewedHash` | Content hash at time of review |
| `methods` | `source-cross-check`, `computational-check`, `symbolic-check`, `independent-derivation`, `human-expert-review` |
| `outcome` | `approved` or `changes-requested` |
| `notes` | Optional |

Rule for `mathematical` reviews: the author cannot be the sole reviewer. At least one verification method must be independent of the authoring process (for example, `computational-check` through test vectors plus `source-cross-check` against a reliable reference). See `MATHEMATICAL_VERIFICATION.md`. The project owner is the final approver for publication.

### 9.3 Licence, ownership and publication-control record

Policy: `docs/legal/CONTENT_LICENSING.md` (final, approved 2026-12-20; decisions L-01 to L-09). Original MATHVERSE educational content is licensed **CC BY 4.0**, the copyright holder is **Karthikeyan**, and third-party material keeps its own licence. The policy is enforced through metadata and validation, not prose alone.

**Entity `license` object** (also required on every asset, visualization specification and test-vector file)

| Field | Required | Notes |
|---|---|---|
| `origin` | yes | `original` (created for MATHVERSE) or `third-party` |
| `copyrightHolder` | yes | `Karthikeyan` for original material; the actual rights holder for third-party material |
| `creators` | yes | `{ name, role }[]`, the human creator(s) and editor(s) |
| `copyrightNotice` | yes | For original material: `Copyright © 2026 Karthikeyan` |
| `id` | yes | SPDX identifier. `CC-BY-4.0` for original content |
| `url` | yes | Canonical licence URL. For CC BY 4.0: `https://creativecommons.org/licenses/by/4.0/` |
| `attribution` | yes | Ready-to-use attribution text |
| `ownershipBasis` | yes | `owner-authored`, `owner-edited-ai-assisted`, `licensed-in`, `permission-granted`, `public-domain` or `contributor-agreement`. Nothing is assumed: ownership of AI-assisted material is not presumed |
| `rightsVerification` | generated | `{ status: unverified | verified | failed | expired, reviewRef }`. Becomes `expired` when the content hash changes |
| `publicationApproval` | generated | `{ status: not-requested | pending | approved | withdrawn, approvedBy, date, approvedHash }` |

Standard attribution text for original content:
`Original educational content by Karthikeyan for MATHVERSE. Licensed under CC BY 4.0. https://creativecommons.org/licenses/by/4.0/`

**Third-party materials** (images, data, quoted or adapted text, fonts used within content, contributions from others) are listed under `provenance.thirdPartyMaterials`, one record each:

| Field | Notes |
|---|---|
| `title` | As given by the source |
| `creatorOrRightsHolder` | Original creator or rights holder |
| `source` | URL, ISBN, DOI or archive location |
| `licenseId`, `licenseUrl` | The material's **own** licence, never relabelled |
| `requiredAttribution` | Exactly what the licence requires |
| `permissionEvidence` | Where applicable: written permission, dated licence capture, correspondence reference |
| `modifications` | What changed, who changed it, when (or `none`) |
| `commercialReuse` | `yes`, `no` or `unknown` |
| `redistribution` | `yes`, `no` or `unknown` |
| `retrieved` | Date retrieved or licence last checked |
| `compatibility` | `compatible` (may sit inside CC BY content) or `separate` (shown with its own notice, never merged into relicensed content) |
| `approvedBy` | Required if the licence is outside the default allow-list |

`unknown` for commercial reuse or redistribution counts as unverified and blocks publication. Procedure: `docs/legal/THIRD_PARTY_ATTRIBUTION.md`.

**Rights review.** A `rights` review (section 9.2), performed by a human, verifies for the current content hash: (1) ownership or licensing authority; (2) permission for every third-party item; (3) attribution complete and correct; (4) licence compatibility. Items using AI assistance additionally need a recorded human contribution and a human review.

**Publication gate.** A missing or unverified licence blocks publication. Production builds **fail** if an item marked `published` lacks complete licence metadata, a current rights review, the AI-assistance records where applicable, complete third-party records, or the owner's publication approval for its current hash (rules V-23 to V-27). Unpublished items are excluded from production builds.

**Assets.** Every file under `content/assets/` has a sibling metadata file with the same `license` object. Images, diagrams and animations created for MATHVERSE are `original`; anything else is `third-party`. Test-vector files and visualization specification files carry the `license` object in a header block.

**Documentation classification.** Documents under `docs/` are classified Internal (default), Public or Confidential (`docs/legal/CONTENT_LICENSING.md` section 11). Only Public documents may carry CC BY 4.0 metadata (rule V-28).

## 10. Versioning

- **Git** is the history of record.
- `revision` is an integer incremented on every substantive change (not typographic fixes, which are noted but do not require re-review unless they alter meaning; the hash will still change, so the reviewer decides in practice).
- `schemaVersion` identifies the schema; migrations are scripted when schemas change.
- Build output includes a **content manifest** (IDs, revisions, hashes) used for cache versioning and integrity.
- Saved user data references **IDs** and a `revision`, so a later content update can warn that an explanation has changed.

## 11. Validation requirements

Build-blocking unless marked *warning*.

| # | Rule |
|---|---|
| V-01 | Every file parses and conforms to its schema |
| V-02 | IDs match the grammar; globally unique; type matches prefix |
| V-03 | Slugs unique within type; `previousSlugs` do not collide |
| V-04 | Every referenced ID exists (concepts, relationships, references, visualizations, vectors) |
| V-05 | Relationship rules (6.2): no self-loops, no duplicates, prerequisite graph acyclic |
| V-06 | No unreachable concepts: every concept has a primary subject and every subject has a domain |
| V-07 | Duplicate-name detection (6.1) |
| V-08 | Completeness profile satisfied for the declared `conceptKind`; missing sections are explicitly `notApplicable` with reasons |
| V-09 | All LaTeX parses in KaTeX; every formula has `speech` |
| V-10 | Every formula with `expression` parses with the constrained parser; referenced vectors pass |
| V-11 | Every example has at least one passing test vector |
| V-12 | Every proof step justification resolves; step references point backwards |
| V-13 | Proven claims have `supportedBy` or `sourceRefs`; approximations state error behaviour |
| V-14 | Every definition, result, application and concept has at least one reference; URL references have `accessed` |
| V-15 | Markdown directives resolve; no forbidden syntax; images have alt text and licence |
| V-16 | Every visualization has objective, text alternative and data alternative |
| V-17 | Status rules (8.2), including hash match for reviews |
| V-18 | Published entities link only to published entities |
| V-19 | Superseded entities are not linked (6.3) |
| V-20 | No exact value stored as a bare JSON float in mathematically significant fields (*warning* initially) |
| V-21 | Reading-level and jargon checks (*warning*): first use of notation explained at the depth |
| V-22 | Orphan Markdown files (not referenced by any JSON) (*warning*) |
| V-23 | Every entity, asset, visualization specification and test-vector file has a complete `license` object. `origin: original` implies `CC-BY-4.0` and copyright holder `Karthikeyan` |
| V-24 | Every third-party record is complete; its licence is never `CC-BY-4.0` unless that is its actual licence; `unknown` reuse or redistribution blocks publication; licences outside the allow-list need `approvedBy` |
| V-25 | A current human `rights` review exists for every published entity and asset, and its hash matches |
| V-26 | `aiAssistance` is present on every entity; if `used`, then `humanContribution` and an approved human review exist and at least one human author or editor is recorded |
| V-27 | `publicationApproval` is `approved` for the current content hash |
| V-28 | Every document under `docs/` has a valid classification header; only Public documents carry CC BY metadata; Internal and Confidential documents are never included in public output |
| V-29 | If any item is published, the site configuration `rightsContact` must be `active` with a real address, `confirmedMonitoredBy` and `confirmedDate`. Placeholder or example addresses are rejected and an address is never generated (`docs/legal/RIGHTS_AND_CORRECTIONS_CONTACT.md`) |

## 12. On-disk layout

```
content/
├── domains/<name>.json
├── subjects/<name>.json
├── concepts/<name>/
│   ├── concept.json
│   ├── depth.intuitive.md
│   ├── depth.beginner.md
│   ├── depth.intermediate.md
│   ├── depth.advanced.md
│   ├── depth.research.md
│   ├── why.md
│   ├── advanced-exploration.md
│   └── misconceptions.json
├── definitions/<name>.json
├── axioms/<name>.json
├── results/<name>.json
├── proofs/<name>.json
├── derivations/<name>.json
├── examples/<name>.json
├── applications/<name>.json
├── visualizations/<name>.json   (entity with embedded spec)
├── relationships/<group>.json   (arrays of edge records, grouped for editing convenience)
├── references/<name>.json
├── curation/<name>.json         (editorial lists, for example Discover; published IDs only)
└── assets/<name>/…              (images with licence metadata)
```

Folder and file names use the **name part of the ID** (stable), not the slug.

## 13. Build output (consumed by the web app and future clients)

| Output | Contents |
|---|---|
| `manifest.json` | IDs, revisions, hashes, schema versions, build identifier |
| `index.json` | Domains, subjects, concept summaries, classifications, derived relationships (lightweight, loaded at start) |
| `concepts/<id>.json` | A concept with its depths, embedded or linked entities (loaded on demand) |
| `search-index.*` | Serialized FlexSearch index |
| `redirects.json` | Slug and superseded-ID redirects |
| `credits.json` | Generated Credits and Licensing data: authorship, AI-assistance disclosure, licences, third-party materials, modifications |
| `json-schema/` | Generated JSON Schema for non-TypeScript consumers |

Markdown is converted at build time to a **structured, renderer-neutral tree** (blocks, inline nodes, math, directives), not HTML. Each client renders the tree with its own components. The web app renders it with React; Flutter renders it with widgets. This is what keeps content independent of any UI technology.

## 14. Flutter compatibility checklist

- JSON only; UTF-8; no JavaScript expressions in content.
- Formulas: LaTeX string + speech text + optional constrained-grammar expression.
- Numbers: strings with kind, never bare floats.
- Structured content tree, not HTML.
- Visualization specs: data only.
- Shared test vectors with exact/approximate flags and tolerances.
- JSON Schema generated for Dart tooling.
- Canonical IDs used everywhere.

## 15. Illustrative example (structure only)

This shows the **shape** of a concept file. It is **not published content** and does not claim the concept is complete.

```json
{
  "id": "concept.derivative",
  "type": "concept",
  "schemaVersion": 1,
  "slug": "derivative",
  "names": {
    "primary": "Derivative",
    "alternatives": ["Differential coefficient"],
    "notationSynonyms": ["f'(x)", "df/dx"]
  },
  "lang": "en",
  "summary": "The derivative measures how fast a function's value changes with respect to its input at a point.",
  "status": "draft",
  "revision": 1,
  "conceptKind": "computational",
  "classification": {
    "primary": "subject.differential-calculus",
    "additional": []
  },
  "depths": {
    "intuitive": { "file": "depth.intuitive.md", "status": "draft" },
    "beginner": { "file": "depth.beginner.md", "status": "draft" },
    "intermediate": { "file": "depth.intermediate.md", "status": "draft" },
    "advanced": { "notApplicable": true, "reason": "Planned for a later revision" },
    "research": { "notApplicable": true, "reason": "Out of scope for this concept" }
  },
  "definitionIds": ["definition.derivative-at-a-point"],
  "referenceIds": ["reference.example-calculus-textbook"],
  "provenance": {
    "authors": [],
    "aiAssistance": { "used": true, "description": "illustrative value only" },
    "sources": [],
    "reviews": []
  },
  "license": {
    "origin": "original",
    "copyrightHolder": "Karthikeyan",
    "creators": [{ "name": "Karthikeyan", "role": "owner and editor" }],
    "copyrightNotice": "Copyright © 2026 Karthikeyan",
    "id": "CC-BY-4.0",
    "url": "https://creativecommons.org/licenses/by/4.0/",
    "attribution": "Original educational content by Karthikeyan for MATHVERSE. Licensed under CC BY 4.0. https://creativecommons.org/licenses/by/4.0/",
    "ownershipBasis": "owner-edited-ai-assisted"
  }
}
```

The formula it would reference, shown as a formula object:

```json
{
  "latex": "f'(a)=\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}",
  "speech": "f prime of a equals the limit as h approaches zero of f of a plus h minus f of a, all divided by h",
  "variables": [
    { "name": "a", "meaning": "the point at which the derivative is taken" },
    { "name": "h", "meaning": "a nonzero increment" }
  ]
}
```

(The existence condition for this limit is stated in the actual concept; it is omitted from this structural illustration.)

## 16. Decisions recorded from this document

| ID | Decision |
|---|---|
| C-01 | `result` entity with `kind` (theorem, lemma, corollary, conjecture) |
| C-02 | Domain-free canonical IDs; classification is metadata |
| C-03 | Standalone typed relationship records; inverses derived |
| C-04 | Reviews bound to content hashes; edits invalidate reviews |
| C-05 | Exact and approximate numbers stored as typed strings |
| C-06 | Markdown converted to a renderer-neutral tree, not HTML |
| C-07 | No `deleted` status; use `supersededBy` |
| C-08 | Completeness profiles per `conceptKind`, with explicit `notApplicable` |
| C-09 | Licence, ownership and provenance recorded as structured metadata; third-party material tracked separately with its own licence; publication requires a current human rights review and owner approval (see `DECISIONS.md` L-01 to L-09) |

## 17. Open points

- Exact completeness profiles for each `conceptKind` (Phase 2).
- Exact constrained expression grammar (Phase 2, with `math-core`).
