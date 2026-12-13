---
status: active
read-when: Building or restyling any screen; choosing fonts, colors, spacing, or layout patterns.
related: [areas/stock-counting.md, naming-lexicon.md, ../decisions/0003-stack.md, how-we-build.md]
updated: 2026-11-13
---

# Design rules

How Cafe Inventory looks and behaves. These rules add to the owner's design standard (`F-DES`) and cite its ids.

Prototype of record: `design/layout-options.html` (also a private artifact). Decisions are the user's, 2026-10-06.

- **Direction:** option **A, "Guided card"**, is the volunteer counting layout: one item at a time, big type, big buttons, Back/Skip. Option B's whole-shelf list is a possible "See whole shelf" view later; option C (rack map) is deferred.
- **Typeface:** **Public Sans**, for all UI text. Self-hosted through `@fontsource-variable/public-sans` (imported in `src/main.tsx`), not loaded from Google, so it works offline and sends no third-party requests. Single stack in `--font-ui` (`src/styles.css`); change it there. Tabular numerals are on globally so counts line up.
- **Mobile first** (F-DES-022, F-DES-024): single column by default, buttons 46 to 60 px tall (F-DES-024 sets the 44 px floor); wider breakpoints (about 900 px) add columns and tables. Admin screens work fully on a phone too.
- **Themes:** light and dark, following the system setting, defined as color tokens.
- **Count card rules** (buttons, "Last update", Reset, date format) live in `areas/stock-counting.md`.

## Main menu (user, 2026-10-06; built: `src/nav.ts`, `src/Nav.tsx`)
- **Phone: a tab bar fixed across the bottom** (icon over label, at least 56 px tall, safe-area padding for the home indicator; content scrolls clear of it). **Desktop (900 px and wider): a side menu** on the left. Resizing swaps between them live.
- **Items by permission** (roles stack, so the menu is the union): Home (everyone) · Count (`inventory.count`) · Shop (`shopping.use`) · Check in (`inventory.checkin`) · Rebalance (`inventory.rebalance`) · Admin (any admin permission). Direct URLs to a section the user can't use go to Home; the server enforces separately.
- **Five slots on a phone.** With more than five items the fifth slot becomes **More**, a bottom sheet with the rest (Escape or the scrim closes it). The current item is marked (`aria-current="page"`); Admin sub-pages such as Users keep Admin (or More) marked. Sign out stays in the header.
- Adding a screen means adding one entry to `NAV` in `src/nav.ts` (with the permissions that see it); the bar, More sheet, side menu and tests follow from that list.

## Home (user, 2026-10-06)
**Home is where reminders appear** (`areas/reminders.md`): a Reminders section at the top, listing what is due now with its check box, or the line **"No reminders due."** when nothing is. Home has no shortcut cards; the main menu is the way to every section. Built so far: the section and its empty state; reminders themselves are not built yet.

## Reminder banner (user, 2026-10-06)
One persistent banner on **every** screen ("N reminders need attention", linking to Home) while any reminder is past its time and not done; one banner for all of them. Home lists all of today's reminders, including future ones (dimmed, with their time). Details: `areas/reminders.md`.
