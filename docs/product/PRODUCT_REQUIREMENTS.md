# MATHVERSE — Product Requirements

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Source of authority:** MATHVERSE Master Project Prompt (highest-level specification)

Priority labels used throughout: **MUST** (release blocker), **SHOULD** (important, can slip with a documented reason), **COULD** (valuable if time allows), **OUT** (explicitly excluded).

---

## 1. Vision

A Universe of Mathematics. No barriers. No boundaries. Just mathematics.

## 2. Mission

Make mathematics understandable, beautiful, interactive and enjoyable for everyone, from complete beginners to advanced researchers.

## 3. Target audiences

| Audience | What they need | What they must not meet |
|---|---|---|
| Visitors who dislike mathematics | A gentle, pressure-free reason to be curious | Exams, quizzes, jargon walls |
| Complete beginners | Intuition first, plain language, visual explanations | Unexplained notation |
| School students | Clear explanations that connect to what they study | Forced paths, grading |
| University students | Rigorous definitions, derivations, proofs | Oversimplification presented as truth |
| Independent learners | Self-directed navigation, honest prerequisites | Compulsory sequences |
| Mathematics enthusiasts | Connections between fields, beautiful phenomena | Shallow content |
| Advanced learners and researchers | Formal statements, assumptions, references, open problems | Hidden or missing rigour |

No audience is assumed to share a background. Every appropriate depth is directly reachable.

## 4. User needs

1. Understand a concept at the depth they choose, and change depth at any time.
2. See the concept, not only read it (dual coding).
3. Experiment by changing parameters and observing the result.
4. Trust that what they read is mathematically correct and honestly labelled (proven, conjectured, approximate).
5. Find things by browsing, searching or following connections.
6. Keep their own saved items private, on their own device.
7. Use the site on a phone, tablet or desktop, and offline for content they have cached.

## 5. Product principles

1. Mathematical correctness outranks everything else.
2. Content quality outranks page count. One excellent concept beats ten unfinished ones.
3. Animation exists to explain a mathematical phenomenon, never to decorate.
4. Curiosity, not compulsion. No manipulative engagement patterns.
5. Privacy by default. Nothing leaves the device.
6. Static-first. No server is needed to run the product.
7. Honest labelling. Exact results, approximations, conjectures and heuristics are always distinguished.

## 6. Non-negotiable requirements

These come directly from the master specification and may not be changed in any phase without explicit owner approval.

| ID | Requirement | Priority |
|---|---|---|
| NN-01 | Completely free | MUST |
| NN-02 | No login or registration | MUST |
| NN-03 | No subscription or premium tier | MUST |
| NN-04 | No advertisements | MUST |
| NN-05 | No AI features of any kind (chatbot, generation, APIs, external AI services) | MUST |
| NN-06 | No AI-generated content **served or produced at runtime**: the product never generates content with AI while a visitor uses it. Authored content may be developed with AI assistance only under the human review, verification and provenance rules (decisions P-01 and L-06, owner clarification 2026-12-20) | MUST |
| NN-07 | No mandatory backend | MUST |
| NN-08 | No mandatory personal information | MUST |
| NN-09 | Core mathematical functionality works locally in the browser | MUST |
| NN-10 | Desktop, tablet and mobile web browser support | MUST |
| NN-11 | Offline functionality for downloaded or cached content | MUST |
| NN-12 | Architecture prepared for future Flutter mobile and desktop apps | MUST |

## 7. Functional requirements

### 7.1 Content and knowledge system

| ID | Requirement | Priority |
|---|---|---|
| FR-C01 | Content stored as static, validated, platform-independent files (JSON and Markdown) | MUST |
| FR-C02 | Every concept has a stable canonical ID that never changes once published | MUST |
| FR-C03 | Relationships between entities use explicit, typed relationship types | MUST |
| FR-C04 | One canonical concept may appear under multiple classifications without duplication | MUST |
| FR-C05 | Content statuses: Researching, Draft, Mathematically verified, Editorially reviewed, Animation verified, Published, Needs revision | MUST |
| FR-C06 | Only content that has passed the required review statuses can be published | MUST |
| FR-C07 | Each statement is labelled as proven theorem, conjecture, hypothesis, approximation, heuristic or numerical observation where relevant | MUST |
| FR-C08 | Five explanation depths: Intuitive, Beginner, Intermediate, Advanced, Research | MUST |
| FR-C09 | Content is validated at build time by schema; invalid content fails the build | MUST |
| FR-C10 | References and licensing information recorded for every sourced claim | MUST |
| FR-C11 | Formulas stored in a portable format, not as React markup | MUST |
| FR-C12 | Licence, authorship, source and modification information stored in content metadata | MUST |
| FR-C13 | A Credits and Licensing page, generated from content metadata | MUST |
| FR-C14 | No content is published until ownership, permissions, attribution and licence compatibility are verified (rights review) | MUST |
| FR-C15 | Third-party material keeps its original licence and attribution and is never automatically relicensed | MUST |
| FR-C16 | AI-assisted content is human-reviewed before publication, with provenance records (human author or editor, AI assistance, source material, human contribution, ownership basis) | MUST |
| FR-C17 | Documentation is classified Internal, Public or Confidential; only Public documentation may carry CC BY 4.0, and Internal and Confidential documents never appear in public output | MUST |
| FR-C18 | No external contribution is accepted for publication until a contributor agreement exists | MUST |
| FR-C19 | A contact mechanism for rights, corrections and takedown requests is shown as "pending" until a real monitored address exists, and is active before the first public content release | MUST |
| FR-C20 | A dependency inventory (package, version, licence, source, obligations) is maintained and verified against the MIT licence and the distribution plans | MUST |
| FR-C21 | The first-publication requirements are mandatory release gates, enforced by the build where automatable | MUST |
| FR-C22 | An accurate privacy notice is published before the first public content release; it does not claim that nobody processes any data (the host may process standard request data) | MUST |
| FR-C23 | The Credits and Licensing page discloses AI assistance factually: a plain statement of how AI assistance was used in developing the project, and per item whether it was used and that a human reviewed it (decision P-03) | MUST |

### 7.2 Mathematical computation

| ID | Requirement | Priority |
|---|---|---|
| FR-M01 | All computation runs in the browser | MUST |
| FR-M02 | Visitor-entered expressions evaluated only by a constrained parser; never by arbitrary code execution | MUST |
| FR-M03 | Exact results and numerical approximations are visibly distinguished | MUST |
| FR-M04 | Expensive computation runs in Web Workers | SHOULD |
| FR-M05 | Shared test cases exist so a future Flutter implementation can be checked against the web implementation | MUST |
| FR-M06 | Boundary conditions, invalid input and numerical precision are tested | MUST |

### 7.3 Visualization and animation

| ID | Requirement | Priority |
|---|---|---|
| FR-V01 | Visualizations are described by a specification format separate from any renderer | MUST |
| FR-V02 | Every animation has a stated learning objective and mathematical model | MUST |
| FR-V03 | Where appropriate: play, pause, reset, speed, timeline, step progression, parameter sliders, numeric inputs, zoom, pan, rotate, formula display, live values | MUST |
| FR-V04 | Rendering strategies for SVG, Canvas and Three.js behind a common abstraction | MUST |
| FR-V05 | Three.js and other heavy libraries are lazy-loaded | MUST |
| FR-V06 | Reduced-motion preference respected, with an equivalent non-animated presentation | MUST |
| FR-V07 | Alternative data representation (table or text description) for each visualization | MUST |

### 7.4 Navigation and discovery

| ID | Requirement | Priority |
|---|---|---|
| FR-N01 | Local full-text search over a build-time index, no server | MUST |
| FR-N02 | Browse by domain and subject | MUST |
| FR-N03 | Navigate by relationships between concepts | MUST |
| FR-N04 | Direct access to any depth; no compulsory path | MUST |
| FR-N05 | Light and dark mode | MUST |

### 7.5 Local personalization (My Universe)

| ID | Requirement | Priority |
|---|---|---|
| FR-U01 | Save favourites, notes and experiment states on the device only | MUST |
| FR-U02 | Export all local data to a file | MUST |
| FR-U03 | Import a previously exported file | SHOULD |
| FR-U04 | Delete all local data in one action | MUST |
| FR-U05 | Automatic cross-device sync | OUT |

## 8. Non-functional requirements

Measurable targets are defined in `docs/quality/PERFORMANCE_AND_ACCESSIBILITY.md`. Targets there are goals to be verified by measurement, not guarantees.

| ID | Requirement | Priority |
|---|---|---|
| NFR-01 | Reading and navigation remain fast regardless of visualization complexity | MUST |
| NFR-02 | Initial route loads without any 3D or heavy visualization library | MUST |
| NFR-03 | Full keyboard operability | MUST |
| NFR-04 | Screen-reader compatibility, including accessible mathematics | MUST |
| NFR-05 | Accessible colour contrast in both themes | MUST |
| NFR-06 | Responsive from small phones to large desktops | MUST |
| NFR-07 | Works offline for cached content via Service Worker | MUST |
| NFR-08 | Compatible, stable dependency versions; each added library justified (purpose, maintenance, licence, size, compatibility) | MUST |
| NFR-09 | Automated tests for mathematics, content validation, visualizations, accessibility | MUST |
| NFR-10 | No third-party tracking or analytics without explicit approval | MUST |

## 9. Primary modules

| # | Module | One-line purpose | Initial release |
|---|---|---|---|
| 1 | Discover | Spark curiosity and offer entry points | MUST (minimal) |
| 2 | Explore Mathematics | Browse domains and subjects | MUST |
| 3 | Concept Explorer | Deep, multi-depth concept pages | MUST |
| 4 | Visual Lab | Interactive mathematical experiments | MUST |
| 5 | Mathematical Connections | See how concepts relate | SHOULD |
| 6 | Real-World Mathematics | Applications of concepts | SHOULD |
| 7 | Proofs and Theorems | Statements, proofs, derivations | SHOULD |
| 8 | Patterns and Fractals | Visual exploration of patterns | COULD (first release) |
| 9 | Search | Local search | MUST |
| 10 | My Universe | Local favourites, notes, saved experiments | SHOULD |

Full per-module specifications are in `MODULE_SPECIFICATIONS.md`. Modules marked SHOULD or COULD are not built before the first complete experience (derivatives) exists and has passed review.

## 10. Cross-platform goals

- First application: React web app.
- Later: Flutter mobile and desktop apps consuming the same content repository, formulas, visualization specifications and shared test cases.
- The web and Flutter apps may render differently but share one mathematical source of truth.
- Flutter development is **OUT** of the initial release; preparing for it is a MUST.

## 11. Offline requirements

| ID | Requirement | Priority |
|---|---|---|
| OFF-01 | The application shell is cacheable and works offline after first load | MUST |
| OFF-02 | Content the visitor has opened is available offline | MUST |
| OFF-03 | The visitor can explicitly download content collections for offline use | SHOULD |
| OFF-04 | Cache versioning prevents stale or mismatched content | MUST |
| OFF-05 | The interface states clearly what is and is not available offline | SHOULD |

## 12. Privacy principles

1. No personal information is required to use any feature.
2. No accounts, so no account data.
3. Personal data (favourites, notes, saved experiments, preferences) stays on the visitor's device.
4. The visitor can export and delete all of it.
5. No third-party tracking. Any analytics proposal requires explicit owner approval and is not part of the initial scope.

Details: `docs/quality/SECURITY_AND_PRIVACY.md`.

## 13. Explicit exclusions

| Exclusion | Priority label |
|---|---|
| AI chatbot, AI tutor, AI search, explanations generated by AI at visit time, AI APIs and external AI services | OUT |
| Accounts, login, registration | OUT |
| Subscriptions, paywalls, premium tiers | OUT |
| Advertising, sponsored content | OUT |
| Application backend, runtime API server, database server | OUT |
| Runtime content-management dashboard | OUT |
| Automatic cross-device synchronization | OUT |
| Social features, comments, leaderboards | OUT |
| Streaks, badges for engagement, push notifications, forced quizzes | OUT |
| Native Flutter applications in the initial release | OUT |

## 14. Initial release scope

Included:

1. Static React web application with responsive shell, themes and routing.
2. Content infrastructure: schemas, validation, build pipeline.
3. Animation engine supporting at least SVG and Canvas strategies; Three.js strategy designed and prototyped only if needed by a released concept.
4. **One complete, exceptional mathematical experience: derivatives** (the benchmark concept), passing every acceptance check.
5. Modules 1, 2, 3, 4 and 9 at a working level, plus module 10 (My Universe) in its minimal local form (favourites, saved experiments, export, import, delete) because it is built in Phase 5. The FR-U requirements apply when it ships.
6. Offline support for the app shell and opened content.
7. A reviewed set of concepts growing toward the 60–100 target in `INITIAL_CONTENT_ROADMAP.md`. The target is a plan, not a promise; the quality bar decides what ships.

Not included in the first release unless the quality bar for the above is met: modules 5–8 and My Universe beyond its minimal form, 3D-heavy experiences, Flutter apps.

## 15. Future expansion scope

- Remaining modules at full depth.
- Advanced mathematical experiences (3D surfaces, manifolds, complex functions, topology).
- Large content expansion across all domains.
- Flutter mobile and desktop applications.
- Optional downloadable content packs.
- Localization into other languages (requires a content review process per language).

Anything needing a backend (sync, accounts, community features) stays out of scope and requires a new owner-approved decision.

## 16. Acceptance criteria

### 16.1 Product level

The initial release is acceptable only when all are true:

1. Every MUST requirement in this document is met or has an owner-approved written exception.
2. No exclusion in section 13 has been violated.
3. Every published concept has passed mathematical verification and editorial review.
4. Every published visualization has passed animation verification.
5. The derivative benchmark passes (see `TESTING_STRATEGY.md`): for f(x) = x², f′(x) = 2x; f′(3) = 6; the tangent at x = 3 is y = 6x − 9; the visualization agrees with these exact results.
6. The application works on current desktop and mobile browsers, and offline for cached content.
7. Accessibility checks pass (keyboard, screen reader, contrast, reduced motion).
8. Automated tests pass in continuous integration.
9. Documentation is current.

### 16.2 Final quality questions (from the master specification)

For every feature: Is the mathematics correct? Is the content understandable? Does the visual reveal the concept? Does the animation improve understanding? Is the interaction meaningful? Does it work on different devices? Is it accessible? Has it been tested? Is it documented? If any answer is no, the feature is not finished.

## 17. Traceability

Each requirement ID above is referenced by `MODULE_SPECIFICATIONS.md`, `TESTING_STRATEGY.md` and the phase acceptance criteria in `DEVELOPMENT_ROADMAP.md`. If a requirement changes, those documents must be updated in the same change and the reason recorded in `docs/DECISIONS.md`.

## 18. Open points carried forward

See `docs/planning/REPOSITORY_ASSESSMENT.md`, section 5a (hosting, tooling versions). Tracked legal and operational tasks (contributor agreement, trademark, legal advice, monitored contact address) are in `docs/planning/LEGAL_OPERATIONAL_RISK_REGISTER.md` and do not block development. Content authorship, ownership and licensing are resolved; see `docs/DECISIONS.md` (L-01 to L-09).
