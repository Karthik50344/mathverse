# MATHVERSE — Content Licensing Policy

> **Classification:** Internal policy document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (section 11). The public-facing version is the generated Credits and Licensing page.

**Status:** FINAL, approved by the owner on 20 December 2026
**Source of authority:** *MATHVERSE — Final Licensing and Ownership Decisions* (owner, 20 December 2026). This document implements it and supersedes the earlier draft of this policy.
**Related:** `docs/DECISIONS.md` (L-01 to L-09), `docs/content/CONTENT_ARCHITECTURE.md` (section 9.3), `docs/legal/THIRD_PARTY_ATTRIBUTION.md`, root files `LICENSE`, `LICENSE-CONTENT`, `COPYRIGHT`, `CREDITS.md`, `CONTRIBUTING.md`

> This document records operational licensing decisions. It is not a legal opinion or a substitute for jurisdiction-specific legal advice.

---

## 1. Authority and scope

This policy applies to **original MATHVERSE material only**. It does not automatically apply to every file, dependency or third-party resource. Wherever it says "MATHVERSE has the necessary rights", the licence is granted only to the extent that is true.

## 2. Copyright ownership

- **Copyright holder:** Karthikeyan.
- **Ownership model:** individual / personal ownership.
- **Notice for original materials:**
  > Copyright © 2026 Karthikeyan. All rights reserved, except where a separate licence is expressly stated.
- The statement applies only to materials for which Karthikeyan has the necessary legal rights. It does **not** automatically cover third-party materials, independently licensed dependencies, or contributions owned by other people.

## 3. Approved content licensing

Licence: **Creative Commons Attribution 4.0 International (CC BY 4.0)**
Identifier: `CC-BY-4.0` · URL: <https://creativecommons.org/licenses/by/4.0/>

| Material | Approved licence |
|---|---|
| Original mathematical explanations | CC BY 4.0 |
| Original educational articles | CC BY 4.0 |
| Original diagrams and illustrations | CC BY 4.0 |
| Original animations | CC BY 4.0 |
| Original mathematical visualizations | CC BY 4.0 |
| Visualization specifications | CC BY 4.0 |
| Original mathematical test vectors | CC BY 4.0 |
| Public educational documentation | CC BY 4.0 |

All of the above are **subject to ownership and rights verification** before publication (section 10).

The licence applies only to rights that MATHVERSE is entitled to license. Mathematical facts, formulas, methods and other material that may not be copyrightable in a particular jurisdiction are not made exclusively owned by MATHVERSE through this policy.

## 4. Website source code

- The original source code of the MATHVERSE website is licensed under the **MIT License**.
- Copyright notice: `Copyright © 2026 Karthikeyan`.
- The MIT licence is maintained **separately** from the educational content licence (`LICENSE` vs `LICENSE-CONTENT`).
- Third-party dependencies, libraries, frameworks and code **retain their respective licences and notices**.
- Boundary rule for visualizations: the **code** that renders a visualization is MIT; the **visualization specification** and what the visualization shows and communicates are content under CC BY 4.0 (when original). Each file carries a licence marker so the line is clear.

## 5. MATHVERSE brand protection

Reserved, and **not** licensed under CC BY 4.0 or MIT:

- The MATHVERSE name.
- The MATHVERSE logo.
- The official brand identity.
- Official visual branding and distinctive brand marks.

The educational content licence does not grant permission to imply official endorsement, affiliation or sponsorship by MATHVERSE.

**Trademark status (decision L-11).** Trademark availability investigation and registration are **deferred**. MATHVERSE may continue to use its name and proposed logo during development. Do not claim trademark registration (no ® symbol, no wording that suggests registration) and do not imply exclusive trademark protection. The position is revisited before any significant public or commercial launch (gate LG-01); any registration would be handled under applicable Indian law.

## 6. Third-party content

Third-party material **never** automatically inherits the MATHVERSE CC BY 4.0 licence.

### 6.1 Required record for every third-party asset or contribution

| Field | Meaning |
|---|---|
| Original creator or rights holder | Who owns it |
| Original source | Where it came from (URL, ISBN, DOI, archive) |
| Applicable licence | Its own licence and version |
| Required attribution | Exactly what the licence demands |
| Permission evidence | Where applicable: written permission, licence page capture, correspondence |
| Modifications made | What changed, by whom, when |
| Commercial reuse permitted | yes / no / unknown |
| Redistribution permitted | yes / no / unknown |

Records are kept in content metadata (`provenance.thirdPartyMaterials`, see `CONTENT_ARCHITECTURE.md` section 9.3) and summarized in `CREDITS.md` and the Credits and Licensing page. Intake procedure: `docs/legal/THIRD_PARTY_ATTRIBUTION.md`.

### 6.2 Publication rule

**Do not publish** material if its licensing conditions are **unknown, incompatible or unverified**. "Unknown" for commercial reuse or redistribution counts as unverified.

### 6.3 Operating defaults (project procedure; the owner may adjust)

- Usually acceptable after rights review: public domain, CC0, CC BY, and permissive software licences (MIT, BSD, ISC, Apache-2.0); fonts under the SIL Open Font License or similarly permissive terms.
- Needs the owner's explicit, recorded approval and usually stays visibly separate: share-alike or copyleft licences, non-commercial or no-derivatives restrictions, written permission for one specific use.
- Not accepted: no stated licence, "free to use" with no terms, scraped or copied material, unidentifiable rights holder.

## 7. Attribution requirements

Where CC BY 4.0 applies, reasonable attribution includes:

- Creator or copyright holder: **Karthikeyan**.
- **MATHVERSE** as the source or project.
- The applicable licence: **CC BY 4.0**.
- A link to the licence.
- An indication of modifications, if any.

Standard text:

> Original educational content by Karthikeyan for MATHVERSE. Licensed under CC BY 4.0. https://creativecommons.org/licenses/by/4.0/

Reusers must not imply endorsement by Karthikeyan or MATHVERSE. Attribution text is stored as data and generated in the interface, so it cannot drift from the metadata.

## 8. AI-assisted authorship and provenance

- **AI-assisted content must undergo human review and verification before publication.**
- Provenance records identify, for every item:
  - the human author or editor;
  - AI assistance, if applicable;
  - original source material;
  - the human creative contribution and revisions;
  - mathematical verification status;
  - the ownership and permission basis;
  - the publication licence.
- **Do not assume** that AI-generated or AI-assisted material is automatically copyrightable or automatically owned by MATHVERSE.
- Only license material **to the extent that MATHVERSE has the necessary rights**.
- **Preference (decision L-12):** prefer independently researched, human-reviewed and mathematically verified original content. AI assistance may support drafting but is never the authority for a claim.
- **Commercial reliance:** seek qualified legal advice before relying commercially on ownership of AI-assisted material (gate LG-02). The issue is tracked and must not unnecessarily block development.

These records are fields in the content schema (`CONTENT_ARCHITECTURE.md` sections 9.1 and 9.3) and are enforced by validation rule V-26.

## 9. Contributor policy

- **Before accepting external contributions for publication, establish a contributor agreement.**
- The agreement must clarify: contributor identity and authorship; ownership of the contributed material; permission or licensing granted to MATHVERSE; permission to publish under the applicable content licence; third-party materials and attribution responsibilities; rights to modify, maintain and distribute contributions.
- **Do not assume** that submitting a contribution transfers copyright to MATHVERSE.
- **Status (decision L-10): deferred.** The agreement will be prepared before MATHVERSE starts accepting external contributions. It does not block current development. Until it exists, no external contribution is accepted for publication (`CONTRIBUTING.md`; gate CG-01).

## 10. Irrevocability and publication control

CC BY 4.0 permissions granted to recipients cannot simply be withdrawn for copies already received, provided recipients comply with its terms. **Therefore publishing requires a completed rights review.**

Before publication, verify:

1. Ownership or licensing authority.
2. Mathematical accuracy.
3. Source and attribution requirements.
4. Licence compatibility.
5. Editorial approval.
6. Animation and visualization accuracy, where applicable.
7. Accessibility and technical quality.

**No content may be published** until the required ownership, permission, attribution and licence checks have passed. A **missing or unverified licence blocks publication**. The block is enforced by the build (section 13), not by memory or goodwill.

## 11. Internal and private documentation

Only **public educational documentation** is approved for CC BY 4.0.

Not automatically covered by CC BY 4.0: internal planning documents, private project records, confidential information, security details, unpublished research and personal information.

**Classify documentation before publishing it.**

### 11.1 Classification scheme

Every document under `docs/` carries a classification line at the top:

| Classification | Meaning | Licence |
|---|---|---|
| **Internal** | Planning, design, decisions, security, process. Default for every document | All rights reserved. Not CC BY |
| **Public** | Educational documentation deliberately released to the public | CC BY 4.0, with attribution metadata |
| **Confidential** | Contains personal, security-sensitive or unpublished research information | All rights reserved. Never in a public build or public repository |

Rules:
- **Default is Internal.** A document becomes Public only when the owner changes its classification and the document passes review for sensitive content.
- Moving a document to Public is a recorded decision.
- The build refuses to publish any document that lacks a classification header (validation V-28).
- Documents classified Internal or Confidential are never copied into the public site.

### 11.2 Current classification of Phase 0 documents

All Phase 0 documents, including the files under `docs/legal/`, are **Internal**. The public counterpart of this policy is the **Credits and Licensing page** and the root files (`LICENSE`, `LICENSE-CONTENT`, `COPYRIGHT`, `CREDITS.md`), which are public by design. Security-related material (`docs/quality/SECURITY_AND_PRIVACY.md`) must be classified before any public release and is Internal by default.

### 11.3 Separation of third-party and internal material

- Third-party material is never stored inside, or merged into, an Internal or Public document without its record and licence.
- Internal documents that quote third-party material keep the third-party notice and are not relicensed.
- Third-party records live in metadata and `CREDITS.md`, never in free text only.

### 11.4 Internal documentation versus public educational resources (decision L-14)

| Kind | Examples | Classification |
|---|---|---|
| **Internal by default** | Project planning, architecture, internal decisions, development notes, operational documents, legal and risk registers, security details | Internal. Never published automatically and never automatically CC BY 4.0 |
| **Public educational resources** | Original educational documentation intended for public use | May be CC BY 4.0 **after review** |

Rules:
- Public educational material is authored as **content** (with full licence and provenance metadata and the normal review and gates), not by relabelling a file under `docs/`.
- An internal document is never bulk-converted to Public. If a specific internal document is to be released, it is reviewed for sensitive content, reclassified by a recorded owner decision, and then carries CC BY 4.0 metadata.
- The two kinds are kept visibly separate in the repository and in the build output.

## 12. Required repository files

| File | Purpose | Status |
|---|---|---|
| `LICENSE` | MIT licence for original website source code | Created |
| `LICENSE-CONTENT` | CC BY 4.0 content licensing notice | Created |
| `COPYRIGHT` | Copyright-holder and ownership notice, licence map, brand reservation | Created |
| `CREDITS.md` | Third-party attributions and acknowledgements (initially empty, no invented entries) | Created |
| `CONTRIBUTING.md` | Contributor ownership and licensing requirements | Created |
| `docs/legal/CONTENT_LICENSING.md` | Complete licensing policy (this file) | Created |
| `docs/legal/THIRD_PARTY_ATTRIBUTION.md` | Third-party material tracking requirements | Created |
| `docs/legal/RIGHTS_AND_CORRECTIONS_CONTACT.md` | Design of the rights, corrections and takedown contact (state: pending) | Created |
| `docs/legal/DEPENDENCY_INVENTORY.md` | Dependency licence inventory format and rules (empty until Phase 1) | Created |
| `docs/planning/LEGAL_OPERATIONAL_RISK_REGISTER.md` | Legal and operational register and release gates | Created |

All notices distinguish original MATHVERSE material from third-party material.

## 13. Metadata and the publication gate

### 13.1 Metadata required on content records

Defined in `CONTENT_ARCHITECTURE.md` section 9.3. Each entity, asset, visualization specification and test-vector file records:

- Copyright holder and notice.
- Creator(s).
- Licence identifier and licence URL.
- Source and provenance (including AI-assistance and human-contribution records).
- Third-party attribution records.
- Rights verification status.
- Publication approval status.

### 13.2 The gate

Production builds **fail** if any item marked `published` has:

- missing licence metadata;
- rights verification that is not current for the item's content hash;
- AI assistance without a recorded human contribution and human review;
- incomplete third-party records;
- no owner publication approval for the current content hash.

Items that are not yet published are excluded from production builds. Development builds may show them with a visible "not published" status.

Phase 1 implements the licence metadata schema, the validator and the gate before any content exists (`docs/planning/PHASE_1_SPECIFICATION.md`).

### 13.3 Credits and Licensing page

Route `/credits`, linked from the footer of every page. It is **generated at build time** from `credits.json` (not hand-maintained), must be accurate before any content is published, and works offline. It states only what is currently true: with nothing published it says so.

Sections:
1. **Licence summary:** original content is CC BY 4.0, source code is MIT, third-party material keeps its own licence, and the name, logo and brand identity are reserved.
2. **How to reuse MATHVERSE content:** copy-ready attribution text (section 7).
3. **Authorship and AI assistance:** who created and who reviewed (names or roles as recorded), a plain statement of how AI assistance was used in developing the project, and per item whether AI assistance was used and that a human reviewed it (decision P-03).
4. **Original content:** concepts and assets with their licence.
5. **Third-party materials:** every item with creator, source, licence, required attribution and modifications.
6. **Software and fonts:** dependencies and licences, generated from the dependency inventory, with the third-party notices file.
7. **Sources and references:** the bibliography used across the project.
8. **Reporting a problem:** the rights, corrections and takedown route, shown as **pending** until the owner supplies a monitored contact (`RIGHTS_AND_CORRECTIONS_CONTACT.md`).
9. **Privacy:** a link to the privacy notice.

Requirements: accessible, printable, no login, no third-party requests.

## 14. Final decision summary

1. Personal copyright holder: Karthikeyan.
2. Original educational content: CC BY 4.0.
3. Original diagrams and illustrations: CC BY 4.0.
4. Original animations and visualizations: CC BY 4.0.
5. Visualization specifications: CC BY 4.0.
6. Original mathematical test vectors: CC BY 4.0.
7. Public educational documentation: CC BY 4.0.
8. Original website source code: MIT.
9. MATHVERSE name and logo: reserved; not included in the content licence.
10. Third-party materials: retain their respective licences.
11. AI-assisted authorship: provenance and rights verification required.
12. Publication: subject to mandatory rights and quality checks.

All previously proposed licensing rows are approved, subject to the conditions above. No unresolved licence placeholder remains anywhere in the documentation.

## 15. Remaining legal and operational issues

Decided by the owner on 2026-12-20. These are **tracked tasks, not reasons to stop development.** Status, responsible action and milestones are in `docs/planning/LEGAL_OPERATIONAL_RISK_REGISTER.md`; decisions are L-10 to L-17 in `docs/DECISIONS.md`.

| # | Issue | Decision | Status | Gate |
|---|---|---|---|---|
| 1 | Contributor agreement | Defer until external contributions are accepted; prepare before accepting any | Deferred | CG-01 |
| 2 | Trademark | Defer investigation and registration; use name and proposed logo during development; no registration or exclusive-protection claims; revisit before significant public or commercial launch | Deferred | LG-01 |
| 3 | AI-assisted authorship | Keep provenance and publication gate; prefer human-reviewed, verified, independently researched content; legal advice before commercial reliance | Open, controlled | FP-04, LG-02 |
| 4 | Rights, corrections and takedown contact | No invented contact; simple mechanism designed; marked pending until a real monitored address is supplied; complete before first public content release | Pending owner input | FP-01 |
| 5 | Public documentation | Internal by default; public educational documentation may be CC BY 4.0 after review | Decided, operating | FP-08 |
| 6 | Dependency licences | Resolve in Phase 1 with an inventory; verify compatibility with MIT and distribution plans | Scheduled (Phase 1) | FP-06 |
| 7 | Optional: verbatim copy of the CC BY 4.0 legal code. `LICENSE-CONTENT` links to the official text; a copy, if added, is taken from creativecommons.org, not retyped | Optional | Optional | None |

## 16. If a licensing problem is found after publication

1. Set the affected item to `needs-revision`; it leaves the production build at the next deployment.
2. Identify the cause (missing credit, wrong licence, copied material, unverified ownership).
3. Fix the metadata, add the credit, replace the material or remove it.
4. Redeploy, and record the correction in the item's `changeLog`.
5. If something was published under CC BY 4.0 that should not have been, the owner decides next steps. The grant cannot be withdrawn for copies already received.
6. Add a validation rule or checklist item so the same error cannot recur.
