# Cafe Inventory

> **Effortless for volunteers; timely for procurement.**

A stock tracker for the Eastridge cafe. Volunteers record deliveries, usage, and stock counts quickly; the Cafe Manager gets timely, trustworthy stock levels and knows what to reorder.

## Status

Deployed at https://inventory.jammin.cafe. Sign-in, admin user management, the main menu, Admin > Items and Admin > Places are live, and the 66-item list is imported as drafts. Quick Inventory, counts, shopping lists, Check in and Rebalance are next.

## How this repo is developed

AI-co-developed against a **containerized knowledge base**: a thin router (`CLAUDE.md`) plus small, on-demand docs.

| Path | What |
|---|---|
| `CLAUDE.md` | Router: vision, knowledge index |
| `knowledge/` | How we build, design rules, the naming lexicon |
| `knowledge/areas/` | Per-area design and rules |
| `knowledge/decisions/` | ADRs and the decision log: *why* each choice was made |
| `CHANGELOG.md` | Every release, categorized |
