# Authoring rules for instructions

Template version: 2 (source: `hilderonny/kiprojektvorlage`). Project-specific deviations are recorded in `docs/decisions/`, not by rewriting this file silently.

These rules govern everything written **for Claude**: `CLAUDE.md`, `docs/`, `plans/`, `.claude/`.

## 1. Cost principle
Every word that is always loaded is paid for in every session. Put each rule at the cheapest tier that works:

1. **Test** in `tests/` (runs in `npm run check`): anything a machine can verify.
2. **Hook** (`.claude/settings.json`, `.githooks/`): anything that must happen automatically.
3. **Skill** (`.claude/skills/`): multi-step procedures, loaded only when used.
4. **On-demand doc** (`docs/`): knowledge needed for some tasks.
5. **`CLAUDE.md`**: only what every session needs: goal, commands, hard rules, doc map.

## 2. What goes where
| Content | Place |
|---|---|
| Current state, next step, open questions | `docs/status.md` |
| Decisions and assumptions | one file each in `docs/decisions/`, format and index in its `README.md` |
| Structure, data model, mechanisms | one topic file in `docs/architecture/` |
| Finished milestone detail, history | `docs/archive.md` |
| Work order for one milestone | `plans/Mx-<name>.md` |
| Product requirements | `docs/spec.md` (German; written with the owner by `/start-project`, afterwards changed only on the owner's request) |

Never put status, history or milestone lists into `CLAUDE.md`.

## 3. Size limits
Limits (words per file) are data in `docs/meta/limits.json`; `tests/meta.test.mjs` enforces them.

- Over the limit → shorten, split or move content to a lower tier. **Never raise a limit to make the check pass.**
- Raising a limit is a process change (section 6) and needs the owner's decision.
- `docs/status.md` over the limit → move finished detail to `docs/archive.md`.
- A decision file over the limit → split it into two decisions; the index over the limit → shorten titles. Decisions are never moved to the archive: their files are only read on demand.

## 4. Architecture docs
- `docs/architecture/README.md` is an index only: one line per topic file saying when to read it.
- One topic per file (e.g. `data-model.md`, `storage.md`, `testing.md`). A file over the limit is split by topic, and the index gets the new line.
- Describe the current state, not how it came about.

## 5. Style
- English, imperative, concrete: name the file, command or identifier.
- One fact once. Link to the place that owns it; do not copy.
- Give the reason for a non-obvious rule in a few words, so it can be judged later.
- No filler, no praise, no restating what code or tests already show.
- Tables for mappings, lists for rules, prose only where order or reasoning matters.
- Every path named in `CLAUDE.md` must exist (tested).

## 6. Changing principles or the process
Use `/change-process`. In short:

1. The owner decides (or approves Claude's proposal). No decision → no change.
2. Add the decision as a new file in `docs/decisions/` and to its index.
3. In the **same commit** update every affected place: `CLAUDE.md`, this file, `limits.json`, tests, hooks, skills, `plans/README.md`.
4. Prefer adding a test or hook over adding a sentence.
5. Remove the rule that was replaced; never leave two rules that contradict each other.
6. `npm run check` must be green.

Claude may fix wording, dead links and drift (docs that no longer match the code) without a decision. Anything that changes what Claude or the owner has to do needs one.
