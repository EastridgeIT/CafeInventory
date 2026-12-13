---
status: active
read-when: Before writing, testing or releasing any code.
related: [design-rules.md, naming-lexicon.md, areas/hosting-and-deployment.md, ../decisions/0003-stack.md, register/README.md]
updated: 2026-11-13
---

# How we build

How Cafe Inventory's code is written, tested and released. The shared standard is the owner's `F-BLD` rules (the canon); this file holds the
stack, the commands, where code lives and what this product does differently.

## Stack (ADR-0003)

One Cloudflare Worker serves the API (`/api/*`, Hono and `zod`) and the built React single-page app (Vite). Data is Cloudflare D1 with
plain-SQL migrations and no ORM. Language is strict TypeScript; the package manager is npm; tests are Vitest in the Workers runtime.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev with a local D1 |
| `npm test` | Vitest in the Workers runtime (the fast check) |
| `npm run typecheck` | `tsc -b` |
| `npm run build` | Typecheck and Vite build |
| `npm run db:migrate:local` / `npm run db:migrate:remote` | Apply migrations to local or production D1 |
| `npm run seed:admin` | Create the first admin (interactive; see `areas/hosting-and-deployment.md`) |
| `npm run import:items` | Load the item list from `data/` |
| `npm run cf-typegen` | Regenerate Worker binding types after a `wrangler.jsonc` change |

Production deploys and secrets are in `areas/hosting-and-deployment.md`.

## Where code lives

| Path | Holds |
|---|---|
| `src/` | React screens, `styles.css`, the menu (`nav.ts`, `Nav.tsx`) |
| `public/`, `index.html` | The installable app shell (manifest, icon) |
| `worker/` | The Hono API, sign-in, permissions, the catalog |
| `migrations/` | D1 schema, one numbered SQL file per change |
| `scripts/` | Seed and import scripts |
| `data/` | The item list as the cafe sent it and its draft imports |
| `test/` | Vitest tests |
| `design/` | HTML mockups of record (layout options, shelf map, stock flows, reminders) |

## Differences from the owner's canon

- Build numbers, versions, the changelog and release notes follow the canon's release gateway (`F-REL`), with no override (decision log D-01, D-02).
- Styling is one global `src/styles.css` on CSS variables (`--font-ui`, `--control-h`), not yet the token package and CSS Modules of `F-DES-001` to `F-DES-016`. The token lint's findings are recorded in `tools/tokens-baseline.json` and only shrink.
