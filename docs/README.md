# MATHVERSE — Documentation Index

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Start here:** `planning/PHASE_0_COMPLETION_REPORT.md`, then `DECISIONS.md`. **Phase 0 was approved by the owner on 2026-12-22.**

MATHVERSE is a free, static-first mathematical exploration platform: no login, no subscription, no advertisements, no AI features, no mandatory backend, and personal data stays on the visitor's device. This folder holds the Phase 0 planning and specification documents. **No application code or mathematical content exists yet.**

---

## 1. Classification of these documents

Every document has a classification line at the top. **All documents in this folder are Internal** (decision L-09, L-14): all rights reserved, never published automatically, and not covered by the CC BY 4.0 content licence. Public educational material is authored as **content** with full licence metadata, not by relabelling a file in `docs/`. See `legal/CONTENT_LICENSING.md` section 11.

If the repository is ever made public, the Internal documents would become visible. Their licence status would not change (all rights reserved), but the owner should decide deliberately whether to keep the repository private until then.

## 2. Reading order for a new reader

1. `planning/PHASE_0_COMPLETION_REPORT.md`: what was done, what is open.
2. `DECISIONS.md`: every important decision with reasons and alternatives.
3. `product/PRODUCT_REQUIREMENTS.md`: what is being built and what is excluded.
4. `architecture/SYSTEM_ARCHITECTURE.md` and `architecture/PROJECT_STRUCTURE.md`: how it is built.
5. `content/CONTENT_ARCHITECTURE.md` and `animation/ANIMATION_ARCHITECTURE.md`: the two foundations (content and animation).
6. `planning/DEVELOPMENT_ROADMAP.md` and `planning/PHASE_1_SPECIFICATION.md`: what happens next.

## 3. Document map

### Product and experience

| Document | Contents |
|---|---|
| `product/PRODUCT_REQUIREMENTS.md` | Vision, audiences, non-negotiables, requirements (Must, Should, Could, Out), modules, offline, privacy, exclusions, release scope, acceptance criteria |
| `product/MODULE_SPECIFICATIONS.md` | The ten modules, each specified separately (purpose, journey, content, visuals, animation, interaction, data, dependencies, accessibility, acceptance) |
| `design/USER_EXPERIENCE.md` | Visitor types, design rules, and the eight primary journeys |
| `design/PSYCHOLOGICAL_EXPERIENCE.md` | Ten ethical design principles, forbidden engagement patterns, review checklist |
| `design/DESIGN_SYSTEM.md` | Brand, measured colour contrast, typography, spacing, grid, components, themes, section characters, design tokens |

### Architecture

| Document | Contents |
|---|---|
| `architecture/SYSTEM_ARCHITECTURE.md` | Static-first architecture: what happens at development, build and run time; routing; state; math engine; search; storage; offline; deployment |
| `architecture/PROJECT_STRUCTURE.md` | Monorepo layout, responsibilities, dependency rules, naming, what is deliberately not created yet |

### Content

| Document | Contents |
|---|---|
| `content/CONTENT_ARCHITECTURE.md` | The platform-independent content model: 13 entity types, IDs, relationships, statuses, provenance, licence and rights metadata, 29 validation rules |
| `content/CONTENT_GUIDELINES.md` | Research, sources, five explanation depths, writing standards, verification, publication checklist |
| `content/INITIAL_CONTENT_ROADMAP.md` | A planning list of 100 candidate concepts in five production waves (nothing here exists yet) |
| `content/templates/CONCEPT_TEMPLATE.md` | Authoring template for every concept |

### Animation

| Document | Contents |
|---|---|
| `animation/ANIMATION_ARCHITECTURE.md` | Spec-driven engine: lifecycle, specification format, scene contract, renderers, workers, reduced motion, verification |
| `animation/ANIMATION_DESIGN_GUIDELINES.md` | Three levels, accuracy rules, motion, colour, labelling, controls, mobile, approval checklist |
| `animation/templates/ANIMATION_STORYBOARD_TEMPLATE.md` | Storyboard template used before building any animation |

### Quality

| Document | Contents |
|---|---|
| `quality/MATHEMATICAL_VERIFICATION.md` | How mathematics is verified: oracle independence, test-vector format, exact versus approximate, about 45 designed cases across eight domains |
| `quality/PERFORMANCE_AND_ACCESSIBILITY.md` | Performance targets and budgets (starting points), WCAG 2.2 AA approach, accessible mathematics, alternatives |
| `quality/TESTING_STRATEGY.md` | Fifteen test layers, CI stages, the acceptance criteria for the first complete concept (derivatives) |
| `quality/SECURITY_AND_PRIVACY.md` | Threat model, local-data inventory, safe expression parser, headers, supply chain, privacy notice |

### Planning

| Document | Contents |
|---|---|
| `planning/REPOSITORY_ASSESSMENT.md` | The repository was empty; open questions and how they were resolved |
| `planning/DEVELOPMENT_ROADMAP.md` | Phases 0 to 8, milestones, release gates (not dated) |
| `planning/PHASE_1_SPECIFICATION.md` | The technical foundation work packages, including licence validation and the publication gate |
| `planning/RISK_REGISTER.md` | 39 technical, mathematical, content, animation, performance and product risks |
| `planning/LEGAL_OPERATIONAL_RISK_REGISTER.md` | Legal and operational items with milestones, plus the mandatory release gates |
| `planning/PHASE_0_COMPLETION_REPORT.md` | Review findings, decisions, risks, open questions, Phase 1 readiness |

### Legal (policy; not legal advice)

| Document | Contents |
|---|---|
| `legal/CONTENT_LICENSING.md` | The final licensing and ownership policy |
| `legal/THIRD_PARTY_ATTRIBUTION.md` | Tracking and intake of third-party material |
| `legal/DEPENDENCY_INVENTORY.md` | Dependency licence inventory format and rules (empty until Phase 1) |
| `legal/RIGHTS_AND_CORRECTIONS_CONTACT.md` | Design of the rights, corrections and takedown contact (state: pending) |

### Repository root files (public by design)

`LICENSE` (MIT, source code), `LICENSE-CONTENT` (CC BY 4.0 notice), `COPYRIGHT` (ownership and licence map, brand reservation), `CREDITS.md` (third-party attributions; currently empty), `CONTRIBUTING.md` (contributions are not currently accepted).

### Decisions

`DECISIONS.md` records every important decision (Decision, Reason, Alternatives, Benefits, Trade-offs, Consequences). Decisions that were **Proposed** became **Approved** when the owner approved the Phase 0 deliverables on 2026-12-22. Two remain **Pending** (A-12, A-13).

## 4. Identifier conventions

| Family | Meaning | Where defined |
|---|---|---|
| `A-`, `C-`, `P-`, `L-`, `DS-`, `MOD-`, `CR-`, `PA-`, `TS-`, `SP-`, `MV-`, `AN-` | Decision records | `DECISIONS.md` |
| `V-01` to `V-29` | Content and build validation rules | `content/CONTENT_ARCHITECTURE.md` section 11 |
| `FR-`, `NN-`, `NFR-`, `OFF-` | Requirements | `product/PRODUCT_REQUIREMENTS.md` |
| `FP-`, `LG-`, `CG-` | Release gates (first publication, launch, contribution) | `planning/LEGAL_OPERATIONAL_RISK_REGISTER.md` |
| `LO-` | Legal and operational items | same |
| `R-` | Technical and product risks | `planning/RISK_REGISTER.md` |
| `M1.x`, `M-FIRSTPUB`, `M-LAUNCH`, `M-CONTRIB` | Milestones | `planning/DEVELOPMENT_ROADMAP.md` |
| `concept.<name>`, `visualization.<name>` and so on | Canonical content IDs (domain-free, never reused) | `content/CONTENT_ARCHITECTURE.md` section 3 |

## 5. How these documents are maintained

1. **One source of truth per topic.** A fact lives in one document; others link to it.
2. **Change a decision, record it.** Any change to an Approved decision gets a new or updated entry in `DECISIONS.md` with the reason. The approved technology stack is never changed silently.
3. **Keep the classification header** on every document. New documents default to Internal.
4. **Never invent.** No legal details, contacts, registrations, permissions, measurements or mathematical facts are written without a source or a check. Numbers that are targets say so.
5. **Update together.** If a requirement, rule or ID changes, every document that cites it changes in the same edit.
6. **Review at phase ends** (`planning/RISK_REGISTER.md` section 4), and run the cross-reference checks described in the completion report.

## 6. Forward references

Some documents name files that are created later by design: `architecture/DEPENDENCY_REVIEW.md` (Phase 1), `SECURITY.md` (when a monitored contact exists), and the example content paths such as `content/concepts/derivative/...` (illustrations of the layout, not existing content).

## 7. What Phase 0 does not establish

Phase 0 is documentation. It does **not** establish: that any dependency version is compatible (verified in Phase 1); any performance result (measured later); the formula accessibility approach (validated with screen readers in Phase 1); any mathematical content (none exists); the legal items listed in the register; or the choice of host.
