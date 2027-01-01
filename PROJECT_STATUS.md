# Project Status

**Overall:** Core platform and all 12 interactive German A0 draft lessons are merged; learner accounts, lesson/listening progress and spaced vocabulary review are implemented; production Neon schema is applied; Render API and GitHub Pages rollout are in progress.  
**Product:** Lingura — language learning through English  
**First course:** Standard German (Germany), A0/pre-A1 through C2

## Merged to main
- **T-01 — Platform foundation:** static Next.js web shell, FastAPI starter, Docker packaging, CI and A0–C2 navigation map.
- **T-02 — Curriculum blueprint:** A0/pre-A1–C2 progression matrix, all-skill coverage, grammar inventory, vocabulary progression map and assessment blueprint. Merged via PR #4.
- **T-03 — A0 course draft:** 6 units and 12 lessons, English explanations, German examples/dialogues, pronunciation notes, controlled practice, answer keys, end task, formative checks and review plan. Merged via PR #5. Educator review, audio assets and learner pilot remain.
- **T-04a–T-04e — Interactive A0 course:** all 12 drafted lessons have playable routes, matching and sentence-order activities, course navigation and responsive overview. Merged via PRs #6–#10.
- **T-05a — Learner data foundation:** SQLAlchemy learner, course-progress and lesson-attempt models, Alembic migration and SQLite lifecycle tests. Merged via PR #11.
- **T-05b — Learner authentication and progress API:** registration, login, Argon2 password hashing, short-lived JWTs, learner profile, per-learner course-progress read/write and aggregate lesson-attempt endpoints. Merged via PR #12.
- **T-05c — Frontend account and progress sync:** registration/login panel, current learner state and saved A0 progress; lesson completion writes progress and aggregate attempt scores to the authenticated API. Merged via PR #13.
- **T-06a — Browser-based German speech playback:** reusable client-side playback control for every A0 dialogue line and vocabulary item using available German system voices. Merged via PR #14.
- **T-06b — A0 listening comprehension:** line-by-line listening practice on all 12 A0 lesson routes, with device-generated German speech, English meaning choices, immediate feedback, score and replay. Merged via PR #16.
- **T-06c — Listening-result account sync:** saves aggregate listening scores through the authenticated lesson-attempt endpoint; no answer text is sent. Merged via PR #17.
- **T-07a — A0 vocabulary review:** spaced-review loop using the unique vocabulary from all 12 A0 lessons. Merged via PR #19.
- **T-07b — Vocabulary schedule account sync:** JSON schedule field and Alembic migration, authenticated GET/PUT endpoints, per-word last-update merging, and frontend load/save sync. Merged via PR #20.
- **T-09a — Render dependency fix:** changed the pinned psycopg binary package from 3.2.9 to 3.2.10 after Render's build showed that the 3.2.9 binary wheel was unavailable. Merged via PR #22.

## Hosted infrastructure
- **Neon:** created a dedicated lingura project in aws-eu-central-1, with a production branch and lingura database. Applied and verified the learner, course-progress, lesson-attempt and vocabulary-schedule schema. Alembic revision recorded as 20270101_0002; the vocabulary_schedule column is JSON, NOT NULL, with an empty-object default. This is a new empty database.
- **Render:** created the lingura-api Python web service in Frankfurt at https://lingura-api.onrender.com. Configured the Neon connection, JWT_SECRET as a Render-only secret, and CORS for https://mati-tech.github.io. The first build exposed the unavailable psycopg 3.2.9 binary; PR #22 fixes the pin. The replacement deploy reached live at commit d6ab51217126a88d8976249ba67f5c4b797cbd52. Render health probes for /api/v1/health returned 200; database-backed registration and progress smoke tests remain.
- **GitHub Pages:** a workflow is being added to build apps/web as a static export with /lingura base path and NEXT_PUBLIC_API_URL=https://lingura-api.onrender.com, then publish apps/web/out. First Pages deployment and live-site verification are pending.

## In progress
1. Render API is live and its /api/v1/health endpoint returns 200. Next verify database-backed registration, login and progress requests.
2. Merge and run the GitHub Pages deployment workflow; verify the static site loads at https://mati-tech.github.io/lingura/.
3. Test registration, login, lesson completion, listening-score sync and vocabulary schedule sync against Neon from the deployed site.
4. Continue German educator review and authoring A1 content in parallel.

## Not implemented yet
- Email verification, password reset, refresh/session revocation, rate limiting, consent and account deletion.
- Native-speaker recorded audio, speaking/recording and writing feedback. Listening activities currently use device-generated speech, not recorded voices.
- Educator review and beginner pilot of A0; complete authored lessons across A1–C2.
- Admin content management, analytics and multi-language onboarding.

## API notes
- POST /api/v1/auth/register and POST /api/v1/auth/login return a bearer access token and learner profile.
- GET /api/v1/auth/me returns the authenticated learner.
- GET and PUT /api/v1/learners/me/progress/{course_id} read and save that learner's course progress.
- POST /api/v1/learners/me/progress/{course_id}/attempts stores aggregate correct/question counts only; submitted answers are not stored.
- GET and PUT /api/v1/learners/me/progress/{course_id}/vocabulary-schedule read and merge per-word review schedules.
- JWT_SECRET is stored in Render and is never part of the frontend build. Tokens expire after 20 minutes by default (configurable up to 60 minutes).
- The static frontend reads NEXT_PUBLIC_API_URL at build time. The Pages workflow sets it to the Render API origin.
- Render CORS is restricted to the GitHub Pages origin https://mati-tech.github.io.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- The owner approved creation of the Lingura Neon project, hosted schema migration, Render API service, server-side secrets and frontend connection on 2027-01-01.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
