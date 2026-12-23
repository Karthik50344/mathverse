# MATHVERSE — User Experience

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Related:** `PRODUCT_REQUIREMENTS.md`, `PSYCHOLOGICAL_EXPERIENCE.md`, `MODULE_SPECIFICATIONS.md`

---

## 1. Experience goal

A visitor with no mathematical confidence can arrive, find something fascinating within seconds, and leave understanding something they did not understand before. A visitor with deep expertise can arrive and reach formal statements, proofs and references just as quickly.

The experience path is a *tendency*, never a track:

**Wonder → Curiosity → Experimentation → Understanding → Connection → Further discovery**

No step is required. A visitor may enter at any step and leave at any step.

## 2. Design rules for every journey

1. **Direct access.** Every concept and every depth is reachable by URL and by search. No prerequisites are enforced; they are only *shown*.
2. **No gates.** No login, no sign-up prompt, no cookie wall, no newsletter popup, no "complete this first".
3. **Depth is the visitor's choice.** Intuitive, Beginner, Intermediate, Advanced and Research are always one control away, and the choice is remembered on the device only if the visitor wants.
4. **Show before telling.** A visual or interaction appears before or beside the formal text, not buried below it.
5. **Immediate feedback.** Moving a slider changes the picture and the numbers in the same frame.
6. **Honest labelling.** Proven, conjectured, approximate and heuristic statements are visibly labelled.
7. **Calm interface.** No flashing, auto-playing loops that cannot be paused, or competing motion.
8. **Always a way back.** Breadcrumbs, back navigation and a persistent route to Discover and Search.

## 3. Audience needs and how the experience serves them

| Visitor | Likely mindset | Entry the experience offers | Default depth |
|---|---|---|---|
| Dislikes mathematics | "This is not for me" | Discover: a short, striking visual with one gentle question | Intuitive |
| Complete beginner | "Where do I start?" | Discover, plus "Start anywhere" suggestions that are not ordered | Intuitive or Beginner |
| School student | "I need to understand this topic" | Explore Mathematics by domain, or Search | Beginner |
| University student | "I need rigour and worked derivations" | Concept Explorer at Intermediate or Advanced; Proofs and Theorems | Intermediate or Advanced |
| Independent learner | "I want to follow my curiosity" | Connections, Real-World Mathematics | Chosen by visitor |
| Enthusiast | "Show me something beautiful" | Visual Lab, Patterns and Fractals | Chosen by visitor |
| Advanced learner or researcher | "Give me precise statements and sources" | Search, Proofs and Theorems, Research depth | Advanced or Research |

No audience is "detected". The visitor chooses; the interface never guesses or restricts based on a presumed level.

## 4. Primary journeys

Each journey lists the visitor's goal, the steps, the design decisions, and what success looks like. Success is measured by usability review and testing, not by engagement metrics (no analytics are collected).

### 4.1 First-visit experience

**Goal:** make a first-time visitor curious within the first screen, without asking them for anything.

**Steps**
1. The visitor lands on the homepage.
2. A single, calm, interactive mathematical visual is already responding to their pointer or touch (for example, a point moving along a curve whose shape changes). It starts in a paused-friendly state if reduced motion is on.
3. One short line invites a question, not a lesson (example: "What happens when a curve gets very, very close to a straight line?").
4. Below it, three or four clearly labelled doors: *Wander* (Discover), *Browse* (Explore Mathematics), *Search*, *Play* (Visual Lab).
5. Nothing blocks the view: no modals, no consent banners beyond what the law requires (none are expected, since nothing is tracked).

**Design decisions**
- The first screen must load fast and must not wait for any heavy library. The hero visual is lightweight (SVG or small Canvas).
- Text is large, plain, and free of notation on the first screen.
- Theme follows the system preference; a theme toggle is visible.

**Success looks like:** a visitor who "hates maths" can say what the first visual was about, and can find the way to explore it further without instruction.

### 4.2 Homepage experience

**Goal:** a home that works as both a front door and a map, without becoming a wall of cards.

**Structure (top to bottom)**
1. Hero: the live mathematical visual and one question.
2. Doors: Wander, Browse, Search, Play.
3. A small set of featured experiences. These are chosen by editors for quality, never by engagement ranking. Initially: derivatives (the benchmark experience).
4. A "Connections" teaser: one concept shown linking to others.
5. A short statement of principles: free, no login, no ads, no AI features, works offline, your data stays on your device. (The wording says "no AI features" deliberately: it must not suggest that AI was never used in building the site; see decision P-03.)
6. Footer: link to the Credits and Licensing page, accessibility statement, contribution and correction information.

**Rules**
- Featured content rotates only when editors change it, not randomly per visit.
- Nothing on the homepage claims content that does not exist.

### 4.3 Mathematical discovery journey (Discover)

**Goal:** let a visitor stumble into a fascinating idea and follow it.

**Steps**
1. The visitor picks "Wander" or follows a discovery prompt.
2. They see a short "Did you notice?" style prompt tied to a visual (a pattern, a surprising result).
3. They interact (drag, tap, adjust) and watch something change.
4. A reveal explains what they saw at Intuitive depth, with an option to "go deeper".
5. Two or three related ideas are offered ("This is connected to…"). The visitor may follow one or stop.

**Design decisions**
- Prompts show a question first, then the answer after interaction or a visible "show me" control. The answer is never withheld indefinitely or hidden behind effort (no delayed explanations).
- Every prompt links to a full concept page.
- Discovery is non-linear: there is no "next" button that forces a sequence, only suggestions.

### 4.4 Concept exploration journey (Concept Explorer)

**Goal:** understand one concept at the chosen depth, then move on or deeper.

**Page layout (conceptual)**
- Header: concept name, alternative names, domain classifications, status badge.
- Depth selector: Intuitive, Beginner, Intermediate, Advanced, Research.
- Primary region: the explanation at the selected depth, with the main visualization beside or directly above it.
- Secondary regions: properties, worked examples, derivations, proofs, applications, common misconceptions, assumptions and limitations, references.
- Side or bottom: related concepts, prerequisites (shown, never enforced), "where this leads".

**Behaviour**
1. The page opens at the visitor's last chosen depth, or Beginner by default if none was set.
2. Switching depth changes the explanation and, where appropriate, the visualization detail; scroll position and current parameter values are preserved where meaningful.
3. Formulas are rendered with KaTeX and have text alternatives.
4. Each statement type (definition, theorem, conjecture, approximation) uses a distinct, labelled style.
5. Sections are collapsible for scanning, expanded by default for the first-read sections.
6. Headings form a navigable outline; a table of contents is available.

**Success looks like:** a visitor can state the concept in their own words, find the formal definition when they want it, and discover at least one related concept.

### 4.5 Visual Lab journey

**Goal:** experiment freely with a mathematical model and observe results.

**Steps**
1. The visitor opens an experiment from the Visual Lab index or from a concept page.
2. The canvas, parameters and live values appear together. Defaults show something meaningful immediately.
3. They adjust sliders or type exact values; the visualization and numbers update at once.
4. They can play, pause, step, reset, change speed, zoom, pan, and (for 3D) rotate.
5. They can see the governing formula and the live computed values, with exact values and numerical approximations clearly distinguished.
6. They can save the current state locally (see 4.8) or copy a link encoding the parameters.
7. They can open the related concept page for explanation.

**Design decisions**
- Parameters have documented valid ranges. Invalid input produces a clear message, never silent clamping that changes the mathematics without telling the visitor.
- A data-table or text description view is available as an alternative to the graphic.
- Controls are keyboard-operable; sliders have numeric inputs.
- On small screens, controls move below the canvas and the canvas keeps a usable minimum size.

### 4.6 Proof exploration journey (Proofs and Theorems)

**Goal:** follow a proof step by step, understand why each step holds, and see the overall idea.

**Steps**
1. The visitor opens a theorem: statement first, with a plain-language restatement, then assumptions, then the proof.
2. The proof can be read in full or stepped through. Each step shows its justification (definition, previous result, axiom).
3. Where a geometric or visual argument exists, it is displayed alongside, and labelled as illustration or as part of the proof as appropriate. A visual observation is never presented as a proof.
4. A short "proof idea" appears before the detailed steps.
5. Dependencies are listed: which definitions and results the proof relies on, with links.
6. The visitor can see what is proven, what is conjectured, and what remains open.

**Success looks like:** the visitor can explain the main idea of the proof, and can identify where each assumption is used.

### 4.7 Search journey

**Goal:** reach any concept, theorem, or term quickly, using any common name.

**Steps**
1. Search is reachable from every page by a visible control and a keyboard shortcut.
2. As the visitor types, results appear locally from the prebuilt index (no network request after the index is available).
3. Results show the concept name, domain, a short summary, and the content type (concept, theorem, definition, experiment).
4. Alternative names and notation synonyms match (for example, a concept's common alternative names).
5. Filters: domain, content type, depth availability, has-visualization.
6. The visitor selects a result and lands directly at the relevant section.

**Design decisions**
- "No results" shows spelling help, nearby concepts and a way to browse; it does not dead-end.
- Search works offline once the index is cached.
- Search never ranks by popularity or tracking; ranking is by textual relevance and editor-set weights.

### 4.8 Saved-experiment journey (My Universe)

**Goal:** return to something the visitor found meaningful, without an account.

**Steps**
1. The visitor chooses "Save" on a concept or experiment, optionally adding a private note.
2. Data is stored on the device only (IndexedDB; small preferences in LocalStorage).
3. "My Universe" lists favourites, notes, and saved experiment states.
4. The visitor can export everything to a file, import a previously exported file, or delete everything in one action.
5. The interface states plainly that data is stored only on this device and will not sync.

**Design decisions**
- No prompts to "log in to save".
- No guilt, streak or reminder mechanics. My Universe is a personal notebook, not a progress tracker.
- If browser storage is cleared or unavailable, the interface says so clearly and offers export.

## 5. Cross-cutting experience patterns

### 5.1 Depth switching
One persistent control, consistent across the site. Switching never loses the visitor's place. Depths are described in plain labels with short helper text, such as "Intuitive: the idea, without symbols."

### 5.2 Status and certainty labelling
Every concept shows its content status. Statements are tagged as proven, conjecture, hypothesis, approximation, heuristic or numerical observation. Only content that has passed required review is shown as Published.

### 5.3 Errors, empty states and loading
- Loading: heavy visualizations show a lightweight placeholder with a text description, not a blank space. Reading is never blocked by a visualization loading.
- Errors: plain language, no blame, a clear next action.
- Offline: the interface states what is available offline.

### 5.4 Motion
- Motion explains something or it is removed.
- Reduced-motion preference is honoured everywhere, with static or stepwise equivalents.
- Auto-playing animation is avoided unless it is essential and pausable.

### 5.5 Navigation
- Persistent top navigation: Discover, Explore, Visual Lab, Search, My Universe, plus a menu for the remaining modules.
- Breadcrumbs reflect domain classification, but because a concept can have several classifications, the breadcrumb follows how the visitor arrived.
- Deep links work for every concept, depth, section and saved parameter state.

### 5.6 Responsive behaviour
- Mobile: single column, controls beneath the visualization, large touch targets.
- Tablet: two-region layout where space allows.
- Desktop: explanation and visualization side by side; optional wide layouts for Visual Lab.

## 6. Experience-level acceptance criteria

A journey is accepted when:

1. A first-time visitor can complete it without instructions during usability review.
2. It works by keyboard alone and with a screen reader.
3. It works on a small phone, a tablet and a desktop.
4. It works with reduced motion enabled.
5. It requires no account, no personal information and no network request beyond static assets.
6. No manipulative pattern from `PSYCHOLOGICAL_EXPERIENCE.md` section 4 appears.
7. Every mathematical statement shown has been verified per `MATHEMATICAL_VERIFICATION.md`.

## 7. Open points

- The exact discovery prompts and hero visual are content decisions for Phase 4, after the derivative experience is complete.
- Final navigation labels are subject to the design system and usability review.
