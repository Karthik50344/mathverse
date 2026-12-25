# MATHVERSE — Decision Records

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Status:** Living document. Extended as Phase 0 documents are completed and in every later phase.
**Rule:** the approved technology stack is never changed silently. Any change to an **Approved** decision needs the owner's approval and a new entry that supersedes the old one.

## How to read this file

- **Approved:** decided by the owner (directly or through the master specification).
- **Proposed:** recommended in the Phase 0 documents. **No entries remain Proposed:** the owner approved the Phase 0 deliverables on 2026-12-22, so every Proposed decision became Approved.
- **Pending:** an open question with a recommendation.

Each entry gives: Decision, Reason, Alternatives considered, Benefits, Trade-offs, Consequences.

---

## Part 1: Product and ownership decisions

### P-01 — "No AI" applies to the product, not to the way it is built
**Status:** Approved (owner, 2026-12-20)
- **Decision:** MATHVERSE contains no AI features: no chatbot, no AI-generated runtime content, no AI APIs or external AI services. Claude may be used to develop code, documentation and mathematical content.
- **Reason:** The owner clarified the master specification's intent: nothing AI-related inside the delivered project.
- **Alternatives considered:** Human-only authorship of all content (rejected by the owner).
- **Benefits:** Faster development; the product stays free of AI dependencies and costs.
- **Trade-offs:** Correctness cannot rely on the author. Verification must be independent of authorship.
- **Consequences:** Reviews bound to content hashes (C-04); author cannot be sole verifier; test vectors for every example; owner approves publication. Authorship of AI-assisted material raises copyright questions (see `docs/legal/CONTENT_LICENSING.md` section 8 and L-06).

### P-02 — Initial release scope: one complete experience first
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** The first release delivers derivatives as one fully complete experience plus modules 1, 2, 3, 4 and 9 at a working level. Other modules follow only after quality gates pass.
- **Reason:** The master specification: one exceptional experience over ten unfinished ones.
- **Alternatives considered:** Building all ten modules at low depth.
- **Benefits:** Quality; early validation of the content and animation pipelines.
- **Trade-offs:** Smaller first release.
- **Consequences:** Roadmap phases 4 to 6 are sequenced accordingly.

---

### P-03 — Honest public wording about AI: "no AI features", with factual disclosure of AI assistance
**Status:** Approved (made on the owner's delegation; owner approval of Phase 0, 2026-12-22; the owner may still change it)
- **Decision:** Public text says the product has **no AI features**, never "no AI" or anything implying AI was not used in building it. The Credits and Licensing page discloses factually how AI assistance was used in developing the project and, per item, whether it was used and that a human reviewed it.
- **Reason:** Content and code are developed with AI assistance (P-01). A public claim of "no AI" would be misleading. The project's principles require honesty, and provenance records already exist (L-06).
- **Alternatives considered:** Saying "no AI" (misleading); disclosing nothing (opaque).
- **Benefits:** Trust; consistency between claims and practice.
- **Trade-offs:** Some visitors may react to the disclosure; the owner may prefer less prominence.
- **Consequences:** Requirement FR-C23; `CONTENT_LICENSING.md` section 9; Phase 1 credits generation; wording check in the homepage text.

## Part 2: Licensing and ownership decisions

All decisions in this part are **Final and Approved** by the owner on 2026-12-20 (source: *MATHVERSE — Final Licensing and Ownership Decisions*). Policy text: `docs/legal/CONTENT_LICENSING.md`. This is operational policy, not legal advice.

### L-01 — Original educational content licensed CC BY 4.0
**Status:** Approved (owner, 2026-12-20, final)
- **Decision:** These original materials are licensed under CC BY 4.0 (`CC-BY-4.0`, https://creativecommons.org/licenses/by/4.0/), subject to ownership and rights verification: mathematical explanations, educational articles, diagrams and illustrations, animations, mathematical visualizations, visualization specifications, original mathematical test vectors, and public educational documentation. The licence covers only rights MATHVERSE is entitled to license. Mathematical facts, formulas and methods that may not be copyrightable are not made exclusively owned by this policy.
- **Reason:** Maximizes sharing and reuse for education while requiring credit.
- **Alternatives considered:** CC BY-SA (share-alike limits reuse); CC BY-NC (restricts use); CC0 (no credit); all rights reserved (contradicts the mission).
- **Benefits:** Permissive, widely understood, suited to educational material.
- **Trade-offs:** Not withdrawable for copies already received; anyone may reuse with credit, including commercially.
- **Consequences:** Rights review before publication; licence metadata on every item (V-23); Credits and Licensing page.

### L-02 — Source code licensed MIT, maintained separately
**Status:** Approved (owner, 2026-12-20, final)
- **Decision:** The website's original source code is licensed under MIT, with notice `Copyright © 2026 Karthikeyan`. The MIT licence is maintained separately from the content licence. Third-party dependencies retain their licences and notices.
- **Reason:** Creative Commons does not recommend its licences for software; MIT is simple and permissive.
- **Alternatives considered:** Apache-2.0 (explicit patent grant); GPL (copyleft).
- **Benefits:** Simplicity; compatible with permissive dependencies.
- **Trade-offs:** No patent grant, no copyleft protection.
- **Consequences:** Root `LICENSE` and `LICENSE-CONTENT` are separate files; dependency licence check (Phase 1); visualization renderer code is MIT while the visualization specification and what it shows are CC BY 4.0.

### L-03 — Third-party material keeps its own licence
**Status:** Approved (owner, 2026-12-20, final)
- **Decision:** Third-party material never inherits CC BY 4.0. For each item record: creator or rights holder, source, licence, required attribution, permission evidence, modifications, commercial reuse permitted, redistribution permitted. Do not publish if licensing conditions are unknown, incompatible or unverified.
- **Reason:** Legal compliance and fairness to creators.
- **Alternatives considered:** Only original material (too restrictive); relicensing everything (not permitted).
- **Benefits:** Legal clarity and trust.
- **Trade-offs:** Intake process and records for every item.
- **Consequences:** `provenance.thirdPartyMaterials`; `docs/legal/THIRD_PARTY_ATTRIBUTION.md`; V-24; `CREDITS.md`.

### L-04 — Copyright ownership: Karthikeyan, individual ownership
**Status:** Approved (owner, 2026-12-20, final)
- **Decision:** MATHVERSE is personally owned by Karthikeyan. Notice: `Copyright © 2026 Karthikeyan. All rights reserved, except where a separate licence is expressly stated.` It applies only to materials for which Karthikeyan has the necessary legal rights, not to third-party materials, independently licensed dependencies or other people's contributions.
- **Reason:** Clear single owner for a solo project.
- **Alternatives considered:** Organization or company ownership (none exists).
- **Benefits:** Simplicity.
- **Trade-offs:** Personal rather than organizational ownership; moving to an organization later requires an assignment.
- **Consequences:** `COPYRIGHT` file; `copyrightHolder` field in metadata; V-23.

### L-05 — MATHVERSE brand reserved
**Status:** Approved (owner, 2026-12-20, final)
- **Decision:** The MATHVERSE name, logo, official brand identity and distinctive brand marks are reserved and not licensed under CC BY 4.0. The content licence does not permit implying endorsement, affiliation or sponsorship. Trademark searches and registration are handled separately under applicable Indian law. No registered-trademark status is claimed unless registration is obtained.
- **Reason:** Protect the identity of the project.
- **Alternatives considered:** Licensing the brand openly.
- **Benefits:** Prevents confusion about official status.
- **Trade-offs:** Reusers cannot use the name or logo without permission.
- **Consequences:** No ® symbol or registration wording; trademark availability investigation and registration deferred (L-11).

### L-06 — AI-assisted authorship requires provenance and human verification
**Status:** Approved (owner, 2026-12-20, final)
- **Decision:** AI-assisted content must undergo human review and verification before publication. Provenance records identify the human author or editor, AI assistance, source material, human creative contribution and revisions, mathematical verification status, ownership and permission basis, and publication licence. AI-generated or AI-assisted material is not assumed to be copyrightable or owned by MATHVERSE. Only license material to the extent MATHVERSE has the necessary rights.
- **Reason:** Copyright treatment of AI-assisted material is unsettled and varies by jurisdiction; accuracy must not rest on the author.
- **Alternatives considered:** Treating all content as owner-authored without records.
- **Benefits:** Defensible records; honest licensing.
- **Trade-offs:** More metadata and review effort.
- **Consequences:** `aiAssistance`, `humanContribution` and `ownershipBasis` fields; validation V-26; qualified legal advice before commercial reliance, tracked as L-12.

### L-07 — Contributor agreement before external contributions
**Status:** Approved (owner, 2026-12-20, final)
- **Decision:** Before accepting external contributions for publication, establish a contributor agreement covering contributor identity and authorship, ownership, permission or licence granted to MATHVERSE, permission to publish under the applicable licence, third-party material and attribution responsibilities, and rights to modify, maintain and distribute. Submission does not transfer copyright.
- **Reason:** Prevents ownership ambiguity.
- **Alternatives considered:** Assuming contributions transfer to the project.
- **Benefits:** Clear rights.
- **Trade-offs:** Delays accepting outside contributions.
- **Consequences:** `CONTRIBUTING.md` states no external contribution is accepted until the agreement exists; preparing the agreement is deferred until external contributions are to be accepted (L-10).

### L-08 — Publication gate and irrevocability awareness
**Status:** Approved (owner, 2026-12-20, final)
- **Decision:** No content is published until ownership, permission, attribution and licence checks pass. A completed rights review precedes publication and covers: ownership or licensing authority, mathematical accuracy, source and attribution requirements, licence compatibility, editorial approval, animation and visualization accuracy where applicable, and accessibility and technical quality. A missing or unverified licence blocks publication. CC BY 4.0 permissions cannot simply be withdrawn for copies already received.
- **Reason:** The licence is effectively irrevocable once copies exist.
- **Alternatives considered:** Post-publication review.
- **Benefits:** Errors caught before they spread.
- **Trade-offs:** Slower publication.
- **Consequences:** Build-time gate (V-23 to V-27); rights review record bound to the content hash; Phase 1 implements the gate before any content exists.

### L-09 — Documentation classification: Internal by default
**Status:** Approved (owner, 2026-12-20, final)
- **Decision:** Only public educational documentation is licensed CC BY 4.0. Internal planning documents, private records, confidential information, security details, unpublished research and personal information are not automatically covered. Documentation is classified (Internal, Public, Confidential) before publication. All Phase 0 documents are Internal.
- **Reason:** Planning and security material is not meant for reuse.
- **Alternatives considered:** Licensing all of `docs/` CC BY 4.0 (earlier proposal, withdrawn).
- **Benefits:** Prevents accidental release.
- **Trade-offs:** Classification headers to maintain.
- **Consequences:** Classification header on every document; V-28; the public counterpart is the Credits and Licensing page.

### L-10 — Contributor agreement: deferred until external contributions are accepted
**Status:** Approved (owner, 2026-12-20, final). Register: LO-01.
- **Decision:** Defer the contributor agreement until MATHVERSE starts accepting external contributions. It does not block current development. Before accepting any external contribution for publication, prepare an appropriate agreement (L-07 lists what it must cover).
- **Reason:** There are no external contributors now; drafting it earlier adds administration without benefit.
- **Alternatives considered:** Drafting it now.
- **Benefits:** Effort goes to development.
- **Trade-offs:** Outside contributions cannot be accepted until it exists.
- **Consequences:** Contribution gate CG-01; `CONTRIBUTING.md` states that no external contribution is accepted; qualified review of the agreement is recommended when it is prepared.

### L-11 — Trademark: investigation and registration deferred
**Status:** Approved (owner, 2026-12-20, final). Register: LO-02.
- **Decision:** Defer trademark registration and formal availability investigation. MATHVERSE may continue to use its name and proposed logo during development. Do not claim trademark registration or imply exclusive trademark protection. Revisit before any significant public or commercial launch.
- **Reason:** Registration is a cost and administration step that is not needed for development.
- **Alternatives considered:** Investigating and registering now.
- **Benefits:** No delay to development.
- **Trade-offs:** Someone else could adopt a similar name in the meantime; the name's availability is unverified.
- **Consequences:** Launch gate LG-01; CI check against registration claims in public output (FP-09); `COPYRIGHT` and `CONTENT_LICENSING.md` wording updated.

### L-12 — AI-assisted authorship: controls retained, not a development blocker
**Status:** Approved (owner, 2026-12-20, final). Register: LO-03.
- **Decision:** Retain the provenance records and the publication verification gate (L-06). Do not assume AI-assisted material is automatically copyrightable or owned by MATHVERSE. Prefer independently researched, human-reviewed and mathematically verified original content. Seek qualified legal advice before relying commercially on uncertain AI-assisted copyright ownership. This must not unnecessarily block development.
- **Reason:** Legal treatment is unsettled and varies; quality and correctness are the main priorities anyway.
- **Alternatives considered:** Blocking AI-assisted content; ignoring the issue.
- **Benefits:** Development proceeds while records and checks protect the owner.
- **Trade-offs:** Ownership of some material may be uncertain until advice is taken.
- **Consequences:** V-26; guideline 7c in `CONTENT_GUIDELINES.md`; launch gate LG-02; first-publication gate FP-04.

### L-13 — Rights, corrections and takedown contact: designed, pending owner input
**Status:** Approved (owner, 2026-12-20, final). Register: LO-04.
- **Decision:** Do not invent a contact address or show a placeholder as real. A simple mechanism is designed (`docs/legal/RIGHTS_AND_CORRECTIONS_CONTACT.md`). It stays marked **pending** until the owner provides an actual monitored address. It must be completed before the first public content release.
- **Reason:** A real, monitored channel is needed for rights and correction requests, but a fake one would be harmful.
- **Alternatives considered:** Contact form (needs a backend or third party); placeholder address (rejected).
- **Benefits:** Honest state; no false promises.
- **Trade-offs:** Cannot publish until the owner supplies an address.
- **Consequences:** Site configuration `rightsContact`; validation V-29; first-publication gate FP-01.

### L-14 — Internal and public documentation kept distinct
**Status:** Approved (owner, 2026-12-20, final). Register: LO-05. Refines L-09.
- **Decision:** Project planning, architecture, internal decisions, development notes and operational documents are INTERNAL by default and are never published automatically under CC BY 4.0. Original educational documentation intended for public use may be released under CC BY 4.0 after review. The distinction between internal project documentation and public educational resources is maintained.
- **Reason:** Prevents accidental release and licensing of internal material.
- **Alternatives considered:** Treating all of `docs/` as public.
- **Benefits:** Clear boundary.
- **Trade-offs:** Classification and review effort.
- **Consequences:** Classification headers; V-28; public educational material is authored as content with full licence metadata, separate from `docs/`.

### L-15 — Dependency licences resolved in Phase 1 with an inventory
**Status:** Approved (owner, 2026-12-20, final). Register: LO-06.
- **Decision:** Resolve during Phase 1 after dependencies are selected. Maintain a dependency inventory with package name, version, licence, source and relevant obligations. Verify compatibility with the MIT-licensed source and the project's distribution plans. Do not introduce dependencies with unknown or incompatible licences without review.
- **Reason:** Licences cannot be judged before dependencies are chosen.
- **Alternatives considered:** Choosing licences first.
- **Benefits:** Decision on facts.
- **Trade-offs:** Inventory upkeep.
- **Consequences:** `docs/legal/DEPENDENCY_INVENTORY.md`; `check:licenses`; Phase 1 work packages; gate FP-06.

### L-16 — First-publication requirements are mandatory release gates
**Status:** Approved (owner, 2026-12-20, final).
- **Decision:** The first-publication requirements are mandatory release gates (FP-01 to FP-10). Separate gates apply to significant public or commercial launch (LG-01, LG-02) and to accepting external contributions (CG-01). Where automatable they are enforced by the build.
- **Reason:** Publishing, launching and outside contributions are the moments when legal and operational risk becomes real.
- **Alternatives considered:** Gating all development; no gates.
- **Benefits:** Development is free; publication is safe.
- **Trade-offs:** The first public release waits on owner-supplied items such as the contact address.
- **Consequences:** `LEGAL_OPERATIONAL_RISK_REGISTER.md` section 3; roadmap milestones M-FIRSTPUB, M-LAUNCH, M-CONTRIB.

### L-17 — Legal and operational tasks are tracked, not blockers; nothing invented
**Status:** Approved (owner, 2026-12-20, final).
- **Decision:** Legal and operational tasks are tracked in a register with status, responsible action and deadline or milestone. They are not reasons to stop development. Development continues, including Phase 1, without waiting for deferred legal tasks. No legal details, contact information, registrations or permissions are invented.
- **Reason:** Mathematical accuracy, content and animation quality, privacy, accessibility and reliable engineering are the main priorities.
- **Alternatives considered:** Resolving all legal items first.
- **Benefits:** Momentum without risk.
- **Trade-offs:** The owner must act on the register at the right milestones.
- **Consequences:** `docs/planning/LEGAL_OPERATIONAL_RISK_REGISTER.md`; roadmap milestones.

## Part 3: Architecture decisions

### A-01 — Static-first single-page application, no application backend
**Status:** Approved (master specification)
- **Decision:** The product is static files served by any static host; all computation, search and personalization run in the browser.
- **Reason:** Required by the specification: free, no accounts, no mandatory backend, offline-capable.
- **Alternatives considered:** Server-rendered application; backend-as-a-service.
- **Benefits:** Low cost, simple hosting, privacy by default, offline support.
- **Trade-offs:** No sync or accounts; content changes need a new build.
- **Consequences:** Features needing a server are out of scope (`SYSTEM_ARCHITECTURE.md` section 5).

### A-02 — Vite as the build tool; React and TypeScript
**Status:** Approved (master specification)
- **Decision:** React with TypeScript (strict) built with Vite. Exact versions are chosen and verified at the start of Phase 1.
- **Reason:** Specified stack.
- **Alternatives considered:** Meta-frameworks (more server-oriented than needed).
- **Benefits:** Fast development; first-class code splitting.
- **Trade-offs:** Client-side routing and rendering require attention to first-load performance.
- **Consequences:** Prerender evaluation in Phase 1 (A-12).

### A-03 — Client-side routing with clean URLs
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Standard routing library with clean URLs; the host must provide single-page-app fallback.
- **Reason:** Clean, shareable links.
- **Alternatives considered:** Hash routing (works on any host, ugly URLs).
- **Benefits:** Readable links.
- **Trade-offs:** Host requirement.
- **Consequences:** Host selection criteria include SPA fallback.

### A-04 — URL is the primary store of shareable state
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Concept, depth and experiment parameters live in the URL.
- **Reason:** Shareable, bookmarkable, no accounts.
- **Alternatives considered:** Global store for everything.
- **Benefits:** Deep links; simple state.
- **Trade-offs:** URL design discipline.
- **Consequences:** Parameter encoding in `ANIMATION_ARCHITECTURE.md`.

### A-05 — Small state store only for app-wide UI state
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** No heavy state framework; content is loaded through a loader with cache.
- **Reason:** Avoid unnecessary complexity.
- **Alternatives considered:** Redux-style tooling.
- **Benefits:** Less code; fewer dependencies.
- **Trade-offs:** Must resist adding global state casually.
- **Consequences:** Exact library chosen in Phase 1.

### A-06 — Constrained expression parsing; Nerdamer only where needed
**Status:** Approved (master specification: no arbitrary code execution)
- **Decision:** Constrained parsing with no `eval`. Nerdamer is lazy-loaded and used only when symbolic work needs it. **Refined by SP-01:** the visitor-facing parser is a project-owned closed-grammar parser, and Math.js supplies whitelisted numeric functions (the technology list is unchanged).
- **Reason:** Safety and mathematical correctness.
- **Alternatives considered:** Writing a parser from scratch; `eval` (rejected).
- **Benefits:** Safe, tested library.
- **Trade-offs:** Library bundle size; whitelist maintenance.
- **Consequences:** Grammar, limits and tests in `docs/quality/SECURITY_AND_PRIVACY.md` section 5 (SP-01); final whitelist in Phase 2.

### A-07 — Web Workers for expensive computation
**Status:** Approved (master specification)
- **Decision:** Dense sampling, fractal iteration and heavy simulations run in workers behind a typed message interface.
- **Reason:** Keep the interface responsive.
- **Alternatives considered:** Main-thread computation.
- **Benefits:** Smooth interaction.
- **Trade-offs:** Message-passing complexity.
- **Consequences:** `math-core` must be worker-safe.

### A-08 — Build-time FlexSearch index, lazy loaded
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Search index generated at build and loaded on first search.
- **Reason:** No server; fast local search.
- **Alternatives considered:** Runtime-built index; hosted search (rejected, needs a backend).
- **Benefits:** Offline search.
- **Trade-offs:** Index size grows with content.
- **Consequences:** Size budgets; proof bodies not indexed initially.

### A-09 — IndexedDB for data, LocalStorage for small preferences
**Status:** Approved (master specification)
- **Decision:** All personal data stays local; one thin repository module accesses storage; records reference canonical IDs and carry a schema version.
- **Reason:** Privacy; offline.
- **Alternatives considered:** Cookies (rejected); LocalStorage for everything.
- **Benefits:** Robust storage; no personal data leaves the device.
- **Trade-offs:** No sync; storage can be cleared by the browser.
- **Consequences:** Export, import and delete features (FR-U02 to FR-U04).

### A-10 — Service worker generated with Workbox via a build plugin
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Use a maintained tool rather than a hand-written service worker, unless Phase 1 evaluation finds a reason otherwise.
- **Reason:** Caching bugs are costly and subtle.
- **Alternatives considered:** Hand-written service worker.
- **Benefits:** Tested patterns.
- **Trade-offs:** Dependency.
- **Consequences:** Versioned caches tied to the content manifest.

### A-11 — Visualization specifications are separate from renderers
**Status:** Approved (master specification)
- **Decision:** Visualizations are data (specs); SVG, Canvas and Three.js renderers interpret them.
- **Reason:** Future Flutter compatibility; testability.
- **Alternatives considered:** Renderer-specific configuration.
- **Benefits:** Shared source of truth.
- **Trade-offs:** Spec format design effort.
- **Consequences:** Defined in `ANIMATION_ARCHITECTURE.md`.

### A-12 — Prerendering of concept pages deferred to Phase 1 measurement
**Status:** Pending
- **Decision:** Evaluate whether build-time prerendering improves first paint and link previews enough to justify its complexity.
- **Reason:** Avoid premature complexity.
- **Alternatives considered:** Always prerender; never prerender.
- **Benefits of waiting:** Decision based on measurement.
- **Trade-offs:** Possible later rework.
- **Consequences:** Phase 1 evaluation task.

### A-13 — Monorepo with workspaces; pnpm recommended
**Status:** Pending (confirm against the owner's environment in Phase 1)
- **Decision:** Single repository with `apps/`, `packages/`, `content/`, `tools/`, `e2e/`, `docs/`.
- **Reason:** Shared content and tests across future clients, simple for a small team.
- **Alternatives considered:** Multiple repositories; a single flat app.
- **Benefits:** One place; atomic changes across content, schemas and code.
- **Trade-offs:** Slightly more tooling.
- **Consequences:** `PROJECT_STRUCTURE.md` dependency rules enforced by lint.

### A-14 — Phase 0 documents do not pin library versions
**Status:** Approved (specification: stable, mutually compatible versions at implementation time)
- **Decision:** Versions are selected and verified when Phase 1 begins.
- **Reason:** Version facts from memory may be out of date.
- **Alternatives considered:** Pinning in Phase 0.
- **Benefits:** Accuracy.
- **Trade-offs:** One more Phase 1 task.
- **Consequences:** Phase 1 includes a compatibility check.

---

## Part 4: Content decisions

### C-01 — `result` entity with a `kind`
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Theorem, lemma, corollary and conjecture are one entity type with `kind`; conjectures can never have proofs.
- **Reason:** Distinguish proven results from conjectures consistently.
- **Alternatives considered:** Separate entity types.
- **Benefits:** One schema; simple queries.
- **Trade-offs:** Conjecture is added beyond the master list.
- **Consequences:** Build rule in `CONTENT_ARCHITECTURE.md` section 2.1.

### C-02 — Domain-free canonical IDs
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** `concept.derivative`, not `concept.calculus.derivative`; classification is metadata.
- **Reason:** One concept can belong to several domains; IDs must never change.
- **Alternatives considered:** Domain-prefixed IDs.
- **Benefits:** Stable identity; no duplicates.
- **Trade-offs:** Ambiguous names need qualifiers.
- **Consequences:** Duplicate-name detection (V-07).

### C-03 — Standalone typed relationship records
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Relationships are separate edge records; inverses derived at build time.
- **Reason:** Explicit, validated, no double bookkeeping.
- **Alternatives considered:** Embedding links in each entity.
- **Benefits:** Validation (acyclic prerequisites, no duplicates).
- **Trade-offs:** More files.
- **Consequences:** Relationship type table in `CONTENT_ARCHITECTURE.md` section 6.2.

### C-04 — Reviews bound to content hashes
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** A review records the hash of what was reviewed; edits invalidate it automatically.
- **Reason:** "Verified" must mean the current text was verified.
- **Alternatives considered:** Manual status management.
- **Benefits:** Prevents unreviewed edits from shipping.
- **Trade-offs:** Typo fixes force a re-review decision.
- **Consequences:** Hash check in the publication rules (V-17).

### C-05 — Exact and approximate numbers as typed strings
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** `{kind, value, tolerance}` rather than bare floats.
- **Reason:** Keep exact and numerical results distinct and preserve precision.
- **Alternatives considered:** JSON numbers.
- **Benefits:** No silent rounding; portable to Dart.
- **Trade-offs:** Parsing needed.
- **Consequences:** Warning rule V-20.

### C-06 — Markdown converted to a renderer-neutral tree
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Build output is a structured tree, not HTML.
- **Reason:** Flutter and web must share content.
- **Alternatives considered:** HTML output.
- **Benefits:** Platform independence.
- **Trade-offs:** Each client implements rendering.
- **Consequences:** Directive set defined in `CONTENT_ARCHITECTURE.md` section 7.

### C-07 — No `deleted` status; use `supersededBy`
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Merged or replaced entities remain with a pointer; URLs redirect.
- **Reason:** IDs are never reused; saved user data must stay resolvable.
- **Alternatives considered:** Deleting files.
- **Benefits:** Stable references.
- **Trade-offs:** Retired files remain in the repository.
- **Consequences:** Validation V-19.

### C-08 — Completeness profiles per concept kind
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Required sections depend on `conceptKind`; omissions must be explicit with a reason.
- **Reason:** Master specification: adapt structure to the subject, but never call incomplete content complete.
- **Alternatives considered:** One universal template.
- **Benefits:** Honest completeness.
- **Trade-offs:** Profiles to maintain.
- **Consequences:** Profiles defined in Phase 2.

### C-09 — Licence and rights as structured metadata
**Status:** Approved (implements L-01 to L-03)
- **Decision:** `license` and provenance objects on every entity, asset, visualization specification and test-vector file; third-party materials tracked individually; a human `rights` review and owner publication approval required for publication.
- **Reason:** Make the licensing policy enforceable at build time.
- **Alternatives considered:** Policy in prose only.
- **Benefits:** Automatic credits page; no unverified publication.
- **Trade-offs:** Extra metadata work.
- **Consequences:** Validation V-23 to V-28; production build fails on a published item with missing or unverified licence; generated `credits.json`.

---

## Part 5: Verification and animation decisions

All entries in this part became Approved when the owner approved the Phase 0 deliverables on 2026-12-22.

### MV-01 — Oracle independence for expected values
**Status:** Approved (master specification: no LLM or probabilistic source of mathematical truth)
- **Decision:** Expected values in test vectors come from hand derivation, cited sources, closed forms, independent implementations, computer algebra output or known constants. Never from the code under test, and never from a language model.
- **Reason:** Tests that reuse the implementation they test cannot find its errors; the specification forbids probabilistic sources of truth.
- **Alternatives considered:** Using library output as the oracle.
- **Benefits:** Tests can actually detect errors; clear provenance of every expectation.
- **Trade-offs:** More effort per vector.
- **Consequences:** `oracle` field in every vector; verification records name the method (`MATHEMATICAL_VERIFICATION.md` section 3).

### MV-02 — Language-neutral JSON test vectors with typed expected values
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Vectors are JSON with exact, approximate, error or undefined expectations, a recorded oracle and a category.
- **Reason:** The same vectors must verify the web and future Flutter implementations.
- **Alternatives considered:** Test code embedded in one language.
- **Benefits:** Portable, reviewable, and traceable.
- **Trade-offs:** Needs a small shared runner per platform.
- **Consequences:** `packages/test-vectors`; CC BY 4.0 data.

### MV-03 — Justified tolerances, never widened to force a pass
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Each approximate expectation carries a tolerance with a one-line justification; a failing test triggers investigation, not a larger tolerance.
- **Reason:** Prevents hiding numerical defects.
- **Alternatives considered:** Global default tolerance.
- **Benefits:** Honest numerical claims.
- **Trade-offs:** Tolerances take thought.
- **Consequences:** Tolerance record in every approximate vector.

### MV-04 — Property-based tests and mutation meta-tests complement fixed vectors
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Identities and algorithms are also tested over many generated inputs, and the vector set is periodically checked by deliberately breaking implementations.
- **Reason:** Fixed examples miss unexpected inputs; mutation checks prove the tests can fail.
- **Alternatives considered:** Fixed vectors only.
- **Benefits:** Broader coverage; trust in the tests themselves.
- **Trade-offs:** Extra tooling and a library to review for licence.
- **Consequences:** Library chosen in Phase 2 with licence review.

### AN-01 — Render loop and per-frame state outside React
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** A framework-free controller owns time, parameters and the scene; React mounts the frame and controls and reads throttled snapshots.
- **Reason:** Per-frame React state causes needless re-rendering and jank.
- **Alternatives considered:** Everything in React state.
- **Benefits:** Smooth animation; testable controller.
- **Trade-offs:** Two mental models (controller and UI).
- **Consequences:** Lint boundary: no React in `viz/controller`.

### AN-02 — One JSON file per visualization with the spec embedded
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** The visualization entity file contains its envelope and `spec`.
- **Reason:** One source of truth; no split between metadata and spec.
- **Alternatives considered:** Separate spec files.
- **Benefits:** Simpler validation and review.
- **Trade-offs:** Larger files.
- **Consequences:** `CONTENT_ARCHITECTURE.md` updated; open point closed.

### AN-03 — Math labels in an HTML overlay using KaTeX
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Formula labels are positioned HTML over the drawing surface, not drawn inside SVG or canvas.
- **Reason:** Consistent typography and assistive-technology access.
- **Alternatives considered:** Math inside SVG foreignObject; canvas text.
- **Benefits:** Reliable rendering and accessibility.
- **Trade-offs:** Label positioning code.
- **Consequences:** Overlay layer in every renderer.

### AN-04 — Renderer-neutral `SceneData` with semantic roles
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Models output mathematical-coordinate primitives with roles; renderers map roles to design tokens.
- **Reason:** Separates mathematics from drawing; enables golden scene tests and Flutter reuse.
- **Alternatives considered:** Renderer-specific model output.
- **Benefits:** Verifiable, portable, themeable.
- **Trade-offs:** Primitive set must be designed and versioned.
- **Consequences:** `sceneSchemaVersion`; golden scene files.

### AN-05 — SVG default; Canvas for dense content; Three.js only for true 3D and lazy-loaded
**Status:** Approved (master specification: lazy-loaded 3D)
- **Decision:** Renderer choice follows the content and the lowest sufficient level.
- **Reason:** Balances accessibility, quality and performance.
- **Alternatives considered:** Canvas or WebGL for everything.
- **Benefits:** Accessible default; light initial bundle.
- **Trade-offs:** Multiple renderers to maintain.
- **Consequences:** Renderer contract and cross-renderer tests.

### AN-06 — Latest-request-wins worker protocol with transferable buffers and fallback
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Workers compute with the same model code; stale results are discarded; the main thread is a fallback.
- **Reason:** Responsiveness during interaction.
- **Alternatives considered:** Main-thread only; long-lived stateful workers.
- **Benefits:** Smooth interaction.
- **Trade-offs:** Protocol complexity.
- **Consequences:** Worker flag in the spec; protocol tests.

### AN-07 — Models stateless by default; stateful models use fixed logical steps and checkpoints
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Seeking is free for stateless models; simulations are reproducible via checkpoints.
- **Reason:** Deterministic, testable playback.
- **Alternatives considered:** Real-time stateful simulation only.
- **Benefits:** Reproducibility.
- **Trade-offs:** Stateful models need extra design effort.
- **Consequences:** Checkpoint design for stateful models.

### AN-08 — Logical time with interpolation in parameter space and log-magnitude steps toward limits
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Durations are logical seconds; every frame is a valid mathematical state.
- **Reason:** Frame-rate independence; honest approach to limits.
- **Alternatives considered:** Interpolating rendered frames; linear steps toward limits.
- **Benefits:** Correct, device-independent behaviour.
- **Trade-offs:** Some authoring care.
- **Consequences:** Interpolation rules in the spec format.

### AN-09 — Reduced motion means stepwise static presentation; no autoplay anywhere
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Continuous sequences become step-by-step with static key frames and a table; direct manipulation still updates immediately.
- **Reason:** Accessibility and calm interaction (master specification: respect reduced motion; no manipulative patterns).
- **Alternatives considered:** Merely shortening animations.
- **Benefits:** Inclusive by default.
- **Trade-offs:** Every spec needs a reduced-motion mode.
- **Consequences:** Build rejects specs without one.

### AN-10 — Verify visualizations at the data level
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Golden scene files, scene assertions and cross-renderer tests establish correctness; pixel regression guards layout only.
- **Reason:** Pixels cannot prove mathematics.
- **Alternatives considered:** Screenshot comparison as the main check.
- **Benefits:** Meaningful verification.
- **Trade-offs:** Golden files to maintain.
- **Consequences:** Phase 3 test harness.

## Part 6: Design and module decisions

Made on the owner's delegation (2026-12-20). All entries in this part became Approved when the owner approved the Phase 0 deliverables on 2026-12-22.

### DS-01 — Design tokens stored as data in `packages/design-tokens`
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Tokens live in a JSON source (DTCG style) and are generated into CSS custom properties; a Dart generator can be added later.
- **Reason:** The master specification requires Flutter-ready design; one data source prevents drift.
- **Alternatives considered:** Tokens only in CSS or Tailwind config.
- **Benefits:** Single source of truth; testable contrast.
- **Trade-offs:** A small extra package and a generation step.
- **Consequences:** Phase 1 WP3; lint rule against raw values.

### DS-02 — Self-hosted, subset fonts; no third-party font or icon services
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** All fonts and icons are served from the site itself.
- **Reason:** Privacy (no third-party requests), a strict content security policy and offline use.
- **Alternatives considered:** Third-party font CDN.
- **Benefits:** No external requests; consistent offline behaviour.
- **Trade-offs:** Font files must be managed and their licences verified.
- **Consequences:** Licence check recorded in the dependency inventory (L-15).

### DS-03 — Serif reading text, sans-serif interface
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Source Serif 4 for reading text and display headings, Inter for interface text, JetBrains Mono for code, KaTeX fonts for mathematics.
- **Reason:** A serif suits long mathematical reading and matches KaTeX; a sans-serif is clear in controls.
- **Alternatives considered:** Single sans-serif family; IBM Plex family.
- **Benefits:** Publication character with a clear interface.
- **Trade-offs:** Several font files to load.
- **Consequences:** Typeface licences verified in Phase 1 before use.

### DS-04 — Four accent hues by role, always with a non-colour cue
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Blue, amber, teal and violet carry meaning by role; every role also has a line style, marker, label or pattern.
- **Reason:** Accessibility and consistency across modules.
- **Alternatives considered:** More hues; colour-only coding.
- **Benefits:** Distinguishable by more than colour; restrained palette.
- **Trade-offs:** Limited palette.
- **Consequences:** Visualization roles table in the design system.

### DS-05 — Theme follows the system by default, with a visible toggle and no flash
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** System, Light and Dark options; the choice is applied before first paint.
- **Reason:** Respects visitor preference; avoids a wrong-theme flash.
- **Alternatives considered:** Dark only; light only.
- **Benefits:** Comfort and accessibility.
- **Trade-offs:** A tiny inline script allowed by a hash in the content security policy.
- **Consequences:** CSP design in Phase 1.

### DS-06 — A separate control-border token that meets 3:1
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Decorative borders stay subtle; edges of controls use a stronger token (measured 3.23 to 3.87 against surfaces).
- **Reason:** WCAG requires control boundaries at 3:1 against adjacent colours.
- **Alternatives considered:** One border token for everything.
- **Benefits:** Both a calm look and accessible controls.
- **Trade-offs:** Two tokens to manage.
- **Consequences:** Automated contrast tests.

### DS-07 — Gradients and grid texture are decorative only, never behind text; no glow
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Subtle gradients and a fading grid are allowed in hero and header areas only.
- **Reason:** Master specification forbids excessive glow and distraction; text contrast must be guaranteed.
- **Alternatives considered:** Rich gradients, particles.
- **Benefits:** Calm, readable, premium.
- **Trade-offs:** Less visual spectacle.
- **Consequences:** Rule in the design system do-not list.

### DS-08 — Six breakpoints plus container queries
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Layout responds to the viewport at fixed breakpoints and components respond to container width.
- **Reason:** Visualization frames appear in different containers.
- **Alternatives considered:** Viewport-only media queries.
- **Benefits:** Reusable, predictable components.
- **Trade-offs:** Requires modern container-query support (to be checked against target browsers in Phase 1).
- **Consequences:** Design from 320 CSS px.

### DS-09 — No bottom tab bar; a full-height menu sheet on small screens
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Primary navigation on mobile is a top bar with a menu button.
- **Reason:** Avoids conflicts with mobile browser controls and gestures.
- **Alternatives considered:** Bottom tab bar.
- **Benefits:** Simpler, fewer gesture conflicts.
- **Trade-offs:** One more tap to reach sections.
- **Consequences:** Navigation component spec.

### DS-10 — No toast notifications; inline messages and polite live regions
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Status appears next to its cause and is announced politely.
- **Reason:** Toasts disappear before many people can read them and are hard to use with assistive technology.
- **Alternatives considered:** Toast component.
- **Benefits:** Accessible, calm.
- **Trade-offs:** Slightly more layout work.
- **Consequences:** Messages component spec.

### MOD-01 — Hide empty domains and lists in production; no empty promises
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Production shows only published content; no 'coming soon' for content that does not exist.
- **Reason:** Honesty; the master specification forbids placeholder content presented as finished.
- **Alternatives considered:** Show all domains with placeholders.
- **Benefits:** Trustworthy site.
- **Trade-offs:** The site looks small at first.
- **Consequences:** Tests for empty-state behaviour.

### MOD-02 — Discovery prompts are concept fields; curation lists are validated data
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** A concept may carry a `discovery` object; a `curation` file orders featured prompts.
- **Reason:** Keeps prompts tied to verified concepts and avoids a new entity type.
- **Alternatives considered:** A separate prompt entity.
- **Benefits:** One source of truth; prompts inherit verification.
- **Trade-offs:** Concept files grow slightly.
- **Consequences:** `CONTENT_ARCHITECTURE.md` 5.3 and 5.14.

### MOD-03 — Graph and map layouts precomputed at build time, with a mandatory list alternative
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Layouts are produced by a deterministic algorithm at build time.
- **Reason:** Stable, testable and light at runtime; a list is accessible to everyone.
- **Alternatives considered:** Runtime physics layout.
- **Benefits:** Predictable output; no continuous simulation.
- **Trade-offs:** Layout changes require a rebuild.
- **Consequences:** Used by Explore and Connections.

### MOD-04 — Search keeps no query history by default
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Queries are neither stored nor sent anywhere.
- **Reason:** Privacy principles.
- **Alternatives considered:** Recent-searches list.
- **Benefits:** No personal data.
- **Trade-offs:** No convenience history.
- **Consequences:** Optional local history may be proposed later with a clear delete control.

### MOD-05 — My Universe notes are plain text; export and import use versioned, validated JSON
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** No HTML or rich text in notes.
- **Reason:** Safety and portability.
- **Alternatives considered:** Rich text notes.
- **Benefits:** Simple, safe, Flutter-compatible.
- **Trade-offs:** Less formatting.
- **Consequences:** Schema for export in Phase 2.

## Part 7: Content planning, performance and accessibility decisions

Made on the owner's delegation (2026-12-20). All entries in this part became Approved when the owner approved the Phase 0 deliverables on 2026-12-22.

### CR-01 — Quality gates decide what ships; the 60 to 100 count is a target, never a gate
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** The initial content plan lists 100 candidate concepts; only concepts that pass every publication check count, and the release may be smaller.
- **Reason:** The master specification prefers quality over page count.
- **Alternatives considered:** A fixed number of concepts to ship.
- **Benefits:** Protects mathematical quality.
- **Trade-offs:** The release size depends on review capacity.
- **Consequences:** Waves are gated; shortfalls reported honestly.

### CR-02 — Production in five waves, with derivatives alone as Wave 0
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Wave 0 derivatives; Wave 1 the calculus gateway (17); Wave 2 core breadth (23); Wave 3 (27); Wave 4 (32). The 60-concept lower bound is reached during Wave 3 (cumulative 68).
- **Reason:** One exceptional experience first, then broad coverage in dependency order.
- **Alternatives considered:** Building all domains in parallel; domain-by-domain completion.
- **Benefits:** Early validation of the pipeline; every domain appears early.
- **Trade-offs:** Derivative links to its prerequisites stay hidden until those are published.
- **Consequences:** `INITIAL_CONTENT_ROADMAP.md` sections 4 and 5; roadmap Phases 4 to 7.

### CR-03 — No Research depth in the initial release
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Research depth is planned only where literature can be cited; no initial concept has it.
- **Reason:** Honesty: research-level claims need citation and expert review.
- **Alternatives considered:** Planning Research depth for many concepts.
- **Benefits:** Avoids implying unsupported research-level knowledge.
- **Trade-offs:** Fewer advanced readers served at first.
- **Consequences:** Revisit per concept when literature is cited.

### CR-04 — Defer high-risk and Level 3-dependent topics
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Cardinality, conic sections, partial derivatives, differential equations, confidence intervals, hypothesis testing, roots of unity and the fundamental theorem of algebra are deferred.
- **Reason:** High interpretation risk, advanced proofs or the need for 3D experiences.
- **Alternatives considered:** Including them in the first 100.
- **Benefits:** Concentrates review effort where it is most reliable.
- **Trade-offs:** The initial release omits some popular topics.
- **Consequences:** Tracked in the deferred list.

### CR-05 — Settle notation and convention choices before writing related concepts
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** A notation register records choices such as whether 0 is a natural number, Fibonacci indexing, logarithm notation, population versus sample variance and others.
- **Reason:** Sources differ and concepts must not contradict each other.
- **Alternatives considered:** Deciding case by case while writing.
- **Benefits:** Consistency across the site.
- **Trade-offs:** Upfront decisions.
- **Consequences:** `INITIAL_CONTENT_ROADMAP.md` section 8; notation register in Phase 2.

### PA-01 — Formula accessibility via authored speech text, validated with real screen readers
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Formula containers expose reviewed speech text as the accessible name and hide the visual layer from assistive technology; MathML remains for copying.
- **Reason:** Assistive-technology support for MathML varies between combinations of browser and screen reader.
- **Alternatives considered:** Exposing MathML only; images of equations (rejected).
- **Benefits:** Consistent reading of reviewed text.
- **Trade-offs:** Less navigation inside a formula until validated alternatives exist.
- **Consequences:** Phase 1 validation task; decision may change based on results.

### PA-02 — WCAG 2.2 Level AA target, with 44 pixel touch targets where feasible
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Every page and component targets AA; touch targets aim for 44 by 44 CSS pixels (24 by 24 is the AA minimum).
- **Reason:** Inclusive by default.
- **Alternatives considered:** AA only; AAA throughout.
- **Benefits:** Broad accessibility.
- **Trade-offs:** Some design constraints.
- **Consequences:** `DESIGN_SYSTEM.md` and tests.

### PA-03 — Lab-based measurement; no visitor analytics
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Performance is measured with lab audits on reference profiles; no field data is collected.
- **Reason:** Privacy principles forbid tracking.
- **Alternatives considered:** Real-user monitoring.
- **Benefits:** No tracking.
- **Trade-offs:** Less real-world data.
- **Consequences:** Reference devices chosen in Phase 1.

### PA-04 — Budgets enforced in CI as starting points recalibrated after baselines
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** First-route JavaScript 150 KB, CSS 30 KB, fonts 150 KB and total 350 KB (compressed, excluding images) as starting points.
- **Reason:** Budgets prevent slow growth; numbers need measurement to be meaningful.
- **Alternatives considered:** No budgets; fixed budgets never revisited.
- **Benefits:** Early warning of bloat.
- **Trade-offs:** Budgets may need adjustment.
- **Consequences:** `check:size`; recalibration after Phase 1 and Phase 3.

### PA-05 — Evergreen browser support confirmed against features used
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Current Chrome, Edge, Firefox and Safari (desktop and mobile) and one major version back, finalized in Phase 1.
- **Reason:** Modern features (container queries, Web Workers, Service Workers) are needed.
- **Alternatives considered:** Supporting legacy browsers.
- **Benefits:** Smaller, simpler code.
- **Trade-offs:** Older browsers are unsupported.
- **Consequences:** Browser list set in Phase 1.

### PA-06 — No audio or sonification; every visualization has text, table, keyboard and reduced-motion alternatives
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Nothing depends on sound; each visualization has the full set of alternatives.
- **Reason:** Accessibility and simplicity.
- **Alternatives considered:** Sonified graphs.
- **Benefits:** Reliable alternatives.
- **Trade-offs:** No audio-based exploration.
- **Consequences:** Alternatives checklist in the animation guidelines.

### PA-07 — Preload only on intent or idle, never when save-data is requested
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Chunk preloading follows hover, focus or idle time and respects the save-data preference.
- **Reason:** Respect users' data and battery.
- **Alternatives considered:** Aggressive preloading.
- **Benefits:** Efficient use of bandwidth.
- **Trade-offs:** Slightly slower first interaction in some cases.
- **Consequences:** Performance section 3.4.

## Part 8: Testing, security and privacy decisions

Made on the owner's delegation. All entries in this part became Approved when the owner approved the Phase 0 deliverables on 2026-12-22.

### TS-01 — Tests run on the built output, served with production headers
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Browser, offline, accessibility, header and privacy tests run against the production build.
- **Reason:** Source-level tests miss build, caching and header problems.
- **Alternatives considered:** Testing only on the development server.
- **Benefits:** Tests reflect what visitors receive.
- **Trade-offs:** Slower tests.
- **Consequences:** Static test server applies production headers.

### TS-02 — Exact and approximate suites are separate; vectors must declare an independent oracle
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Exact and approximate behaviour have separate tests; vectors with the oracle `llm` or a self-reference are rejected.
- **Reason:** Implements MV-01 and the specification's rule about exact versus approximate.
- **Alternatives considered:** Mixed tests with loose tolerances.
- **Benefits:** Clear failures; honest numerical claims.
- **Trade-offs:** More vectors to write.
- **Consequences:** Vector schema and runner checks.

### TS-03 — Property-based tests and mutation meta-tests complement fixed vectors
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Generated-input tests and deliberate mutation checks run in the extended stages.
- **Reason:** They find unexpected inputs and prove the tests can fail.
- **Alternatives considered:** Fixed examples only.
- **Benefits:** Broader coverage and trust in the suite.
- **Trade-offs:** Extra tooling and run time.
- **Consequences:** Nightly and release-candidate stages.

### TS-04 — A network guard and a storage guard in every browser test
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Any request to another origin, any cookie, and any storage write outside the documented inventory fails the test.
- **Reason:** Enforces the privacy and security rules automatically.
- **Alternatives considered:** Manual review only.
- **Benefits:** Regressions caught immediately.
- **Trade-offs:** Some test setup.
- **Consequences:** `SECURITY_AND_PRIVACY.md` sections 4 and 11.

### TS-05 — Visual regression guards layout only; baselines change by reviewed commits
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Screenshot diffs are for layout and styling stability and are never evidence of correctness.
- **Reason:** Pixels cannot prove mathematics.
- **Alternatives considered:** Screenshot comparison as primary verification.
- **Benefits:** Stable layouts.
- **Trade-offs:** Baseline maintenance.
- **Consequences:** Deterministic rendering rules in the strategy.

### TS-06 — Flaky tests are defects; quarantine needs an owner and reason and never counts as passing
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Flaky or skipped tests are listed on every run.
- **Reason:** A suite people stop trusting protects nothing.
- **Alternatives considered:** Retrying until green.
- **Benefits:** Trustworthy results.
- **Trade-offs:** Pressure to fix flakes promptly.
- **Consequences:** CI reporting.

### SP-01 — Project-owned parser for a closed expression grammar
**Status:** Approved (owner approval of Phase 0, 2026-12-22; refines A-06)
- **Decision:** A small closed grammar is parsed and evaluated by project code with exact and approximate typing; Math.js supplies whitelisted numeric functions and its expression parser is not exposed to visitor input.
- **Reason:** Exact control over what can ever be evaluated; typed exactness from the start.
- **Alternatives considered:** Restricting Math.js's parser; using `eval` (rejected).
- **Benefits:** Smaller attack surface; exact-versus-approximate typing.
- **Trade-offs:** More code to test (mitigated by fuzzing and vectors).
- **Consequences:** Grammar and limits in the security document; Phase 2 implementation.

### SP-02 — Strict content security policy and supporting headers
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Strict script policy with a hash-allowed theme script, a documented inline-style-attribute exception, `no-referrer`, and the supporting header set, verified automatically.
- **Reason:** Limits script injection and leakage on a site with no server logic.
- **Alternatives considered:** Looser policy; no policy.
- **Benefits:** Strong baseline protection.
- **Trade-offs:** Libraries needing unsafe script evaluation are rejected; the style exception must be validated.
- **Consequences:** Host must support custom headers (H-01).

### SP-03 — No raw HTML in content; HTML-injection APIs banned
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Content becomes a renderer-neutral tree; text is escaped; one reviewed component renders sanitized KaTeX output; links and imports are strictly checked.
- **Reason:** Prevents script injection through content, URLs or imports.
- **Alternatives considered:** Allowing sanitized HTML in content.
- **Benefits:** Safe by construction; Flutter-compatible.
- **Trade-offs:** Less formatting freedom in content.
- **Consequences:** Lint rules and tests.

### SP-04 — Service worker security rules
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Same-origin, success-only caching, versioned caches, deliberate updates, validated messages.
- **Reason:** A service worker has long-lived influence over what visitors see.
- **Alternatives considered:** Aggressive caching and automatic takeover.
- **Benefits:** Predictable updates; no stale mixes.
- **Trade-offs:** Slightly slower update adoption.
- **Consequences:** Offline tests.

### SP-05 — Privacy notice before first publication; honest about host processing
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** An accurate privacy notice is published before the first public content release (gate FP-11). It states that MATHVERSE collects nothing itself and that the hosting provider may process standard request data.
- **Reason:** Honesty; a static host still sees requests.
- **Alternatives considered:** Claiming that no data is processed.
- **Benefits:** Trust and accuracy.
- **Trade-offs:** Notice must be updated when the host or features change.
- **Consequences:** Gate FP-11; LO-07; `/privacy` page in Phase 1.

### SP-06 — Supply-chain controls
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Minimal dependencies, pinned versions, disabled install scripts by default, advisory scans, software bill of materials, secret scanning, protected branches.
- **Reason:** Dependencies are the largest practical risk for a static site.
- **Alternatives considered:** Unpinned or unreviewed updates.
- **Benefits:** Fewer surprises.
- **Trade-offs:** Update effort.
- **Consequences:** CI stages and inventory.

### SP-07 — Documented local-data inventory with export, delete-all, clear-offline and reset
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** Every stored key and database is listed and every one can be exported or deleted.
- **Reason:** Privacy and visitor control.
- **Alternatives considered:** Undocumented storage.
- **Benefits:** Transparent and testable.
- **Trade-offs:** Storage guard maintenance.
- **Consequences:** `SECURITY_AND_PRIVACY.md` section 4.

### SP-08 — No third-party requests, analytics or advertising without explicit owner approval
**Status:** Approved (owner approval of Phase 0, 2026-12-22)
- **Decision:** None at runtime; any proposal needs owner approval, a privacy and threat assessment, a new decision and notice update first.
- **Reason:** Master specification and privacy principles.
- **Alternatives considered:** Analytics for improvement.
- **Benefits:** No tracking.
- **Trade-offs:** Less usage data (lab testing and participants instead).
- **Consequences:** Network guard (TS-04).

## Pending decisions

| ID | Question | Recommendation | Needed by |
|---|---|---|---|
| A-12 | Prerender concept pages? | Measure in Phase 1 | Phase 1 |
| A-13 | Package manager | pnpm, confirm against the owner's environment | Phase 1 |
| H-01 | Static hosting provider | Choose by the criteria in `SYSTEM_ARCHITECTURE.md` section 17 | Before the Phase 1 deployment task |

## Tracked legal and operational tasks

Not development blockers. Status, responsible action and milestone for each are in `docs/planning/LEGAL_OPERATIONAL_RISK_REGISTER.md`.

| Item | Decision | Status | Gate |
|---|---|---|---|
| LO-01 Contributor agreement | L-10 | Deferred | CG-01 |
| LO-02 Trademark | L-11 | Deferred | LG-01 |
| LO-03 AI-assisted authorship | L-12 | Open, controlled | FP-04, LG-02 |
| LO-04 Rights, corrections and takedown contact | L-13 | Pending owner input (a real monitored address) | FP-01 |
| LO-05 Public vs internal documentation | L-14 | Decided, operating | FP-08 |
| LO-06 Dependency licences | L-15 | Scheduled (Phase 1) | FP-06 |
| LO-07 Privacy notice and host data practices | SP-05 | Scheduled | FP-11 |

## Phase 1 approvals (owner, 23 December 2026)

- Build and test tools under MPL-2.0, BlueOak-1.0.0 and CC-BY-4.0 are approved for building and testing only, not for shipped code.
- Unit tests use the Node built-in test runner instead of Vitest.
- A small in-project router is used while the site has only a few simple pages.
- Zod 3.25 (imported as zod/v4) is kept for now. Upgrading to Zod 4 is a separate task.

## Zod upgrade (25 December 2026)

Zod was upgraded to 4.6.7 because pnpm audit reported GHSA-mrhx-c7xc-m3w5 for older versions.

## Project layout (owner approval, 25 December 2026)

The project stays in a single folder instead of apps/web and packages, because there is only one application.

## Deferred to Phase 2 (owner, 25 December 2026)

Code-split routes, screenshot comparison tests, and extra interface parts such as dialogs and tooltips.
