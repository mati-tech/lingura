# Project Status

**Overall:** Core platform and 60 interactive German A0–B2 lessons are merged (12 lessons per level). B1 and B2 were merged via PRs #33 and #35 after frontend lint, typecheck, Vitest, static build and API tests passed. Learner accounts, listening scores and vocabulary schedule sync are implemented. Neon schema is applied; the Render API is live; GitHub Pages frontend build and deployment both succeeded after the repository Pages source was changed to GitHub Actions. Live learner registration/progress/vocabulary end-to-end smoke tests remain.  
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
- **T-09b — GitHub Pages workflow:** static Next.js export with public Render API origin, merged via PR #23; PR #32 corrected the custom-domain root asset paths and added the CNAME file. After the owner set repository Pages source to GitHub Actions, workflow run 53160431862 completed successfully: static build, artifact upload and deployment all passed.
- **T-10 — German A1 authored course:** 6 units, 12 original lesson drafts, reading/writing/mediation checks and assessment/review plan. Merged via PR #24. Educator review and learner pilot remain.
- **T-11 — Interactive A1 course:** 12 statically generated lesson routes, dialogue listening comprehension, browser pronunciation, vocabulary and explanations, four interactive exercises per lesson, separate A1 progress/attempts and separate spaced vocabulary schedule. Merged via PR #25; frontend lint/typecheck/tests/build and API tests passed.
- **T-12 — German A2 authored course:** 6 units and 12 lesson drafts covering housing, travel, health, work/education, services and experiences; original dialogues, grammar explanations, controlled practice, reading/writing/mediation tasks and assessment plan. Merged via PR #27; educator review and learner pilot remain.
- **T-13 — Interactive A2 course:** 12 statically generated lesson routes, dialogue listening comprehension, browser pronunciation, vocabulary and explanations, four structured exercises per lesson, separate A2 progress/attempts and separate spaced vocabulary schedule. Merged via PR #28; frontend lint, typecheck, Vitest, static build and API pytest passed.
- **T-15 — German B1 authored and interactive course:** 6 units and 12 lessons covering work/study, narratives, opinions/media, hypothetical situations, processes/purpose and practical complaints. Each lesson includes original dialogue, vocabulary, English explanations, listening playback and four exercises. Separate B1 progress and vocabulary review are wired. Merged via PR #33; CI passed. Educator review, native-speaker audio and learner pilot remain.\n- **T-16 — German B2 authored and interactive course:** 6 units and 12 lessons covering argumentation, reported speech, source evaluation, collocations, participle phrases, nuanced connectors, passive alternatives and structured reports. Each lesson includes original dialogue, vocabulary, English explanations, listening playback and four exercises. Separate B2 progress and vocabulary review are wired. Merged via PR #35; lint, typecheck, Vitest, static build and API tests passed. Educator review, native-speaker audio and learner pilot remain.

## Hosted infrastructure
- **Neon:** dedicated lingura project in aws-eu-central-1, production branch and lingura database. Applied and verified the learner, course-progress, lesson-attempt and vocabulary-schedule schema. Alembic revision recorded as 20270101_0002; vocabulary_schedule is JSON, NOT NULL, with an empty-object default. This is a new empty database.
- **Render:** lingura-api Python web service in Frankfurt at https://lingura-api.onrender.com. Neon connection, Render-only JWT_SECRET, and CORS for https://mati-tech.github.io are configured. Deployment is live and health probes for /api/v1/health return HTTP 200. Database-backed learner-flow smoke tests remain.
- **GitHub Pages:** deployed successfully by workflow run 53160431862 after the owner changed Settings → Pages → Source to GitHub Actions. Frontend URL: https://mati-tech.github.io/lingura/. The custom-domain build uses an empty NEXT_PUBLIC_BASE_PATH and NEXT_PUBLIC_API_URL=https://lingura-api.onrender.com. Browser rendering and interactive browser-to-API checks remain to be verified.

## In progress
2. Improve and verify mobile navigation/layout across the landing page, course overviews and lesson pages. The current mobile sidebar hides all learning navigation; the shared `header` selector also unintentionally styles lesson/course content headers as top bars. A responsive navigation row, consistent SVG nav icons and scoped header styles are being implemented in branch `fix/mobile-navigation-and-layout`.
2. Verify the deployed frontend in a browser and run database-backed registration, login, lesson completion, listening-score and vocabulary schedule sync tests against Neon.
3. Add missing account protections before public launch: email verification, password reset, session revocation, rate limiting, consent and account deletion.
4. Arrange German educator review and learner pilots for A0–B2; add rights-cleared native-speaker audio when available.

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
- A0, A1, A2, B1 and B2 use distinct course IDs (de-DE-a0, de-DE-a1, de-DE-a2, de-DE-b1 and de-DE-b2), so completion, listening attempts and vocabulary schedules remain separate.
- JWT_SECRET is stored in Render and is never part of the frontend build. Tokens expire after 20 minutes by default (configurable up to 60 minutes).
- The static frontend reads NEXT_PUBLIC_API_URL at build time. The Pages workflow sets it to the Render API origin.
- Render CORS is restricted to the GitHub Pages origin https://mati-tech.github.io.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- The owner approved creation of the Lingura Neon project, hosted schema migration, Render API service, server-side secrets and frontend connection on 2027-01-01.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
