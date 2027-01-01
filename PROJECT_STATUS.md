# Project Status

**Overall:** Platform foundation and German curriculum blueprint merged; all 12 drafted A0 lessons playable; learner accounts and progress sync UI merged; browser-based German pronunciation playback merged; listening-comprehension practice merged; listening-result account sync merged  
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

- **T-06b — A0 listening comprehension:** line-by-line listening practice on all 12 A0 lesson routes, with device-generated German speech, English meaning choices, immediate feedback, score and replay. Merged via PR #16; API pytest, frontend lint, typecheck, Vitest and static production build passed in CI run 53156231414.

- **T-06c — Listening-result account sync:** saves aggregate listening scores through the existing authenticated lesson-attempt endpoint. No answer text is sent; guests are prompted to sign in. Merged via PR #17; API pytest, frontend lint, typecheck, Vitest and static production build passed in CI run 53156677685.

- **T-07a — A0 vocabulary review:** spaced-review loop using the unique vocabulary from all 12 A0 lessons. Learners reveal meanings, rate recall (Again/Hard/Good/Easy), and receive a next-review interval. Merged via PR #19; API pytest, frontend lint, typecheck, Vitest and static production build passed in CI run 53157487111. Initial schedule was device-local.

## Completed recently
- **T-07b — Vocabulary schedule account sync:** adds a JSON schedule field and Alembic migration to course progress, authenticated GET/PUT endpoints, per-word last-update merging, and frontend load/save sync. Merged via PR #20; API pytest, migration upgrade/downgrade, frontend lint, typecheck, Vitest and static production build passed in CI run 53158410504. Hosted migration is not applied.

## In progress
- No active code milestone. Next priorities: approve and apply the Neon migration, deploy the updated Render API, configure CORS and `NEXT_PUBLIC_API_URL`, then test real cross-device progress and vocabulary sync. Continue A1 authoring and German educator review in parallel.

## Not implemented yet
- Email verification, password reset, refresh/session revocation, rate limiting, consent and account deletion.
- Native-speaker recorded audio, speaking/recording and writing feedback. Vocabulary schedule sync is implemented in T-07b but requires the hosted API and database migration to be deployed before cross-device use. Listening activities currently use device-generated speech, not recorded voices. Completed listening scores are saved through the existing learner attempt API; cloud sync still requires the hosted API and database to be configured.
- Educator review and beginner pilot of A0; complete authored lessons across A1–C2.
- Admin content management, analytics and multi-language onboarding.
- Neon hosted database provisioning/connection and GitHub Pages/Render production deployment.

## API notes
- POST /api/v1/auth/register and POST /api/v1/auth/login return a bearer access token and learner profile.
- GET /api/v1/auth/me returns the authenticated learner.
- GET and PUT /api/v1/learners/me/progress/{course_id} read and save that learner's course progress.
- POST /api/v1/learners/me/progress/{course_id}/attempts stores aggregate correct/question counts only; submitted answers are not stored.
- GET/PUT /api/v1/learners/me/progress/{course_id}/vocabulary-schedule reads and merges per-word review schedules for the authenticated learner.
- Set JWT_SECRET to a random secret of at least 32 characters. Tokens expire after 20 minutes by default (configurable up to 60 minutes).
- Frontend expects NEXT_PUBLIC_API_URL to contain the deployed API origin; no API origin is committed to browser source.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- Hosted provisioning, migrations, secrets, hosting changes and production deploy require explicit approval.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
