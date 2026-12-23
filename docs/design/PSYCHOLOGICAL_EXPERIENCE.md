# MATHVERSE — Psychological Experience Strategy

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Related:** `USER_EXPERIENCE.md`, `PRODUCT_REQUIREMENTS.md`, `ANIMATION_DESIGN_GUIDELINES.md`

---

## 1. Purpose and stance

MATHVERSE applies ideas from cognitive psychology, learning science and interaction design to support **voluntary exploration and understanding**.

The test for every technique is simple: *would the visitor, on reflection, be glad we did this?* If a technique works only because the visitor does not notice it, it is not allowed.

These are design hypotheses drawn from established research areas (dual-coding theory, multimedia learning, the testing and generation effects, curiosity research, cognitive load theory). They are **applied judiciously and checked through usability review**; this project does not claim measured learning outcomes it has not measured.

The intended tendency of an experience is:

**Wonder → Curiosity → Experimentation → Understanding → Connection → Further discovery**

This is never compulsory, and visitors can enter or leave at any point.

## 2. The ten principles

Each principle lists: (1) purpose, (2) the experience it supports, (3) modules that use it, (4) practical examples, (5) potential misuse, (6) ethical boundary.

### 2.1 Curiosity gaps

1. **Purpose:** Curiosity rises when a person notices a gap between what they know and what they would like to know. A good question invites exploration.
2. **Experience supported:** Wonder → Curiosity.
3. **Modules:** Discover, Patterns and Fractals, Visual Lab, Connections.
4. **Examples:**
   - A visual shows a curve and a line, with the question "Why does zooming in make this curve look straight?" The answer is one interaction or one control away.
   - A fractal zoom prompts "Is there an end to how far you can zoom?"
5. **Potential misuse:** Teasing ("You won't believe…"), withholding the answer to force more clicks, cliffhangers that lead nowhere.
6. **Ethical boundary:** The question must be genuinely answerable on the site, the answer must be reachable within a few seconds of effort, and nothing may be withheld to extend time-on-site. No clickbait phrasing. The answer is always real mathematics.

### 2.2 Cognitive surprise

1. **Purpose:** A result that contradicts intuition focuses attention and motivates understanding.
2. **Experience supported:** Wonder → Curiosity → Understanding.
3. **Modules:** Discover, Patterns and Fractals, Probability and Statistics content, Proofs and Theorems.
4. **Examples:**
   - The birthday problem: a surprisingly small group already has a high chance of a shared birthday, shown by an experiment and then proven.
   - A paradox is shown, then resolved honestly.
5. **Potential misuse:** Overstating how "shocking" something is, presenting a misleading demonstration, using a result that depends on a hidden trick.
6. **Ethical boundary:** The surprise must be real and explained. The explanation follows promptly. A surprising demonstration is never misleading, and statements are labelled correctly (proven, approximate, empirical).

### 2.3 Aha moments

1. **Purpose:** Insight, the sudden sense of "I see why", is deeply satisfying and strongly supports retention.
2. **Experience supported:** Experimentation → Understanding.
3. **Modules:** Concept Explorer, Visual Lab, Proofs and Theorems.
4. **Examples:**
   - Dragging a point along f(x) = x² while the secant line approaches the tangent, until the slope value settles at 2x.
   - A proof "idea" step that reveals the structure before the detailed steps.
5. **Potential misuse:** Fabricating a feeling of insight with a flashy effect that does not explain anything; celebrating trivial interactions.
6. **Ethical boundary:** An aha moment must come from genuine clarity. No confetti, sounds or rewards for completing an interaction. The visual must reveal the structure of the concept, not decorate it.

### 2.4 Progressive revelation

1. **Purpose:** Present information in layers so a visitor meets only as much complexity as they are ready for, controlling cognitive load.
2. **Experience supported:** Curiosity → Understanding, for all five depths.
3. **Modules:** Concept Explorer, Proofs and Theorems, Visual Lab.
4. **Examples:**
   - Five explanation depths, each selectable at any time.
   - A visualization that begins with the essential elements and offers "show more detail" for labels, formulas and live values.
   - Stepwise proofs with an overview first.
5. **Potential misuse:** Hiding essential information, burying caveats and assumptions, forcing multiple clicks to reach basic content, or locking advanced levels.
6. **Ethical boundary:** Every layer is directly accessible. Nothing is locked or gated by progress. Assumptions and limitations are never hidden in a deeper layer if omitting them would mislead at the current layer.

### 2.5 Dual coding

1. **Purpose:** Combining a visual and a verbal representation can improve understanding, provided they are closely integrated.
2. **Experience supported:** Understanding.
3. **Modules:** Concept Explorer, Visual Lab, Proofs and Theorems, Real-World Mathematics.
4. **Examples:**
   - A formula shown beside a graph, with matching colours for matching quantities.
   - Hovering a term in the formula highlights the corresponding element in the visualization.
   - Text and visual placed close together, not at opposite ends of a page.
5. **Potential misuse:** Decorative images unrelated to the idea; mismatched visual and text; extraneous animation that adds cognitive load.
6. **Ethical boundary:** Every visual carries mathematical meaning, has a stated learning objective, and agrees exactly with the mathematics. Non-visual alternatives are always provided so understanding does not depend on sight.

### 2.6 Immediate feedback

1. **Purpose:** A direct, visible response to an action makes cause and effect clear and supports learning by experimentation.
2. **Experience supported:** Experimentation → Understanding.
3. **Modules:** Visual Lab, Concept Explorer interactive blocks, Search.
4. **Examples:**
   - A slider changes the curve and numeric values in the same frame.
   - An invalid parameter produces a clear, specific message that states the allowed range.
   - Search results appear as the visitor types.
5. **Potential misuse:** Feedback designed as a reward loop (sounds, points); fake feedback; misleading responsiveness that hides slow or wrong computation.
6. **Ethical boundary:** Feedback conveys information about the mathematics or the interface only. It is accurate, never gamified, and never implies the visitor is graded.

### 2.7 Pattern recognition

1. **Purpose:** Noticing structure is a core mathematical skill and a source of pleasure.
2. **Experience supported:** Curiosity → Understanding → Connection.
3. **Modules:** Patterns and Fractals, Visual Lab, Connections, Discover.
4. **Examples:**
   - Fibonacci numbers shown in spirals and growth, then connected to the ratio of consecutive terms.
   - A cellular automaton rule explored by changing one parameter at a time.
   - The same structure appearing in two different domains, shown on the Connections map.
5. **Potential misuse:** Pattern-seeking that leads to false claims (numerology, "the golden ratio is everywhere", cherry-picked examples), presenting a pattern as proof.
6. **Ethical boundary:** An observed pattern is labelled as an observation until proven. Claims about nature or art must be checked and cited; myths are corrected, not repeated. A visual observation is never treated as proof.

### 2.8 Self-directed exploration

1. **Purpose:** Autonomy supports intrinsic motivation. Visitors explore what interests them in the order they choose.
2. **Experience supported:** All stages.
3. **Modules:** All modules, especially Explore Mathematics, Connections, Search, My Universe.
4. **Examples:**
   - No required order; prerequisites are shown as information, not as gates.
   - "Start anywhere" suggestions that are unordered.
   - Deep links to every depth and section.
5. **Potential misuse:** Appearing to offer choice while steering strongly; autoplay of "next" content; hidden defaults that benefit engagement.
6. **Ethical boundary:** The visitor remains in control. No autoplay of next content, no infinite feeds, no recommendation algorithm optimised for time spent. Suggestions are editorially chosen and visibly explained.

### 2.9 Real-world transfer

1. **Purpose:** Seeing where an idea is used helps visitors judge why it matters and apply it to new situations.
2. **Experience supported:** Understanding → Connection.
3. **Modules:** Real-World Mathematics, Concept Explorer ("Why it matters", "Applications").
4. **Examples:**
   - Derivatives as instantaneous rate of change, with a documented, accurate example such as speed from position over time.
   - Probability applied to reading a medical test result, with correct numbers.
5. **Potential misuse:** Invented or exaggerated applications; implying mathematics "proves" a real-world claim it only models; outdated or unverifiable examples.
6. **Ethical boundary:** Every application is accurate, sourced, and honest about modelling assumptions and limits. Models are labelled as models. No fabricated case studies.

### 2.10 Narrative discovery

1. **Purpose:** Human stories and logical storylines help people remember and care about ideas.
2. **Experience supported:** Wonder → Curiosity → Connection.
3. **Modules:** Discover, Proofs and Theorems (history and motivation), Real-World Mathematics, Connections.
4. **Examples:**
   - "How do you measure the slope of a curve at a single point?" as a motivating problem, followed by the idea of limits.
   - Short, accurate historical notes about who developed an idea and why, with references.
5. **Potential misuse:** Inventing anecdotes, mythologising famous mathematicians, simplifying history into a false tale.
6. **Ethical boundary:** Historical claims are researched and cited. Legends are identified as legends. A story never replaces the mathematics; it leads to it.

## 3. Principle-to-module summary

| Principle | Discover | Explore | Concept Explorer | Visual Lab | Connections | Real-World | Proofs | Patterns | Search | My Universe |
|---|---|---|---|---|---|---|---|---|---|---|
| Curiosity gaps | ● | | ○ | ● | ● | ○ | | ● | | |
| Cognitive surprise | ● | | ○ | ○ | | ○ | ● | ● | | |
| Aha moments | ○ | | ● | ● | | | ● | ○ | | |
| Progressive revelation | ○ | ○ | ● | ● | | | ● | ○ | | |
| Dual coding | ○ | | ● | ● | | ● | ● | ● | | |
| Immediate feedback | | | ○ | ● | | | | ○ | ● | |
| Pattern recognition | ● | | ○ | ● | ● | | | ● | | |
| Self-directed exploration | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● |
| Real-world transfer | ○ | | ● | ○ | ○ | ● | | | | |
| Narrative discovery | ● | | ○ | | ● | ● | ● | ○ | | |

● primary use, ○ supporting use.

## 4. Prohibited patterns

The following are forbidden everywhere in MATHVERSE.

| Pattern | Why it is prohibited |
|---|---|
| Artificial urgency ("Only today!", countdowns) | Creates pressure; mathematics already carries enough anxiety for many visitors |
| Fake scarcity | Dishonest |
| Streaks, daily-return mechanics, loss-aversion prompts | Manipulates behaviour; no benefit to understanding |
| Points, badges, levels, leaderboards for engagement | Shifts motivation from understanding to reward |
| Forced quizzes or gating by quiz results | Reintroduces exam pressure |
| Notifications and push re-engagement | Unneeded interruption; no accounts to notify |
| Infinite scroll, autoplay of next content, "keep watching" loops | Engagement loop with no learning value |
| Delayed or paywalled explanations, withheld answers | Contradicts the curiosity-gap boundary |
| Misleading claims or demonstrations | Violates mathematical correctness |
| Dark patterns in dialogs, defaults, or consent | Violates privacy and honesty |
| Social comparison ("You are behind", progress shaming) | Harms confidence |
| Celebration effects (confetti, sounds) for trivial interactions | Fakes insight |

Any proposal that resembles an item above must be rejected, or explicitly approved by the owner with the reason recorded in `docs/DECISIONS.md`.

## 5. Handling math anxiety and low confidence

- **Language:** Warm, plain and non-judgemental. Never "simply", "obviously" or "trivially" in explanations.
- **Entry points:** Intuitive depth uses no symbols where avoidable.
- **Errors:** Never framed as failure. An input error says what to change.
- **No grading:** There are no scores, timers or comparisons.
- **Reassurance through clarity:** Notation is explained at first use, with a hover or tap definition and a link to the concept.

## 6. Review checklist for any new feature

Before a feature is accepted, a reviewer answers:

1. Which principle does it use, and what is the learning or understanding purpose?
2. Is every claim, number and visual mathematically correct?
3. Could this be used to keep visitors engaged beyond their own wishes? If yes, redesign.
4. Does it respect all rules in section 4?
5. Can the visitor skip, pause, or leave it at any time?
6. Does it work with reduced motion, keyboard and screen reader?
7. Is there any pressure, urgency or comparison? If yes, remove it.

## 7. Validation approach

- **Qualitative:** Usability walkthroughs with representative visitors, including people who dislike mathematics.
- **Expert review:** Mathematical accuracy of every surprise, analogy and application.
- **No behavioural tracking:** Because the project collects no analytics, evaluation relies on tests with consenting participants and on reviewers, not on engagement data.
- **Re-evaluation:** The strategy is reviewed at the end of each major phase.
