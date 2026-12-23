# MATHVERSE — Performance and Accessibility

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval). Choices were made on the owner's delegation and are recorded in `docs/DECISIONS.md` (PA-01 to PA-07).
**Related:** `SYSTEM_ARCHITECTURE.md`, `ANIMATION_ARCHITECTURE.md` (sections 15 to 21), `ANIMATION_DESIGN_GUIDELINES.md`, `DESIGN_SYSTEM.md`, `TESTING_STRATEGY.md`

> **Important:** every number in this document is a **target or starting budget**, to be verified or recalibrated by measurement (Phase 1 baseline, Phase 3 engine measurements). **None is a guarantee**, and no result is claimed until it has been measured. Where a number comes from an external standard, the standard is named.

---

## 1. Principles

1. **Reading and navigation are never slowed by a visualization.** Heavy work happens after content is visible, in lazy chunks and in workers.
2. **Measure, don't assume.** Budgets are enforced in continuous integration; claims need data from representative devices.
3. **Accessibility is a requirement, not a feature.** The target is WCAG 2.2 Level AA across the whole product, with selected AAA practices where they cost little.
4. **No information by one channel only.** Never colour alone, motion alone, hover alone or sound alone.
5. **Lower fidelity before lower access.** A device that cannot run a Level 3 experience falls back to a lower level or a static view, never to a blank space.
6. **Privacy-preserving by design.** Measurement uses lab tools and opt-in participants, never visitor tracking.

## 3. Performance

### 3.1 Targets

Field-style thresholds come from the Core Web Vitals "good" ranges (largest contentful paint, interaction to next paint and cumulative layout shift). They are applied here to **lab tests on the reference profiles** (section 3.2) because the project collects no visitor analytics.

| Metric | Target | Applies to |
|---|---|---|
| Largest contentful paint | ≤ 2.5 s | Home, concept page, Lab index on the mobile reference profile |
| Interaction to next paint | ≤ 200 ms | Navigation, depth switch, parameter change |
| Cumulative layout shift | ≤ 0.1 | All pages (fonts and visualization frames reserve space) |
| Time to first frame after activating a Level 2 visualization | To be set from Phase 3 measurement | Lab, concept pages |
| Frame time during interaction (95th percentile) | ≤ 16.7 ms on the mid-range reference device for Level 2 (60 frames per second); a floor of about 30 frames per second on the low-end device with automatic quality reduction | Visualizations |
| Long tasks during interaction | None above 50 ms in normal use | All |
| Memory | No monotonic growth over repeated mount and dispose cycles | Visualizations |
| Offline first load after caching | App shell and opened content available with no network | PWA behaviour |

### 3.2 Reference test profiles

| Profile | Description |
|---|---|
| Mobile low-end | A lower-powered Android phone class, with CPU throttling and a slow mobile network profile such as the default mobile settings of the lab tool (to be verified against the tool's current defaults at test time) |
| Mobile mid-range | A typical recent mid-range phone |
| Desktop | A recent laptop, unthrottled |

Specific device models are chosen in Phase 1 based on what the owner can access; the document does not assume any. Browser support: current evergreen Chrome, Edge, Firefox and Safari (desktop and mobile) and one major version back, confirmed against the features used (for example container queries) when the browser list is set in Phase 1 (decision PA-05).

### 3.3 Initial budgets (starting points, recalibrated after the Phase 1 baseline)

| Item | Starting budget |
|---|---|
| Critical-path JavaScript for the first route (compressed transfer) | ≤ 150 KB |
| Critical-path CSS (compressed) | ≤ 30 KB |
| Web fonts for the first view (subset, compressed) | ≤ 150 KB total, with fallbacks and no layout shift |
| First-route total transfer excluding images | ≤ 350 KB |
| Lazy chunk: KaTeX and the content-tree renderer | Set from measurement; loaded only when a page contains mathematics |
| Lazy chunk: visualization engine and SVG renderer | Set from Phase 3 measurement |
| Lazy chunk: Canvas renderer | Set from Phase 3 measurement |
| Lazy chunk: Three.js and 3D renderer | Set from measurement; **never** in the initial route; loaded only on activation |
| Math.js and Nerdamer | Lazy-loaded; only the functions needed are bundled; Nerdamer only when symbolic work is requested |
| Search index | Within a budget set from the real index; target to be set at Phase 2 with a growth plan for 100 concepts |
| Concept data chunk (excluding visualization code) | Set from measurement; loaded on demand |

Budgets are written into the build configuration; `check:size` fails the build when a budget is exceeded, and any budget increase needs a recorded reason.

### 3.4 Code splitting and lazy loading

1. **Route-level splitting:** each module is its own chunk.
2. **Visualization-level splitting:** each renderer and each heavy model loads on activation (`IntersectionObserver` near the viewport, or an explicit action).
3. **Library loading:** KaTeX only where mathematics appears; Math.js only when an evaluator is needed; Nerdamer only for symbolic tasks; D3 used by imports of specific modules (no whole-library import); Three.js only for 3D.
4. **Preloading:** the next likely chunk may be preloaded on idle or intent (hover or focus), never on a blind timer, and never on metered or save-data connections (`Save-Data` and the Network Information API are respected where available).
5. **Placeholders:** each lazy region reserves its space and shows the text alternative immediately.
6. **No blocking third-party requests:** there are none (no analytics, no font or icon CDNs).

### 3.5 Bundle-size monitoring

- A size-budget tool in continuous integration (selection in Phase 1 with licence review) reports per-chunk size in compressed form.
- A bundle visualization is generated for each release and kept with the release notes.
- Dependency additions are checked for size impact in the same review that checks their licence (`DEPENDENCY_INVENTORY.md`).
- Trend tracking: sizes are recorded per release so slow growth is noticed.

### 3.6 Rendering optimization

Defined in `ANIMATION_ARCHITECTURE.md` section 15 (dirty flags, memoization, quality levels, decimation, reuse, batching, lazy activation, pixel-ratio cap, throttled text). Additional site-wide rules:

- Content pages are readable before JavaScript-heavy features start.
- No layout thrash: reads and writes are batched; animations use transform and opacity.
- Images and figures are generated from models as SVG where possible (small, crisp, themeable); raster images are used only where needed and are sized and compressed.
- Long lists are paginated or windowed.
- Interaction handlers are passive where possible.

### 3.7 Web Worker use

Heavy computation (dense sampling, fractals, simulations, large searches if needed) runs in workers with the latest-request-wins protocol (`ANIMATION_ARCHITECTURE.md` section 16). Workers are created on demand, bounded in number and terminated on disposal. Lower-quality main-thread fallback exists. Workers never touch the DOM.

### 3.8 Memory management

- Dispose renderers, buffers, workers, listeners and GPU resources when a visualization leaves (verified by tests).
- Cap runtime caches by entry count and total size, with eviction (Service Worker).
- Bound in-memory content caches.
- Stay within browser storage quotas: report usage in My Universe; handle `QuotaExceeded` gracefully.
- Cap the pixel ratio for canvases, lower on mobile.
- Avoid retaining large typed arrays after a computation completes.

### 3.9 Mobile performance

1. Test on the reference profiles above before approving any visualization.
2. Lower default quality and sample counts; cap the pixel ratio.
3. Pause offscreen work; no heavy work during scroll.
4. Avoid battery-draining continuous rendering: render only on change.
5. Level 3 experiences must have a lower-level fallback.
6. Keep touch interactions responsive (no handlers that block scrolling).

### 3.10 Performance testing

| Test | Method |
|---|---|
| Lab audits | Automated audits of key pages on the mobile reference profile in CI, reporting the metrics in section 3.1 |
| Bundle budgets | `check:size` on every build |
| Interaction traces | Recorded profiles for each visualization: frame times, long tasks |
| Soak test | Repeated mount, dispose and parameter changes for a sustained period, watching memory |
| Worker latency | Time from parameter change to updated frame |
| Offline | Load with the network disabled after caching |
| Regression | Compare against the previous release's recorded numbers |

Results are recorded with the date, device profile and tool version. A failing budget blocks release or requires a documented, owner-approved exception.

### 3.11 What this section does **not** promise

No claim such as "loads in under N seconds on any phone" is made. Targets are tracked; when measurements disagree with a target, the target or the design is changed and the change is recorded.

## 4. Accessibility

### 4.1 Standard and scope

- **Target:** WCAG 2.2 Level AA for every page and every interactive component, in light, dark and high-contrast modes, on desktop and mobile.
- **Beyond AA, where cheap:** touch targets of at least 44 by 44 CSS pixels; text spacing tolerance; clear language.
- An **Accessibility statement** page describes the target, known limitations and how to report a problem (the reporting route shows "pending" until the owner supplies a monitored contact; `RIGHTS_AND_CORRECTIONS_CONTACT.md`). It does not claim conformance until an audit supports it.

### 4.2 Key requirements and how they are met

| Area | Requirement | How |
|---|---|---|
| Keyboard | Everything operable by keyboard; no traps; logical focus order; visible focus | Native elements first; skip link; focus ring token (`DESIGN_SYSTEM.md`); dialogs trap and restore focus; custom widgets follow established keyboard patterns |
| Screen readers | Meaningful names, roles, states, landmarks, headings | Semantic HTML; ARIA only to fill gaps; live regions for status |
| Mathematics | Formulas readable by assistive technology | Section 4.3 |
| Contrast | Text 4.5:1; essential graphics and control edges 3:1 | Measured tokens (`DESIGN_SYSTEM.md` section 3.3); automated tests |
| Colour | Never the only cue | Second cue on every role |
| Motion | No autoplay; pause, stop or hide; no flashing | `ANIMATION_DESIGN_GUIDELINES.md` |
| Reduced motion | Respect the system setting and an in-app override | Stepwise static alternatives |
| Reflow and zoom | Usable at 320 CSS px width and 200% zoom (and up to 400% text zoom without loss) | Responsive layout; internal scroll only for formulas and tables |
| Text spacing | No loss when users increase spacing | No fixed-height text containers |
| Targets | At least 24 by 24 CSS px (WCAG 2.2 AA); aim for 44 by 44 | Component specs |
| Input | No path-based or multi-pointer gesture without an alternative; dragging has keyboard alternatives | Sliders and numeric inputs, arrow keys |
| Time | No time limits | None used |
| Language | Page language declared; plain language | Content guidelines |
| Errors | Identified and described in text; suggestions provided | Inline messages |
| Consistent navigation | Same navigation and help in the same place | Shell component |
| Hover and focus content | Dismissible, hoverable, persistent | Tooltip and pop-over specification |

### 4.4 Accessible mathematics (decision PA-01)

Screen-reader support for mathematical markup varies between combinations of browser, screen reader and platform. The project therefore does not rely on one mechanism.

1. **Authoritative reading text.** Every formula has `speech` text (`CONTENT_ARCHITECTURE.md` section 5.3.4), authored and reviewed with the content.
2. **Presentation.** KaTeX renders the visual formula and a MathML form.
3. **Exposure (proposed, to be validated):** the formula container has `role="math"` and an accessible name from the `speech` text, and the visual layer is hidden from assistive technology, so every screen reader reads the reviewed text consistently. The MathML remains available for copying.
4. **Validation task (Phase 1, formula component):** test with NVDA, JAWS if available, VoiceOver and TalkBack on the supported browsers, and **change this decision if real results show a better approach**, for example exposing MathML directly where support is reliable.
5. **Exploration:** for long or complex formulas, additional structure is provided in text (the formula in words, then a breakdown by parts) rather than relying on navigation inside the formula.
6. **Notation help:** first use of notation has a definition pop-over and `readAloud` text.
7. **Equations in images are never used.** Figures and diagrams are generated from models, with text descriptions.

### 4.5 Visualizations and alternative representations

Every visualization provides (`ANIMATION_ARCHITECTURE.md` section 18):

| Alternative | Content |
|---|---|
| Short text alternative | One or two sentences, always present |
| Long description | What it shows and how it changes with parameters |
| Data table | The values the picture encodes (for example h, slope and difference) |
| Live values | Polite live region updated on committed changes |
| Keyboard operation | Every control and handle |
| Reduced-motion mode | Stepwise static frames and a table |
| Non-3D view | For 3D, a static projection and data table |
| Failure fallback | Text and table if the renderer or WebGL fails |

Further requirements:
- No sonification or audio is used, so nothing depends on sound.
- A visualization's information is never available only in the picture.
- Graph-like modules (Connections, Explore) provide a complete list alternative (decision MOD-03).

### 4.6 Cognitive and learning accessibility

Plain language; one idea per paragraph; consistent navigation; clear labels; predictable behaviour; no time pressure; no manipulative patterns; visible way back; instructions near controls; error messages that say what to do; glossary-style notation help; depth choice so people can start gently (`PSYCHOLOGICAL_EXPERIENCE.md`).

### 4.7 Accessibility testing

| Layer | Method |
|---|---|
| Automated | An accessibility rules engine run in end-to-end tests on every key page and component state (tool selected in Phase 1 with licence review; it may be a test-time tool only and not shipped) |
| Contrast | Token-pair tests (`DESIGN_SYSTEM.md` section 3.3) |
| Keyboard | Scripted keyboard-only journeys for each module |
| Screen readers | Manual passes with NVDA (Windows), VoiceOver (macOS and iOS) and TalkBack (Android) on supported browsers; JAWS if available |
| Reflow and zoom | Tests at 320 px and 200% zoom |
| Reduced motion | Tests with the setting on |
| Forced colours and high contrast | Visual checks in the platform modes |
| Colour vision | Simulation and greyscale checks |
| Manual audit | A checklist-based audit before each release candidate |
| People | Usability sessions that include assistive-technology users and people with different needs, when the owner can arrange them |

Automated tools find only part of the problems, so no claim of conformance rests on automation alone. Defects are tracked like any other defect; accessibility regressions block release.

### 4.8 Privacy and accessibility together

Accessibility preferences (theme, reduced motion override, depth, text options) are stored locally only (LocalStorage) and never sent anywhere.

## 5. Offline performance

- The app shell and opened content are cached; first offline load is tested.
- The interface states what is available offline.
- Updates are applied deliberately, not forced mid-experiment.
- Cache size is bounded; eviction rules documented.
- Offline performance is tested in CI (network disabled after caching).

## 6. Release acceptance (performance and accessibility)

A release candidate passes when:

- [ ] Budgets in section 3.3 are met, or exceptions are recorded with owner approval.
- [ ] Lab audits meet section 3.1 on the mobile reference profile, with results recorded.
- [ ] Every visualization meets its frame-time and fallback requirements on the reference devices.
- [ ] Mount and dispose tests show no leaks.
- [ ] Offline tests pass.
- [ ] Automated accessibility checks pass for all key pages and components.
- [ ] Keyboard-only journeys and screen-reader passes are recorded for each module released.
- [ ] Contrast tests pass in both themes and in forced-colours mode checks.
- [ ] Reflow, zoom and reduced-motion checks pass.
- [ ] The accessibility statement is accurate and does not overclaim.

## 7. Decisions arising

| ID | Decision |
|---|---|
| PA-01 | Formula accessibility: authored speech text as the accessible name with the visual layer hidden, validated with real screen readers in Phase 1 |
| PA-02 | WCAG 2.2 Level AA target, with 44 px touch targets where feasible |
| PA-03 | Lab-based measurement on named reference profiles; no visitor analytics |
| PA-04 | Budgets in CI, starting points recalibrated after the Phase 1 baseline |
| PA-05 | Evergreen browser support policy confirmed against features used |
| PA-06 | No audio or sonification; every visualization has text, table, keyboard and reduced-motion alternatives |
| PA-07 | Preloading only on intent or idle, and never when save-data is requested |

## 8. Open points

| # | Item |
|---|---|
| 1 | Reference devices (depends on what the owner can access) |
| 2 | Tooling choices: size-budget tool, accessibility engine, lab audit tool (Phase 1, with licence review) |
| 3 | Final budgets (after Phase 1 baseline and Phase 3 measurements) |
| 4 | Screen-reader validation of the formula pattern (Phase 1) |
| 5 | Recruiting assistive-technology users for testing |
