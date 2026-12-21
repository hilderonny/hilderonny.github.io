# 0002 – Size limits for instructions, enforced by test

- **Status:** accepted
- **Date:** 2026-12-13

## Context
Text that is always loaded (`CLAUDE.md`, `docs/status.md`) is paid for in every session and dilutes the important rules.

## Decision
Word limits per file live in `docs/meta/limits.json`; `tests/meta.test.mjs` enforces them. Limits are never raised to pass a check.

## Rationale
Always-loaded text costs every session; a test keeps the limit without relying on discipline.

## Alternatives
- Guideline without test: erodes over time.
