# MATHVERSE — Animation Architecture

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Related:** `SYSTEM_ARCHITECTURE.md` (section 11), `CONTENT_ARCHITECTURE.md` (section 5.11), `ANIMATION_DESIGN_GUIDELINES.md`, `MATHEMATICAL_VERIFICATION.md` (section 9), `PERFORMANCE_AND_ACCESSIBILITY.md`

> Interfaces in this document are **design-level sketches** that fix responsibilities and contracts. Exact type definitions are written in Phase 2 (schemas) and Phase 3 (engine). Nothing here claims working code.

---

## 1. Goals and principles

Animation is a first-class subsystem. The architecture exists to make every visualization **correct, reusable, accessible and portable.**

1. **Mathematics is separate from rendering.** A model computes *what is true*; a renderer draws it. Renderers never compute mathematics.
2. **Specification over code.** A visualization is data (a spec). Adding one should not require new rendering code unless it needs a new kind of model or primitive.
3. **Deterministic.** The same spec, parameters and time always produce the same scene. This is what makes tests, golden files and cross-platform checks possible.
4. **One computed scene, many renderers.** SVG, Canvas and Three.js draw the *same* scene description.
5. **Verifiable.** Every visualization carries verification cases that check the computed scene against exact or tolerance-bounded expectations.
6. **Accessible by construction.** Text alternative, data table, keyboard control and reduced-motion behaviour are part of the contract, not extras.
7. **Lazy and light.** Heavy libraries load only when a visualization needs them. Reading and navigation never wait for a visualization.
8. **Portable.** The spec, the scene contract and the verification cases are shared with the future Flutter apps.

## 2. Architecture overview

```
 content/visualizations/*.json                  packages/schemas
 (entity envelope + embedded spec) ──────────▶  validates spec + scene contract
              │ (build time: validated, versioned)
              ▼
 ┌──────────────────────────── BROWSER ───────────────────────────────────────────────┐
 │                                                                                     │
 │  UI controls ──intents──▶ ┌───────────────┐   params, t        ┌─────────────────┐  │
 │  (generated from spec)    │  CONTROLLER   │ ─────────────────▶ │   MATH MODEL    │  │
 │  pointer/keyboard ───────▶│  state machine│                    │ (math-core)     │  │
 │                           │  time, params │ ◀───── SceneData ─ │ pure, determin. │  │
 │                           │  playback     │                    │ main or Worker  │  │
 │                           └──────┬────────┘                    └─────────────────┘  │
 │                                  │ SceneData + viewport + interaction state         │
 │                                  ▼                                                  │
 │                          ┌───────────────┐   SVG | Canvas | Three.js                │
 │                          │   RENDERER    │ ───────────────────────────▶ pixels      │
 │                          └───────────────┘                                          │
 │                                                                                     │
 │  Accessibility layer: text alternative · data table · live values · announcements   │
 └─────────────────────────────────────────────────────────────────────────────────────┘
```

| Layer | Responsibility | Knows about |
|---|---|---|
| **Specification** | Declares what to show: model, parameters, sequence, controls, accessibility, verification | Nothing executable |
| **Model** (`math-core`) | Pure functions from `(spec inputs, parameters, time, viewport)` to `SceneData` | Mathematics only |
| **Controller** | Owns playback state, logical time, parameter values, derived values; schedules computation; emits scenes | Spec, model interface, renderer interface |
| **Renderer** | Draws `SceneData` with one technology; reports hits and size | Scene primitives, theme tokens |
| **Controls and accessibility** | Generated from the spec: sliders, buttons, numeric inputs, data table, live region | Spec, controller |
| **React shell** | Mounts the frame and controls, lazy-loads the engine | Controller (as an external store) |

Dependency rule: models import nothing from the DOM or React; renderers import nothing from models; the controller is the only part that knows both.

## 3. Lifecycle

States of one visualization instance:

| State | Meaning | Entered from | Leaves to |
|---|---|---|---|
| `unloaded` | Not yet needed; placeholder and text alternative shown | initial | `loading` (scrolled near, or activated) |
| `loading` | Dynamic import of engine and renderer; spec validation of runtime defaults | `unloaded` | `ready`, `failed` |
| `ready` | Initial frame drawn, paused at start | `loading`, `finished`, reset | `playing`, `stepping`, `disposed` |
| `playing` | Time advancing | `ready`, `paused` | `paused`, `finished`, `disposed` |
| `paused` | Time frozen; interaction still live | `playing`, `stepping` | `playing`, `stepping`, `ready` (reset) |
| `stepping` | Moving one sequence step at a time | `ready`, `paused` | `paused`, `finished` |
| `finished` | Sequence end reached; final frame shown | `playing`, `stepping` | `ready` (reset), `paused` (seek back) |
| `failed` | Renderer, worker or model failure; fallback shown | any | `loading` (retry), `disposed` |
| `disposed` | Resources freed | any | none |

Sequence of an instance's life: **mount** (reserve space, show placeholder and text alternative) → **activate** (lazy load) → **validate and resolve** (spec version, model ID, renderer capability) → **initialize** (parameters from defaults, then URL, then saved state) → **first frame** → **interaction loop** → **resize and theme changes** → **dispose** (cancel frames, terminate or release workers, free GPU resources, remove listeners).

Rules: nothing animates before activation; an offscreen visualization pauses automatically; disposing always releases everything (verified by tests for leaks).

## 4. Specification format

A visualization is one JSON file under `content/visualizations/` with the entity envelope defined in `CONTENT_ARCHITECTURE.md` (identity, licence, provenance, status) and an **embedded `spec` object**. Embedding keeps one source of truth per visualization. *(Decision AN-02.)*

Entity-level fields (authoritative): `conceptIds`, `learningObjective`, `level` (`essential`, `interactive`, `immersive`), `renderType`, `textAlternative`, `vectorIds`.

The `spec` object has these parts, which cover everything the Phase 0 prompt requires for every visualization:

| Required item | Where in the spec |
|---|---|
| Mathematical objective | Entity `learningObjective` plus `spec.objective.mathematical` (the precise mathematical statement being illustrated) |
| Concept ID | Entity `conceptIds` |
| Mathematical model | `spec.model` |
| Input parameters | `spec.parameters` |
| Parameter constraints | `spec.parameters[].constraints` and `spec.constraints` (cross-parameter) |
| Rendering type | Entity `renderType`; `spec.render` hints and fallback |
| Animation sequence | `spec.sequence` |
| Interaction controls | `spec.controls` and `spec.interactions` |
| Expected output | `spec.expected` |
| Verification cases | `spec.verification` and entity `vectorIds` |

### 4.1 Spec parts

| Part | Contents |
|---|---|
| `specVersion`, `sceneSchemaVersion` | Versions, so older specs and scene files stay interpretable |
| `objective` | `mathematical` statement; `misconceptionTargeted` (optional) |
| `model` | `id`, `version`, `inputs` (for example the function as an expression in the project's constrained grammar, with domain), `reference` (known exact facts the model may display, such as the derivative) |
| `parameters[]` | `id`, `symbol`, `label`, `kind` (`real`, `integer`, `choice`, `boolean`), `default`, `min`, `max`, `step`, `unit`, `scale` (`linear` or `log`), `constraints` (for example `nonzero`), `exactInput` (whether rational input such as `1/3` is allowed), `display` precision |
| `constraints` | Cross-parameter rules (for example `a + h` must lie in the function's domain) |
| `viewport` | Initial domain and range, aspect policy (`equal`, `free`), auto-fit rules, zoom and pan limits, precision floor for deep zoom |
| `liveValues[]` | Derived quantities shown with labels: formula, **exactness** rule (exact when inputs are exact, otherwise approximate), formatting |
| `formulaDisplay` | LaTeX formulas shown, with `speech` text, and which parameters they bind to |
| `sequence` | Ordered steps (section 4.3) |
| `controls` | Which controls appear and their order |
| `interactions` | Draggable handles, their constraints, zoom/pan/rotate permissions |
| `roles` | Mapping of scene elements to **semantic style roles** (never raw colours) |
| `accessibility` | `longDescription`, `dataTable` (columns and rows), `reducedMotion` (mode and static frames), keyboard map, announcement rules |
| `expected` | Expected computed outputs for stated parameter values |
| `verification` | `vectorIds`, scene assertions, tolerance records |
| `performance` | Estimated cost class, sample-count limits, `worker` flag |

### 4.2 Example (illustrative of the format; not published content)

The visualization illustrates the secant line of f(x) = x² through the point at x = a and the point at x = a + h, and how it relates to the tangent as h approaches 0. Values were verified with exact arithmetic (`MATHEMATICAL_VERIFICATION.md` section 6.4).

```json
{
  "specVersion": 1,
  "sceneSchemaVersion": 1,
  "objective": {
    "mathematical": "For f(x) = x^2, the slope of the secant through (a, f(a)) and (a+h, f(a+h)) equals 2a + h; its limit as h -> 0 is 2a, the slope of the tangent at x = a.",
    "misconceptionTargeted": "The secant never 'becomes' the tangent for h != 0; the tangent is the limiting line."
  },
  "model": {
    "id": "model.secant-to-tangent",
    "version": 1,
    "inputs": { "f": "x^2", "domain": "all real x" },
    "reference": { "derivative": "2*x" }
  },
  "parameters": [
    { "id": "a", "symbol": "a", "label": "Point a", "kind": "real",
      "default": "3", "min": "-4", "max": "4", "step": "0.25", "exactInput": true },
    { "id": "h", "symbol": "h", "label": "Step h", "kind": "real",
      "default": "1", "min": "-2", "max": "2", "step": "0.05",
      "scale": "linear", "constraints": ["nonzero"], "exactInput": true }
  ],
  "viewport": {
    "domain": ["-2", "6"], "range": ["-3", "30"], "aspect": "free",
    "limits": { "zoomIn": "factor 20", "zoomOut": "factor 4" }
  },
  "liveValues": [
    { "id": "secantSlope", "label": "Secant slope", "formula": "((a+h)^2 - a^2)/h", "exactness": "follow-inputs" },
    { "id": "tangentSlope", "label": "Tangent slope 2a", "formula": "2*a", "exactness": "follow-inputs" },
    { "id": "gap", "label": "Difference", "formula": "secantSlope - tangentSlope", "exactness": "follow-inputs" }
  ],
  "sequence": [
    { "id": "s1", "title": "Pick a point", "set": { "a": "3", "h": "1" }, "show": ["curve", "pointP"], "caption": "The point P on the curve at x = a." },
    { "id": "s2", "title": "Add a second point", "show": ["pointQ"], "caption": "Q is h to the right of P." },
    { "id": "s3", "title": "Draw the secant", "show": ["secant"], "caption": "The line through P and Q." },
    { "id": "s4", "title": "Bring Q closer", "tween": { "h": ["1", "1/2", "1/10", "1/100"], "interpolation": "log-magnitude", "duration": "6s" }, "caption": "Watch the slope as h shrinks. h is never 0." },
    { "id": "s5", "title": "Compare with the tangent", "show": ["tangent", "slopeTable"], "caption": "The slopes approach 2a. This is an illustration; the limit is proved in the text." }
  ],
  "controls": ["play", "pause", "reset", "step", "speed", "timeline", "param:a", "param:h", "zoom", "pan", "toggle:formula", "toggle:values"],
  "interactions": [
    { "handle": "pointQ", "moves": "h", "along": "x-axis", "keyboard": "arrow keys change h by step" }
  ],
  "roles": {
    "curve": "role.function", "pointP": "role.point-primary", "pointQ": "role.point-secondary",
    "secant": "role.secant", "tangent": "role.tangent"
  },
  "accessibility": {
    "longDescription": "A parabola y = x squared with a marked point at x = a. A second point lies h units to the right. A line through them, the secant, is drawn. As h decreases the secant rotates toward the tangent line at the first point.",
    "dataTable": {
      "columns": ["h", "Q", "secant slope", "tangent slope", "difference"],
      "rows": "sequence-values"
    },
    "reducedMotion": { "mode": "stepwise", "staticFrames": [ { "h": "1" }, { "h": "1/2" }, { "h": "1/10" }, { "h": "1/100" } ] },
    "announce": "step-change-and-value-on-commit"
  },
  "expected": [
    { "at": { "a": "3", "h": "1" },   "secantSlope": { "kind": "exact", "value": "7" },
      "secantLine": "y = 7x - 12", "tangentLine": "y = 6x - 9" },
    { "at": { "a": "3", "h": "1/2" }, "secantSlope": { "kind": "exact", "value": "13/2" },
      "secantLine": "y = (13/2)x - 21/2" },
    { "at": { "a": "3", "h": "0.001" }, "secantSlope": { "kind": "approximate", "value": "6.001", "tolerance": "1e-9" } }
  ],
  "verification": {
    "vectorIds": ["vector.calculus.secant-slope-x2-a3-h1", "vector.calculus.secant-slope-x2-a3-h-half"],
    "sceneAssertions": [
      "tangent line passes through point P",
      "secant passes through P and Q",
      "displayed secantSlope equals model value"
    ]
  },
  "performance": { "costClass": "light", "sampleLimit": 400, "worker": false }
}
```

The **numeric strings** follow decision C-05 (typed, never bare floats). Parameter `h` excludes 0 explicitly because the secant is undefined there.

### 4.3 Sequence format

A sequence is a list of **steps**, each of which may:
- **set** parameter values (instantly);
- **tween** parameters along listed values with an interpolation rule (`linear`, `log-magnitude` for approaching a limit, or `ease` with a named curve) and a duration in logical seconds;
- **show** or **hide** named scene elements;
- attach a **caption** (plain text, optionally with math) read aloud as the step announcement;
- define a **pause point**, where playback stops and waits for the visitor.

Interpolating `h` in log-magnitude steps is a deliberate choice: equal visual steps toward a limit need equal ratios, not equal differences. The interpolation never produces h = 0.

### 4.4 Validation

The spec is validated at build time against the schema (types, ranges, references to model IDs, parameters, element names and roles) and by semantic checks (defaults inside limits, constraints satisfiable, expected outputs within parameter ranges, every sequence reference resolvable). An invalid spec fails the build.

## 5. Separating computation from rendering: `SceneData`

### 5.1 Contract

```
Model.compute(inputs, parameters, time, viewport, quality) → SceneData
```

- **Pure and deterministic:** no DOM, no clocks, no hidden randomness (seeded where randomness is intended).
- **Renderer-neutral output:** geometry in *mathematical coordinates* plus **semantic roles**. The renderer applies the viewport transform, theme colours and device pixels.
- **Self-describing:** includes the live values, point and element IDs, and undefined regions with reasons.

### 5.2 Primitives

| Primitive | Used for |
|---|---|
| `Axes`, `Grid`, `Ticks` | Coordinate frames with labels and units |
| `Curve` | Sampled function or parametric curve: polyline segments with breaks at discontinuities |
| `Point` | Marked points with labels |
| `Line`, `Segment`, `Ray` | Secants, tangents, constructions |
| `Vector` | Arrows (vector fields sampled as many vectors) |
| `Polygon`, `Region` | Shapes, shaded areas (Riemann rectangles, integrals) |
| `Label` | Text and math labels anchored to a position or element |
| `Marker` | Annotations such as "undefined here" |
| `Surface`, `Curve3D`, `Mesh`, `FieldSample3D` | 3D content (immersive level) |
| `Raster` | Dense images (fractals, cellular automata) as typed arrays |

Every primitive has `id`, `role` (semantic), `visible`, `z-order` and optional `label`. A primitive set is versioned by `sceneSchemaVersion`.

### 5.3 Semantic roles instead of colours

Models say `role.tangent`, never "orange". Roles map to design tokens (`DESIGN_SYSTEM.md`) per theme, and to **non-colour cues** (line style, markers) so meaning never depends on colour alone. This keeps colour consistent across the site and makes light, dark and high-contrast themes automatic.

### 5.4 Sampling and singularities

Sampling is a model responsibility:
- adaptive sampling that refines where curvature or change is high;
- **discontinuity and asymptote detection**: curves are split, never joined across a jump or a pole (for example tan x near π/2, 1/x near 0);
- a viewport-aware sample budget with a documented cap;
- undefined points reported as markers with a reason.

### 5.5 Stateless versus stateful models

| Kind | Examples | Contract |
|---|---|---|
| **Stateless (default)** | Functions, geometry, tangents, Riemann sums | `compute` can be called for any `t` and parameters; seeking is free |
| **Stateful** | Iterated maps, cellular automata, simulations | The model exposes `initial(seed)`, `step(state, n)` and a **checkpoint** policy so seeking is reproducible; fixed logical timestep independent of display refresh |

## 6. Rendering abstraction

### 6.1 Renderer contract

| Operation | Purpose |
|---|---|
| `capabilities()` | What the renderer supports (primitives, max element count, 3D, text) |
| `mount(container)` | Create DOM or canvas |
| `resize(width, height, devicePixelRatio)` | Respond to layout |
| `render(scene, viewport, interactionState, theme)` | Draw one frame |
| `hitTest(point)` | Identify a handle or element under the pointer or finger |
| `dispose()` | Free everything |

Renderers are interchangeable for the primitives they support. A cross-renderer test draws the same `SceneData` with two renderers and compares projected coordinates.

### 6.2 Choosing a renderer

| Technology | Use when | Advantages | Limits |
|---|---|---|---|
| **SVG** *(default)* | Moderate element counts: graphs, geometry, constructions, labelled diagrams | Crisp at any scale, DOM events, element-level accessibility, easy styling | Cost grows with element count |
| **Canvas 2D** | Dense or fast content: many points, fractals, cellular automata, particle-like samples | Fast for large drawing counts; typed-array access; can render off the main thread where supported | No DOM per element; accessibility needs a parallel layer |
| **Three.js (WebGL)** | True 3D: surfaces, parametric curves in space, vector fields, manifolds, complex-function landscapes | GPU rendering, 3D camera | Large library; mobile performance; context loss; weaker accessibility; lazy-loaded only |

The spec states `renderType`; a documented fallback exists (for example, 3D falls back to a static projection with the data table).

### 6.3 Mathematical labels

Formula labels are rendered with KaTeX in an **HTML overlay layer** positioned over the drawing surface, rather than inside SVG or canvas. This gives the same typography everywhere and keeps labels readable by assistive technology. *(Decision AN-03.)*

## 7. Renderer strategies

### 7.1 SVG

- Map mathematical coordinates to a `viewBox`; use non-scaling strokes so line weight stays constant when zooming.
- Create elements once and **update attributes**; pool and reuse elements instead of rebuilding the tree each frame.
- Group by layer (grid, curves, constructions, points, labels) to control draw order.
- Keep an element budget (set from measurement in Phase 3). Above it, the model reduces sampling or the spec chooses Canvas.
- Pointer events attach to handles only, not to every element.

### 7.2 Canvas

- Scale the backing store by the device pixel ratio (capped, section 15) and redraw on resize.
- Use **layers**: a static layer (grid, axes) redrawn only when the viewport changes, and a dynamic layer redrawn on each change.
- Redraw only when state changes (dirty flag); never on a blind timer.
- For expensive scenes: **progressive refinement** (a coarse image first, then finer passes) with cancellation when parameters change again.
- Where supported, render in an offscreen canvas inside a worker, with a main-thread fallback.
- Pair with a hidden-but-accessible layer: text alternative, data table, live values.

### 7.3 Three.js

- `import()` only when a 3D visualization activates; never in the initial bundle.
- Build the scene graph from `SceneData`; update geometry buffers in place rather than recreating objects.
- **Dispose** geometries, materials, textures and the renderer when the instance is disposed.
- Camera controls for rotate, pan and zoom, with **keyboard equivalents**, and no automatic rotation under reduced motion.
- Handle **WebGL context loss** and **no-WebGL** by falling back to a static projection plus the data table.
- Mobile limits: capped pixel ratio, level-of-detail for meshes, lower sample counts, and a lighter default quality.

## 8. Parameter management

- Parameters are defined only in the spec. The controller owns current values.
- **Sources and precedence:** spec defaults, then URL, then saved state, then user input.
- **Validation pipeline** on every change: parse (the constrained parser; exact rationals allowed where `exactInput`) → check min, max, step and constraints → check cross-parameter constraints → apply.
- **Invalid input is never silently changed.** The control shows what is wrong and the allowed range; the visualization keeps its last valid state.
- Numeric inputs and sliders stay in sync; sliders snap to `step`.
- Changes are coalesced to one computation per animation frame.
- **URL encoding:** parameters as query keys (for example `?p.a=3&p.h=1/2&step=s4`) using the exact strings, so a shared link reproduces the state. Only valid values are written.
- **Saved experiments:** `{ visualizationId, revision, parameters, time or step }` in IndexedDB, referencing the canonical ID (`SYSTEM_ARCHITECTURE.md` section 14). If the visualization's revision changed, the visitor is told.

## 9. Timeline management

- **Logical time** `t` in seconds of animation at 1× speed; the sequence is a timeline of step boundaries and pause points.
- Frame advance uses the difference between frame timestamps, **clamped** (a hidden tab or long pause does not cause a jump), multiplied by the speed factor.
- `seek(t)` and `goToStep(id)` are always available; stateless models compute the frame directly, stateful models use checkpoints.
- Time never advances when paused, offscreen or the tab is hidden.
- The timeline UI shows step markers, labelled and keyboard-reachable.
- Looping is off by default.

## 10. Playback controls

| Control | Behaviour |
|---|---|
| Play and pause | Toggle; `Space` when the frame has focus; state announced |
| Reset | Returns to spec defaults and the first step; does not delete saved experiments |
| Step forward and back | Moves to adjacent step or pause point |
| Speed | Presets from 0.25× to 2× (the final range is a usability decision) |
| Timeline scrubber | Seeks; keyboard arrows move by step |
| Parameter sliders and numeric inputs | Direct manipulation; update immediately |
| Zoom, pan, rotate | Within spec limits; keyboard and touch alternatives |
| Show formula, show values | Toggles |

Direct manipulation (dragging a handle, moving a slider) is **user-driven** and not treated as autonomous motion.

## 11. Interaction events

Pipeline: **DOM event → interaction controller → intent → controller → new state → frame.**

| Intent | Sources |
|---|---|
| `setParameter` | Slider, numeric input, dragging a handle, arrow keys |
| `pan`, `zoom`, `rotate` | Pointer drag, wheel, pinch, keyboard |
| `select` | Click, tap, keyboard focus on element |
| `play`, `pause`, `step`, `seek`, `reset` | Controls, keyboard |

Rules:
- Dragging a handle converts screen coordinates to mathematical coordinates and applies the handle's constraint (for example "moves h along the x-axis").
- On touch devices, a one-finger drag on the **canvas background** scrolls the page; manipulation requires dragging a handle or entering an explicit interaction mode, so visualizations never trap scrolling (`touch-action` set accordingly).
- Hover-only information is never the only way to reach anything.
- No keyboard traps; the interaction mode can always be exited with `Escape`.
- All handlers are passive where possible and throttled to the frame rate.

## 12. Responsive resizing

- `ResizeObserver` on the frame container drives `resize`; the viewport mapping is recomputed and labels are re-laid out.
- Aspect policy comes from the spec (`equal` for geometry where angles and lengths matter, `free` for function graphs with labelled axes).
- Minimum usable size is defined; below it the visualization shows its text alternative and data table instead of a cramped drawing.
- Device pixel ratio changes (moving between displays, browser zoom) are handled.
- Orientation changes preserve parameters and time.
- Layout adapts: controls beside the drawing on wide screens, below on narrow ones.

## 13. Animation timing

- Durations are in **logical seconds** and scaled by the speed factor.
- Easing is specified per step. **When time itself is the mathematical variable** (for example a parameter t along a curve) interpolation is linear, so that the animation shows the true relationship.
- Interpolation happens **in parameter space** (never between rendered frames), so every intermediate frame is a valid, computable state.
- Frame-rate independence: the display shows whatever the computed state is at the current logical time; a slower device skips frames rather than slowing the story.
- Stateful models advance by fixed logical steps; rendering interpolates only where documented.

## 14. State management

| State | Owner | Notes |
|---|---|---|
| Lifecycle, playback, time, parameters, derived values, current scene | **Controller** (framework-free TypeScript) | Single source of truth |
| Viewport, interaction mode | Controller | Includes pan and zoom |
| UI display of values and control states | React, reading the controller as an **external store** | Throttled updates to controls and live values |
| URL | Synchronized from controller on commit | Not on every frame |
| Persistent saved experiments | Persistence module | By canonical ID |

**Per-frame state never goes into React state.** React mounts the frame and controls, subscribes to a throttled snapshot, and sends intents. The render loop runs outside React. *(Decision AN-01.)*

## 15. Rendering optimization

1. **Compute only on change:** dirty flags for parameters, time, viewport and theme.
2. **Memoize** model results keyed by parameters, viewport and quality.
3. **Quality levels:** reduce sampling during active drag, refine when idle.
4. **Decimate** polylines by pixel (keep per-pixel extremes) so points beyond screen resolution are not drawn.
5. **Reuse** elements, buffers and typed arrays; avoid allocation in the frame loop.
6. **Batch** DOM writes; avoid layout thrash.
7. **Lazy activation** with `IntersectionObserver`; pause offscreen.
8. **Cap pixel ratio** (the cap is set from measurement and is lower on mobile).
9. **Throttle** live-value text and announcements.
10. **Avoid** layout-triggering style changes in the loop; apply transforms and attributes only.

## 16. Web Worker integration

| Aspect | Design |
|---|---|
| When | A spec's `performance.worker` flag, or a cost estimate over the frame budget (dense sampling, fractal iteration, large simulations) |
| Where the model runs | The same `math-core` model code runs in the worker; the main thread never contains a different implementation |
| Protocol | Typed messages `{ requestId, type, payload }`; results as typed arrays, **transferred** not copied |
| Staleness | **Latest request wins:** results for older request IDs are discarded; running computation is cancelled where possible |
| Progressive results | Coarse result first, refined results after |
| Pool | Small, bounded; workers are created on demand and terminated on dispose |
| Fallback | If workers are unavailable or fail, compute on the main thread at reduced quality |
| No DOM | Workers return data only |

## 17. Reduced-motion support

- Detect `prefers-reduced-motion`, and offer an in-app override stored locally.
- **No visualization ever autoplays**, regardless of setting.
- Under reduced motion:
  - continuous sequences become **stepwise**: the visitor moves from step to step, and each step is an instant state change;
  - the spec's `staticFrames` are available as a row of key frames with a data table (for example, secant slopes for h = 1, 1/2, 1/10, 1/100);
  - automatic camera moves, zoom animations and auto-rotation are disabled;
  - transitions are replaced by immediate changes.
- **Direct manipulation still works:** dragging or slider input updates the picture immediately because it is a response to the visitor's own action.
- Every spec must define its reduced-motion mode; the build rejects a spec without one.

## 18. Accessibility architecture

| Mechanism | Description |
|---|---|
| Text alternative | Short description, always present, also shown while loading and on failure |
| Long description | Explains what the visualization shows and how it changes |
| Data table | The same numbers the picture encodes, generated from the model, keyboard-reachable |
| Live values | A polite live region updated on **commit** (change end or step change), not on every frame |
| Keyboard operation | Every control and every handle operable by keyboard; documented map in the spec |
| Focus | Visible focus; no traps; logical order |
| Step announcements | Captions announced on step change |
| Contrast and non-colour cues | Roles define line style and markers as well as colour |
| 3D | Orbit controls with keyboard equivalents, plus a static view and data table |

## 19. Error handling and fallbacks

| Failure | Behaviour |
|---|---|
| Invalid spec | Build fails |
| Model returns undefined regions or `NaN` | Scene marks them as gaps with reasons; never plotted as numbers |
| Parameter invalid | Rejected with a clear message; previous state kept |
| Renderer fails | `failed` state: text alternative, data table and a retry control |
| WebGL missing or context lost | Static projection plus data table |
| Worker failure | Main-thread fallback at lower quality; message if too heavy |
| Slow device | Reduce quality level, then offer the stepwise static mode |

## 20. Verification and testing

| Level | What is tested |
|---|---|
| Spec | Schema and semantic validation at build time |
| Model | `math-core` vectors: exact and approximate, boundary, invalid (`MATHEMATICAL_VERIFICATION.md`) |
| Scene | **Golden scene files**: serialized `SceneData` for stated parameters, compared to expectations and assertions (for example, "tangent line passes through P") |
| Live values | Displayed values equal model values; exact and approximate markings correct |
| Renderer | Smoke tests per renderer; cross-renderer coordinate equivalence |
| Controller | State machine tests: transitions, seek, speed, reset, cancellation, stale results |
| Accessibility | Keyboard operation, focus, announcements, data table, reduced motion behaviour (automated plus manual audit) |
| Visual regression | Layout and styling only; **never** evidence of mathematical correctness |
| Disposal | Repeated mount and dispose does not leak elements, listeners, workers or GPU resources |

Verification cases in the spec (`expected`, `verification`) are executed in continuous integration for every visualization. A visualization cannot be marked `animation-verified` without passing them.

## 21. Performance testing

- Measure on **representative low-end and mid-range devices**, desktop and mobile, not only on development hardware.
- Metrics: time to first frame after activation, 95th-percentile frame time during interaction, long tasks, memory over a sustained session, worker latency, bundle size of each lazily loaded chunk.
- Budgets live in `PERFORMANCE_AND_ACCESSIBILITY.md` and are set from Phase 3 measurements. **No performance claim is made without a measurement.**
- A visualization that cannot meet its budget falls back to a lower level (`ANIMATION_DESIGN_GUIDELINES.md`) rather than shipping slow.

## 22. Sharing with Flutter

| Shared as-is | Reimplemented per platform |
|---|---|
| Visualization spec (JSON) | Model computation (documented algorithms and shared vectors verify equivalence) |
| `SceneData` schema and primitive set | Controller (state machine is documented) |
| Golden scene files | Renderers (for example, a canvas-style painter on Flutter) |
| Test vectors and verification cases | UI controls |
| Semantic roles and design tokens | Platform accessibility integration |

The golden scene files let a Dart implementation prove it computes the same scene as the web implementation for the same inputs.

## 23. Code layout

| Location | Contents |
|---|---|
| `packages/schemas` | Spec schema, `SceneData` schema, versions |
| `packages/math-core/models/` | Model implementations (pure, framework-free, worker-safe), samplers |
| `packages/test-vectors` | Vectors and golden scenes |
| `apps/web/src/viz/controller/` | Controller and state machine (TypeScript, no React imports; enforced by lint) |
| `apps/web/src/viz/renderers/` | `svg/`, `canvas/`, `three/` |
| `apps/web/src/viz/controls/` | Generated UI controls and accessibility layer |
| `apps/web/src/workers/` | Worker entry points |
| `content/visualizations/` | Visualization entities with embedded specs |

The controller stays in `apps/web` until a second consumer exists (`PROJECT_STRUCTURE.md` section 8).

## 24. Decisions arising

| ID | Decision |
|---|---|
| AN-01 | The render loop and per-frame state live outside React; React reads throttled snapshots |
| AN-02 | One JSON file per visualization with the spec embedded in the entity |
| AN-03 | Math labels in an HTML overlay using KaTeX |
| AN-04 | A renderer-neutral `SceneData` with semantic roles is the contract between models and renderers |
| AN-05 | SVG is the default renderer; Canvas for dense content; Three.js only for true 3D and only lazy-loaded |
| AN-06 | Latest-request-wins worker protocol with transferable buffers and main-thread fallback |
| AN-07 | Models are stateless by default; stateful models use fixed logical steps and checkpoints |
| AN-08 | Logical time; interpolation in parameter space; log-magnitude interpolation for limits |
| AN-09 | Reduced motion means stepwise static presentation; no visualization autoplays |
| AN-10 | Golden scene files and cross-renderer tests verify visualizations at the data level |

## 25. Open points

- Final TypeScript definitions for the spec and `SceneData` (Phase 2).
- Element, sample-count and frame-time budgets (Phase 3, from measurement).
- Whether a Canvas worker path is worth its complexity for the first release (Phase 3 evaluation).
- Speed range and default pacing (usability review).
- Whether Three.js is needed before a released concept requires it.
