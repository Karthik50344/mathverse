# MATHVERSE — Risk Register

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval). A living document, reviewed at the end of every phase and before each release gate.
**Related:** `LEGAL_OPERATIONAL_RISK_REGISTER.md` (legal and operational items, release gates), `DEVELOPMENT_ROADMAP.md`, `PHASE_0_COMPLETION_REPORT.md`

> Ratings are **judgements made in Phase 0, not measurements.** They are revisited when evidence exists. Legal and operational items (contributor agreement, trademark, contact address, licences, privacy notice) are tracked in `LEGAL_OPERATIONAL_RISK_REGISTER.md` and are not duplicated here, except where a technical risk touches them.

---

## 1. Method

**Likelihood** and **Impact** use three levels. **Priority** is likelihood times impact: Low, Medium and High as the product of 1 to 3 scores (2 or less is Low, 3 to 4 is Medium, 6 or more is High).

| | Impact Low | Impact Medium | Impact High |
|---|---|---|---|
| **Likelihood High** | Medium | High | High |
| **Likelihood Medium** | Low | Medium | High |
| **Likelihood Low** | Low | Low | Medium |

*Impact High* means wrong mathematics reaches visitors, a visitor's data or safety is affected, a core requirement is violated, or the project is badly delayed.

**Owner or responsible role** (the project has one owner, so roles may coincide; the independence rule still applies):

| Role | Who |
|---|---|
| Owner | Karthikeyan: priorities, approvals, accounts, legal and host decisions |
| Engineering | Development partner (Claude) working under the owner's delegation: design, code, tests, documentation |
| Reviewer | A human who verifies mathematics, editorial quality and accessibility. The owner until other reviewers exist, but never the sole verifier of their own authored claims (`MATHEMATICAL_VERIFICATION.md` section 3) |

## 2. Summary

**39 risks:** High priority 15, Medium 21, Low 3.

| Category | Risks |
|---|---|
| Mathematical | 6 |
| Content | 6 |
| Animation | 5 |
| Performance | 5 |
| Technical | 7 |
| Accessibility | 2 |
| Security | 1 |
| Privacy | 2 |
| Product | 5 |

### 2.1 High-priority risks


| ID | Risk | Likelihood | Impact |
|---|---|---|---|
| R-M01 | An incorrect mathematical explanation, definition, example or proof is published | Medium | High |
| R-M02 | A visualization is wrong or misleading (wrong scale, joined asymptote, illustration shown as proof) | Medium | High |
| R-M04 | False assurance: tests reuse the implementation or an unreliable oracle | Medium | High |
| R-M05 | Probability or statistics content is misread by lay visitors (for example Bayes, correlation, confidence) | Medium | High |
| R-C01 | Review capacity is too low (reviewer bottleneck, solo author and reviewer) | High | Medium |
| R-C02 | Quality is diluted to reach the 60 to 100 target | Medium | High |
| R-C06 | Over-reliance on AI-assisted drafting causes errors or ownership uncertainty | Medium | High |
| R-A04 | Visualizations are inaccessible (keyboard, screen reader, reduced motion) | Medium | High |
| R-P01 | Initial bundle grows too large | Medium | High |
| R-P02 | 3D experiences perform poorly on mobile devices | High | Medium |
| R-T01 | The architecture becomes overly complex | Medium | High |
| R-T07 | Loss of work or single-person dependency (no backups, one maintainer) | Medium | High |
| R-X01 | Formulas are not reliably readable by screen readers | Medium | High |
| R-PR01 | Scope expansion beyond the master specification | High | Medium |
| R-PR02 | Too many modules are developed before the first complete experience is excellent | Medium | High |

### 2.2 Specifically required attention (Phase 0 prompt section 19)

| Topic | Risk IDs |
|---|---|
| Incorrect mathematical explanations | R-M01, R-M05, R-C06 |
| Incorrect visualizations | R-M02, R-A02, R-A04 |
| Overly complex architecture | R-T01 |
| Excessive initial bundle size | R-P01 |
| 3D performance on mobile | R-P02 |
| Inconsistent content across platforms | R-T04, R-C03 |
| Poor accessibility | R-A04, R-X01, R-X02 |
| Copyright issues | R-C05 (and the legal register) |
| Scope expansion | R-PR01 |
| Premature development of too many modules | R-PR02 |

## 3. Register

### Mathematical

| ID | Risk | Likelihood | Impact | Priority | Prevention | Mitigation | Owner or role | Related |
|---|---|---|---|---|---|---|---|---|
| R-M01 | An incorrect mathematical explanation, definition, example or proof is published | Medium | High | High | Two tier A or B sources per concept; independent verification with vectors; human review of proofs and applications; publication gate bound to content hashes | Set `needs-revision` immediately; visible correction note; fix, re-verify, republish; add a regression vector | Reviewer; Owner approves | MATHEMATICAL_VERIFICATION, CONTENT_GUIDELINES s16 |
| R-M02 | A visualization is wrong or misleading (wrong scale, joined asymptote, illustration shown as proof) | Medium | High | High | Spec-driven models; scene assertions and golden scenes; animation review checklist; honest-scale and singularity rules | Withdraw and fix; add the missing assertion; review similar visualizations | Reviewer; Engineering | ANIMATION_DESIGN_GUIDELINES, MATHEMATICAL_VERIFICATION s9 |
| R-M03 | Floating-point artefacts or rounding shown as mathematics; approximate values presented as exact | Medium | Medium | Medium | Typed exact and approximate results; tolerance policy; precision floors; display rules | Add precision vectors; adjust display; document the limit | Engineering | MATHEMATICAL_VERIFICATION s5 |
| R-M04 | False assurance: tests reuse the implementation or an unreliable oracle | Medium | High | High | Oracle independence rule; `llm` and self-reference oracles rejected; mutation meta-tests; review of vectors | Audit vectors; replace oracles; add missing vectors | Engineering; Reviewer | MV-01, TS-02, TS-03 |
| R-M05 | Probability or statistics content is misread by lay visitors (for example Bayes, correlation, confidence) | Medium | High | High | High review complexity flag; natural-frequency presentations; misconception sections; deferred hard topics | Revise wording; add warnings and examples; user testing | Reviewer | INITIAL_CONTENT_ROADMAP s6 |
| R-M06 | The expression evaluator returns wrong results for valid input, or mishandles exact versus approximate | Low | High | Medium | Closed grammar; exact rational arithmetic; grammar and precedence tables; vectors; fuzzing | Fix; add vectors; restrict the feature until fixed | Engineering | SECURITY_AND_PRIVACY s5, SP-01 |

### Content

| ID | Risk | Likelihood | Impact | Priority | Prevention | Mitigation | Owner or role | Related |
|---|---|---|---|---|---|---|---|---|
| R-C01 | Review capacity is too low (reviewer bottleneck, solo author and reviewer) | High | Medium | High | Waves gated by capacity; independence rule uses computational checks and sources; schedule High-complexity concepts with extra time | Smaller honest release; recruit reviewers; pause new concepts | Owner | INITIAL_CONTENT_ROADMAP s4, s10 |
| R-C02 | Quality is diluted to reach the 60 to 100 target | Medium | High | High | Count is a target, not a gate; only published concepts count; completeness profiles | Cut the release size; return items to draft | Owner | CR-01 |
| R-C03 | Inconsistent notation or conventions across concepts | Medium | Medium | Medium | Notation register before writing; conventions list; editorial review | Harmonize and re-verify affected concepts | Reviewer | INITIAL_CONTENT_ROADMAP s8 |
| R-C04 | Historical or application claims are inaccurate or unsourced | Medium | Medium | Medium | Two reliable sources for history; applications sourced and labelled as models; no fabricated case studies | Remove or correct; add sources | Reviewer | CONTENT_GUIDELINES s9, s10 |
| R-C05 | Copyright or licence problem in text, figures or data (see also the legal register) | Low | High | Medium | Original figures from project models; third-party intake rules; rights review before publication; licence metadata gate | Take down; correct credits; replace material | Owner; Reviewer | LEGAL_OPERATIONAL_RISK_REGISTER, THIRD_PARTY_ATTRIBUTION |
| R-C06 | Over-reliance on AI-assisted drafting causes errors or ownership uncertainty | Medium | High | High | Provenance records; human review and verification; independent research preferred; legal advice before commercial reliance | Re-verify affected items; adjust workflow | Owner; Reviewer | L-06, L-12, LO-03 |

### Animation

| ID | Risk | Likelihood | Impact | Priority | Prevention | Mitigation | Owner or role | Related |
|---|---|---|---|---|---|---|---|---|
| R-A01 | Animations are attractive but do not teach (decorative motion) | Medium | Medium | Medium | Learning objective, storyboard, removal test, lowest sufficient level | Remove or redesign; tighten review | Reviewer | ANIMATION_DESIGN_GUIDELINES s1, s14 |
| R-A02 | Renderers (SVG, Canvas, Three.js) draw inconsistently | Medium | Medium | Medium | Renderer-neutral scene; cross-renderer coordinate tests; shared roles | Fix the renderer; add a test | Engineering | ANIMATION_ARCHITECTURE s6, s20 |
| R-A03 | Main-thread blocking or jank during interaction | Medium | Medium | Medium | Controller outside React; workers; quality levels; traces on reference devices | Reduce sampling; move to a worker; lower the level | Engineering | ANIMATION_ARCHITECTURE s15, s16 |
| R-A04 | Visualizations are inaccessible (keyboard, screen reader, reduced motion) | Medium | High | High | Alternatives are part of the spec contract; build rejects specs without reduced-motion mode; accessibility tests | Fix before release; block publication | Engineering; Reviewer | PERFORMANCE_AND_ACCESSIBILITY s4.5 |
| R-A05 | Spec format changes force rework of finished visualizations | Medium | Medium | Medium | Versioned spec and scene schemas; migrations; design before many are built | Scripted migration; freeze the format earlier | Engineering | ANIMATION_ARCHITECTURE s4 |

### Performance

| ID | Risk | Likelihood | Impact | Priority | Prevention | Mitigation | Owner or role | Related |
|---|---|---|---|---|---|---|---|---|
| R-P01 | Initial bundle grows too large | Medium | High | High | Route and visualization code splitting; lazy heavy libraries; budgets in CI; dependency size review | Remove or replace dependencies; split chunks; reject the change | Engineering | PERFORMANCE_AND_ACCESSIBILITY s3.3 |
| R-P02 | 3D experiences perform poorly on mobile devices | High | Medium | High | Level 3 only when needed; lazy-loaded; quality levels; fallback to Level 2 or a static view; measured on reference devices | Lower detail; fall back; defer the experience | Engineering | ANIMATION_DESIGN_GUIDELINES s2, s10 |
| R-P03 | Memory leaks from visualizations or workers | Medium | Medium | Medium | Dispose contract; mount-dispose and soak tests | Fix leak; add test | Engineering | TESTING_STRATEGY s6 |
| R-P04 | Search index grows beyond its budget | Low | Medium | Low | Index only names, summaries and statements; size budget; growth plan | Prune fields; split the index | Engineering | MODULE_SPECIFICATIONS m9 |
| R-P05 | Offline cache bugs cause stale or mixed builds | Medium | Medium | Medium | Versioned caches tied to the manifest; deliberate updates; offline tests | Clear caches; fix versioning; add test | Engineering | SECURITY_AND_PRIVACY s9, TESTING_STRATEGY s12 |

### Technical

| ID | Risk | Likelihood | Impact | Priority | Prevention | Mitigation | Owner or role | Related |
|---|---|---|---|---|---|---|---|---|
| R-T01 | The architecture becomes overly complex | Medium | High | High | Simple-until-proven rule; no packages without a current need; Phase 1 is a small foundation; reviews at phase ends | Remove abstractions; merge packages | Engineering; Owner | PROJECT_STRUCTURE s8 |
| R-T02 | Dependency incompatibility, abandonment or licence problems | Medium | Medium | Medium | Selection protocol; inventory; compatibility checks; minimal set | Replace or vendor; record the decision | Engineering | PHASE_1_SPECIFICATION s4, DEPENDENCY_INVENTORY |
| R-T03 | Supply-chain compromise through a dependency or build tooling | Low | High | Medium | Pinned versions; install scripts off; advisory scans; bill of materials; protected branches; least-privilege credentials | Roll back; rotate credentials; audit | Engineering; Owner | SECURITY_AND_PRIVACY s7, s8 |
| R-T04 | Content or behaviour differs between web and future Flutter apps | Medium | Medium | Medium | Platform-independent content; shared vectors and golden scenes; spec and scene schemas | Fix to match the shared tests | Engineering | ANIMATION_ARCHITECTURE s22 |
| R-T05 | Browser differences or missing features break parts of the site | Medium | Medium | Medium | Evergreen support policy; three-browser end-to-end tests; feature checks | Polyfill or fallback; narrow the support list | Engineering | PA-05, TESTING_STRATEGY s8 |
| R-T06 | The chosen static host cannot provide required headers, fallback or privacy practices | Medium | Medium | Medium | Host criteria (H-01); header verification test before adoption | Choose another host; document gaps | Owner; Engineering | SECURITY_AND_PRIVACY s12 |
| R-T07 | Loss of work or single-person dependency (no backups, one maintainer) | Medium | High | High | Repository hosted remotely with backups; docs and decisions kept current; reproducible builds; second-person review when available | Restore from backup; hand over through documentation | Owner | DECISIONS, PROJECT_STRUCTURE |

### Accessibility

| ID | Risk | Likelihood | Impact | Priority | Prevention | Mitigation | Owner or role | Related |
|---|---|---|---|---|---|---|---|---|
| R-X01 | Formulas are not reliably readable by screen readers | Medium | High | High | Authored speech text; real screen-reader validation in Phase 1; alternative exposure if results require | Change the pattern (PA-01); add formula-in-words | Engineering; Reviewer | PA-01 |
| R-X02 | Accessibility regressions slip in over time | Medium | Medium | Medium | Automated checks in CI; keyboard journeys; manual audits per release; regressions block release | Fix; add a test | Engineering | TESTING_STRATEGY s10 |

### Security

| ID | Risk | Likelihood | Impact | Priority | Prevention | Mitigation | Owner or role | Related |
|---|---|---|---|---|---|---|---|---|
| R-S01 | Script injection through content, URLs or imported files | Low | High | Medium | No raw HTML; strict CSP; lint bans; schema-validated imports; fuzz and header tests | Patch; roll back; add test | Engineering | SECURITY_AND_PRIVACY s6 |

### Privacy

| ID | Risk | Likelihood | Impact | Priority | Prevention | Mitigation | Owner or role | Related |
|---|---|---|---|---|---|---|---|---|
| R-S02 | The privacy notice does not match actual host practices | Medium | Medium | Medium | Gate FP-11; host criteria; notice written from the chosen host's terms; adviser review before commercial launch | Correct the notice; change host | Owner | LO-07, SP-05 |
| R-S03 | Visitors lose local data when the browser clears storage | High | Low | Medium | Clear explanation; export; optional persistent storage request | Import from an exported file | Engineering | SECURITY_AND_PRIVACY s4.3 |

### Product

| ID | Risk | Likelihood | Impact | Priority | Prevention | Mitigation | Owner or role | Related |
|---|---|---|---|---|---|---|---|---|
| R-PR01 | Scope expansion beyond the master specification | High | Medium | High | Phase scope in the roadmap; deferred lists; decisions recorded; owner approval for changes | Cut or defer; update the roadmap | Owner | DEVELOPMENT_ROADMAP |
| R-PR02 | Too many modules are developed before the first complete experience is excellent | Medium | High | High | Derivatives first; module sequencing; quality gates before breadth | Pause module work; finish the benchmark | Owner | MODULE_SPECIFICATIONS s12 |
| R-PR03 | Engagement-style or manipulative patterns creep in | Low | Medium | Low | Prohibited-pattern list; design review checklist; no analytics | Remove the feature; record the lesson | Owner | PSYCHOLOGICAL_EXPERIENCE s4 |
| R-PR04 | The site feels like a generic school application or textbook | Low | Medium | Low | Design system character; section characters; usability review | Adjust design | Owner | DESIGN_SYSTEM s1 |
| R-PR05 | Claims on the site overstate what exists (empty modules, coming soon, misleading AI wording) | Medium | Medium | Medium | Hide empty content (MOD-01); honest wording (P-03); gates | Correct wording; remove claims | Owner; Engineering | MOD-01, P-03 |

## 4. Review and escalation

- **Phase end:** review every High risk and any risk whose evidence changed; update ratings; add new risks found.
- **Before each release gate:** check the risks tied to that gate.
- **Triggers for immediate review:** a published mathematical error, a failed budget, an accessibility regression, a dependency advisory, or a change of host.
- **Escalation:** the owner decides on anything that changes scope, quality gates, legal position or the approved stack. Changes are recorded in `docs/DECISIONS.md`.
- A risk is **closed** only when its prevention is in place and evidenced, or the risk can no longer occur. Closing is recorded with the date and evidence.

## 5. Open points

| # | Item |
|---|---|
| 1 | Reviewer availability and independence (R-C01, R-M04): who beyond the owner can review |
| 2 | Backup arrangements for the repository and credentials (R-T07), an owner action |
| 3 | Ratings are initial judgements and need evidence from Phase 1 and later measurements |
