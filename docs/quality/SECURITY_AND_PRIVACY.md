# MATHVERSE — Security and Privacy

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11). This document describes defensive design and contains no secrets. Any future vulnerability details must be classified Confidential and kept out of this file.

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval). Choices were made on the owner's delegation and are recorded in `docs/DECISIONS.md` (SP-01 to SP-08).
**Related:** `SYSTEM_ARCHITECTURE.md` (sections 10, 14, 15, 17, 19), `TESTING_STRATEGY.md` (section 14), `RIGHTS_AND_CORRECTIONS_CONTACT.md`, `DEPENDENCY_INVENTORY.md`

> This document is an engineering and privacy-by-design plan. It is **not legal advice**, and it states no legal conclusions about any country's law. Items that need a qualified adviser are listed in section 14.

---

## 1. Principles

1. **Collect nothing we do not need. MATHVERSE itself needs no personal information.**
2. **No accounts, no cookies, no analytics, no advertising, no third-party tracking, no remote logging.** Anything of that kind needs the owner's explicit approval and a new decision record.
3. **Data stays on the visitor's device,** and the visitor can export and delete it.
4. **A static site has a small attack surface. Keep it small.** No server-side logic, no database, no secrets at runtime.
5. **Never execute visitor-supplied or content-supplied text as code.**
6. **Third-party code is a risk and a cost.** Add little, review everything, pin everything.
7. **Be honest.** Say exactly what is and is not stored or processed, including what the hosting provider may do.

## 2. Threat model (summary)

| Asset | Why it matters |
|---|---|
| Visitors' privacy and local data | Notes, favourites and saved experiments are personal, even without accounts |
| Content integrity | Wrong or altered mathematics harms trust and learning |
| Availability | The site must stay up and cacheable |
| Reputation and brand | A compromised site could mislead or harm visitors |
| Build and deployment pipeline | Controls what visitors receive |

| Attack surface | Example threat | Main controls |
|---|---|---|
| Expression input (Visual Lab, parameters) | Code execution, resource exhaustion | Closed-grammar parser, limits, workers (section 5) |
| URL, query string and hash | Injection, malformed state, open redirects | Validated parameter pipeline; no HTML sinks; internal routes only (section 6) |
| Import files (My Universe) | Malformed or malicious JSON, oversized files, prototype pollution | Schema validation, size and depth limits (section 6) |
| Content and Markdown | Script injection through content | No raw HTML; renderer-neutral tree; escaped text (section 6) |
| Dependencies | Malicious or vulnerable packages, licence problems | Pinning, review, audits, minimal set (section 7) |
| Build and deploy | Stolen deploy credentials, tampered artifacts | Least privilege, protected branches, CI-built artifacts (section 8) |
| Hosting configuration | Missing headers, mixed content | Header set, HTTPS only, automated checks (section 8) |
| Service worker | Cache poisoning, stale or mixed builds | Scoped, versioned, same-origin only (section 9) |
| Browser storage | Readable by any script on the origin | Strict CSP, no third-party scripts, no secrets stored (section 4) |
| Third-party requests | Tracking, leakage | None at runtime (section 11) |
| Domain and DNS | Takeover, lapsed registration | Owner-side hygiene (section 8.4) |

Not applicable by design: authentication and session attacks, server-side injection, database attacks, request forgery against server endpoints (there are no state-changing server endpoints).

## 3. Privacy by design

### 3.1 What MATHVERSE does and does not do

| MATHVERSE does | MATHVERSE does not |
|---|---|
| Serve static files | Require any personal information |
| Store preferences and the visitor's own saved items on the visitor's device | Set cookies |
| Run all calculations in the browser | Send queries, parameters, notes or search terms anywhere |
| Offer export and deletion of local data | Use analytics, advertising, social widgets, fingerprinting or beacons |
| Link to external sources the visitor chooses to follow | Load fonts, scripts, images or icons from other origins |

### 3.2 No personal information requirement

No feature requires a name, email address, account or identifier. The visitor may type notes, which are personal content kept locally.

### 3.3 Error handling and diagnostics

Errors are shown locally. **Nothing is reported remotely.** If a diagnostic aid is ever added, it must be a "copy details" action that the visitor chooses to use, containing no personal content.

## 4. Local data inventory, storage and control

### 4.1 What is stored where (decision SP-07)

| Store | Name | Contents | Purpose | Created when |
|---|---|---|---|---|
| LocalStorage | keys prefixed `mv.` (for example `mv.theme`, `mv.motion`, `mv.depth`, `mv.schema`) | Small preferences: theme, reduced-motion override, default depth, data schema version | Comfort and accessibility | The visitor changes a setting |
| IndexedDB | database `mv-universe` (stores for favourites, notes, saved experiments, metadata) | Canonical IDs, revisions, plain-text notes, saved parameter states | My Universe | The visitor saves something |
| Cache Storage | caches named with the build identifier (shell, content, runtime) | Copies of the site's own files | Offline use | The service worker installs and content is visited |
| Service worker | registration for the site's scope | The offline logic | Offline use | First load, once installed |
| Cookies | **none** | | | |
| SessionStorage | **none planned** | | | |

The storage guard test (`TESTING_STRATEGY.md` section 8) fails if anything outside this table is written.

### 4.2 Properties

- **Local only.** No synchronization; nothing leaves the device.
- **No expiry** other than the browser clearing storage; the interface says so.
- **Notes are plain text** and are always rendered as text, never as markup (decision MOD-05).
- **Nothing secret is stored.** There are no tokens, keys or credentials.
- **Readable by scripts on the origin,** which is why the content security policy forbids third-party scripts and inline script (section 8).
- Private browsing and storage-restricted browsers may limit or clear storage; the interface handles this and says so.

### 4.3 Export, deletion and control

| Action | Effect |
|---|---|
| **Export my data** | Produces one versioned JSON file of favourites, notes, saved experiments and preferences. The interface warns that the file contains the visitor's notes and is **not encrypted**, and is the visitor's to protect |
| **Import** | Validates the file against the schema, checks size and nesting limits, shows a preview, and applies nothing unless the whole file is valid |
| **Delete all my data** | Deletes the IndexedDB database and all `mv.` LocalStorage keys, after a plain-language confirmation naming what will be removed |
| **Clear offline content** | Deletes caches and unregisters the service worker; explained as separate from personal data |
| **Reset preferences** | Removes the `mv.` preference keys |
| **Persistent storage** | Optional request that the browser keep the data, explained honestly (it reduces the chance of automatic clearing but does not create a backup) |

## 5. Safe expression parsing (decision SP-01)

### 5.1 Decision and its relation to the approved stack

Visitor-entered expressions are handled by a **project-owned parser for a small, closed grammar**. The parser produces a typed syntax tree that a project-owned evaluator interprets. **Math.js remains in the stack** as the source of numeric function implementations behind an explicit whitelist, and Nerdamer remains the lazy-loaded option for symbolic work. The Math.js *expression parser* is **not** exposed to visitor input.

This refines decision A-06 (which proposed restricting Math.js's parser) and **does not change the approved technology list**. Reasons: the grammar is small; owning it gives exact control over what can ever be evaluated; and it lets exact versus approximate results be typed from the start. The trade-off is more code to test, covered by fuzzing and vectors (`TESTING_STRATEGY.md` section 4.4).

### 5.2 Grammar (informal)

```
expression  := term (("+" | "-") term)*
term        := unary (("*" | "/") unary | implicit-product)*
unary       := ("-" | "+") unary | power
power       := primary ("^" unary)?              (right associative)
primary     := number | identifier | function "(" args ")" | "(" expression ")"
args        := expression ("," expression)*
number      := digits ["." digits] [("e" | "E") ["+" | "-"] digits]
```

- **Implicit multiplication** is allowed only between a number and a following identifier, function or parenthesis (for example `2x`, `3(x+1)`).
- **Identifiers** are only the variables declared by the context (for example `x`, `a`, `h`, `t`) and a short list of constants (such as `pi` and `e`).
- **Functions** are a fixed whitelist (initial: `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `exp`, `ln`, `log10`, `sqrt`, `abs`; extended deliberately, never by default).
- **Not part of the grammar:** assignment, strings, objects and arrays, function definitions, comparison, member access, indexing, units, imports, statements, comments, line breaks, and any identifier not declared.
- Matrices and vectors are entered through structured form controls, not parsed from text.

### 5.3 Evaluation

- The syntax tree is evaluated by a project interpreter, or compiled to a tree of closures. **No `eval`, no `Function` constructor, no dynamic code generation, no `with`, ever.** A lint rule bans them.
- Numbers are parsed into **exact rationals** where possible. Arithmetic that stays in the rationals and integers (addition, subtraction, multiplication, division, integer powers within limits) is evaluated **exactly** using big integers; anything else produces an **approximate** result (double precision) marked as such, consistent with `MATHEMATICAL_VERIFICATION.md` section 5.
- Identifier lookup uses a map created without a prototype; names such as `__proto__` or `constructor` are simply unknown identifiers.
- Results are typed values; errors are typed (`SyntaxError` with position, `UnknownName`, `DomainError`, `ResourceLimit`, `Overflow`), never raw exceptions shown to the visitor.

### 5.4 Limits (initial design values, tuned by testing)

| Limit | Initial value |
|---|---|
| Input length | 500 characters |
| Tokens | 300 |
| Nesting depth | 32 |
| Syntax-tree nodes | 1,000 |
| Exact integer powers | exponent magnitude and result size capped (for example, result no larger than a set number of digits) |
| Evaluation work | A step budget per evaluation |
| Wall-clock | Heavy evaluation runs in a worker that is terminated if it exceeds its time budget |
| Plot samples | Capped per frame and per viewport |

On a limit, the visitor sees a plain message (for example, "That expression is too long or too complex"), and the previous valid state is kept.

### 5.5 Testing

Grammar tables, precedence tests, exact and approximate pairs, and **hostile-input fuzzing** (very long, deeply nested, huge exponents, forbidden names, strange Unicode, prototype-style names) are required before the parser is used by any feature (`TESTING_STRATEGY.md` section 4.4).

## 6. No execution of content, URLs or imports (decision SP-03)

| Input | Rule |
|---|---|
| **Content (Markdown and JSON)** | Converted at build time to a renderer-neutral tree. **Raw HTML is not allowed.** Text is escaped by the renderer. Directives resolve only to validated IDs |
| **Math markup** | KaTeX with `trust` off and strict error reporting at build time; no custom macros that bypass this |
| **HTML injection APIs** | Banned by lint (including React's raw HTML prop) except in one reviewed, tested component that renders already-sanitized KaTeX output |
| **External links in content** | Scheme allow-list (`https` only); `rel="noopener noreferrer"`; clearly marked as external; never opened automatically |
| **URL and query parameters** | Parsed by the parameter pipeline (`ANIMATION_ARCHITECTURE.md` section 8): typed, range-checked, never inserted as HTML; unknown keys ignored; no redirect targets taken from the URL |
| **Hash** | Only plain section names, matched against known IDs |
| **Import files** | Schema validation, size and depth limits, rejection of dangerous key names, no partial application |
| **Notes** | Plain text, rendered as text |
| **`postMessage`** | Not used; if ever needed, origin and structure are validated |
| **Worker messages** | Typed and validated on both sides |

## 7. Dependencies and supply chain (decision SP-06)

1. **Minimal set.** Every dependency needs a purpose, a licence check, maintenance review and size estimate before it is added (`PHASE_1_SPECIFICATION.md` section 4).
2. **Lockfile committed; exact versions pinned;** installs in CI use the lockfile only.
3. **Prefer versions that have been published for some time,** unless a security fix is needed, so newly published malicious versions are less likely to be picked up. (A period of at least two weeks is the starting practice.)
4. **Install scripts are disabled by default** for dependencies; any exception is allow-listed with a reason.
5. **Advisory scanning** of dependencies in CI (nightly and on every change); a serious advisory blocks release until resolved or recorded as not applicable.
6. **Licence checks** run alongside (`check:licenses`).
7. **Build-only versus shipped** dependencies are distinguished in the inventory.
8. **Software bill of materials** generated for each release.
9. **No runtime third-party scripts**, ever (section 11).
10. **Review of updates:** upgrades are reviewed for changes in licence, maintainers, install scripts and size.
11. **Secret scanning** of the repository in CI, and secrets are never committed.

## 8. Secure static deployment

### 8.1 Pipeline security (owner and CI)

- The production site is built **in CI from a tagged commit**, not on a personal machine.
- **Protected main branch:** required status checks, no direct pushes, review before merge where a second reviewer exists.
- **Least-privilege deploy credentials,** stored as CI secrets, never in the repository; rotated if exposed.
- **Two-factor authentication** on the owner's repository, hosting, domain and CI accounts (owner action).
- Artifacts are the **only** thing deployed; the deploy step cannot change source.
- Rollback = redeploy a previous tagged build (documented and tested once, `PHASE_1_SPECIFICATION.md` WP9).

### 8.2 Transport and headers (decision SP-02)

HTTPS only. Hosts must allow setting response headers (a host selection criterion, H-01).

| Header | Target value | Notes |
|---|---|---|
| `Content-Security-Policy` | `default-src 'none'; script-src 'self' 'sha256-<hash of the tiny theme script, generated at build>'; style-src 'self'; style-src-attr 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; media-src 'none'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests` | The inline-style-attribute allowance exists because KaTeX and animation libraries set inline `style` attributes. **To be validated in Phase 1**; the intent is to keep `script-src` strict and accept only the lower-risk style-attribute exception. Any library that needs `unsafe-eval` for scripts is rejected |
| `Strict-Transport-Security` | Long `max-age` with `includeSubDomains`, enabled after HTTPS is confirmed working everywhere; preload only after deliberate review | Owner-side confirmation needed |
| `X-Content-Type-Options` | `nosniff` | |
| `Referrer-Policy` | `no-referrer` | The site has nothing to hide from itself; external sources do not need to learn which MATHVERSE page was read |
| `Permissions-Policy` | Disable camera, microphone, geolocation, payment, USB and similar features not used | |
| `Cross-Origin-Opener-Policy` | `same-origin` | |
| `Cross-Origin-Resource-Policy` | `same-origin` | |
| `X-Frame-Options` | `DENY` | Redundant with `frame-ancestors`, kept for older browsers |
| `Cache-Control` | Hashed assets: long-lived and immutable. The HTML shell, the service worker script and manifests: always revalidated | Prevents stale mixes |

The exact header set is verified on the deployed site by an automated test (`TESTING_STRATEGY.md` section 14). If a host cannot send some headers, the gap is recorded and the closest alternative used (for example, a meta policy for part of the CSP), and the owner decides whether the host is acceptable.

### 8.3 Other deployment rules

- No mixed content; HTTP redirects to HTTPS at the host.
- Source maps are not published unless the owner decides they should be (they are not secret, but they enlarge the site).
- Error pages reveal no internal information.
- Directory listings off.

### 8.4 Domain and DNS (owner action)

Keep domain registration and renewal under the owner's control with two-factor authentication, enable registrar locking where offered, and avoid leaving unused DNS records pointing at services that could be claimed by others.

## 9. Service worker security (decision SP-04)

- Registered at the root scope for the site's own origin only.
- The worker script is served with revalidation headers and is **never cached by itself.**
- **Same-origin GET responses with a success status only** are cached; opaque, error and cross-origin responses are not.
- Caches are named with the build identifier; old caches are deleted on activation.
- **Updates are applied deliberately** (the visitor is told and chooses), never by silently forcing a takeover mid-experiment.
- Precache lists come from the build manifest; the worker does not fetch code from anywhere else, and `importScripts` is limited to same-origin files.
- Runtime caches have entry and size limits with eviction.
- Messages to the worker are validated.
- "Clear offline content" removes caches and unregisters the worker.
- The shell and content from different builds are never combined (`TESTING_STRATEGY.md` section 12).

## 10. Content integrity (decision SP-03, continued)

- Content is validated at build time; invalid content fails the build.
- Production output contains only published, review-current, rights-verified content (`CONTENT_ARCHITECTURE.md` section 8.2).
- A **manifest** of content hashes identifies each build's content; asset file names include content hashes.
- Content changes only through reviewed commits and a CI build; there is no runtime content editing.
- Review records bind to content hashes, so unreviewed edits cannot ship as verified.
- Release artifacts are built from tagged commits and can be rebuilt to compare.

## 11. No third-party requests, tracking or advertising (decision SP-08)

- No analytics, advertising, social media widgets, tag managers, comment systems, chat widgets, font or icon services, or CDN scripts.
- Fonts and icons are self-hosted (DS-02).
- External links go only to sources the visitor chooses to open; they carry no referrer (section 8.2).
- Any proposal to add analytics or any external service requires the owner's explicit approval, a threat and privacy assessment, a new decision record and an update to the privacy notice **before** it is built.
- The network guard test enforces this on the built site.

## 12. Privacy notice and hosting provider (decision SP-05)

**A privacy notice is published before the first public content release** (gate FP-11) and its draft is built in Phase 1 (`/privacy`).

It must say plainly and accurately:

1. MATHVERSE itself does not ask for or collect personal information, uses no cookies, and has no accounts, analytics or advertising.
2. What is stored on the visitor's device (the inventory in section 4.1), why, and how to export and delete it.
3. That nothing the visitor types (searches, parameters, notes) is sent anywhere.
4. That **the hosting provider may process standard request data (for example, IP address and request details) when serving files**, which the project cannot fully control; the notice describes what the chosen provider does once the host is selected (H-01). The notice **must not claim that no data is processed by anyone.**
5. That external links lead to other sites with their own practices.
6. How correspondence to the rights and corrections contact is handled (it involves the sender's contact details; they are used only to respond and are kept no longer than needed).
7. The date of the last update, and how changes are announced.
8. The contact route (shown as pending until a monitored contact exists).

**Host selection criteria (adds to H-01):** supports the required headers; minimal request logging with short retention and no use of logs for advertising; no injected scripts, banners or tracking; clear data-processing terms; HTTPS by default. The chosen host's terms are read and recorded in the privacy notice workings.

## 13. Data export and deletion: behaviour summary

(Specified in section 4.3.) Both actions work offline, require no network, are verified by tests (round trip and complete deletion), and are explained in plain language.

## 14. Legal and operational items tied to security and privacy

Tracked as LO-07 in `LEGAL_OPERATIONAL_RISK_REGISTER.md` (not a development blocker):

| Item | Note |
|---|---|
| Data-protection law | Because the project collects no personal data itself, the obligations are expected to be limited, but the hosting provider's processing and correspondence to the contact address still involve personal data. Laws in the owner's country and in visitors' countries should be checked with a qualified adviser before a significant public or commercial launch. Not legal advice |
| Privacy notice wording | Review by an adviser is recommended before commercial launch |
| Host data practices | Reviewed when the host is chosen |
| Security reporting contact | **Pending**, like the rights contact. A `SECURITY.md` file and a standard security contact file are created only when the owner supplies a real, monitored address. Nothing is invented |

## 15. Vulnerability handling and incidents

1. Reports arrive through the monitored contact once it exists (gate FP-01).
2. Triage by severity; reproduce on the built site.
3. Fix on a branch; add a regression test (security tests in `TESTING_STRATEGY.md` section 14).
4. Release through the normal pipeline, or **roll back** to the last good build first if the issue is serious.
5. Record the issue, cause, fix and prevention in a restricted note (Confidential classification if it contains exploit details).
6. Because there is no server-side user data, the main consequences are integrity (wrong content), availability or local-data exposure through a script-injection flaw; the response considers each.
7. Tell affected visitors plainly if a vulnerability could have exposed their local data, once a way to do so exists.
8. Review the threat model after any incident.

## 16. Security testing

Defined in `TESTING_STRATEGY.md` section 14: parser fuzzing; header verification; network and storage guards; no raw HTML injection; import-attack tests; dependency advisory and licence scans; secret scanning. Static analysis with security-oriented lint rules runs on every change. A threat-model review happens at the end of each phase.

## 17. Decisions arising

| ID | Decision |
|---|---|
| SP-01 | Project-owned parser for a closed expression grammar, evaluated by a project interpreter with exact and approximate typing; Math.js supplies whitelisted numeric functions only. Refines A-06 without changing the approved technology list |
| SP-02 | Strict content security policy with a hash-allowed theme script and a documented inline-style-attribute exception; `no-referrer`; supporting headers; automated verification |
| SP-03 | No raw HTML in content; renderer-neutral tree; HTML-injection APIs banned by lint; strict link and import handling |
| SP-04 | Service worker rules: same-origin, success-only caching, versioned caches, deliberate updates |
| SP-05 | Privacy notice before first publication (gate FP-11); it states honestly that the hosting provider may process standard request data |
| SP-06 | Supply-chain controls: minimal dependencies, pinned versions, disabled install scripts, advisory scans, software bill of materials |
| SP-07 | Documented local-data inventory with export, delete-all, clear-offline and reset actions |
| SP-08 | No third-party requests, analytics or advertising without explicit owner approval and a new decision |

## 18. Open points

| # | Item |
|---|---|
| 1 | Validate the content security policy with the chosen libraries (Phase 1), especially the inline-style exception |
| 2 | Host selection against the criteria in section 12 (H-01) |
| 3 | Final parser limits and function whitelist (Phase 2) |
| 4 | Privacy and security contact (owner input, shared with the rights contact) |
| 5 | Adviser review of the privacy notice and data-protection position before commercial launch |
| 6 | Security tooling selection and licence review (Phase 1) |
