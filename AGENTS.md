# Cafe Inventory

The foundation, the rules that always apply, and where to read next. Read this first, then the files below that your work touches.

## What Cafe Inventory is

A stock tracker for the Eastridge cafe. Volunteers record deliveries, usage, and stock counts quickly; the Cafe Manager gets timely, trustworthy stock levels and knows what to reorder.

## North Star — the vision that must permeate everything

> **Effortless for volunteers; timely for procurement.**

- **Volunteers first.** If logging stock takes more effort than a clipboard, volunteers won't do it, and the data goes stale.
- **Data serves the order.** Every screen and field must earn its place by helping the Cafe Manager decide what to buy and when.

**Guiding heuristic (apply to every decision):** *Does the ease of use promote use by volunteers and provide the timely info the Cafe Manager needs for procurement?*

## Always on

- **Naming:** never hardcode user-facing strings arbitrarily; use canonical keys from the lexicon: `docs/rules/naming-lexicon.md`.

---

## Read when

- **Setting up, running, checking and deploying it:** `docs/rules/develop-and-deploy.md` (a machine of your own, the database, every check, the release, the deploy and the credentials it needs by name).
- **Standards for any product:** the owner's canon, cited here by `F-` and `M-` ids; its index is `canon/README.md` in https://github.com/brightmethods/FORGE.

The files below are read on demand, not all at once.

**Tier 2: read before building**
- [how-we-build.md](docs/rules/how-we-build.md) — the stack, commands, where code lives, differences from the owner's canon. READ WHEN: before writing, testing or releasing any code.
- [design-rules.md](docs/rules/design-rules.md) — chosen layout (option A), Public Sans, mobile-first rules, the main menu, Home and the reminder banner. READ WHEN: Building or restyling any screen; choosing fonts, colors, spacing, or layout patterns.
- [naming-lexicon.md](docs/rules/naming-lexicon.md) — ubiquitous language; canonical object names. READ WHEN: Naming anything in code, database, API, or UI.

**Areas** (`docs/rules/areas/`)
- [hosting-and-deployment.md](docs/rules/areas/hosting-and-deployment.md) — Cloudflare hosting at inventory.jammin.cafe, API token scope & storage. READ WHEN: Deploying, configuring Cloudflare, touching DNS for inventory.jammin.cafe, or handling the Cloudflare API token.
- [auth-and-users.md](docs/rules/areas/auth-and-users.md) — PIN login, sessions, roles, user table. READ WHEN: Implementing or changing login, sessions, users, roles, PINs, or anything that checks who is signed in.
- [item-notes.md](docs/rules/areas/item-notes.md) — notes on item cards: 12-hour edit window, admin Acknowledge, history (design). READ WHEN: Building or changing notes on item cards, the Admin Notes review screen, or anything about note lifetime, locking, editing, or history.
- [reminders.md](docs/rules/areas/reminders.md) — time-based one-time/recurring reminders for whoever is using the app that day (design). READ WHEN: Building or changing reminders (one-time or recurring tasks shown on Home), their completion, or the Admin Reminders screen.
- [scheduling-and-notifications.md](docs/rules/areas/scheduling-and-notifications.md) — scheduling people for inventory, alerts, emailed scoped login link, cron (design). READ WHEN: Building or changing scheduled inventories, reminder emails, in-app alerts, the emailed one-tap link, or the cron job that sends them.
- [stock-counting.md](docs/rules/areas/stock-counting.md) — items, locations, vendors, Quick Inventory, counts, shopping lists (draft). READ WHEN: Designing or building items, locations, the Quick Inventory screen, stock counts, or "current stock" calculations.

**Decisions**
- [decisions/README.md](docs/decisions/README.md) — the ADRs (Cloudflare, the stack, PIN login, roles, scheduled counts). READ WHEN: Questioning why a foundational choice was made, or recording one.
- [decisions/log.md](docs/decisions/log.md) — the decision log (D-NN). READ WHEN: Asking why a product decision was made, or recording one.
- [register/README.md](docs/rules/register/README.md) — the rules index. READ WHEN: Looking for a rule, or adding, changing or retiring one.
