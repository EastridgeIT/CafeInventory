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

- **Naming:** never hardcode user-facing strings arbitrarily; use canonical keys from the naming lexicon.

---

## Read when

- `docs/rules/develop-and-deploy.md`: Setting up a machine to work on Cafe Inventory, running it, running its checks, cutting a release, deploying, or running a production procedure.
- **Standards for any product:** `rules/` is this project's pinned copy of the owner's standard (its index is `rules/README.md`), cited by `F-` ids and never edited by hand. Its files:
  - `rules/building.md`: Deciding to add, change or remove anything; writing, changing or reviewing any code, script, test or config; before calling work done; or running git.
  - `rules/design.md`: Before designing, building or reviewing any screen, component or style in any product, adding or changing a design token, or a token lint or token build failure.
  - `rules/documentation.md`: Writing, moving or reviewing any documentation, rule, decision record or AGENTS.md in a product, or a docs lint failure.
  - `rules/releases.md`: Landing a change, cutting a release, deciding a version bump, writing a changelog entry or release notes, or a release check failure.
  - `rules/speed.md`: Building or changing anything a person waits on (a screen, a route, a command, a job, a check, a deploy, a migration); adding a check or a gate; deleting files from a script or job; or fixing something slow, stuck or repeatedly broken.

The files below are read on demand, not all at once.

### Read before building

- `docs/rules/how-we-build.md`: Before writing, testing or releasing any code.
- `docs/rules/design-rules.md`: Building or restyling any screen; choosing fonts, colors, spacing, or layout patterns.
- `docs/rules/naming-lexicon.md`: Naming anything in code, database, API, or UI.

### Areas (`docs/rules/areas/`)

- [hosting-and-deployment.md](docs/rules/areas/hosting-and-deployment.md) — Cloudflare hosting at inventory.jammin.cafe, API token scope & storage. READ WHEN: Deploying, configuring Cloudflare, touching DNS for inventory.jammin.cafe, or handling the Cloudflare API token.
- [auth-and-users.md](docs/rules/areas/auth-and-users.md) — PIN login, sessions, roles, user table. READ WHEN: Implementing or changing login, sessions, users, roles, PINs, or anything that checks who is signed in.
- [item-notes.md](docs/rules/areas/item-notes.md) — notes on item cards: 12-hour edit window, admin Acknowledge, history (design). READ WHEN: Building or changing notes on item cards, the Admin Notes review screen, or anything about note lifetime, locking, editing, or history.
- [reminders.md](docs/rules/areas/reminders.md) — time-based one-time/recurring reminders for whoever is using the app that day (design). READ WHEN: Building or changing reminders (one-time or recurring tasks shown on Home), their completion, or the Admin Reminders screen.
- [scheduling-and-notifications.md](docs/rules/areas/scheduling-and-notifications.md) — scheduling people for inventory, alerts, emailed scoped login link, cron (design). READ WHEN: Building or changing scheduled inventories, reminder emails, in-app alerts, the emailed one-tap link, or the cron job that sends them.
- [stock-counting.md](docs/rules/areas/stock-counting.md) — items, locations, vendors, Quick Inventory, counts, shopping lists (draft). READ WHEN: Designing or building items, locations, the Quick Inventory screen, stock counts, or "current stock" calculations.

### Decisions

- [decisions/README.md](docs/decisions/README.md) — the ADRs (Cloudflare, the stack, PIN login, roles, scheduled counts). READ WHEN: Questioning why a foundational choice was made, or recording one.
- [decisions/log.md](docs/decisions/log.md) — the decision log (D-NN). READ WHEN: Asking why a product decision was made, or recording one.
- [register/README.md](docs/rules/register/README.md) — the rules index. READ WHEN: Looking for a rule, or adding, changing or retiring one.
