# Project Status

**Overall:** Foundation and curriculum blueprint merged; A0 course draft merged; interactive A0 course prototype expanding  
**Product:** Lingura — language learning through English  
**First course:** Standard German (Germany), A0/pre-A1 through C2

## Merged to main
- **T-01 — Platform foundation:** static Next.js web shell, FastAPI starter, Docker packaging, CI and A0–C2 navigation map. Foundation CI run 53134328766 passed API pytest and frontend install, lint, typecheck, Vitest and static production build. Merged via PR #1.
- **T-02 — Curriculum blueprint:** A0/pre-A1–C2 progression matrix, all-skill coverage, grammar inventory, vocabulary progression map and assessment blueprint. Merged via PR #4.
- **T-03 — A0 course draft:** 6 units and 12 lessons, English explanations, German examples/dialogues, pronunciation notes, controlled practice, answer keys, end task, formative checks and review plan. Merged via PR #5. Educator review, audio assets and learner pilot remain.
- **T-04a — First interactive lesson prototype:** lesson route, typed lesson model, multiple-choice and text-entry activities, immediate feedback and unit tests. Merged via PR #6; CI run 53141236244 passed API tests, frontend lint, typecheck, tests and static build.
- **T-04b — Matching and sentence order:** added reusable matching and sentence-order exercise types, evaluation, accessible controls and A0 examples. Merged via PR #7; CI run 53141473985 passed API tests, frontend lint, typecheck, tests and static build.

## In progress
- **T-04c — A0 course overview:** a responsive overview of all 6 units and 12 drafted lessons, with honest labels distinguishing the first playable lesson from lessons that are authored but not yet interactive. PR and CI validation pending.

## Not implemented yet
- Complete interactive lesson coverage for all 12 A0 lessons.
- Listening and writing activity types, audio assets and playback.
- Persistent learner progress and accounts; Neon database and migrations.
- Native-speaker audio and pronunciation playback; speaking workflow.
- Reviewed/piloted A0 lesson content and complete authored lessons across A1–C2.
- AI tutor, admin content management and analytics.
- GitHub Pages and Render deployment.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- Hosted provisioning, migrations, secrets, hosting changes and production deploy require explicit approval.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
