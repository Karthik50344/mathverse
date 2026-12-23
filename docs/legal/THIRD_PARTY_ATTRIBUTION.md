# MATHVERSE — Third-Party Attribution and Tracking

> **Classification:** Internal policy document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `CONTENT_LICENSING.md` section 11).

**Status:** FINAL (implements decisions L-03 and L-08)
**Related:** `CONTENT_LICENSING.md`, `docs/content/CONTENT_ARCHITECTURE.md` (section 9.3), root file `CREDITS.md`

> Procedure document. It is not legal advice.

---

## 1. Principle

Third-party material **never** inherits the MATHVERSE CC BY 4.0 licence. It keeps its own licence, creator credit, attribution requirements and notices. MATHVERSE does not assume ownership of third-party material or of third-party contributions.

**Do not publish** any material whose licensing conditions are unknown, incompatible or unverified.

## 2. What counts as third-party material

- Text, quotations, definitions presented in someone else's wording.
- Images, diagrams, figures, icons, photographs, screenshots.
- Data and datasets.
- Fonts.
- Code, libraries, frameworks, build tools bundled or shipped with the site.
- Audio or video, if ever used.
- Anything contributed by another person (see `CONTRIBUTING.md`).
- Anything adapted or derived from any of the above.

Not third-party: material **originally created for MATHVERSE** by the owner, with the necessary rights. (Mathematical facts themselves are not owned by anyone through this policy, but their *presentation* by someone else is third-party material.)

## 3. Required record per item

| Field | Required content |
|---|---|
| `title` | Name of the item |
| `creatorOrRightsHolder` | Original creator or rights holder |
| `source` | Original source (URL, ISBN, DOI, archive location) |
| `licenseId` / `licenseUrl` | Applicable licence and version |
| `requiredAttribution` | The exact attribution text the licence requires |
| `permissionEvidence` | Where applicable: written permission, saved copy of the licence page or terms with date, correspondence reference |
| `modifications` | What was changed, by whom, when (or "none") |
| `commercialReuse` | `yes`, `no` or `unknown` |
| `redistribution` | `yes`, `no` or `unknown` |
| `retrieved` | Date retrieved or licence last checked |
| `usedIn` | IDs of the entities or assets where it appears |
| `compatibility` | `compatible` or `separate` (displayed under its own licence, not merged) |
| `approvedBy` | Owner approval, required for non-default licences |

`unknown` for commercial reuse or redistribution counts as **unverified** and blocks publication.

## 4. Intake procedure

1. **Identify** the creator, source and licence before using the item. If any is unknown, stop.
2. **Capture evidence**: save the licence text or terms page and the date checked.
3. **Check the licence permits**: the intended use, commercial reuse where relevant, redistribution, adaptation (if modifying), and the attribution form required.
4. **Check compatibility** with the content licence (CC BY 4.0) and the code licence (MIT). Anything that would force another licence onto MATHVERSE material (for example share-alike, copyleft) or restrict use (non-commercial, no-derivatives) needs the owner's explicit approval and normally stays `separate`.
5. **Record** every field in section 3.
6. **Generate** the attribution text from the record. Never hand-write attribution in prose only.
7. **Rights review** by a human confirms the record before the item can appear in published content.
8. **Re-check** at least when the item or its licence page changes, and before major releases.

## 5. Operating defaults (project procedure; owner may adjust)

| Result | Cases |
|---|---|
| Usually acceptable after review | Public domain; CC0; CC BY; permissive software licences (MIT, BSD, ISC, Apache-2.0); fonts under SIL OFL or similarly permissive licences |
| Owner approval required, recorded in `approvedBy` | Share-alike, copyleft (GPL family); non-commercial; no-derivatives; written permission for one specific use |
| Not accepted | No stated licence; "free to use" without terms; copied or scraped from books, courses or websites; unidentifiable rights holder |

## 6. Attribution format

Use title, creator, source, licence, and a statement of changes:

> "Title" by Creator, from Source (URL), licensed under LICENCE (licence URL). Modified: description of change.

The generated Credits and Licensing page (`/credits`) lists **every** third-party item. `CREDITS.md` mirrors it in the repository.

## 7. Software dependencies, libraries and fonts

- Each dependency's licence is recorded from its package metadata and verified (no assuming).
- A build-time check lists all dependency licences and **fails** on any licence not on the approved list or lacking a recognizable licence.
- Licence notices required by dependency licences are included in the distributed site, normally in a generated third-party notices file linked from the Credits page.
- Dependency licence review is a Phase 1 task (`docs/planning/PHASE_1_SPECIFICATION.md`).
- Dependencies stay under their own licences. The MIT licence of MATHVERSE's code does not apply to them.

## 8. External contributions

Contributions from other people are third-party until a contributor agreement establishes ownership and permission (`CONTRIBUTING.md`). Until then none are accepted for publication. Submitting a contribution does not transfer copyright.

## 9. Separation from internal material

- Third-party material is never stored in free text without its record.
- Internal documents that quote third-party material keep the third-party notice and are not relicensed.
- Third-party material never appears in a Public document unless it has a complete, verified record.

## 10. Register

The register is generated from content metadata. As of 2026-12-20 it is **empty**: no third-party content has been added.

| Item | Rights holder | Source | Licence | Attribution | Modifications | Commercial reuse | Redistribution | Used in | Status |
|---|---|---|---|---|---|---|---|---|---|
| *(none)* | | | | | | | | | |
