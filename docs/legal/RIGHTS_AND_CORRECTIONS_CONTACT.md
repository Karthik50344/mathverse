# MATHVERSE — Rights, Corrections and Takedown Contact Mechanism

> **Classification:** Internal policy document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `CONTENT_LICENSING.md` section 11).

**Status:** Design approved in principle. **Contact: PENDING** (no address exists yet).
**Related:** `docs/planning/LEGAL_OPERATIONAL_RISK_REGISTER.md` (LO-04, FP-01), `CONTENT_LICENSING.md` section 16, `docs/content/CONTENT_ARCHITECTURE.md` (V-29)

> Procedure document. It is not legal advice and it deliberately contains no legal wording for notices. It invents no contact details.

---

## 1. Rules

1. **No invented contact.** No email address, form or phone number is shown as real until the owner supplies one and confirms it is monitored.
2. **No placeholder shown as real.** Until then the site says plainly that the contact route is pending.
3. **Must be active before the first public content release** (gate FP-01). It does not block development.
4. **Simple and static-first.** No backend, no account and no tracking are introduced for this.
5. **Privacy.** Reports are handled by the owner. Reporter details are used only to respond and are not published.

## 2. Mechanism

| Part | Design |
|---|---|
| Channel | One dedicated **monitored email address** shown as a `mailto:` link on the Credits and Licensing page and in `CREDITS.md`. The owner supplies the address |
| Optional second channel | A public issue tracker on the repository host, for **non-sensitive** corrections (for example, a typo or a mathematical error). Not for rights or takedown requests. Only if the repository is public and the owner wants it |
| Report template | A short checklist on the page telling reporters what to include (section 3). The page carries the checklist so a reporter can write a complete email without a form |
| No form | A contact form needs a server or third-party service. Out of scope under the static-first and no-third-party rules |
| Scope | Rights concerns, takedown requests, missing or wrong credit or licence, and mathematical or content errors |

## 3. What a report should include (shown on the page)

- The page address or content ID concerned.
- The kind of report: rights concern, takedown request, missing or incorrect credit or licence, mathematical error, other.
- What is wrong, and what the reporter believes the correct position is.
- Supporting evidence or a pointer to it (for example, the original source). Reporters are asked not to attach copyrighted material they do not own.
- How to reach the reporter.
- For rights or takedown requests: who the reporter says the rights holder is, and their basis. The project does not prescribe legal formulas here.

## 4. Handling process (internal)

1. **Acknowledge** receipt. Response-time targets are set by the owner once the address exists; none is promised in this document.
2. **Triage** by kind:
   - *Rights or takedown:* set the affected item to `needs-revision` immediately, which removes it from the next production build, then investigate.
   - *Credit or licence error:* correct metadata and credits.
   - *Mathematical error:* set to `needs-revision` if the error is material, then re-verify, per `CONTENT_GUIDELINES.md` section 16.
3. **Investigate** against the provenance and rights records.
4. **Resolve:** correct, replace, remove, or decline with a reason.
5. **Redeploy**, record in `changeLog`, and **respond** to the reporter.
6. **Learn:** add a validation rule or checklist item if the cause was a process gap.
7. Where a matter is legal in nature or disputed, the owner decides whether to take qualified advice. This document does not set legal positions.

## 5. States

| State | Credits page shows | Production build with published content |
|---|---|---|
| `pending` (current) | A clear notice: "Contact route for rights, corrections and takedown requests: pending." No address | **Fails** (V-29) |
| `active` | The real address and the report checklist | Allowed, if all other gates pass |

Development builds and builds with no published content are unaffected in either state.

## 6. Configuration

A single site configuration record (created in Phase 1, `apps/web` configuration, not content):

```json
{
  "rightsContact": {
    "status": "pending",
    "address": null,
    "confirmedMonitoredBy": null,
    "confirmedDate": null
  }
}
```

Rules enforced by validation V-29:

- `status: "active"` requires a non-empty `address` in valid email format, `confirmedMonitoredBy` and `confirmedDate`.
- The address must be supplied by the owner. The build rejects addresses on reserved example domains and any text that looks like a placeholder.
- If any item is published and `status` is not `active`, the production build fails.
- `address` is never generated, guessed or defaulted.

## 7. Owner action needed

Provide a real address that you monitor, then say it is monitored. The configuration is then switched to `active`. Until then everything stays `pending`. This must be done before the first public content release.

## 8. Open points

| # | Item |
|---|---|
| 1 | The monitored address (owner input) |
| 2 | Whether to also enable a public issue tracker for non-sensitive corrections |
| 3 | Response-time targets (owner sets) |
| 4 | Whether a qualified adviser should review the page wording before launch (recommended before commercial launch) |
