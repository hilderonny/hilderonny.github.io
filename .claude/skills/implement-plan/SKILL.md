---
name: implement-plan
description: Implement an approved milestone plan from plans/ without follow-up questions. Use when the owner says "Setze plans/Mx-….md um" or asks to implement a planned milestone. Argument: the plan file or milestone id.
---

# Implement a plan

1. Read the plan and everything its section "0. Read first" lists. Verify the baseline (clean tree, `npm run check` green).
2. Set the milestone to `in progress` in `docs/status.md`.
3. Work through "Steps" in order. Decisions in the plan are binding.
4. Missing detail: make the smallest sensible assumption and record it as a file in `docs/decisions/` with status `assumption` (plus index row). Stop and ask only if the plan contradicts itself or a wrong guess would be expensive to undo.
5. Write the tests of section "4. Tests". A new rule that a machine can check gets a test.
6. Look at the result in the running app, not only at test output.
7. Tick every box in "Acceptance", then finish with `/close-session`.
