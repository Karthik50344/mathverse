# MATHVERSE — Design System

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval). Design decisions in this document were made on the owner's delegation (2026-12-20) and are recorded in `docs/DECISIONS.md` (DS-01 to DS-10).
**Related:** `ANIMATION_DESIGN_GUIDELINES.md`, `USER_EXPERIENCE.md`, `PSYCHOLOGICAL_EXPERIENCE.md`, `PERFORMANCE_AND_ACCESSIBILITY.md`, `PHASE_1_SPECIFICATION.md` (WP3)

---

## 1. Design intent

MATHVERSE should feel like **an observatory for mathematics**: calm, precise, deep, and a little wonderful. It is an immersive scientific instrument and a well-made publication, **not** a school-management application and **not** a conventional textbook.

| We want | We avoid |
|---|---|
| Depth and focus: dark navy and charcoal foundations | Flat white "worksheet" pages |
| Precision: crisp lines, exact alignment, honest scales | Cartoonish or childish decoration |
| Calm: few elements, generous space | Clutter, badges, gamified widgets |
| Mathematical character: geometry, curves, grids used with restraint | Stock photos, clip art, generic icons of students |
| Warmth in language and in small details | Coldness or intimidation |
| Meaningful motion only | Glow, particles, ambient movement, decorative animation |

The look has to serve the reading and the experimenting. If a visual effect does not help someone understand or orient, it is removed.

## 2. Brand identity

| Element | Definition |
|---|---|
| Name | MATHVERSE (always capitals in the wordmark; plain text may use "MATHVERSE") |
| Tagline | "A Universe of Mathematics. No barriers. No boundaries. Just mathematics." |
| Personality | Curious, precise, generous, calm, quietly bold |
| Voice | Warm, plain, respectful; asks questions before giving answers; never "obviously" or "simply"; no hype or urgency |
| Wordmark | Set in the heading typeface (section 5), letter-spaced slightly, single colour from the text token |
| Logo | The owner's proposed logo is **not among the files available to this design work**, so no logo is drawn or invented here. When supplied, it must be checked against the rules below |
| Logo rules (to apply) | Clear space equal to the height of the "M"; minimum size to be set when the logo exists; one-colour versions for light and dark; never on busy backgrounds; no effects (glow, shadow, gradients) applied to it |
| Trademark symbols | None. No registration is claimed (`COPYRIGHT`, decision L-11) |
| Imagery | Illustrations and figures generated from real mathematics (curves, tilings, constructions) using the same models and tokens as the visualizations. No stock photography |
| Iconography | One consistent line-icon set (2 px stroke at 24 px, rounded joins), licence verified before use, always paired with a text label or an accessible name |

## 3. Colour

All values below were **measured** for WCAG contrast on 2026-12-20 using the standard relative-luminance formula. Ratios will be re-measured by automated tests in Phase 1 (WP3).

### 3.1 Principles

1. **Navy and charcoal foundations**, with four accent hues used by role.
2. **Semantic names, not colour names.** Components use roles; palettes change per theme.
3. **Never colour alone.** Every role has a second cue (line style, marker, label, pattern).
4. **Accessible contrast by construction.** Text 4.5:1 or more; essential graphics and control boundaries 3:1 or more.
5. **Restraint.** Few hues, consistent meaning.

### 3.2 Palette (semantic tokens)

| Token | Dark theme | Light theme | Use |
|---|---|---|---|
| `--mv-color-bg` | `#0B1220` | `#F7F8FB` | Page background |
| `--mv-color-surface` | `#111A2E` | `#FFFFFF` | Cards, panels |
| `--mv-color-surface-sunken` | `#080D18` | `#EEF1F7` | Wells, code, table stripes |
| `--mv-color-surface-charcoal` | `#171D2A` | `#E4E8F0` | Secondary panels, instrument panels |
| `--mv-color-border` | `#2A3650` | `#CBD3E1` | Decorative dividers only |
| `--mv-color-border-control` | `#627292` | `#74809A` | Edges of inputs, sliders, buttons |
| `--mv-color-text` | `#E8ECF4` | `#101828` | Primary text |
| `--mv-color-text-secondary` | `#AEB9CD` | `#38445A` | Secondary text |
| `--mv-color-text-muted` | `#8E9CB5` | `#56627A` | Captions, hints (never for essential content) |
| `--mv-color-accent-blue` | `#6EA8FF` | `#1F5FD1` | Primary accent; links; function role |
| `--mv-color-accent-amber` | `#FFB454` | `#A85200` | Constructions: secant, tangent; Visual Lab |
| `--mv-color-accent-teal` | `#5FD3B0` | `#0B7560` | Areas, regions; Explore, Real-World |
| `--mv-color-accent-violet` | `#B9A2FF` | `#6A44C6` | Relationships; Connections, Patterns |
| `--mv-color-danger` | `#FF8A8A` | `#B42323` | Errors, undefined regions |
| `--mv-color-focus` | `#9CC4FF` | `#1F5FD1` | Focus ring |
| `--mv-color-on-accent` | `#0B1220` | `#FFFFFF` | Text on accent-filled buttons |
| `--mv-color-grid` | `#2A3650` | `#CBD3E1` | Decorative background grid (never behind body text) |
| `--mv-color-axis` | `#7F8DA8` | `#5B6780` | Plot axes and ticks |

### 3.3 Measured contrast

| Pair | Dark | Light | Requirement | Result |
|---|---|---|---|---|
| Text on page background | 15.81 | 16.71 | ≥ 4.5 | Pass |
| Text on surface | 14.64 | 17.75 | ≥ 4.5 | Pass |
| Text on charcoal panel | 14.24 | 14.45 | ≥ 4.5 | Pass |
| Secondary text on page background | 9.47 | 9.23 | ≥ 4.5 | Pass |
| Muted text on page background | 6.75 | 5.78 | ≥ 4.5 | Pass |
| Muted text on charcoal panel | 6.08 | 4.99 | ≥ 4.5 | Pass (lowest light value is close to the limit; recheck if the panel colour changes) |
| Accent blue on page background | 7.76 | 5.47 | ≥ 4.5 text, ≥ 3 graphics | Pass |
| Accent amber on page background | 10.62 | 5.11 | same | Pass |
| Accent teal on page background | 10.19 | 5.30 | same | Pass |
| Accent violet on page background | 8.63 | 6.07 | same | Pass |
| Danger on page background | 8.25 | 6.17 | same | Pass |
| Axis colour on page background | 5.60 | 5.35 | ≥ 3 | Pass |
| Focus ring on page surface | 9.71 | 5.81 | ≥ 3 | Pass |
| Control border on page background | 3.87 | 3.73 | ≥ 3 (non-text) | Pass |
| Control border on surface (lowest case) | 3.58 | 3.96 | ≥ 3 | Pass |
| Control border on charcoal panel (lowest case) | 3.49 | 3.23 | ≥ 3 | Pass (light value is the closest to the limit; recheck if the panel colour changes) |
| Label on accent-filled button (`on-accent`) | 7.76 to 10.62 | 5.42 to 6.45 | ≥ 4.5 | Pass |
| Decorative border and grid on page background | 1.55 | 1.42 | Decorative only | Not used for anything essential |

The decorative border value is deliberately low. Anything that identifies a control uses `--mv-color-border-control`. *(Decision DS-06.)*

### 3.4 Visualization roles

Roles are mapped to tokens; models never name colours (`ANIMATION_ARCHITECTURE.md` section 5.3).

| Role | Token | Second cue |
|---|---|---|
| `role.function` | accent-blue | Solid line, medium weight |
| `role.secant` | accent-amber | Solid line, lighter weight |
| `role.tangent` | accent-amber | Dashed line |
| `role.area` | accent-teal at reduced opacity | Hatch pattern option |
| `role.relation` | accent-violet | Dotted line or arrow |
| `role.point-primary` | text colour with accent ring | Filled circle |
| `role.point-secondary` | accent-amber | Hollow circle |
| `role.undefined` | danger | Gap in line plus marker and label |
| `role.grid` | grid | Thin, low emphasis |
| `role.axis` | axis | Medium weight, tick labels |

### 3.5 Section accents

Each module has a visual character (section 11). The accent changes the **motif and section header emphasis**; link colour and the function role stay blue everywhere so meaning stays consistent.

### 3.6 Colour-vision checks

The palette uses hue, lightness and a second cue for every role. Phase 1 adds a test step that views key screens and visualizations through colour-vision-deficiency and greyscale simulation. Until it is run, no claim is made that the palette is verified for those conditions beyond the contrast measurements above.

## 4. Backgrounds, gradients and mathematical texture

1. The base is a **solid** navy or charcoal (dark) or a cool near-white (light).
2. A **subtle vertical gradient** from `bg` to `surface` may be used on hero and section header areas, with a maximum luminance change small enough that text contrast is measured against the **worst** point.
3. A **mathematical grid texture** (an SVG pattern of fine lines in `--mv-color-grid`) may appear in hero areas and section headers, masked to fade out. It is **never placed behind body text or controls.**
4. **No glow, bloom, particles, blur halos or animated backgrounds.**
5. Geometric motifs (arcs, curves, tilings) are generated from the models used on the site and are decorative only (`aria-hidden`), at low emphasis.

## 5. Typography

### 5.1 Typefaces (decision DS-02, DS-03)

| Use | Typeface | Notes |
|---|---|---|
| **Reading text** (concept explanations, proofs, articles) | Source Serif 4 | A serif suits long mathematical reading and sits well beside KaTeX's serif mathematics |
| **Interface, headings in the UI, controls, labels, tables** | Inter | Clear at small sizes; tabular numerals for live values |
| **Display headings and wordmark** | Source Serif 4 (display weights) | Gives the publication character |
| **Code, expressions, vector IDs** | JetBrains Mono | Used only where monospace helps |
| **Mathematics** | KaTeX fonts | Shipped with KaTeX |

- All fonts are **self-hosted and subset**, never requested from a third-party font service. This keeps the product free of third-party requests (privacy principle) and compatible with a strict content security policy.
- To the best of the author's knowledge these typefaces are distributed under the SIL Open Font License; **this must be verified from the actual font files and recorded in `docs/legal/DEPENDENCY_INVENTORY.md` in Phase 1 before use** (decision L-15).
- `font-display: swap`, with metric-compatible fallback stacks (system serif and system sans) to avoid layout shift.
- Variable font files are used where available to limit file count and size.

### 5.2 Scale

| Token | Size | Use |
|---|---|---|
| `--mv-text-xs` | 0.8125rem (13 px) | Fine print, badges (never below 13 px) |
| `--mv-text-sm` | 0.9375rem (15 px) | Secondary UI text |
| `--mv-text-base` | 1rem (16 px) | Controls, inputs (16 px or more avoids mobile zoom-on-focus) |
| `--mv-text-read` | 1.125rem (18 px) | Reading text |
| `--mv-text-lg` | 1.25rem | Lead paragraphs |
| `--mv-text-xl` | 1.5rem | Subheadings |
| `--mv-text-2xl` | clamp(1.75rem, 1.4rem + 1.2vw, 2.25rem) | Section headings |
| `--mv-text-3xl` | clamp(2.25rem, 1.7rem + 2vw, 3rem) | Page titles |
| `--mv-text-4xl` | clamp(2.75rem, 2rem + 3vw, 4rem) | Hero |

Line height: reading 1.65, UI 1.5, headings 1.2. Maximum line length for reading text: **68 characters** (`--mv-measure-reading`). Sizes use `rem`, so user font-size settings are respected.

### 5.3 Rules

- Headings form a correct hierarchy (one `h1` per page).
- Use real weights, not faux bold; at most three weights per family.
- Numbers in live values use tabular figures so they do not jitter.
- Text must withstand increased spacing (letter, word, line and paragraph) without clipping.
- Links in running text are **underlined**, not distinguished by colour alone.

## 6. Spacing

A 4-pixel base unit, expressed in `rem`.

| Token | Value | Token | Value |
|---|---|---|---|
| `--mv-space-1` | 0.25rem | `--mv-space-8` | 2rem |
| `--mv-space-2` | 0.5rem | `--mv-space-10` | 2.5rem |
| `--mv-space-3` | 0.75rem | `--mv-space-12` | 3rem |
| `--mv-space-4` | 1rem | `--mv-space-16` | 4rem |
| `--mv-space-5` | 1.25rem | `--mv-space-24` | 6rem |
| `--mv-space-6` | 1.5rem | `--mv-space-32` | 8rem |

Radius: `--mv-radius-sm` 4 px, `-md` 8 px, `-lg` 12 px, `-xl` 16 px, `-full`. Z-index scale: base 0, raised 10, sticky 100, overlay 1000, modal 1100.

## 7. Grid, layout and breakpoints

### 7.1 Breakpoints (decision DS-08)

| Name | Min width | Typical devices |
|---|---|---|
| (base) | 0 | Small phones (design from 320 CSS px) |
| `sm` | 40rem (640 px) | Large phones, landscape |
| `md` | 48rem (768 px) | Tablets |
| `lg` | 64rem (1024 px) | Small laptops |
| `xl` | 80rem (1280 px) | Desktops |
| `2xl` | 96rem (1536 px) | Large displays |

Components respond to **their container width** (container queries) wherever possible, so a visualization frame behaves the same in a column or full width.

### 7.2 Grid

| Breakpoint | Columns | Gutter | Page margin |
|---|---|---|---|
| Base | 4 | 1rem | clamp(1rem, 4vw, 3rem) |
| `md` | 8 | 1.5rem | same |
| `lg` and up | 12 | 2rem | same |

Container widths: reading column 68ch; standard wide 80rem; Visual Lab fluid to 120rem.

### 7.3 Layout rules

1. Content reflows to a single column at 320 CSS px with no horizontal scrolling, except inside formula and table regions, which scroll within their own container.
2. Reading text never spans the full width on wide screens.
3. Visualization frames keep a usable minimum size; below it they show their text alternative and data table.
4. Page structure uses landmarks (`header`, `nav`, `main`, `footer`) and a **skip link** as the first focusable element.
5. Whitespace separates ideas; avoid stacking many cards.

## 8. Elevation, motion

**Elevation** is by surface tone and border, with optional very subtle shadows. No glow.

| Level | Treatment |
|---|---|
| 0 | Page |
| 1 | Surface with a decorative border |
| 2 | Raised surface (menus) with a soft, small shadow |
| 3 | Modal with a larger soft shadow and a dimmed backdrop |

**Motion tokens**

| Token | Value |
|---|---|
| `--mv-duration-instant` | 0 ms |
| `--mv-duration-fast` | 120 ms |
| `--mv-duration-base` | 200 ms |
| `--mv-duration-slow` | 320 ms |
| `--mv-ease-standard` | cubic-bezier(0.2, 0, 0, 1) |
| `--mv-ease-enter` | cubic-bezier(0, 0, 0, 1) |
| `--mv-ease-exit` | cubic-bezier(0.3, 0, 1, 1) |

Interface motion uses Motion (the animation library in the approved stack) only for short transitions of position, opacity and size. Under `prefers-reduced-motion` all durations become effectively instant and no transform animation runs. Mathematical animation follows `ANIMATION_DESIGN_GUIDELINES.md` and is a separate system.

## 9. Components

Principles for all components: keyboard operable; visible focus; accessible name; state not conveyed by colour alone; touch target at least 44 by 44 CSS px on touch devices (24 by 24 is the WCAG 2.2 minimum); works in both themes and in forced-colours mode; no animation required to understand it.

| Component | Specification |
|---|---|
| **Buttons** | Variants: primary (filled accent with `on-accent` label), secondary (outlined with control border), tertiary (text), icon (requires accessible name). Sizes: medium default, large for touch. States: default, hover, focus-visible, active, disabled (explained in text where possible), busy. Labels are verbs |
| **Navigation** | Top bar: wordmark, Discover, Explore, Lab, Search, My Universe, and a "More" menu (Connections, Real-World, Proofs, Patterns). On small screens a menu button opens a full-height sheet; there is **no bottom tab bar** (decision DS-09), avoiding conflicts with mobile browser controls. Current page marked with `aria-current` plus a non-colour indicator. Breadcrumbs follow the visitor's path. Skip link first |
| **Depth selector** | A single control with five options (Intuitive, Beginner, Intermediate, Advanced, Research), implemented as a radio group styled as a segmented control, with a one-line helper under the selected option. Same position and look everywhere |
| **Cards** | Concept card: name, one-sentence summary, domain tags, available-depth chips, a "has visualization" indicator. No popularity, engagement counts, streaks or "new" pressure labels. Whole card is one link target with a visible focus state |
| **Dialogs** | Modal only when necessary (search palette, confirmations such as "delete all local data"). Focus moves in and is trapped, `Escape` closes, focus returns to the trigger, background inert, scroll locked. Destructive confirmations name the consequence in plain words |
| **Tooltips and notation pop-overs** | Open on hover **and** focus **and** tap; dismissible with `Escape` without moving focus; the pointer can move onto the content; remain until dismissed or the trigger loses hover or focus; never contain essential information that is not available elsewhere |
| **Formula presentation** | See section 9.1 |
| **Callouts** | Types: definition, theorem, intuition, warning, misconception, limitation, note. Each has an icon, a text label and a distinct border treatment (colour is supplemental). Theorem and definition callouts show the **epistemic label** (proven, conjecture, definition, approximation and so on) |
| **Status and epistemic badges** | Text label always present; colour supplemental. Content status (for example "Published") and epistemic status are visually distinct families |
| **Visualization container** | See section 9.2 |
| **Form controls** | Text input, numeric input with unit, slider with paired numeric input, select, checkbox, radio, toggle. Visible labels (not placeholders), helper text, specific error messages, control-border token for edges, 16 px minimum text |
| **Tables** | Real tables with captions, header cells and scope; horizontal scroll inside a labelled, focusable region on narrow screens |
| **Disclosures** | Native details and summary pattern for "Show as table", "Text description", and collapsible concept sections |
| **Search field** | Always reachable; `/` opens it; announces the number of results |
| **Messages** | Inline, near the cause, with an icon and text; polite live regions for status; no toast notifications (decision DS-10) |
| **Loading placeholders** | Static, low-contrast shapes that keep layout; no spinners that imply long waits; the text alternative is present immediately |

### 9.1 Mathematical formula presentation

- Rendered with KaTeX using both visual and MathML output; each formula carries its `speech` text (`CONTENT_ARCHITECTURE.md` section 5.3.4) for assistive technology.
- **Inline** formulas scale with surrounding text. **Display** formulas are centered, at 1.1× reading size, with comfortable vertical space.
- Overflowing display formulas scroll horizontally inside their own container, which is focusable and labelled.
- Colour in formulas that links a term to a visualization role is always **paired with an underline or bracket** so meaning does not depend on colour.
- Notation introduced for the first time has a pop-over with its definition and `readAloud` text.
- Formulas can be selected and copied; a "copy LaTeX" action is available on display formulas.
- Formulas reflow or scroll without clipping at 200% zoom.

### 9.2 Visualization container

Anatomy, top to bottom:

1. Title (a heading at the correct level) and the one-sentence learning objective.
2. Drawing region at the aspect ratio the spec requests, with the minimum-size fallback.
3. Caption: "what to notice".
4. Controls bar (play, pause, reset, step, speed, timeline) and parameter controls.
5. Live values panel with exact and approximate marking.
6. Formula strip.
7. Disclosures: **Text description**, **Show as table**.
8. A polite status line for announcements.

On wide screens the controls and values sit beside the drawing; on narrow screens below it. The container has a visible focus style, a defined keyboard map (stated in a help line), and an "expand" option for Level 2 and 3. It uses the visualization roles in section 3.4.

## 10. Themes, contrast modes and print

1. **Default follows the system** (`prefers-color-scheme`). A visible toggle offers System, Light and Dark, stored in LocalStorage (decision DS-05).
2. The chosen theme is applied **before first paint** by a tiny inline script (allowed by a hash in the content security policy) to avoid a flash of the wrong theme.
3. `color-scheme` is declared so native controls match.
4. **Forced colours and high contrast:** the interface supports `forced-colors: active` (borders rather than shadows carry structure; icons use `currentColor`; focus uses an outline). `prefers-contrast: more` strengthens borders and muted text.
5. Visualizations, figures and diagrams use tokens and `currentColor`, so they change with the theme without separate image files.
6. **Print:** concept pages print in the light palette without backgrounds, animations or controls, with the text description and data tables expanded and reference URLs shown.

## 11. Section visual characters

All sections share tokens, typography, spacing and components. Each adds a distinct **character** through accent, motif, density and layout, so the ten modules do not look like copies of one page template.

| Module | Character | Accent | Motif (decorative, low emphasis) | Layout and density |
|---|---|---|---|---|
| Discover | Wonder, open space | Blue | A single large curve or construction with a faint grid | Spacious, one idea per screen |
| Explore Mathematics | A map of fields | Teal | Constellation-like field map of domains | Map plus list; medium density |
| Concept Explorer | Calm reading room | Blue | Minimal; the content leads | Two-region reading layout, 68ch measure |
| Visual Lab | Instrument workbench | Amber | Panel frames, measured ticks | Dense, controls and plot side by side |
| Connections | Network | Violet | Nodes and edges | Graph with a list alternative |
| Real-World Mathematics | Grounded, warm neutrals | Teal | Simple model diagrams | Story-led, sourced |
| Proofs and Theorems | Structured paper | Blue | Numbered step rails | Serif-forward, steady rhythm |
| Patterns and Fractals | Generative geometry | Violet | The fractal or pattern itself | Gallery plus a large exploration canvas |
| Search | Fast and quiet | Blue | None | Command-palette overlay plus results page |
| My Universe | Personal notebook | Amber | Subtle ruled lines | Lists and notes, calm |

Section accents are applied through a `data-section` attribute that remaps a small set of semantic tokens, and every remapped pair is covered by the same automated contrast tests.

## 12. Accessibility rules in the design system

1. Contrast targets in section 3.3 are enforced by automated tests (Phase 1).
2. Focus ring: 3 px solid `--mv-color-focus`, 2 px offset, visible on every interactive element reached by keyboard; never removed.
3. Targets: 44 by 44 CSS px preferred on touch; never smaller than 24 by 24.
4. Reflow at 320 CSS px and zoom to 200% without loss; text spacing override tolerated.
5. Reduced motion respected (section 8).
6. Forced-colours and print support (section 10).
7. Semantics first: native elements before custom widgets; ARIA only to fill gaps.
8. Language declared; headings and landmarks correct.
9. No information conveyed by colour, motion, hover or sound alone.

## 13. Design-token specification

### 13.1 Structure (decision DS-01)

Tokens are stored as data in a small shared package, `packages/design-tokens/tokens.json`, in the W3C Design Tokens Community Group style (`$value`, `$type`), and **generated** into CSS custom properties for the web app. This keeps one platform-independent source that a future Flutter app can generate Dart constants from (master specification section 15). The package is MIT-licensed data and code.

Three tiers:

| Tier | Example | Purpose |
|---|---|---|
| Primitive | `color.navy.950`, `space.4` | Raw values |
| Semantic | `color.bg`, `color.text`, `color.accent.blue` | Roles; themes remap these |
| Component | `button.primary.bg` | Component decisions built on semantic tokens |

Naming: `--mv-<category>-<name>` in CSS. Components use semantic and component tokens, never raw hex values (enforced by a lint rule).

### 13.2 Illustrative excerpt (format only)

```json
{
  "color": {
    "bg": {
      "$type": "color",
      "$extensions": { "mv.themes": { "dark": "#0B1220", "light": "#F7F8FB" } }
    },
    "text": {
      "$type": "color",
      "$extensions": { "mv.themes": { "dark": "#E8ECF4", "light": "#101828" } }
    },
    "border-control": {
      "$type": "color",
      "$extensions": { "mv.themes": { "dark": "#627292", "light": "#74809A" } }
    }
  },
  "space": { "4": { "$type": "dimension", "$value": "1rem" } },
  "duration": { "base": { "$type": "duration", "$value": "200ms" } }
}
```

### 13.3 Categories

Colour, typography (family, size, weight, line height), spacing, radius, elevation, z-index, breakpoints, container widths, motion (duration, easing), focus ring, opacity, and visualization roles.

### 13.4 Governance

- A change to a token value passes the contrast tests before merging.
- New tokens need a role, not just a value.
- Component-level overrides are rare and documented.
- The token package records its own licence metadata (MIT, original).

## 14. Do-not list

- No glow, particles, ambient animation, or decorative motion.
- No pure black or pure white large surfaces in dark and light themes respectively beyond the defined tokens.
- No gradients on data elements.
- No third-party fonts or icon CDNs.
- No colour-only meaning.
- No badges, streaks, scores, confetti or engagement counters.
- No text over the grid texture.
- No hover-only information.

## 15. Open points

| # | Item |
|---|---|
| 1 | The owner's proposed logo (to be supplied and checked against the logo rules) |
| 2 | Verify the font files' licences and record them in the dependency inventory (Phase 1) |
| 3 | Choose and licence-check the icon set (Phase 1) |
| 4 | Colour-vision and greyscale simulation of key screens (Phase 1) |
| 5 | Final component specifications and states, built and tested incrementally (Phases 1 and 5) |
| 6 | Usability review of the section characters with real visitors |
