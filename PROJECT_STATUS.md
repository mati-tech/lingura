# Project Status

**Overall:** Foundation and curriculum blueprint merged; A0 course draft merged; six A0 lessons playable  
**Product:** Lingura — language learning through English  
**First course:** Standard German (Germany), A0/pre-A1 through C2

## Merged to main
- **T-01 — Platform foundation:** static Next.js web shell, FastAPI starter, Docker packaging, CI and A0–C2 navigation map. Foundation CI run 53134328766 passed API pytest and frontend install, lint, typecheck, Vitest and static production build. Merged via PR #1.
- **T-02 — Curriculum blueprint:** A0/pre-A1–C2 progression matrix, all-skill coverage, grammar inventory, vocabulary progression map and assessment blueprint. Merged via PR #4.
- **T-03 — A0 course draft:** 6 units and 12 lessons, English explanations, German examples/dialogues, pronunciation notes, controlled practice, answer keys, end task, formative checks and review plan. Merged via PR #5. Educator review, audio assets and learner pilot remain.
- **T-04a — First interactive lesson prototype:** lesson route, typed lesson model, multiple-choice and text-entry activities, immediate feedback and unit tests. Merged via PR #6; CI run 53141236244 passed.
- **T-04b — Matching and sentence order:** added reusable matching and sentence-order exercise types, evaluation, accessible controls and A0 examples. Merged via PR #7; CI run 53141473985 passed.
- **T-04c — A0 course overview:** responsive overview of all 6 units and 12 drafted lessons, with honest playable/draft labels. Merged via PR #8; CI run 53141667770 passed API tests, frontend lint, typecheck, tests and static build.

## In progress
- **T-04d — Expand interactive A0 coverage:** five additional lessons are authored as structured data and use a generated static lesson route. Together with the original greetings lesson, six of the twelve A0 lessons are playable. This milestone is awaiting CI and merge.

## Not implemented yet
- Interactive coverage for the remaining six A0 lessons.
- Listening and writing activity types, licensed/original audio assets and playback.
- Persistent learner progress and accounts; Neon database and migrations.
- Native-speaker audio and pronunciation playback; speaking workflow.
- Educator review and beginner pilot of A0; complete authored lessons across A1–C2.
- AI tutor, admin content management and analytics.
- GitHub Pages and Render production deployment.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- Hosted provisioning, migrations, secrets, hosting changes and production deploy require explicit approval.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
