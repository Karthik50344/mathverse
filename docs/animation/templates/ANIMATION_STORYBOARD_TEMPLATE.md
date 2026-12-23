# Animation Storyboard Template

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

Copy this template for every new animation **before building anything**. A storyboard that cannot fill in section 1 is rejected. Rules: `ANIMATION_DESIGN_GUIDELINES.md`. Spec format: `ANIMATION_ARCHITECTURE.md` section 4.

---

## 1. Purpose

- **Visualization ID:** `visualization.<name>`
- **Concept ID(s):** `concept.<name>`
- **Learning objective** (one sentence, observable: "After using this, the visitor can see/explain that ..."):
- **Mathematical statement illustrated** (precise):
- **Misconception targeted** (if any):
- **Audience depth:** intuitive / beginner / intermediate / advanced / research
- **Level:** 1 Essential / 2 Interactive / 3 Immersive
- **Why this level and not a lower one:**
- **Removal test:** if this were a static figure instead, what understanding would be lost?

## 2. Mathematical model

- **Objects and formulas** (LaTeX, with speech text):
- **Model ID and inputs:**
- **Exact or approximate?** (state where each applies)
- **Known exact facts used as reference:**
- **Domain restrictions, singularities, undefined points:**
- **Sampling needs** (sharp features, asymptotes):
- **Stateless or stateful model?** If stateful: seed, step size, checkpoints.

## 3. Parameters

| ID | Symbol | Meaning | Default | Min | Max | Step | Scale | Constraints | Exact input allowed? |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

- **Cross-parameter constraints:**
- **What happens at the limits** (never silently clamp):

## 4. Key moments

| Step ID | Title | What changes on screen | What the visitor should notice | Caption (plain language) | Pause point? | Interpolation |
|---|---|---|---|---|---|---|
| | | | | | | |

- **Final state and what it shows:**
- **Statement that this illustrates rather than proves (if applicable):**

## 5. Interaction plan

- **Controls shown** (play, pause, reset, step, speed, timeline, sliders, numeric inputs, zoom, pan, rotate, toggles):
- **Draggable handles** (what each controls; constraint):
- **Keyboard map:**
- **Touch behaviour** (scroll protection, interaction mode, gestures):

## 6. Visual design

- **Primary / secondary / tertiary elements:**
- **Semantic roles and the second (non-colour) cue for each:**

| Element | Role | Non-colour cue |
|---|---|---|
| | | |

- **Axes, scales, aspect policy, units:**
- **Labels and live values** (exact / approximate marking):
- **Formulas displayed:**
- **Initial viewport and zoom/pan limits** (precision floor if relevant):

## 7. Renderer and performance

- **Renderer:** SVG / Canvas / Three.js, and why:
- **Estimated cost class:** light / moderate / heavy
- **Worker needed?**
- **Fallback if the device cannot meet the budget:**

## 8. Accessibility

- **Text alternative** (short):
- **Long description:**
- **Data table** (columns, rows):
- **Announcements** (when and what):
- **Screen-reader and keyboard test plan:**
- **3D alternative** (if applicable):

## 9. Reduced motion

- **Mode:** stepwise / static frames / other
- **Static key frames** (parameter values):
- **What replaces each animated transition:**

## 10. Mobile plan

- **Layout:**
- **Reduced complexity** (elements, sampling, quality):
- **Devices to test on:**

## 11. Verification cases

| Parameters | Expected output | Kind (exact / approximate, tolerance) | Oracle (hand derivation, source, closed form, independent implementation) | Vector ID |
|---|---|---|---|---|
| | | | | |

- **Scene assertions** (for example: "tangent passes through P"):
- **Boundary and invalid cases:**

## 12. Approval checklist

- [ ] Objective is one sentence and the animation achieves it.
- [ ] Removal test passed.
- [ ] Lowest sufficient level.
- [ ] All values computed from the model; verification cases defined.
- [ ] Exact and approximate values marked correctly.
- [ ] Scales, labels, singularities honest; no illustration presented as proof.
- [ ] No autoplay; pause, step and reset available; no flashing.
- [ ] Colour roles plus non-colour cues; contrast checked in both themes.
- [ ] Keyboard, touch and screen-reader plans complete.
- [ ] Reduced-motion mode defined.
- [ ] Mobile plan and performance fallback defined.
- [ ] Licence and provenance fields ready (original, human contribution recorded).

## 13. Review record (completed by reviewers, not the author)

| Review | Reviewer | Date | Outcome | Notes |
|---|---|---|---|---|
| Storyboard review | | | | |
| Mathematical verification | | | | |
| Animation verification | | | | |
| Accessibility check | | | | |
| Owner approval | | | | |
