---
name: close-session
description: Finish a working session so the next fresh session can continue without this conversation - update status and docs, run checks, commit and push. Use at the end of every session, after a milestone, or when the owner says the session is done.
---

# Close a session

1. `docs/status.md`: update milestone states, "Now", "Next" and open questions. Describe the state, not the story. Over the limit → move finished detail to `docs/archive.md`.
2. Docs that the changes affect: topic files in `docs/architecture/`, `docs/glossary.md`, `README.md` (German, user-facing). Decisions and assumptions made in this session have their files and index rows in `docs/decisions/`.
3. Anything the next session would otherwise have to rediscover (a trap, a half-finished step) goes into "Now" in `docs/status.md`.
4. `npm run check` must be green. Fix causes; never skip a test or raise a limit.
5. Commit code and docs together, push.
6. Tell the owner in a few lines: what is done, what was assumed, what needs their decision.
