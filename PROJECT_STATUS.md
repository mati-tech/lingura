# Project Status

**Overall:** Platform foundation and German curriculum blueprint merged; all 12 drafted A0 lessons playable; learner persistence and authenticated API foundation implemented  
**Product:** Lingura — language learning through English  
**First course:** Standard German (Germany), A0/pre-A1 through C2

## Merged to main
- **T-01 — Platform foundation:** static Next.js web shell, FastAPI starter, Docker packaging, CI and A0–C2 navigation map. Foundation CI run 53134328766 passed API pytest and frontend checks. Merged via PR #1.
- **T-02 — Curriculum blueprint:** A0/pre-A1–C2 progression matrix, all-skill coverage, grammar inventory, vocabulary progression map and assessment blueprint. Merged via PR #4.
- **T-03 — A0 course draft:** 6 units and 12 lessons, English explanations, German examples/dialogues, pronunciation notes, controlled practice, answer keys, end task, formative checks and review plan. Merged via PR #5. Educator review, audio assets and learner pilot remain.
- **T-04a–T-04c — Interactive learning foundation:** lesson player, exercise engine, matching/sentence-order activities and responsive course overview. Merged via PRs #6–#8.
- **T-04d — First six playable lessons:** five additional lessons and shared static route. Merged via PR #9; CI run 53142066835 passed.
- **T-04e — All 12 A0 lessons playable:** final six lessons, course navigation and full additional-lesson content checks. Merged via PR #10; CI run 53142350313 passed API pytest, frontend lint, typecheck, Vitest and static build.
- **T-05a — Learner data foundation:** SQLAlchemy learner, course-progress and lesson-attempt models, Alembic migration and SQLite lifecycle tests. Merged via PR #11; CI run 53143982794 passed.

## In progress
- **T-05b — Learner authentication and progress API:** registration, login, Argon2 password hashing, short-lived JWT access tokens, authenticated learner profile, per-course progress read/write and aggregate lesson-attempt endpoints. Implementation and security-focused API tests are on the current feature branch; CI validation and review are pending.

## Not implemented yet
- Frontend registration/login screens and durable progress synchronisation.
- Password reset, email verification, refresh-token/session management and account deletion.
- Listening audio, speaking/recording and writing feedback.
- Educator review and beginner pilot of A0; complete authored lessons across A1–C2.
- Admin content management, analytics and multi-language onboarding.
- Neon hosted database provisioning/connection and GitHub Pages/Render production deployment.

## API notes
- POST /api/v1/auth/register and POST /api/v1/auth/login return a bearer access token and learner profile.
- GET /api/v1/auth/me returns the authenticated learner.
- GET and PUT /api/v1/learners/me/progress/{course_id} read and save that learner's course progress.
- POST /api/v1/learners/me/progress/{course_id}/attempts stores aggregate correct/question counts only; submitted answers are not stored.
- Set JWT_SECRET to a random secret of at least 32 characters. Tokens expire after 20 minutes by default (configurable up to 60 minutes).
- Authentication is unavailable until JWT_SECRET is configured; there is no hard-coded production secret.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- Hosted provisioning, migrations, secrets, hosting changes and production deploy require explicit approval.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
