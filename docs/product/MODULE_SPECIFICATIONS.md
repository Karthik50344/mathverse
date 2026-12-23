# MATHVERSE — Module Specifications

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval). Design decisions here were made on the owner's delegation and are recorded in `docs/DECISIONS.md` (MOD-01 to MOD-05).
**Related:** `PRODUCT_REQUIREMENTS.md` (section 9), `USER_EXPERIENCE.md`, `DESIGN_SYSTEM.md`, `CONTENT_ARCHITECTURE.md`, `ANIMATION_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`

Each module below is specified separately because each has a different job and a different experience. They share components, tokens and the content model, but **not a page template**.

---

## 0. Overview

| # | Module | Experience in one phrase | Priority (initial release) | Planned phase |
|---|---|---|---|---|
| 1 | Discover | Wander into something fascinating | MUST (minimal) | 5 |
| 2 | Explore Mathematics | A map of the fields | MUST | 5 |
| 3 | Concept Explorer | A calm reading room with live figures | MUST | 4 and 5 |
| 4 | Visual Lab | An instrument workbench | MUST | 3 to 5 |
| 5 | Mathematical Connections | See how ideas link | SHOULD | 6 |
| 6 | Real-World Mathematics | Where the ideas are used, honestly | SHOULD | 6 |
| 7 | Proofs and Theorems | Follow a proof step by step | SHOULD | 6 |
| 8 | Patterns and Fractals | Generative geometry to explore | COULD | 7 |
| 9 | Search | Find anything fast, locally | MUST | 5 |
| 10 | My Universe | A private notebook on your device | SHOULD | 5 |

Supporting page (not a module): **Credits and Licensing** (`/credits`), specified in Phase 1 (`PHASE_1_SPECIFICATION.md`, WP8).

### 0.1 Rules shared by every module

1. **Published content only** appears in production (`CONTENT_ARCHITECTURE.md` section 8.2). Development builds may show unpublished items with a visible status.
2. **No empty promises (decision MOD-01).** In production a domain, module section or list with no published items is **not shown**. No "coming soon" claims for content that does not exist. Where a module needs a message, it states plainly what is currently available.
3. **No gates, accounts or tracking.** No personal data required; nothing leaves the device.
4. **Every depth is directly reachable.** No compulsory path; prerequisites are shown, never enforced.
5. **Honest labels:** content status, epistemic status, exact versus approximate.
6. **Accessibility baseline:** keyboard operation, visible focus, screen-reader support, reflow at 320 px, 200% zoom, reduced motion, contrast per `DESIGN_SYSTEM.md`, text alternatives for every visual.
7. **No manipulative patterns** (`PSYCHOLOGICAL_EXPERIENCE.md` section 4): no streaks, scores, urgency, infinite feeds or autoplay.
8. **Offline:** modules work offline for content already cached; the interface says what is available.
9. **Rights and corrections:** every content page links to the Credits and Licensing page and to the reporting route (which shows "pending" until the owner provides a monitored contact; `RIGHTS_AND_CORRECTIONS_CONTACT.md`).
10. **Performance:** no module's first view waits on a heavy library; budgets in `PERFORMANCE_AND_ACCESSIBILITY.md`.

---

## 1. Discover

**Purpose.** Spark curiosity. Give any visitor, especially one who dislikes mathematics, a reason to wonder, within seconds, with nothing asked of them.

**Target visitor.** People who dislike or fear mathematics; complete beginners; enthusiasts looking for something beautiful.

**User journey.**
1. The visitor opens Discover (also the homepage hero).
2. A **discovery prompt** appears: a short question paired with a light visual (for example, what happens when a curve is viewed ever closer).
3. They interact (drag, tap, slide) and watch something change.
4. They choose **Show me** at any time to see the answer; it is never withheld.
5. The reveal explains the idea at Intuitive depth and offers: **Go deeper** (concept page), **Another one** (next prompt), or **Stop**.
6. Related ideas are offered as suggestions, not a path.

**Content requirements.**
- Each prompt: a question in plain language, a visual (Level 1 or 2), a short reveal, a link to the full concept, and a stated learning objective.
- Prompts are authored as part of concepts (decision MOD-02): an optional `discovery` object on the concept (`question`, `visualizationId`, `revealDepth`, `editorialWeight`). Order and featured selection live in an editorial **curation list** (`content/curation/`), referencing published concept IDs only.
- Every claim in a prompt follows the normal content rules (sources, verification, rights review).

**Visual requirements.** Section character: wonder and open space, blue accent, a single large curve or construction on a faint grid; one idea per screen; generous whitespace (`DESIGN_SYSTEM.md` section 11).

**Animation requirements.** Level 1 or light Level 2. Starts paused or responds to touch, never autoplays; stepwise under reduced motion; every visual has a text description.

**Interaction requirements.** Direct manipulation; **Show me**, **Another one**, **Go deeper**. "Surprise me" chooses at random among published prompts; it uses no tracking and no personalization. Keyboard operable throughout.

**Data requirements.** Concept summaries and `discovery` fields from the global index; one curation list; visualization specs for the prompts. No user data.

**Technical dependencies.** React, router, design tokens; SVG renderer and visualization controller (lazy); Motion for interface transitions only; KaTeX if a prompt shows notation. State in the URL (`/discover/<prompt-slug>`).

**Accessibility.** The question and reveal are readable without the visual; the visual has a text alternative and, where it encodes numbers, a data table; "Surprise me" announces where it went; focus is managed on reveal.

**Acceptance criteria.**
1. Every prompt's answer is reachable in at most one interaction (**Show me**).
2. Every prompt links to a published concept page and has a stated learning objective.
3. No prompt appears unless its concept is published.
4. The first view loads without any heavy visualization library.
5. All prompts pass keyboard, screen-reader and reduced-motion checks.
6. Usability review with visitors who dislike mathematics: they can say what the prompt was about and reach more detail unaided.

---

## 2. Explore Mathematics

**Purpose.** Let visitors browse the territory: which fields exist, how they divide, and what is in each.

**Target visitor.** School and university students finding a topic; independent learners orienting themselves.

**User journey.** Open Explore → see the **field map** of domains → pick a domain → see its subjects and concepts → open a concept. Alternatively switch to the **list view** and filter.

**Content requirements.** Domains, subjects, concept summaries, classifications (primary and additional), depth availability, "has visualization" flag. Domain and subject overview texts where published. Only published concepts are counted and listed; **domains with no published concepts are hidden in production** (MOD-01).

**Visual requirements.** Section character: a map of fields, teal accent, constellation-like layout of domains, medium density. Cards follow the design system (no engagement counters).

**Animation requirements.** None beyond interface transitions. No decorative motion on the map.

**Interaction requirements.** Map and list views with a toggle; filters (domain, content kind, depth available, has visualization); sorting alphabetically or by editorial order (never by popularity). Keyboard: nodes reachable in a logical order, arrow keys optional, `Enter` opens.

**Data requirements.** `index.json` (domains, subjects, concept summaries, classifications). The map layout is **precomputed at build time** with a deterministic algorithm so it is stable and testable (MOD-03).

**Technical dependencies.** Router, content loader, SVG, design tokens. D3's layout utilities may be used at **build time** only.

**Accessibility.** The list view is a first-class alternative and is the default for assistive technology users when requested; map nodes are real links; no information only on the map; filter changes announce result counts.

**Acceptance criteria.**
1. Every published concept is reachable from Explore under each of its classifications.
2. Counts shown equal the count of published concepts (tested).
3. Map and list show identical content.
4. No hidden-empty-domain regressions: a domain with zero published concepts does not render in production (tested).
5. Keyboard-only and screen-reader walkthrough passes.

---

## 3. Concept Explorer

**Purpose.** Help a visitor understand one concept at the depth they choose, with figures they can manipulate and formal detail when they want it.

**Target visitor.** Everyone, at different depths: beginners to researchers.

**User journey.** Arrive by link, search or browse → read the explanation at the chosen depth → interact with the embedded visualization → check the formal definition, examples, derivation, proof → follow related concepts or go deeper.

**Content requirements.** The full concept entity: summary, why it matters, depths, definition, notation, properties, examples, derivations, results and proofs, visualizations, applications, misconceptions, assumptions and limitations, advanced exploration, references, relationships. Status badge and epistemic labels. "How to cite this page" using the stored attribution text (CC BY 4.0 for original content). A "Report a problem" link to the reporting route.

**Visual requirements.** Section character: a calm reading room. Source Serif 4 reading text at a 68-character measure, minimal decoration, callouts for definitions, theorems, intuition, warnings, misconceptions and limitations. Two-region layout on wide screens (text and visualization), single column on narrow.

**Animation requirements.** Level 1 and 2 visualizations embedded in context, lazy-loaded, paused until the visitor acts. Reduced-motion stepwise mode.

**Interaction requirements.**
- **Depth selector** (Intuitive to Research), one control, preserves scroll position at the nearest section and announces "Showing the Beginner explanation".
- Table of contents; collapsible sections (first-read sections open by default).
- Notation pop-overs with definitions.
- Prerequisites shown as information, never blocking.
- Deep links to depth and section (`/concept/<slug>?depth=...#section`).
- Copy LaTeX on display formulas.

**Data requirements.** `concepts/<id>.json` chunk, embedded entities, the renderer-neutral content tree, visualization specs, relationship summaries.

**Technical dependencies.** KaTeX, content-tree renderer, visualization engine (lazy), router, depth preference in LocalStorage (small, optional).

**Accessibility.** Correct heading hierarchy; skip links; formulas with speech text and MathML; every figure with text description and data table; focus management on depth change; no content hidden from keyboard users.

**Acceptance criteria.**
1. A concept page renders only for a published concept and passes its completeness profile (`CONTENT_ARCHITECTURE.md` section 5.3.2).
2. The **derivative benchmark** concept is complete and verified: for f(x) = x², f′(x) = 2x, f′(3) = 6, tangent y = 6x − 9, and the visualization agrees exactly.
3. Switching depth never loses the visitor's place or the visualization's parameters.
4. Every formula shows exact versus approximate correctly where numbers appear.
5. Passes keyboard, screen reader, 200% zoom and reduced-motion tests.
6. The page's first content is readable before any heavy visualization loads.

---

## 4. Visual Lab

**Purpose.** A place to experiment: change parameters of a mathematical model and watch what happens, with exact numbers beside the picture.

**Target visitor.** Curious learners and enthusiasts; students who learn by doing; instructors illustrating ideas.

**User journey.** Open the Lab index → choose an experiment (by concept, domain or level) → the workspace opens with a meaningful default → adjust parameters, play, step, zoom, drag handles → read the live values and formulas → save the state or copy a link → open the related concept.

**Content requirements.** Visualization entities with embedded specs, learning objectives, concept links, named **presets** (parameter sets that show notable cases), verification cases. Each experiment states clearly what it illustrates and what it does not prove.

**Visual requirements.** Section character: an instrument workbench. Amber accent, framed panels, measured ticks, higher density than elsewhere, plot and controls side by side. Follows `ANIMATION_DESIGN_GUIDELINES.md` fully.

**Animation requirements.** Level 2 as the core; Level 3 experiences added in Phase 7. SVG and Canvas renderers first; Three.js lazy. Workers for heavy models. Every experiment has reduced-motion, text alternative and data table.

**Interaction requirements.** Sliders with paired numeric inputs (including exact rational input where allowed), drag handles, play, pause, reset, step, speed, timeline, zoom, pan (rotate for 3D), formula and live-value toggles, presets, **save to My Universe**, **copy link** (state encoded in the URL), **show as table**. Invalid input is explained and never silently changed.

**Data requirements.** Visualization specs, model IDs, test vectors, golden scenes. Saved states: `{ visualizationId, revision, parameters, time/step }` (local only).

**Technical dependencies.** Visualization engine, `math-core` models, constrained parser, Web Workers, KaTeX overlay, persistence module.

**Accessibility.** Keyboard operation of every control and handle; announcements on committed values and step changes; data table; text description; 3D alternatives; touch protection against scroll hijacking.

**Acceptance criteria.**
1. Every experiment passes its verification cases (exact and approximate) in CI.
2. URL round trip: opening a copied link reproduces the same parameters and picture (tested).
3. Parameter limits and invalid input behave as specified; no silent clamping.
4. No experiment autoplays; reduced-motion mode exists and is tested.
5. Meets the performance budget on the representative mobile device, or falls back to a lower level.
6. Repeated open and close shows no leak of elements, listeners, workers or GPU resources.

---

## 5. Mathematical Connections

**Purpose.** Show how ideas relate, so a visitor can see structure across fields (for example, that one concept generalizes another, or underlies several).

**Target visitor.** Independent learners and enthusiasts; students who want the bigger picture.

**User journey.** Start from a concept (or from the Connections page) → see its **neighbourhood**: concepts it uses, generalizes, is applied in, is related to → filter by relationship type → read why each link exists → follow one, or switch to the **path finder** ("how are X and Y connected?").

**Content requirements.** Relationship records with types and notes (`CONTENT_ARCHITECTURE.md` section 6). Every mathematical relationship claim (such as `implies` or `equivalent-to`) has a source or proof. Only published concepts appear.

**Visual requirements.** Section character: a network. Violet accent, nodes and edges, line style plus labels for relationship types (never colour alone). The default view shows the neighbourhood of one concept (a limited number of nodes), not the entire graph.

**Animation requirements.** Layout transitions limited to short, reduced-motion-safe changes. No physics simulation running continuously.

**Interaction requirements.** Select a node to refocus; filter by relationship type; hover or focus shows the relationship note; pan and zoom with keyboard equivalents; **list view** grouping relationships by type; path finder as a later addition (COULD).

**Data requirements.** `index.json` relationship summaries; derived inverse relationships; layouts **precomputed at build time** (deterministic, MOD-03). Prerequisite edges are advisory.

**Technical dependencies.** SVG renderer, content loader; D3 layout utilities at build time.

**Accessibility.** The list view is complete and equivalent; the graph is not the only route; edges are described in text ("Derivative is used by Tangent line"); focus order is logical; relationship types identified by text.

**Acceptance criteria.**
1. Every displayed edge exists in content and is typed; no edge without a source where one is required.
2. The graph and the list view show identical relationships (tested).
3. No link to unpublished or superseded concepts.
4. Prerequisite relationships are shown as advice and never block navigation.
5. Passes keyboard and screen-reader checks.

---

## 6. Real-World Mathematics

**Purpose.** Show where mathematical ideas are used, accurately, including what the models assume and where they stop being reliable.

**Target visitor.** Visitors asking "why does this matter?", school students, professionals curious about the mathematics behind their field.

**User journey.** Browse applications by field or from a concept's "Applications" section → read the situation → see the model as mathematics → explore a small, verified demonstration → read assumptions, limitations and sources → return to the concept.

**Content requirements.** Application entities: field, description, model (labelled as a model), assumptions, limitations, accuracy note, sources (at least one tier A or B), related concepts. **No fabricated case studies**; numbers are sourced or plainly hypothetical. For subjects with safety or ethical impact (medicine, finance, risk), a standard note states the model's limits and that the page is not advice.

**Visual requirements.** Section character: grounded, warm neutrals, teal accent, simple model diagrams, story-led layout.

**Animation requirements.** Level 1 or 2 demonstration where it clarifies the model; reduced-motion stepwise.

**Interaction requirements.** Filter by field and concept; adjust a few demonstration parameters; compare model prediction with a stated real-world figure only when that figure is sourced.

**Data requirements.** Application entities, concept links, references, visualization specs.

**Technical dependencies.** Content loader, KaTeX, SVG, visualization engine (light).

**Accessibility.** Standard; demonstrations have text and data alternatives; plain language.

**Acceptance criteria.**
1. Every application has at least one reliable source, listed assumptions and limitations, and the model is labelled as a model.
2. Any number shown is either sourced or marked hypothetical.
3. The mathematical content shown is verified like any other content.
4. No unsupported claims such as "mathematics proves this will happen".

---

## 7. Proofs and Theorems

**Purpose.** Let a visitor read, follow and truly understand a proof, seeing why each step holds and what the proof depends on.

**Target visitor.** University students, independent learners, enthusiasts, advanced learners.

**User journey.** Open a theorem → read the **statement** and its plain-language restatement → note assumptions → read the **proof idea** → step through the proof, opening the justification of any step → see dependencies and consequences.

**Content requirements.** Result and proof entities: hypotheses, conclusion, plain language, method, proof idea, steps with typed justifications, dependencies, `proofLevel` (full or cited, stated openly), history with sources, conjectures with known partial results (only for conjectures).

**Visual requirements.** Section character: structured paper. Serif-forward, numbered step rail, steady rhythm, blue accent. Theorem, lemma, corollary and **conjecture** have distinct, text-labelled treatments. A diagram is labelled either *illustration* or *part of the argument*.

**Animation requirements.** Stepwise reveal of proof lines (no motion needed); optional visual aids following the animation guidelines; never presented as proof unless they are part of the argument.

**Interaction requirements.** Read all or step through; expand a step to see its justification with links to the definition, axiom or earlier result used; highlight where each hypothesis is used; collapse and expand; print-friendly view.

**Data requirements.** Results, proofs (steps and justifications), definitions, axioms, relationships (`proves`, `proved-by`, `uses`).

**Technical dependencies.** KaTeX, content-tree renderer, router.

**Accessibility.** Steps as an ordered list with clear numbering; formulas with speech text; justification links in plain text; no information in colour only.

**Acceptance criteria.**
1. All proofs pass validation V-12 (every justification resolves, step references go backwards).
2. The dependency list shown equals the generated dependency list from the steps.
3. Conjectures are never displayed as theorems and never show a proof.
4. `proofLevel: cited` is shown honestly with its citation.
5. Passes keyboard and screen-reader walkthrough.

---

## 8. Patterns and Fractals

**Purpose.** Offer visual exploration of patterns and self-similar structure, with the mathematics behind them stated correctly.

**Target visitor.** Enthusiasts, curious beginners, people who enjoy visual structure.

**User journey.** Open the gallery → choose a pattern (for example, Fibonacci structures, a self-similar fractal, an escape-time fractal such as the Mandelbrot and Julia families, the logistic map, elementary cellular automata) → explore by changing parameters, zooming or choosing a rule → read what is being shown and what is proven versus observed → open the concept.

*(The examples are candidates for planning. Content exists only after it is researched, verified and published.)*

**Content requirements.** Concept pages for each pattern with epistemic labels (proven, numerical observation, heuristic), sources, and honest treatment of popular claims (for example, no unsupported "the golden ratio appears everywhere" claims).

**Visual requirements.** Section character: generative geometry, violet accent; the exploration canvas is the hero, large and calm.

**Animation requirements.** Level 2 and 3. Canvas rendering with Web Workers and progressive refinement; seeded and deterministic. Zoom is limited by a documented **precision floor** for double-precision arithmetic, with a clear message when reached. No auto-zoom or auto-play; reduced-motion gives a static gallery of key frames.

**Interaction requirements.** Rule and parameter selection, zoom and pan with keyboard equivalents, reset, share link (seed and parameters in the URL), save to My Universe.

**Data requirements.** Visualization specs for stateful models; golden scenes or hashes for fixed seeds; concept and reference data.

**Technical dependencies.** Canvas, Web Workers, `math-core` iterative models; Three.js only if a 3D variant is added.

**Accessibility.** Text description and a data representation (for example, rule tables, parameter listings, sample coordinates); keyboard exploration; no flashing; static alternatives.

**Acceptance criteria.**
1. Deterministic: the same seed and parameters reproduce the same output (verified against golden data).
2. The precision floor is enforced and explained.
3. Meets the mobile performance budget or falls back to a lower-detail mode.
4. Claims on the page are labelled with the right epistemic status and sourced.
5. Reduced-motion and keyboard checks pass.

*This module is COULD for the first release and is built after the first complete experience and the core modules.*

---

## 9. Search

**Purpose.** Let anyone reach any concept, theorem, definition or experiment quickly, using any common name, entirely on their device.

**Target visitor.** Everyone; especially students and learners who know the name they want, and advanced users seeking precise terms.

**User journey.** Press `/` or select Search → type → see results update as they type → filter if wanted → open a result directly at the relevant section. If nothing matches, see spelling help, nearby concepts and a way to browse.

**Content requirements.** Names, alternative names, notation synonyms, summaries, keywords, domains and theorem statements are indexed. Full proof bodies are not indexed initially. Only published content is indexed.

**Visual requirements.** Section character: fast and quiet. A command-palette overlay plus a full results page; no decoration.

**Animation requirements.** None beyond a short, reduced-motion-safe overlay transition.

**Interaction requirements.** `/` shortcut; live results; keyboard navigation of results (arrows, `Enter`); filters by domain, content type, depth availability and has-visualization; the result count announced. Search queries are **not stored by default** and never leave the device (decision MOD-04).

**Data requirements.** The search index generated at build time and loaded on first use; `redirects.json` to include renamed slugs; editor-set weights.

**Technical dependencies.** FlexSearch (or an equivalent local engine, selected in Phase 1 with licence review), content manifest, router; Service Worker for offline.

**Accessibility.** A properly labelled combobox pattern; results announced politely; focus returns to the trigger on close; works with a screen reader and keyboard alone.

**Acceptance criteria.**
1. Every published concept is findable by its name, each alternative name and each notation synonym (tested against the whole published set).
2. After the index is cached, searching makes no network request (tested offline).
3. Result ranking is by text relevance and editor weights only; no popularity or tracking signals.
4. A "no results" state offers help and browsing.
5. Index size stays within the budget in `PERFORMANCE_AND_ACCESSIBILITY.md`.

---

## 10. My Universe

**Purpose.** A private notebook on the visitor's own device: favourites, notes and saved experiments, with full control over the data.

**Target visitor.** Any visitor who wants to come back to something. No account is needed or offered.

**User journey.** Save a concept or experiment (optionally add a note) → open My Universe later → see favourites, notes and saved experiments → reopen an experiment in its saved state → export everything to a file, import a file, or delete everything.

**Content requirements.** Plain statements of how storage works: data stays on this device, does not sync, can be lost if the browser clears it, and can be exported.

**Visual requirements.** Section character: a personal notebook. Amber accent, subtle ruled lines, calm lists. No statistics, charts of "progress", streaks or reminders.

**Animation requirements.** None.

**Interaction requirements.** Save and unsave; add, edit and delete plain-text notes (no HTML; decision MOD-05); reopen saved experiments; **export** to a versioned JSON file; **import** with schema validation and a preview before applying; **delete all** with a plain-language confirmation naming what will be removed; show storage availability and an explanation if storage is unavailable or cleared; optionally request persistent storage with an honest explanation of what it does.

**Data requirements.** IndexedDB records referencing **canonical IDs** with a schema version and the content revision; small preferences in LocalStorage. If an item's content has changed since it was saved, the visitor is told.

**Technical dependencies.** Persistence repository module, schemas for export, Zod validation, IndexedDB.

**Accessibility.** Lists as real lists; confirmations are accessible dialogs; import and export operate by keyboard; plain-language errors.

**Acceptance criteria.**
1. **Round trip:** export, then delete all, then import restores identical data (tested).
2. **Delete all** removes every personal store (verified).
3. Import rejects malformed or oversized files safely and never partially applies a bad file.
4. No network request is made by this module (tested).
5. When storage is unavailable, the interface says so and still offers export of the current session where possible.
6. No gamification, reminders or progress mechanics exist anywhere in the module.

---

## 11. Cross-module dependencies

| Shared capability | Used by |
|---|---|
| Content loader and index | All |
| Visualization engine | Discover, Concept Explorer, Visual Lab, Real-World, Proofs, Patterns |
| `math-core` and constrained parser | Visual Lab, Concept Explorer, Patterns, Real-World |
| KaTeX and content-tree renderer | Concept Explorer, Proofs, Real-World, Discover |
| Search index | Search; Explore (filters) |
| Persistence module | My Universe, Visual Lab (save), Concept Explorer (depth preference) |
| Design tokens and components | All |
| Credits and licensing data | All content pages, `/credits` |

## 12. Release sequencing

1. **First complete experience:** Concept Explorer and Visual Lab pieces for derivatives (Phase 4).
2. **Core modules:** Discover (minimal), Explore, Concept Explorer, Visual Lab, Search, My Universe (Phase 5), with offline support.
3. **Later:** Connections, Real-World, Proofs (Phase 6); Patterns and Fractals and Level 3 work (Phase 7).

Any publication is subject to the first-publication gates (`LEGAL_OPERATIONAL_RISK_REGISTER.md` section 3).

## 13. Open points

| # | Item |
|---|---|
| 1 | Exact discovery prompts and the hero visual (Phase 4 and 5 content decisions) |
| 2 | Whether the path finder in Connections is in scope for its first release |
| 3 | Final filter sets and labels (usability review) |
| 4 | Persistent-storage request wording (usability review) |
