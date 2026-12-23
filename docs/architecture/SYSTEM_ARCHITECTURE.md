# MATHVERSE — System Architecture

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Related:** `PROJECT_STRUCTURE.md`, `CONTENT_ARCHITECTURE.md`, `ANIMATION_ARCHITECTURE.md`, `docs/DECISIONS.md`

> **Versions.** This document fixes *which* technologies are used and *why*. It deliberately does not pin version numbers. Exact versions are selected and verified for mutual compatibility at the start of Phase 1 (see `PHASE_1_SPECIFICATION.md`), as the master specification requires.

---

## 1. Architectural principles

1. **Static-first.** The product is a set of static files. Any static host can serve it.
2. **Browser does the work.** All mathematics, search and personalization run on the visitor's device.
3. **Content is data.** Mathematical content lives in validated, platform-independent files, never inside React components.
4. **Computation is separate from rendering.** Mathematical results are produced by framework-free TypeScript and consumed by renderers.
5. **Specification over code.** Visualizations are described by data (specs); renderers interpret them.
6. **Lazy by default.** Heavy libraries load only when a page needs them.
7. **Simple until proven otherwise.** No abstraction is added without a concrete current need.

## 2. System overview

```
                    DEVELOPMENT TIME                         BUILD TIME
   ┌────────────────────────────────────────┐   ┌─────────────────────────────────────┐
   │ Authors write content (JSON/Markdown)  │   │ 1. Validate content against schemas │
   │ Engineers write code and tests         │──▶│ 2. Run mathematical test vectors    │
   │ Reviewers set status                   │   │ 3. Check links, IDs, relationships  │
   └────────────────────────────────────────┘   │ 4. Generate indexes + search index  │
                                                 │ 5. Bundle app (code-split)          │
                                                 │ 6. Generate service-worker manifest │
                                                 └───────────────┬─────────────────────┘
                                                                 ▼
                                                    Static files (HTML, JS, JSON, assets)
                                                                 ▼
                                                    Static host / CDN (no server logic)
                                                                 ▼
   ┌──────────────────────────── VISITOR'S BROWSER ────────────────────────────────────┐
   │  React app ── Router ── UI state                                                   │
   │     │                                                                              │
   │     ├─ Content loader ─▶ fetches static JSON chunks on demand                      │
   │     ├─ Search ─▶ local FlexSearch index (lazy)                                     │
   │     ├─ Math engine (math-core) ─▶ main thread or Web Worker                        │
   │     ├─ Visualization engine ─▶ SVG / Canvas / Three.js (lazy)                      │
   │     ├─ Persistence ─▶ IndexedDB (data) + LocalStorage (small prefs)                │
   │     └─ Service Worker ─▶ Cache Storage (offline)                                   │
   └────────────────────────────────────────────────────────────────────────────────────┘
```

## 3. Where each operation happens

| Operation | Development | Build time | Browser runtime | Visitor's device (stored) |
|---|---|---|---|---|
| Write content and code | ✔ | | | |
| Content schema validation | ✔ (editor, local command) | ✔ (blocks build) | | |
| Mathematical test vectors | ✔ | ✔ (blocks build) | | |
| Review-status enforcement | | ✔ | | |
| Relationship and ID integrity checks | ✔ | ✔ | | |
| Search index generation | | ✔ | | |
| Bundling and code splitting | | ✔ | | |
| Service-worker manifest | | ✔ | | |
| Formula rendering (KaTeX) | | | ✔ | |
| Evaluating visitor expressions | | | ✔ (constrained parser) | |
| Numerical and symbolic computation | | | ✔ (main thread or worker) | |
| Rendering visualizations | | | ✔ | |
| Searching | | | ✔ (local index) | |
| Favourites, notes, saved states | | | ✔ | ✔ (IndexedDB) |
| Theme, depth, motion preferences | | | ✔ | ✔ (LocalStorage) |
| Cached offline content | | | ✔ | ✔ (Cache Storage) |

## 4. What does not require a backend

Everything in the initial release and in `PRODUCT_REQUIREMENTS.md`:

- Reading all content, at all depths.
- All interactive visualizations and experiments.
- All mathematical computation.
- Search.
- Favourites, notes, saved experiments, export and import.
- Offline use.
- Light and dark themes.

A static host is still required to serve files. "No backend" means no application logic, authentication, database or API on the server.

## 5. Future functionality that would require a backend (OUT of scope)

Recorded so that nobody introduces it silently:

| Capability | Why it needs a backend | Status |
|---|---|---|
| Cross-device sync | Needs identity and storage | OUT |
| Accounts | Needs authentication | OUT |
| Shared or public user galleries | Needs storage and moderation | OUT |
| Comments or discussion | Needs storage and moderation | OUT |
| Runtime content editing dashboard | Needs auth and database | OUT |
| Usage analytics | Needs collection endpoint; conflicts with privacy principles | OUT (needs explicit owner approval) |

## 6. Application layers

| Layer | Responsibility | Depends on |
|---|---|---|
| **UI shell** | Layout, navigation, theme, depth selector, shared components | Design tokens, router |
| **Feature modules** | The ten product modules | UI shell, content loader, math engine, viz engine |
| **Content loader** | Fetch, cache and resolve content by canonical ID | Content package output, schemas (types) |
| **Math engine** | Pure mathematical computation | None (framework-free) |
| **Visualization engine** | Interpret specs, drive animation, render | Math engine, specs |
| **Persistence** | Local data access | Browser storage APIs |
| **Offline layer** | Caching strategy | Service Worker |

Dependency rule: lower layers never import upper layers. The math engine imports nothing from React or the DOM.

## 7. Component system

- React with function components and hooks.
- TypeScript in strict mode.
- Components are split into: **primitives** (button, dialog, tooltip), **patterns** (concept header, depth selector, formula block, visualization frame), and **features** (module-specific screens).
- Styling uses Tailwind CSS with a **design-token layer** (CSS custom properties) so light and dark themes, and future Flutter parity, are driven by named tokens. Details in `DESIGN_SYSTEM.md`.
- No mathematical content is hard-coded in components. Components receive content objects.
- UI animation uses Motion for interface transitions only. Mathematical animation is handled by the visualization engine (`ANIMATION_ARCHITECTURE.md`). The two systems stay separate.

## 8. Routing

**Decision:** client-side routing with clean URLs (not hash URLs), using a standard React routing library.

| Route family | Example |
|---|---|
| Home / Discover | `/`, `/discover` |
| Explore | `/explore`, `/explore/<domain>` |
| Concept | `/concept/<slug>` with optional `?depth=` and `#section` |
| Visual Lab | `/lab`, `/lab/<experiment-slug>` with parameters in the query string |
| Proofs | `/proofs`, `/proofs/<slug>` |
| Connections | `/connections`, `/connections/<id>` |
| Real World | `/real-world`, `/real-world/<slug>` |
| Patterns | `/patterns`, `/patterns/<slug>` |
| Search | `/search?q=` |
| My Universe | `/my-universe` |
| Credits and Licensing | `/credits` |

Rules:
- Slugs are human-readable; **canonical IDs are the stable identity**, and old slugs redirect.
- Route modules are code-split.
- The static host must serve the app shell for unknown paths (single-page-app fallback). A hosting requirement.
- **Open evaluation (Phase 1):** build-time prerendering of concept pages for faster first paint and link previews. Recommended only if measurement shows a benefit and it does not complicate the architecture.

## 9. State management strategy

State is categorized, and each category uses the simplest tool:

| Category | Examples | Where it lives |
|---|---|---|
| Shareable state | Concept, depth, experiment parameters | **URL** (route, query string, hash) |
| Server-like data | Content objects | Loader with in-memory cache; no global store |
| Local UI state | Panel open, hover | Component state |
| App-wide UI state | Theme, reduced-motion override, search dialog open | A small store (a lightweight state library) or context |
| Persistent personal data | Favourites, notes, saved states | IndexedDB through a thin repository module |
| Animation state | Time, playing, parameter values | Owned by the visualization controller, outside React render |

Rules: no global store for content; no Redux-scale tooling; animation frame state is never held in React state per frame.

## 10. Mathematical engine

Package: `math-core` (framework-free TypeScript).

- **Constrained expression parsing (refined by decision SP-01).** Visitor expressions are parsed by a **project-owned parser for a small closed grammar** and evaluated by a project interpreter with exact and approximate result types. Math.js supplies numeric function implementations behind an explicit whitelist; its expression parser is not exposed to visitor input. No `eval`, no `Function`, no dynamic code. Grammar, limits and tests: `docs/quality/SECURITY_AND_PRIVACY.md` section 5.
- **Exact vs numerical.** Results carry a type: `exact` (symbolic, rational, integer) or `approximate` (floating point with stated precision). The UI must label them.
- **Symbolic work.** Nerdamer (lazy-loaded) only where symbolic manipulation is needed and Math.js is insufficient. Each use is justified in `DECISIONS.md`.
- **Dedicated algorithms.** Where numerical behaviour matters (root finding, integration, difference quotients, fractal iteration) the project implements documented, tested algorithms with stated error behaviour.
- **Workers.** Expensive tasks (dense sampling, fractal iteration, large simulations) run in Web Workers behind a typed message interface. Workers return results; they do not touch the DOM.
- **Test vectors.** Every public function has language-neutral test vectors in `packages/test-vectors`, reused later to validate Flutter/Dart implementations.

## 11. Visualization engine

Detailed in `ANIMATION_ARCHITECTURE.md`. Summary of architectural commitments:

- A visualization is described by a **spec** (data) validated by a schema.
- A **controller** owns time, parameters and playback; it calls `math-core` to compute frames.
- **Renderers** (SVG, Canvas, Three.js) implement a common interface and draw what the controller computes.
- Heavy renderers and libraries load only when needed (dynamic import).
- Reduced-motion and alternative representations are part of the engine contract, not an afterthought.

## 12. Content repository

Package: `content` (data) with schemas in `schemas`. Full model in `CONTENT_ARCHITECTURE.md`.

- Source files: JSON for structured metadata, Markdown for prose, linked by canonical IDs.
- No React imports in the content repository.
- **Build output:** per-concept chunks (loaded on demand), a lightweight global index (domains, subjects, concept list, relationships), and a search index.
- A **content manifest** with content hashes supports offline cache versioning and integrity checks.
- Status enforcement: the production build includes only content whose status permits publication. Draft content is visible only in development builds.

## 13. Search architecture

- FlexSearch, built at **build time**, serialized, and loaded lazily on first search interaction.
- Indexed fields: names, alternative names, summaries, keywords, notation synonyms, domain names, theorem statements. Full proof bodies are *not* indexed in the initial release (size); this is revisited if needed.
- Result ranking is textual relevance plus editor-set weights. No popularity or tracking signals.
- Index size is monitored against the budget in `PERFORMANCE_AND_ACCESSIBILITY.md`.
- Works offline once the index is cached.

## 14. Local persistence

| Data | Store | Notes |
|---|---|---|
| Favourites, notes, saved experiment states | IndexedDB | Versioned schema with migrations |
| Theme, depth default, reduced-motion override | LocalStorage | Small values only |
| Cached content | Cache Storage | Managed by the service worker |

- A thin repository module is the only code that touches storage APIs.
- Every saved record is JSON, includes a schema version, and references content by **canonical ID** (so it survives slug changes).
- **Export:** one action produces a single JSON file of all personal data. **Import:** validates against a schema before applying. **Delete:** one action clears all personal stores.
- Storage may be unavailable or cleared (private browsing, browser settings). The app handles this gracefully and says so.
- No personal data is ever sent anywhere.

## 15. Offline strategy

- A Service Worker, generated with a maintained tool such as Workbox (via a Vite plugin), is used instead of hand-rolled caching, unless Phase 1 evaluation finds a reason otherwise.
- **Precache:** app shell, core styles, routing code, global index.
- **Runtime cache:** concept chunks and visualization chunks as visited; search index after first use.
- **Optional offline packs (SHOULD):** visitor-triggered download of a domain's content.
- **Versioning:** the content manifest and build hash identify the cache generation; old caches are removed on activation; the user is told when an update is available and applies it deliberately rather than being force-reloaded mid-experiment.
- The interface shows what is available offline.

## 16. Static build process

1. Install with a lockfile (reproducible).
2. Lint and type-check (`tsc --noEmit`).
3. Validate content (schemas, unique IDs, relationship targets exist, status rules, references present, licence and provenance metadata, publication gate).
4. Run mathematical test vectors against `math-core`.
5. Run unit tests.
6. Generate content chunks, global index, search index, credits and licensing data, and manifest.
7. Bundle the app with code splitting.
8. Generate the service-worker precache manifest.
9. Check bundle-size budgets.
10. Run browser and accessibility tests against the built output in CI.

A failure in steps 2–5, 9 or 10 fails the build.

## 17. Hosting and deployment

**Requirement:** any host that serves static files, supports single-page-app fallback, allows setting HTTP headers, and serves over HTTPS.

**Decision criteria** (to choose a host; none is chosen in Phase 0): cost, headers support (CSP, caching), SPA fallback, custom domain, build integration, privacy practices, lock-in risk, longevity. This choice is an open item for the owner.

**Deployment:** continuous integration builds the site and publishes the static output. Releases are tagged. Rollback means redeploying a previous build.

**Headers (target):**
- A strict Content Security Policy, with no third-party origins required.
- Long-term caching for hashed assets; short or revalidated caching for the app shell and manifest.
- Standard hardening headers.

## 18. Testing architecture

Summarized here; full strategy in `TESTING_STRATEGY.md`.

| Level | Tool | Scope |
|---|---|---|
| Unit | Vitest | Pure functions, utilities, stores |
| Mathematical | Vitest + shared test vectors | Algorithms, formulas, examples |
| Content validation | Schema validators in tooling | Every content file |
| Component | Vitest with a DOM test environment | UI patterns |
| Browser end-to-end | Playwright | Journeys, responsive layouts, offline |
| Accessibility | Automated checks in Playwright + manual audit | Keyboard, screen reader, contrast |
| Visual regression | Playwright screenshots | Layout and visualization output |
| Performance | Budget checks and profiling | Bundle size, load, frame time |

## 19. Security posture (summary)

Static site with no accounts and no server logic dramatically reduces the attack surface. Key controls: constrained expression parsing, strict CSP, dependency review with lockfile, content integrity via manifest hashes, no third-party scripts. Details in `SECURITY_AND_PRIVACY.md`.

## 20. Future Flutter compatibility

Flutter apps consume the same **content repository output** (JSON), **formula strings**, **visualization specs** and **test vectors**. They implement their own renderers and math routines and are validated against the shared vectors. Nothing in `content`, `schemas`, `math-core` algorithms documentation or `test-vectors` may assume React or the DOM.

## 21. Technology decisions (to be recorded in `DECISIONS.md`)

| ID | Decision | Alternatives considered |
|---|---|---|
| A-01 | Static-first SPA, no application backend | Server-rendered app; backend-as-a-service |
| A-02 | Vite as build tool | Other bundlers; meta-frameworks |
| A-03 | Client-side routing with clean URLs | Hash routing; framework routing |
| A-04 | URL as the primary store of shareable state | Global store for everything |
| A-05 | Small store for app-wide UI state; no heavy state framework | Redux-style tooling |
| A-06 | Constrained expression parsing; Nerdamer only where needed. Refined by SP-01: project-owned closed-grammar parser, Math.js for whitelisted numeric functions | Exposing Math.js's parser to input; using `eval` (rejected, unsafe) |
| A-07 | Web Workers for expensive computation | Main-thread only |
| A-08 | Build-time FlexSearch index, lazy loaded | Runtime-built index; hosted search (rejected, backend) |
| A-09 | IndexedDB for data, LocalStorage for small preferences | Cookies (rejected); LocalStorage for all |
| A-10 | Workbox-based service worker via build plugin | Hand-written service worker |
| A-11 | Specs separated from renderers | Renderer-specific configuration |
| A-12 | Prerendering of concept pages: deferred to Phase 1 measurement | Always prerender; never prerender |

## 22. Open points

- Choice of static host (owner decision).
- Prerendering evaluation (Phase 1).
- Package manager and Node version confirmation (Phase 1).
- Exact state library choice (Phase 1; small and maintained).
