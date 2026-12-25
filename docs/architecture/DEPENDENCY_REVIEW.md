# Dependency review

**Classification:** Internal. Copyright (c) 2026 Karthikeyan. All rights reserved.

Written 25 December 2026. Versions and licences of all packages are in docs/legal/DEPENDENCY_LIST.md.

| Package | Why it is used |
|---|---|
| react, react-dom | User interface |
| zod | Validates content records during tests and builds |
| @fontsource-variable/inter, source-serif-4 | Self-hosted fonts |
| typescript, @types/* | Type checking |
| vite | Development server and build |
| tailwindcss, @tailwindcss/vite | Styling |
| eslint, @eslint/js, typescript-eslint, eslint-plugin-react-hooks, globals | Lint |
| prettier | Formatting |
| @playwright/test, @axe-core/playwright | Browser and accessibility tests |

## Not yet reviewed

Release dates, maintenance status and size per package have not been checked. Phase 1 requires them.
