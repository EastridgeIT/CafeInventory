# CLAUDE.md

## What Cafe Inventory is

A stock tracker for the Eastridge cafe. Volunteers record deliveries, usage, and stock counts quickly; the Cafe Manager gets timely, trustworthy stock levels and knows what to reorder.

## North Star — the vision that must permeate everything

> **Effortless for volunteers; timely for procurement.**

- **Volunteers first.** If logging stock takes more effort than a clipboard, volunteers won't do it, and the data goes stale.
- **Data serves the order.** Every screen and field must earn its place by helping the Cafe Manager decide what to buy and when.

**Guiding heuristic (apply to every decision):** *Does the ease of use promote use by volunteers and provide the timely info the Cafe Manager needs for procurement?*

## Always on

- **Naming:** never hardcode user-facing strings arbitrarily; use canonical keys from the lexicon: `knowledge/naming-lexicon.md`.

---

## Knowledge index — read on demand (do NOT read all of these each session)

**Tier 2: read before building**
- [how-we-build.md](knowledge/how-we-build.md) — the stack, commands, where code lives, differences from FORGE's standard. READ WHEN: before writing, testing or releasing any code.
- [design-rules.md](knowledge/design-rules.md) — chosen layout (option A), Public Sans, mobile-first rules, the main menu, Home and the reminder banner. READ WHEN: building or styling any screen.
- [naming-lexicon.md](knowledge/naming-lexicon.md) — ubiquitous language; canonical object names. READ WHEN: naming anything in code, DB, API, or UI.

**Areas** (`knowledge/areas/`)
- [hosting-and-deployment.md](knowledge/areas/hosting-and-deployment.md) — Cloudflare hosting at inventory.jammin.cafe, API token scope & storage. READ WHEN: deploying, configuring Cloudflare/DNS, or handling the API token.
- [auth-and-users.md](knowledge/areas/auth-and-users.md) — PIN login, sessions, roles, user table. READ WHEN: touching login, sessions, users, roles, or permission checks.
- [item-notes.md](knowledge/areas/item-notes.md) — notes on item cards: 12-hour edit window, admin Acknowledge, history (design). READ WHEN: building notes or the Admin Notes review.
- [reminders.md](knowledge/areas/reminders.md) — time-based one-time/recurring reminders for whoever is using the app that day (design). READ WHEN: building reminders or the Home screen.
- [scheduling-and-notifications.md](knowledge/areas/scheduling-and-notifications.md) — scheduling people for inventory, alerts, emailed scoped login link, cron (design). READ WHEN: touching scheduling, notifications, emails, or magic links.
- [stock-counting.md](knowledge/areas/stock-counting.md) — items, locations, vendors, Quick Inventory, counts, shopping lists (draft). READ WHEN: building items, locations, vendors, counts, current-stock or shopping-list logic.

**Decisions**
- [decisions/README.md](knowledge/decisions/README.md) — the ADRs (Cloudflare, the stack, PIN login, roles, scheduled counts). READ WHEN: revisiting *why* a foundational choice was made.
- [decisions/log.md](knowledge/decisions/log.md) — the decision log (D-NN). READ WHEN: someone says "we agreed this" or a decision needs recording.
- [rules/README.md](knowledge/rules/README.md) — the rules index. READ WHEN: looking for, adding or retiring a rule.
