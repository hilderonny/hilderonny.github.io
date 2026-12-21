---
name: change-process
description: Change the project's principles, CLAUDE.md, size limits, hooks, skills or the development process. Use whenever the owner changes how the project is developed or a rule for Claude, and before any edit to CLAUDE.md, docs/meta/, plans/README.md or .claude/.
---

# Change the process

1. Read `docs/meta/authoring.md`. It defines where a rule belongs, how it is worded and the size limits.
2. State the change in one sentence and get the owner's decision, unless they already gave it. Pure repairs (wording, dead links, docs that no longer match the code) need none.
3. Add the decision as a file in `docs/decisions/` and to its index.
4. Choose the cheapest tier that enforces it: test → hook → skill → on-demand doc → `CLAUDE.md`.
5. Update every affected place in one commit: `CLAUDE.md`, `docs/meta/authoring.md`, `docs/meta/limits.json`, `tests/meta.test.mjs`, `.claude/settings.json`, `.githooks/`, skills, `plans/README.md`, `README.md`.
6. Delete the rule that was replaced. Search for other mentions of it (`grep`) so no contradiction remains.
7. `npm run check` green, commit with a message that names the decision number.
