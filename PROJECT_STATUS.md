# Project Status

**Overall:** Platform foundation and German curriculum blueprint merged; all 12 drafted A0 lessons playable; learner data foundation in progress  
**Product:** Lingura — language learning through English  
**First course:** Standard German (Germany), A0/pre-A1 through C2

## Merged to main
- **T-01 — Platform foundation:** static Next.js web shell, FastAPI starter, Docker packaging, CI and A0–C2 navigation map. Foundation CI run 53134328766 passed API pytest and frontend checks. Merged via PR #1.
- **T-02 — Curriculum blueprint:** A0/pre-A1–C2 progression matrix, all-skill coverage, grammar inventory, vocabulary progression map and assessment blueprint. Merged via PR #4.
- **T-03 — A0 course draft:** 6 units and 12 lessons, English explanations, German examples/dialogues, pronunciation notes, controlled practice, answer keys, end task, formative checks and review plan. Merged via PR #5. Educator review, audio assets and learner pilot remain.
- **T-04a–T-04c — Interactive learning foundation:** lesson player, exercise engine, matching/sentence-order activities and responsive course overview. Merged via PRs #6–#8.
- **T-04d — First six playable lessons:** five additional lessons and shared static route. Merged via PR #9; CI run 53142066835 passed.
- **T-04e — All 12 A0 lessons playable:** final six lessons, course navigation and full additional-lesson content checks. Merged via PR #10; CI run 53142350313 passed API pytest, frontend lint, typecheck, Vitest and static build.

## In progress
- **T-05a — Learner data foundation:** SQLAlchemy models and an Alembic migration for learner identities, per-course progress and lesson attempts. Local SQLite tests are included; no hosted database has been connected or migrated. Authentication and API routes are a follow-on milestone.

## Not implemented yet
- Registration, login, sessions, password reset and authenticated progress endpoints.
- Frontend account screens and durable progress synchronisation.
- Listening audio, speaking/recording and writing feedback.
- Educator review and beginner pilot of A0; complete authored lessons across A1–C2.
- Admin content management, analytics and multi-language onboarding.
- GitHub Pages and Render production deployment.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- Hosted provisioning, migrations, secrets, hosting changes and production deploy require explicit approval.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
