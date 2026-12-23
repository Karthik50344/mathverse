# MATHVERSE

Early development. No educational content is published yet.

## First-time setup (Windows PowerShell, in this folder)

    node --version        # 22.18 or newer
    npm install -g pnpm
    pnpm install
    pnpm add -D vite @tailwindcss/vite@4.3.3 "@types/react@^19" "@types/react-dom@^19"

## Commands

    pnpm dev              # local site
    pnpm test
    pnpm typecheck
    pnpm build            # content gate, type check, Vite build
    pnpm check:docs
    pnpm check:licenses
    pnpm check:gates      # exits 1 while human release tasks are pending

Copyright and licences: see LICENSE, LICENSE-CONTENT, COPYRIGHT and CREDITS.md.
