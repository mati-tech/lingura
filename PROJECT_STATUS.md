# Project Status

**Overall:** Platform foundation and German curriculum blueprint merged; all 12 drafted A0 lessons playable; learner accounts and progress sync UI merged; browser-based German pronunciation playback merged; listening-comprehension prototype in progress  
**Product:** Lingura — language learning through English  
**First course:** Standard German (Germany), A0/pre-A1 through C2

## Merged to main
- **T-01 — Platform foundation:** static Next.js web shell, FastAPI starter, Docker packaging, CI and A0–C2 navigation map. Foundation CI passed API and frontend checks.
- **T-02 — Curriculum blueprint:** A0/pre-A1–C2 progression matrix, all-skill coverage, grammar inventory, vocabulary progression map and assessment blueprint. Merged via PR #4.
- **T-03 — A0 course draft:** 6 units and 12 lessons, English explanations, German examples/dialogues, pronunciation notes, controlled practice, answer keys, end task, formative checks and review plan. Merged via PR #5. Educator review, audio assets and learner pilot remain.
- **T-04a–T-04e — Interactive A0 course:** all 12 drafted lessons have playable routes, matching and sentence-order activities, course navigation and responsive overview. Merged via PRs #6–#10; frontend and API CI passed.
- **T-05a — Learner data foundation:** SQLAlchemy learner, course-progress and lesson-attempt models, Alembic migration and SQLite lifecycle tests. Merged via PR #11; CI run 53143982794 passed.
- **T-05b — Learner authentication and progress API:** registration, login, Argon2 password hashing, short-lived JWTs, learner profile, per-learner course-progress read/write and aggregate lesson-attempt endpoints. Merged via PR #12; API and web CI run 53146367125 passed.
- **T-05c — Frontend account and progress sync:** registration/login panel, current learner state and saved A0 progress; lesson completion writes progress and aggregate attempt scores to the authenticated API. Merged via PR #13; API pytest, frontend lint, typecheck, Vitest and production build all passed in CI run 53148902591.

## Completed recently
- **T-06a — Browser-based German speech playback:** reusable client-side playback control for every A0 dialogue line and vocabulary item. Uses an available German system voice through the browser Speech Synthesis API; no paid service or external audio asset is required. Merged via PR #14; API pytest, frontend lint, typecheck, Vitest and production build passed in CI run 53151992259.

## In progress
- **T-06b — A0 listening comprehension:** adds a short line-by-line activity to all 12 A0 lesson routes. Learners play a German dialogue line with the device voice, choose its English meaning, receive feedback, track a score and replay. It uses existing draft dialogue translations; educator review and recorded native-speaker audio remain outstanding.

## Not implemented yet
- Email verification, password reset, refresh/session revocation, rate limiting, consent and account deletion.
- Native-speaker recorded audio, speaking/recording and writing feedback. Listening activities currently use device-generated speech, not recorded voices.
- Educator review and beginner pilot of A0; complete authored lessons across A1–C2.
- Admin content management, analytics and multi-language onboarding.
- Neon hosted database provisioning/connection and GitHub Pages/Render production deployment.

## API notes
- POST /api/v1/auth/register and POST /api/v1/auth/login return a bearer access token and learner profile.
- GET /api/v1/auth/me returns the authenticated learner.
- GET and PUT /api/v1/learners/me/progress/{course_id} read and save that learner's course progress.
- POST /api/v1/learners/me/progress/{course_id}/attempts stores aggregate correct/question counts only; submitted answers are not stored.
- Set JWT_SECRET to a random secret of at least 32 characters. Tokens expire after 20 minutes by default (configurable up to 60 minutes).
- Frontend expects NEXT_PUBLIC_API_URL to contain the deployed API origin; no API origin is committed to browser source.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- Hosted provisioning, migrations, secrets, hosting changes and production deploy require explicit approval.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
