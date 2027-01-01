# Project Status

**Overall:** Core platform and all 12 interactive German A0 lessons are merged. The A1 course now has 12 interactive lesson routes with listening, exercises, separate learner progress and vocabulary review. Learner accounts, listening scores and vocabulary sync are implemented. Neon schema is applied and Render API is live. GitHub Pages activation remains blocked by a repository setting. The A2 authored course and its first interactive release are merged.  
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
- **T-09b — GitHub Pages workflow:** static Next.js export with /lingura base path and public Render API origin, merged via PR #23. First run failed before build because the GitHub integration could not create/enable a Pages site; it needs the repository Pages source set to GitHub Actions.
- **T-10 — German A1 authored course:** 6 units, 12 original lesson drafts, reading/writing/mediation checks and assessment/review plan. Merged via PR #24. Educator review and learner pilot remain.
- **T-11 — Interactive A1 course:** 12 statically generated lesson routes, dialogue listening comprehension, browser pronunciation, vocabulary and explanations, four interactive exercises per lesson, separate A1 progress/attempts and separate spaced vocabulary schedule. Merged via PR #25; frontend lint/typecheck/tests/build and API tests passed.
- **T-12 — German A2 authored course:** 6 units and 12 lesson drafts covering housing, travel, health, work/education, services and experiences; original dialogues, grammar explanations, controlled practice, reading/writing/mediation tasks and assessment plan. Merged via PR #27; educator review and learner pilot remain.
- **T-13 — Interactive A2 course:** 12 statically generated lesson routes, dialogue listening comprehension, browser pronunciation, vocabulary and explanations, four structured exercises per lesson, separate A2 progress/attempts and separate spaced vocabulary schedule. Merged via PR #28; frontend lint, typecheck, Vitest, static build and API pytest passed.

## Hosted infrastructure
- **Neon:** dedicated lingura project in aws-eu-central-1, production branch and lingura database. Applied and verified the learner, course-progress, lesson-attempt and vocabulary-schedule schema. Alembic revision recorded as 20270101_0002; vocabulary_schedule is JSON, NOT NULL, with an empty-object default. This is a new empty database.
- **Render:** lingura-api Python web service in Frankfurt at https://lingura-api.onrender.com. Neon connection, Render-only JWT_SECRET, and CORS for https://mati-tech.github.io are configured. Deployment is live and health probes for /api/v1/health return HTTP 200. Database-backed learner-flow smoke tests remain.
- **GitHub Pages:** .github/workflows/pages.yml is merged. The latest deployment attempt still fails at actions/configure-pages with “Resource not accessible by integration” while trying to create the Pages site. Repository metadata still reports has_pages=false. Set repository Settings → Pages → Build and deployment → Source = GitHub Actions, then rerun the workflow. The GitHub integration cannot make this repository setting change.

## In progress
1. Enable GitHub Pages with the repository setting above; rerun the Pages workflow and verify https://mati-tech.github.io/lingura/.
2. Test registration, login, lesson completion, listening-score sync and vocabulary schedule sync against Neon from the deployed site.
3. Arrange German educator review and learner pilots for A0–A2; add rights-cleared native-speaker audio when available.

## Not implemented yet
- Email verification, password reset, refresh/session revocation, rate limiting, consent and account deletion.
- Native-speaker recorded audio, speaking/recording and writing feedback. Listening activities currently use device-generated speech, not recorded voices.
- Educator review and beginner pilot of A0–A2; complete authored lessons across B1–C2.
- Admin content management, analytics and multi-language onboarding.

## API notes
- POST /api/v1/auth/register and POST /api/v1/auth/login return a bearer access token and learner profile.
- GET /api/v1/auth/me returns the authenticated learner.
- GET and PUT /api/v1/learners/me/progress/{course_id} read and save that learner's course progress.
- POST /api/v1/learners/me/progress/{course_id}/attempts stores aggregate correct/question counts only; submitted answers are not stored.
- GET and PUT /api/v1/learners/me/progress/{course_id}/vocabulary-schedule read and merge per-word review schedules.
- A0, A1 and A2 use distinct course IDs (de-DE-a0, de-DE-a1 and de-DE-a2), so completion, listening attempts and vocabulary schedules remain separate.
- JWT_SECRET is stored in Render and is never part of the frontend build. Tokens expire after 20 minutes by default (configurable up to 60 minutes).
- The static frontend reads NEXT_PUBLIC_API_URL at build time. The Pages workflow sets it to the Render API origin.
- Render CORS is restricted to the GitHub Pages origin https://mati-tech.github.io.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- The owner approved creation of the Lingura Neon project, hosted schema migration, Render API service, server-side secrets and frontend connection on 2027-01-01.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
