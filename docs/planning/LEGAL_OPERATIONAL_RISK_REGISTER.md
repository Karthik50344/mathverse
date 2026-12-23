# MATHVERSE — Legal and Operational Risk Register

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Status:** Living document. Last decisions applied: 2026-12-20.
**Related:** `docs/DECISIONS.md` (L-10 to L-17), `docs/planning/DEVELOPMENT_ROADMAP.md`, `docs/legal/CONTENT_LICENSING.md`, `docs/legal/RIGHTS_AND_CORRECTIONS_CONTACT.md`

> This register tracks operational and legal tasks. It is not legal advice, and it invents no legal details, contacts, registrations or permissions.

---

## 1. Principle

These are **tracked tasks, not reasons to stop development.** Nothing in this register blocks Phase 1 or any other development work. Items become blockers only at the specific gates in section 3, which apply to **publishing**, **launching**, or **accepting outside contributions**, and nowhere else.

Priorities remain: mathematical accuracy, educational content quality, animation quality, privacy, accessibility and reliable software development.

## 2. Register

| ID | Issue | Decision (owner, 2026-12-20) | Status | Responsible action | Responsible | Deadline or milestone | Gate | Blocks development? |
|---|---|---|---|---|---|---|---|---|
| LO-01 | Contributor agreement | Defer until MATHVERSE starts accepting external contributions | **Deferred** | Prepare an appropriate contributor agreement covering identity and authorship, ownership, licence to MATHVERSE, permission to publish under the applicable licence, third-party material and attribution, and rights to modify and distribute. Qualified review recommended | Owner (Claude may draft a structure for review) | Before accepting the first external contribution for publication (milestone M-CONTRIB) | CG-01 | No |
| LO-02 | Trademark | Defer registration and formal availability investigation. Name and proposed logo may be used during development | **Deferred** | Revisit: availability investigation and registration decision under applicable Indian law. Meanwhile make no claim of registration and do not imply exclusive trademark protection | Owner | Before significant public or commercial launch (milestone M-LAUNCH) | LG-01 | No |
| LO-03 | AI-assisted authorship | Keep provenance records and publication gate. Do not assume AI-assisted material is automatically copyrightable or owned. Prefer independently researched, human-reviewed, mathematically verified original content | **Open, controlled** | Maintain V-26 and the human review requirement from Phase 1. Seek qualified legal advice before relying on AI-assisted copyright ownership commercially | Owner (advice); Claude (records and gate) | Controls: Phase 1 (M1.5). Legal advice: before commercial reliance (M-LAUNCH) | FP-04, LG-02 | No |
| LO-04 | Rights, corrections and takedown contact | Do not invent an address. Design a simple mechanism. Keep it "pending" until a real monitored address is provided | **Pending owner input** | Mechanism designed (`RIGHTS_AND_CORRECTIONS_CONTACT.md`). Owner provides a real monitored address; configuration is switched to active and verified | Owner (address); Claude (implementation) | Complete before the first public content release (milestone M-FIRSTPUB) | FP-01 | No |
| LO-05 | Public vs internal documentation | Planning, architecture, decisions, development notes and operational documents are INTERNAL by default. Original public educational documentation may be CC BY 4.0 after review | **Decided, operating** | Classification headers on all docs (done). Any document moving to Public is reviewed and the change recorded. Public educational material is authored as content, separate from `docs/` | Owner | Continuous; enforced by V-28 in CI from Phase 1 (M1.5) | FP-08 | No |
| LO-06 | Dependency licences | Resolve in Phase 1 after dependencies are selected. Keep an inventory (package, version, licence, source, obligations). Verify compatibility with MIT code and distribution plans. No unknown or incompatible licences without review | **Scheduled (Phase 1)** | Build the inventory and the automated licence check; review any non-default licence before use | Claude (implementation); owner (approves exceptions) | Phase 1, milestones M1.2 and M1.5. Must be complete before Phase 1 completion | FP-06 | No (it is part of Phase 1) |
| LO-07 | Privacy notice and hosting provider data practices | Added under the owner's delegation as best practice: publish an accurate privacy notice; choose a host with minimal logging and review its data practices; check data-protection obligations with a qualified adviser, including how correspondence to the contact address is handled | **Scheduled** | Build `/privacy` in Phase 1 with accurate current statements; add host-specific wording after the host is chosen (H-01); adviser review before commercial launch | Claude (notice, implementation); owner (host choice, adviser) | Page: Phase 1. Host-specific content: before the first public content release | FP-11 | No |

Status vocabulary: **Deferred** (decision made to postpone), **Open, controlled** (risk remains, controls active), **Pending owner input**, **Scheduled**, **Decided, operating**, **Closed**.

## 3. Release gates (mandatory)

### 3.1 First-publication gates

All must be met before **any** original or third-party content is publicly released. Where possible they are enforced by the build, not by memory.

| Gate | Requirement | Enforcement | Status |
|---|---|---|---|
| FP-01 | A real, monitored contact for rights, corrections and takedown requests is active and shown on the Credits page. No placeholder is shown as a real address | Build rule V-29; owner confirms the address is monitored | Not met |
| FP-02 | The Credits and Licensing page is generated, accurate and lists every third-party item | Build; review | Not met |
| FP-03 | Every published item has a current human rights review: ownership, permissions, attribution, licence compatibility (V-23 to V-25) | Build | Not met |
| FP-04 | AI-assisted material is human-reviewed and verified; provenance complete (V-26) | Build; review | Not met |
| FP-05 | Mathematical verification, editorial review, animation verification where applicable, and accessibility and technical quality checks passed | Review records; tests | Not met |
| FP-06 | Dependency inventory complete; every licence verified, compatible with MIT code and the distribution plan; notices generated | `check:licenses`; review | Not met |
| FP-07 | The seven required legal files exist and are correct | CI | Partly met (files exist; CI check arrives in Phase 1) |
| FP-08 | Documentation classification valid; no Internal or Confidential document in public output (V-28) | Build | Not met (check arrives in Phase 1) |
| FP-09 | No claim of registered trademark status or exclusive trademark protection in public output | CI scan | Not met (check arrives in Phase 1) |
| FP-10 | Owner publication approval recorded for each item's current content hash (V-27) | Build | Not met |
| FP-11 | An accurate privacy notice is published, covering local storage, the host's processing of standard request data and the handling of correspondence; the chosen host's data practices have been reviewed | Review; CI check that the page exists | Not met |

### 3.2 Launch gates

Before a **significant public or commercial launch**, in addition to the first-publication gates.

| Gate | Requirement | Status |
|---|---|---|
| LG-01 | Trademark position revisited: availability investigation and registration decision recorded (LO-02) | Not met |
| LG-02 | Qualified legal advice obtained on AI-assisted copyright ownership before relying on it commercially (LO-03) | Not met |

### 3.3 Contribution gate

| Gate | Requirement | Status |
|---|---|---|
| CG-01 | A contributor agreement has been prepared before any external contribution is accepted for publication (LO-01) | Not met (no external contributions are being accepted) |

## 4. Interim controls (active now)

| Control | Where |
|---|---|
| No external contributions accepted | `CONTRIBUTING.md` |
| No registration or exclusive-protection claims for the name or logo | `COPYRIGHT`, `CONTENT_LICENSING.md` section 5 |
| All documents classified Internal by default | Header on every document under `docs/` |
| No third-party content included | `CREDITS.md`, `THIRD_PARTY_ATTRIBUTION.md` register (empty) |
| No contact address shown; reporting channel marked pending | `CREDITS.md`, Credits page design |
| AI assistance declared and human review required before publication | Content schema, V-26 |

## 5. Review

This register is reviewed at the end of every phase and before every release gate. A gate may be marked **Met** only with a recorded date and evidence (for example, a test run, a review record or the owner's confirmation). Nothing is marked Met on assumption.
