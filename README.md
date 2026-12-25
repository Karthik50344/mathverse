# MATHVERSE

A free, static website for exploring mathematics interactively. It is in early development, and no educational content is published yet.

## Run it on your computer

Needs Node.js 22.18 or newer and pnpm.

    pnpm install
    pnpm exec playwright install chromium
    pnpm dev

## Commands

| Command | What it does |
|---|---|
| pnpm dev | Run the site while you edit |
| pnpm build | Check content, generate credits, type check and build |
| pnpm preview | Run the built site |
| pnpm test | Unit tests |
| pnpm test:e2e | Browser and accessibility tests (run build first) |
| pnpm lint | Find likely code mistakes |
| pnpm format | Format the code |
| pnpm typecheck | Type check only |
| pnpm check:docs | Documents have a classification |
| pnpm check:legal | Legal files exist and make no trademark claim |
| pnpm check:licenses | Dependency licence policy |
| pnpm check:size | Size budgets (run build first) |
| pnpm check:headers | Security headers on the live site |
| pnpm check:gates | What is still pending before first release |

## Folders

- src/app: pages and navigation
- src/content: content rules and publishing checks
- src/design: colour tokens (run pnpm tokens after editing)
- content: published material (none yet)
- scripts, tests: checks and tests
- docs: plans and decisions

## Publishing content

Publishing is blocked until the remaining content rules are implemented.

## Deployment and rollback

Pushing to main deploys to Vercel. To roll back, open the project on Vercel, choose Deployments, pick an earlier working one and use Instant Rollback. Rollback was tested by the owner on 25 December 2026.

## Licences

Source code and content have separate terms. See COPYRIGHT, LICENSE, LICENSE-CONTENT and CREDITS.md.
