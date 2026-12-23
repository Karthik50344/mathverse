# MATHVERSE — Animation Design Guidelines

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Related:** `ANIMATION_ARCHITECTURE.md`, `MATHEMATICAL_VERIFICATION.md`, `PSYCHOLOGICAL_EXPERIENCE.md`, `DESIGN_SYSTEM.md`, `templates/ANIMATION_STORYBOARD_TEMPLATE.md`

> Numeric timing and size values in this document are **starting points** to be checked in usability testing. They are not research findings or guarantees.

---

## 1. The governing rule

**Every animation exists to help someone understand a specific mathematical idea.**

- Each one has a written **learning objective**: what a visitor should understand or be able to see after using it.
- **Never approve an animation because it looks attractive.** Attractiveness is welcome but is never the reason.
- **The removal test:** if removing the animation (or replacing it with a static figure) loses no understanding, remove it.
- No decorative motion, no ambient movement, no particles, no glow for its own sake (master specification section 10).

## 2. The three levels

| | **Level 1: Essential** | **Level 2: Interactive** | **Level 3: Immersive** |
|---|---|---|---|
| Purpose | Make one idea visible | Let the visitor experiment and see cause and effect | Explore structures that need space, depth or scale |
| Typical content | A labelled figure; a short stepwise reveal; a single toggle or slider | Parameter sliders, playback, live values, drag handles, formula display | 3D surfaces, parametric space curves, vector fields, complex-function landscapes, deep fractal exploration |
| Controls | Minimal: step, or one toggle | Full standard set (section 9) | Full set plus camera controls |
| Renderer | SVG | SVG or Canvas | Canvas or Three.js (lazy-loaded) |
| Cost | Light | Moderate | Heavy; requires a measured budget |
| Verification | Data-level scene checks | Scene checks, verification cases, parameter-range tests | All of the left, plus performance on representative mobile hardware |
| Accessibility depth | Text alternative; data table where numbers are encoded | Plus full keyboard operation and announcements | Plus non-3D alternative view, keyboard camera, data representation |
| Review | Mathematical and editorial | Plus animation review | Plus performance and accessibility audit |

### 2.1 Choosing a level

Use the **lowest level that achieves the learning objective**.

1. Can a labelled static figure achieve it? → **Level 1** as a figure.
2. Does the idea become clear only by changing something and watching the result? → **Level 2**.
3. Is the structure inherently three-dimensional or too large or deep to convey in two dimensions? → **Level 3**, and also provide a Level 2 or Level 1 fallback.

Each Level 3 experience must name why Level 2 is insufficient. Level 3 is the exception.

### 2.2 When animation is unnecessary or harmful

| Situation | Better choice |
|---|---|
| Stating a definition, notation or a list of properties | Text and formulas |
| A single numerical fact | Text with the exact value |
| Comparing a few numbers | A table |
| Step-by-step algebra or a proof | Stepwise reveal of lines, with justification (no motion needed) |
| A result already clear from a static figure | The figure |
| Decorative transitions | Nothing |
| Something that is not true or only approximately true unless labelled | Fix the content first |
| Anything where motion would hide detail the visitor must read | Static or stepwise |

## 3. Mathematical accuracy requirements

1. **Computed, not drawn.** Everything on screen comes from the model's `SceneData`. Nothing is positioned by eye or hard-coded to "look right".
2. **Exact versus approximate.** Exact values appear as exact (`6`, `13/2`, `√2`); approximations are marked `≈` with the precision they carry. Rounding artefacts of floating point (for example 0.9999999999999999) are never shown as mathematics.
3. **Honest scales.** Axes carry names, units and ticks. Where geometry matters (angles, circles, congruence, similarity), use **equal axis scaling**. Any non-equal scaling is stated.
4. **Adequate sampling.** Curves are sampled densely enough for the features shown, with refinement near sharp changes.
5. **Singularities.** Curves are **not joined** across discontinuities or asymptotes; undefined points are marked with a reason.
6. **Correct domains and ranges.** The initial view shows the interesting behaviour; parameter limits keep the mathematics valid (for example h ≠ 0 for a secant).
7. **Limit and convergence animations.** Show the numbers converging alongside the picture, never reach the limit value by setting the parameter to it, and state that the animation illustrates the idea while the text establishes it. **Never present an animation as a proof.**
8. **Precision floors.** Where double-precision limits stop deep zoom or iteration from being meaningful, enforce a documented zoom limit and tell the visitor, rather than showing pixelation as structure.
9. **Verification.** Every animation meets the cases in its spec (`MATHEMATICAL_VERIFICATION.md` section 9). An unverified animation is not published.
10. **Captions and labels state only what is true** at that moment.

## 4. Motion principles

1. **Purposeful.** Motion shows change that matters: a quantity varying, a construction progressing, a limit approaching.
2. **One idea at a time.** Only the element being explained moves; everything else holds still.
3. **Continuity.** Objects keep identity as they move. Nothing jumps, appears or disappears without cause.
4. **Cause and effect.** When the visitor changes something, the response is immediate and local.
5. **The visitor is in control.** Nothing autoplays; every sequence can be paused, stepped and reset; looping is off by default.
6. **Honest timing.** Where time is itself the mathematical variable, motion is linear so the picture shows the real relationship. Easing is used only for transitions that carry no mathematical meaning.
7. **Natural endings.** Sequences stop on a meaningful final state, with the key result visible.
8. **No flashing.** Nothing flashes more than three times in any one second (consistent with the Web Content Accessibility Guidelines' seizure-safety criterion), and flashing is avoided altogether.
9. **No competing motion.** Never animate decoration beside an explanatory animation.
10. **Show before and after.** When something changes, make the earlier state recoverable (step back, ghost trace, or table row).

## 5. Timing principles (starting points to validate)

| Aspect | Starting guideline |
|---|---|
| Response to the visitor's input (slider, drag) | Visible update within the next frame; aim for imperceptible delay |
| Step transitions in a guided sequence | About 0.4 to 0.8 seconds for a change the visitor must follow |
| Key events (the moment of insight) | Visible long enough to read the caption and the value, roughly 1 to 2 seconds or until the visitor continues |
| Explanatory sequence pacing | Determined by caption reading time, not by a fixed rate |
| Approaching a limit | Equal ratios per step (log-magnitude spacing), slowing visually as values converge |
| Default speed | 1×; offer slower options before faster |
| Total unattended sequence | Short enough that pausing is optional, and always pausable |

Every pacing choice is tested with real visitors, including people who find mathematics hard, and adjusted.

## 6. Visual hierarchy

1. **Primary:** the object under study (the function graph, the shape).
2. **Secondary:** the construction that explains it (secant, tangent, auxiliary lines).
3. **Tertiary:** context (grid, axes, ticks).
4. Emphasis comes from **weight, size, contrast and position**, not glow or effects.
5. Keep to roughly **three or four visually distinct elements** at once; reveal others progressively.
6. Labels sit next to what they name; avoid leader lines where possible.
7. Layer order: grid, curves, constructions, points, labels.
8. White space is part of the design. Do not fill the frame.
9. A visitor should know where to look first; use the caption to say what to notice.

## 7. Colour usage

1. Colours are assigned by **semantic role** (function, tangent, secant, area, error, highlight), mapped from design tokens. The same role has the same look everywhere on the site.
2. **Never rely on colour alone.** Pair each role with a second cue: line style (solid, dashed, dotted), marker shape, thickness or label.
3. Contrast: text and numbers meet at least 4.5:1; graphical elements essential to understanding meet at least 3:1 against their background (WCAG AA), in both light and dark themes.
4. Avoid red and green as the only distinction. Test the palette with simulated colour-vision deficiencies and in greyscale.
5. Use a restrained palette: few hues, consistent meaning.
6. Filled regions (areas under curves) use transparency or pattern so overlapping content remains visible.
7. High-contrast mode must keep roles distinguishable.
8. No gradients or glow on data elements; gradients belong only in non-informational backgrounds.

## 8. Labelling

| Element | Standard |
|---|---|
| Axes | Name, unit (if any), tick labels at sensible intervals |
| Key points | Labelled with exact coordinates where exact; `≈` otherwise |
| Formulas | Typeset with KaTeX in an overlay, bound to parameters, with speech text |
| Live values | Label, value, exactness marking, units; updates throttled for readability |
| Captions | One or two plain sentences telling the visitor what to notice |
| Legends | Only when roles are not self-evident; positioned outside the data area |
| Collisions | Labels avoid overlapping data and each other; if impossible, move to the legend or the table |
| Type size | Readable on a phone without zooming |

Language is plain and non-condescending (`CONTENT_GUIDELINES.md` section 5).

## 9. User controls

| Rule | Detail |
|---|---|
| Standard controls | Play, pause, reset, step, speed, timeline, parameter sliders **with numeric inputs**, zoom, pan, rotate (3D), formula and values toggles, as the spec lists |
| Placement | Consistent across the site; beside the drawing on wide screens, below on narrow |
| Names | Plain labels; icons always have text names for assistive technology |
| Reset | Returns to the starting state; clear; does not erase saved items |
| Parameter feedback | Show allowed range; reject invalid values with a clear message |
| Keyboard | Every control and handle operable by keyboard; arrow keys adjust by step; documented in a visible help line |
| Touch targets | Aim for at least 44 by 44 CSS pixels; the WCAG 2.2 AA minimum is 24 by 24 |
| Discoverability | Draggable handles look draggable and have a visible focus style; first use is explained in one line |
| Simplicity | Show only the controls the objective needs; extra controls go behind a "more" disclosure |

## 10. Mobile adaptation

1. **Layout:** drawing on top, controls below; large touch targets; no horizontal scrolling.
2. **Gestures:** one-finger drag on the background scrolls the page. Direct manipulation is on handles or in an explicit interaction mode. Two-finger pinch and pan only inside the active drawing. A clear way to exit.
3. **No hover dependence:** anything shown on hover is also available on tap or in the table.
4. **Reduced complexity:** fewer simultaneous elements, lower sample counts, lighter default quality; Level 3 experiences fall back to Level 2 or Level 1 where the device cannot meet the budget.
5. **Performance:** capped pixel ratio, no heavy work while scrolling, pause offscreen, avoid battery drain.
6. **Orientation:** preserves state; landscape can show the side-by-side layout.
7. **Text:** minimum readable size without zoom.
8. Tested on representative low-end and mid-range phones before approval.

## 11. Accessibility

Required for every visualization (`ANIMATION_ARCHITECTURE.md` section 18):

1. A **text alternative** and a **long description**.
2. A **data table** of the values the picture encodes.
3. **Keyboard operation** of every control and handle; no keyboard traps.
4. **Announcements** of step changes and committed values through a polite live region; not every frame.
5. **Pause, stop or hide** control for any motion, available at all times. (Autoplay is not used.)
6. **Visible focus** and sufficient contrast.
7. **No colour-only meaning** (section 7).
8. **No flashing** (section 4).
9. **3D alternatives:** keyboard camera, static view, data table.
10. Works at 200% browser zoom and with text enlarged, without loss of content.
11. Tested with a screen reader and keyboard only, in addition to automated checks.

## 12. Reduced-motion alternatives

When the visitor prefers reduced motion (system setting or in-app override):

| Normal behaviour | Reduced-motion behaviour |
|---|---|
| Continuous sequence | Stepwise: the visitor advances step by step; each step is an immediate change |
| Tweening a parameter toward a limit | A row of **static key frames** with a table (for example h = 1, 1/2, 1/10, 1/100) |
| Camera sweeps and automatic rotation | Fixed views the visitor selects; manual rotation only on request |
| Animated zoom | Jump to the target view |
| Pulse or highlight effects | Static emphasis (outline, weight) |

Direct manipulation (dragging, sliders) still updates immediately. Every spec defines its reduced-motion mode, and every mode is tested.

## 13. Storyboard

Every animation begins as a storyboard that is reviewed **before** any building starts. The template is `templates/ANIMATION_STORYBOARD_TEMPLATE.md`. It records the learning objective, the mathematical model and values, parameters and limits, each key moment with its caption, the interaction plan, labels and colour roles, the reduced-motion plan, the text alternative and data table, mobile plan, verification cases and the approval checklist.

A storyboard that cannot state a learning objective in one sentence is rejected.

## 14. Approval checklist

An animation is approved only when **all** are true:

- [ ] A one-sentence learning objective exists and the animation achieves it.
- [ ] The removal test was applied and the animation earns its place.
- [ ] The lowest sufficient level was chosen (section 2.1).
- [ ] All displayed mathematics is computed from the model and verified (cases pass).
- [ ] Exact and approximate values are marked correctly; no floating-point artefacts shown.
- [ ] Scales, labels, units, domain and singularities are honest.
- [ ] It does not present an illustration as a proof.
- [ ] Motion follows section 4; nothing autoplays; pause, step and reset work.
- [ ] Colour roles and non-colour cues follow section 7; contrast verified in both themes.
- [ ] Controls follow section 9; keyboard operation verified.
- [ ] Mobile behaviour verified on representative devices (section 10).
- [ ] Accessibility items verified (section 11), including screen reader.
- [ ] Reduced-motion mode verified (section 12).
- [ ] Performance within the measured budget; fallback defined.
- [ ] Mathematical, editorial and animation reviews recorded and current.

A visually attractive animation that fails any of these is **not approved**.

## 15. Worked example: secant to tangent (Level 2)

Objective: the visitor sees that the slope of the secant from a to a + h for f(x) = x² is 2a + h, and that these slopes approach the tangent slope 2a as h shrinks, without h ever being 0.

| Check | Result |
|---|---|
| Learning objective | One sentence, observable |
| Level | 2 (needs parameter changes); a Level 1 static row of frames serves reduced motion |
| Accuracy | Slopes 7 at h = 1, 13/2 at h = 1/2 (exact); 6.001 at h = 0.001 (approximate, ≈); tangent y = 6x − 9 |
| Honesty | Caption states the animation illustrates, the text proves; h never reaches 0 (excluded by constraint) |
| Motion | Q moves toward P; log-magnitude spacing; pause points; no autoplay |
| Hierarchy | Curve primary, secant secondary, tangent revealed last, grid tertiary |
| Colour | Roles with dashed tangent versus solid secant; not colour alone |
| Controls | Sliders for a and h with numeric inputs, step, play, pause, reset |
| Accessibility | Data table of h, slope, difference; announcements on step; keyboard arrows change h |
| Reduced motion | Four static frames and table |
| Mobile | Drawing above controls; handle drag only on Q |

## 16. Anti-patterns to reject

- Motion that restates what the text already makes obvious.
- A looping animation with no pause.
- Zooming into a curve to "show it becomes a line" without stating that this is a visual cue and not a proof.
- Setting the parameter equal to the limit value to "show" convergence (for example h = 0 for a secant).
- A graph that joins points across a pole or jump.
- Distorted axes without disclosure.
- Many simultaneous moving elements.
- Colour-only distinctions.
- Celebration effects, badges or sounds for interacting.
- Hover-only information.
- Heavy 3D where a 2D plot would do.
- A visualization whose live numbers are typed by hand rather than computed.
