---
status: active
read-when: Questioning why a foundational choice was made, or recording one.
related: [log.md, ../rules/README.md]
updated: 2026-11-13
---

# Decisions

One ADR per foundational either/or choice, `NNNN-short-name.md`: the decision, why, and what we don't do. A changed
decision rewrites its ADR in place. Each is listed here, one line with its status.

- [0002-host-on-cloudflare.md](0002-host-on-cloudflare.md): host on Cloudflare at inventory.jammin.cafe. Accepted. READ WHEN: revisiting where the app runs.
- [0003-stack.md](0003-stack.md): one Worker, Hono, React, D1. Accepted. READ WHEN: revisiting the stack.
- [0004-pin-login.md](0004-pin-login.md): PIN login. Accepted. READ WHEN: revisiting how people sign in.
- [0005-cumulative-roles.md](0005-cumulative-roles.md): stackable roles. Accepted. READ WHEN: revisiting roles and permissions.
- [0006-scheduled-counts-and-magic-links.md](0006-scheduled-counts-and-magic-links.md): scheduled counts and emailed links. Accepted. READ WHEN: revisiting scheduling or email links.

The decision log is [log.md](log.md).
