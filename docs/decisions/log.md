---
status: active
read-when: Asking why a product decision was made, or recording one.
related: [README.md, ../rules/register/README.md]
updated: 2026-11-13
---

# Decision log

One entry per decision: `D-NN`, the date, the decider's words, and the rules it made or changed.

### D-01 — Build numbers follow the owner's canon (2026-11-13)

- **Decided by Matt:** "the canon applies" (the choice between three-digit and four-digit sequences).
- **So:** a build is `YYMM` plus a four-digit sequence (`26110001`), per F-REL-005. Builds 2610001 to 2610007 are earlier history.

### D-02 — Every release gets release notes and the staleness check (2026-11-13)

- **Decided by Matt:** "the canon applies" (the choice on patch and correction releases skipping release notes and the staleness check).
- **So:** every release at every level has a changelog entry, release notes and the staleness check, per F-REL-009.
