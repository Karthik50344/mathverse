# Phase 1 status

**Classification:** Internal. Copyright © 2026 Karthikeyan. All rights reserved.

Date: 23 December 2026. **Phase 1 is not complete.**

## Checked in the assistant's sandbox (Node 22.24, no package registry)
- 13 unit tests pass: token contrast, routes, rules V-23 to V-27 and V-29.
- Content gate (0 items), document classification (V-28) and licence check run (licence check used sandbox packages).
- Five routes and the not-found page in Chromium 159, at 320 and 1280 px: no horizontal overflow, console errors or external requests.
- Skip link, focus after navigation, Back button and saved theme work. The app was bundled with esbuild and Tailwind, not Vite.

## Confirmed on the owner's Windows computer (before update 1)
- Install, 13 tests, content gate, type check, Vite build, lint (reported successful) and local preview.

## Added in update 1 (checked in the sandbox only: 15 tests, app in Chromium)
- Content manifest, generated content credits and software notices.
- Screen reader test page `spikes/math-a11y.html`. Results are not yet recorded; PA-01 stays unvalidated.

## Not verified
- Update 1 on the owner's computer, including lint. Vite dev server. Licence check of the real dependency tree.

## Not done
- Prettier, CI, Vitest and Playwright test suites, axe checks, colour-vision checks.
- Self-hosted fonts and their licence records, full entity schemas.
- KaTeX screen reader results, performance baseline, deployment and security headers.
- Owner tasks: repository, hosting choice, rights contact, device and screen reader testing.

## Provisional choices for the owner to confirm or reverse
- Unit tests use Node's built-in runner because Vitest could not be installed here.
- A small in-project router is used instead of a router library.
- Zod is pinned to 3.25 (imported as `zod/v4`), the version available for testing.
- `LICENSE` files and existing documents are unchanged.

## To review
- Tailwind uses `lightningcss` (MPL-2.0) at build time; the licence check should list it for review.
