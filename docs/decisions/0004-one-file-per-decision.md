# 0004 – One file per decision with context and alternatives

- **Status:** accepted
- **Date:** 2026-12-17

## Context
Decisions were one-line entries in `docs/decisions.md`. In real projects the reasons and rejected alternatives were what later sessions needed most, to avoid reopening settled questions.

## Decision
`docs/decisions/NNNN-short-title.md` per decision with Status, Date, Context, Decision, Rationale, Alternatives; `docs/decisions/README.md` holds the format and an index. Status `accepted` (owner) or `assumption` (Claude). Replaces the one-line log of `docs/decisions.md`.

## Rationale
Context and alternatives make decisions judgeable later; one file per decision keeps each read small and lets the index stay the only file read in full. Tests check numbering and index.

## Alternatives
- One-line log: compact, but loses context and alternatives.
- Log with archive: still needs archiving when the file grows.
