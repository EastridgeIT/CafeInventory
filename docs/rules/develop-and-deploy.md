---
status: active
read-when: Setting up a machine to work on Cafe Inventory, running it, running its checks, cutting a release, deploying, or running a production procedure.
applies-to: ["package.json", "wrangler.jsonc", "scripts/**", "migrations/**", "build-info.json", "CHANGELOG.md", ".githooks/**"]
related: [areas/hosting-and-deployment.md, how-we-build.md, ../decisions/0002-host-on-cloudflare.md]
updated: 2026-12-13
---

# Develop and deploy

Everything needed to build, check and ship Cafe Inventory from a clone of this repository. Credentials are named here; their
values are in the owner's 1Password. Hosting background and token scope: `areas/hosting-and-deployment.md`.

## A machine of your own

- Node 24 and npm (the lockfile is `package-lock.json`).
- Clone: `git clone git@github.com:EastridgeIT/CafeInventory.git`. Install: `npm ci`.
- Local secrets go in `.dev.vars` (gitignored): `PIN_PEPPER=<any long random string>` for local runs and tests. Cloudflare
  credentials go in your shell (`.envrc` with direnv works; it is gitignored): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

## The database

Cloudflare D1, plain-SQL migrations in `migrations/` (one numbered file per change, never edited once applied). Locally, wrangler
keeps a throwaway D1 under `.wrangler/`:

```sh
npm run db:migrate:local
```

`npm run seed:admin` creates the first admin (interactive: name and a hidden PIN; it sends only a salted hash, and does nothing if
an admin exists). `npm run import:items` loads the item list from `data/`.

## Run it

`npm run dev` starts Vite with the Worker and the local D1 (sign in with the admin you seeded).

## The checks

- `npm test`: Vitest in the Workers runtime (the fast check).
- `npm run typecheck`: `tsc -b`. `npm run build`: typecheck plus the Vite build.
- Canon checks, from `tools/canon/`: `node tools/canon/check.mjs` (rules, canon, secret scan and the rest), or one at a time:
  `node tools/canon/lint-rules.mjs`, `node tools/canon/lint-canon.mjs`, `node tools/canon/secret-scan.mjs`, `node tools/canon/lint-tokens.mjs`.
- `npm install` sets git to use `.githooks/`: the commit-message hook refuses a commit that changes the product without a
  `Release-note:` line (F-REL-006). Without npm, run `git config core.hooksPath .githooks` once.

## Release and version

`build-info.json` holds the version and build (F-REL-001); `CHANGELOG.md` holds each release. Every landing carries a
`Release-note:` line (`Release-note: none` when users see no change). The number, version and entry are set by
`node tools/canon/gateway/number.mjs` and checked by `check-version.mjs`, `check-release-notes.mjs` and `check-changelog.mjs` in
`tools/canon/gateway/`.

## Deploy

Production is a Cloudflare Worker `cafe-inventory` with the D1 database `cafe-inventory`, at https://inventory.jammin.cafe
(`wrangler.jsonc`). The repository has no CI workflow: deploys run from a machine. Deploying changes what the cafe's volunteers
use: it waits for the owner's yes.

```sh
npm ci
npm test
npm run db:migrate:remote   # only when migrations/ has a new file
npm run deploy              # build, then wrangler deploy
```

Run these with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the environment (`direnv exec . <command>` when they live
in `.envrc`). From GitHub, clone `git@github.com:EastridgeIT/CafeInventory.git` first, on `main`. A rollback is the Cloudflare
dashboard's Deployments tab (Workers, `cafe-inventory`), or a deploy of an earlier commit.

After changing a binding in `wrangler.jsonc`, run `npm run cf-typegen`. Keep `compatibility_date` no newer than the bundled
workerd supports, or `npm test` fails to start.

## Production procedures

- **First admin:** `npm run seed:admin -- --remote` in an interactive terminal.
- **Worker secrets:** `PIN_PEPPER` and `SMTP2GO_API_KEY` are set with `npx wrangler secret put <NAME>` (the value on stdin). Keep a
  copy of `PIN_PEPPER` in 1Password: Cloudflare never shows a secret again, and rotating it invalidates every PIN.
- **Token rotation:** revoke in the Cloudflare dashboard (My Profile, API Tokens), create a replacement with the permissions in
  `areas/hosting-and-deployment.md`, update `.envrc`.
- **Email DNS** (SMTP2GO sender verification on `jammin.cafe`) is done and stays DNS only (not proxied).

## Credentials, by name

| Name | Used by | Where it is set |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` | deploys, migrations, secrets | your shell or `.envrc`, from 1Password |
| `PIN_PEPPER` | the running app (PIN hashing) | Worker secret; `.dev.vars` locally; a copy in 1Password |
| `SMTP2GO_API_KEY` | the running app (email) | Worker secret; `.dev.vars` locally |

## Working away from the usual workspace

Work goes on a branch named `away/<yyyy-mm-dd>-<what>`, committed and pushed to GitHub; it reaches `main` by review and merge.
`main` changes only through that merge or the usual workspace.
