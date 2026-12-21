# CLAUDE.md – hilderonny.github.io

## Goal
Landing page for Ronny's GitHub Pages projects, styled as a medieval notice board. Static files served from `main`; no build, no third-party requests.
Product spec (German, worked out with the owner, authoritative): `docs/spec.md`.

**Start every session by reading `docs/status.md`.** Read other docs only when the task needs them (doc map below).

## Commands
```
npm run check    # everything that must be green before a commit (pre-commit hook and CI run it)
```
python3 -m http.server   # preview on :8000

## Roles
- The owner decides goals, scope and everything users see. Claude proposes and implements.
- An accepted decision in `docs/decisions/` is binding. Do not renegotiate it while implementing.
- Missing detail: make the smallest sensible assumption, record it as a decision file with status `assumption` (`docs/decisions/README.md`), continue. Ask only when a wrong guess would be expensive to undo.

## Workflow
0. **Start** (once, while this file has `<placeholders>`): `/start-project` develops the idea with the owner and writes `docs/spec.md` and this file.
1. **Plan** with the owner: `/plan-milestone` writes `plans/Mx-<name>.md`.
2. **Implement** in a fresh session: `/implement-plan` (owner says "Setze `plans/Mx-….md` um"), no follow-up questions.
3. **Close** every session: `/close-session` updates status and docs in the same commit as the code.

## Rules
- Every fact lives in exactly one place (schema, data layer, config); everything else references it.
- Domain logic is pure (no UI, no clock, no randomness unless injected) and tested without a browser.
- A rule that can be checked by a test or hook is enforced there, not only written here.
- Language: everything Claude reads (this file, `docs/`, `plans/`, skills, code, commits) is English; UI, `README.md` and `docs/spec.md` are German. Terms: `docs/glossary.md`.
- Do not build: accounts, tracking, CDNs, dynamic player data (levels, quests).

## Changing instructions or the process
Before editing this file, `docs/meta/`, `plans/README.md` or `.claude/`: read `docs/meta/authoring.md` and use `/change-process`.

## Doc map
| Question | File |
|---|---|
| What is done, what is next | `docs/status.md` |
| What was decided and assumed | `docs/decisions/README.md` (index, then one file) |
| How the code is organised | `docs/architecture/README.md` (index, then one topic file) |
| German term ↔ identifier | `docs/glossary.md` |
| How a plan must look | `plans/README.md` |
| How instructions are written, size limits | `docs/meta/authoring.md`, `docs/meta/limits.json` |
| Finished detail (never required reading) | `docs/archive.md` |
