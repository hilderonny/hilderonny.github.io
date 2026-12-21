# 0001 – Development model is Claude Opus

- **Status:** accepted
- **Date:** 2026-12-13

## Context
Sessions plan and implement whole milestones without follow-up questions.

## Decision
`.claude/settings.json` sets `"model": "opus"`; cloud sessions select Opus at start.

## Rationale
One model for all work; the strongest model for unattended implementation.

## Alternatives
- Smaller models for implementation: cheaper, but more rework on plans without follow-up questions.
