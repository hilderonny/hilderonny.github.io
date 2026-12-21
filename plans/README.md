# Plans

One file per milestone: `Mx-<short-name>.md`, written with `/plan-milestone` out of a discussion with the owner, so that a **fresh session** can implement it without follow-up questions (`/implement-plan`, owner: "Setze `plans/Mx-….md` um").

- Decisions in a plan are binding. Missing detail → assumption in `docs/decisions/` (status `assumption`).
- A milestone fits into one session. Larger → split into Mxa, Mxb.
- A plan names files, data shapes and tests; it does not repeat what the docs already say.

## Template

```markdown
# Mx: <title>

## 0. Read first
1. `docs/status.md`, `docs/decisions/README.md` (index; open only the decisions the plan touches), <topic files in docs/architecture/>.
2. Affected files: …
3. Baseline: working tree clean, `npm run check` green.

## 1. Decisions (binding)
| Topic | Decision |
|---|---|

## 2. Target state
What the user can see or do afterwards. Data shapes, rules.

## 3. Steps
1. …

## 4. Tests
New or changed tests; which rule each one guards.

## 5. Docs
Which files in `docs/` change.

## 6. Acceptance
- [ ] `npm run check` green
- [ ] Checked in the running app
- [ ] Docs and `docs/status.md` updated in the same commit
```
