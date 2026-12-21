---
name: start-project
description: Start a new project from this template - develop the idea in dialogue with the owner, structure it, then write docs/spec.md and fill the placeholders in CLAUDE.md. Use when CLAUDE.md still contains <placeholders>, or when the owner describes a new project idea or wants to rework the project's goal and scope.
---

# Start a project

The owner brings an idea, not a specification. Help them shape it: ask, propose, structure. The owner decides; you write.

1. If `CLAUDE.md` has no placeholders left, the project is already started: change only what the owner asks for and skip to step 5.
2. Let the owner describe the idea in their own words (German). Do not interrupt with a questionnaire.
3. Work through the topics below, **one topic per round**. Per round at most four questions, each with options or a recommended answer, so a short reply is enough. Skip what the owner already answered.
   - **Purpose:** who uses it, for what, which problem disappears.
   - **Functions:** propose a list from the idea, including useful things the owner did not mention; mark the smallest version that is already useful.
   - **Boundaries:** what is explicitly not built (accounts, server, sync …).
   - **Data and platform:** where it runs, what is stored where, offline, devices.
   - **Technology:** propose one stack with reasons and its cost in complexity; the owner confirms.
   - **Stages:** milestones that each end in something usable; M1 is the smallest runnable skeleton.
4. Contribute, not only record: name contradictions, risks and simpler alternatives, give a recommendation. After each round write the result into `docs/spec.md` (German, its headings), so nothing lives only in the conversation, and show the owner a summary of a few lines.
5. When the owner agrees with the spec, write the rest:
   - `CLAUDE.md`: title, goal, commands, "Do not build", project rules. Stay within the limit (`docs/meta/authoring.md`).
   - `docs/decisions/`: one `accepted` file per choice, with context, reason and rejected alternatives; index row.
   - `docs/status.md`: milestone table from the stages, remove the "Project not started yet" line, "Next" = plan M1.
   - `docs/glossary.md`: domain terms that will become identifiers.
   - `README.md`: short German project description instead of the template text.
   - `package.json`: project `name`.
6. `npm run check` (fails if placeholders remain in `CLAUDE.md`), commit, push.
7. Do not write code or scaffolding; that is M1. Tell the owner the next sentence: "Plane M1".
