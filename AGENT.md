# AGENT.md

## 1. Mission
Build Lingura, a multilingual learning platform taught through English. Launch with a comprehensive Standard German (Germany) course from internal A0/pre-A1 through CEFR C2. Every level must cover grammar, vocabulary, pronunciation, listening, speaking, reading, writing, interaction, mediation, pragmatics, culture, revision and assessment. Never mark a level complete while required coverage is missing or unreviewed.

## 2. Current state
| Area | Status | Key files |
|---|---|---|
| Coordination/docs | 🟡 | AGENT.md, improvement.md, PROJECT_STATUS.md |
| Static web foundation | ✅ | apps/web |
| FastAPI foundation | ✅ | apps/api |
| German curriculum blueprint | ✅ | curriculum/german/ |
| German A0 authored draft | 🟡 | content/de-DE/en/a0/; educator review pending |
| German A1 authored draft | 🟡 | content/de-DE/en/a1/; educator review pending |
| German A2 authored draft | 🟡 | content/de-DE/en/a2/; educator review pending |
| German B1 authored draft | 🟡 | content/de-DE/en/b1/; educator review pending |
| German B2 authored draft | 🟡 | content/de-DE/en/b2/; educator review pending |
| Interactive A0 lessons | ✅ | all twelve drafted lessons have playable routes |
| Interactive A1 lessons | ✅ | 12 interactive routes, listening, exercises and A1-specific review/progress sync; PR #25 |
| Interactive A2 lessons | ✅ | 12 routes, listening, exercises and A2-specific progress/review sync; PR #28 |
| Interactive B1 lessons | ✅ | 12 routes, listening, four exercises per lesson and B1-specific progress/review sync; merged via PR #33 |
| Interactive B2 lessons | 🟡 | 12 routes, listening, four exercises per lesson and B2-specific progress/review sync; T-16 branch pending CI/merge |
| Learner data and migrations | ✅ | apps/api/app/models.py; apps/api/migrations/ |
| Learner auth and progress API | ✅ | apps/api/app/learners.py |
| Learner account and progress sync UI | ✅ | apps/web/src/components/LearnerAccount.tsx |
| Listening and vocabulary review | ✅ | ListeningPractice.tsx; VocabularyReview.tsx |
| Neon production database | ✅ | project lingura; production branch; schema at revision 20270101_0002 |
| Render API service | 🟢 | https://lingura-api.onrender.com; deploy is live and Render health probes return 200 |
| GitHub Pages deployment | 🟢 | .github/workflows/pages.yml; workflow 53160431862 built and deployed successfully; browser-level checks pending |
| CI | 🟢 | T-13 frontend lint/typecheck/Vitest/static build and API pytest passed |

## 3. Architecture
- Frontend: Next.js + React + TypeScript, statically exported to apps/web/out for GitHub Pages at https://lingura.azizlabs.tech/ (custom-domain root; NEXT_PUBLIC_BASE_PATH is empty).
- Backend: FastAPI/Python on Render, service name lingura-api in Frankfurt.
- Database: Neon PostgreSQL, project lingura in aws-eu-central-1, production branch, SQLAlchemy 2 + Alembic. Render currently receives a direct PostgreSQL connection for runtime and migrations; keep DATABASE_URL_UNPOOLED available for Alembic.
- Authentication: Argon2 password hashes via pwdlib and short-lived HS256 access tokens via PyJWT. JWT_SECRET is stored only as a Render secret and must be at least 32 characters; there is no insecure default.
- Frontend session: bearer token in browser localStorage; API base URL supplied at build time with NEXT_PUBLIC_API_URL. Never put secrets in frontend environment variables.
- CORS: Render FRONTEND_ORIGINS is restricted to https://mati-tech.github.io.
- Tests: Vitest and pytest; CI via GitHub Actions.
- GitHub Pages cannot host a Next.js server runtime: keep the frontend fully static. Never put secrets in browser code.
- Course content is version-controlled and language-neutral in structure. Initial instruction locale is English (en); target locale is Standard German (de-DE).
- A0 is our internal absolute-beginner bridge, not an official CEFR level.

## 4. Setup and commands
Web: cd apps/web && npm install && npm run dev; checks: npm run lint && npm run typecheck && npm test && npm run build.
For the custom-domain Pages build set NEXT_PUBLIC_BASE_PATH to an empty string and NEXT_PUBLIC_API_URL=https://lingura-api.onrender.com.
API: cd apps/api && pip install -r requirements.txt && uvicorn app.main:app --reload; tests: pytest.
Set JWT_SECRET in the API environment to a random secret of at least 32 characters. Production secret is stored in Render; never commit or print it. Set JWT_ACCESS_TOKEN_MINUTES only when a different access-token lifetime is required (default 20 minutes; maximum 60).
Migrations: from apps/api, alembic upgrade head. Hosted migration was approved and applied to the Lingura Neon production branch; future hosted schema changes still require explicit owner approval.
Health endpoint: GET /api/v1/health.

## 5. Conventions
- One meaningful task per branch and PR; commit coherent milestones, never individual lines.
- Branches: feat/T-XX-slug, fix/T-XX-slug, docs/T-XX-slug.
- Conventional Commits: feat/fix/docs/refactor/test/chore.
- Inspect main and open PRs before each task. Preserve concurrent work.
- Update existing Markdown docs in place; no append-only activity logs.
- Accessible, responsive, keyboard-friendly UI; English explanations for beginners.
- Curriculum content must identify objective, level, skill, prerequisites, examples, practice, feedback and review status.
- Keep original content and asset provenance; do not copy protected textbook or examination materials.

## 6. Hard rules
Never commit secrets. Never fabricate tests/deployments. No hosted migrations, infrastructure changes, production deployment, secrets/DNS changes, paid APIs, schedulers, destructive data actions, or force-pushes without explicit owner approval. Keep unconfigured integrations inert. Use original or properly licensed learning materials and record attribution/licence.

## 7. Workflow / definition of done
Read AGENT.md, improvement.md and PROJECT_STATUS.md; inspect open PRs and latest main; claim one task; implement on its branch; run lint, typecheck, tests and build; update docs; open PR with task ID and evidence. Do not merge without owner approval unless explicitly delegated.
Definition of done: lint, typecheck, tests, build, CI green, docs updated and PR references task.
A curriculum blueprint is not authored lesson content. A level is not complete until lessons, answer keys, media metadata, assessments and editorial review pass their own gates.

## 8. Backlog
| ID | Status | Description | Acceptance |
|---|---|---|---|
| T-01 | Complete | Platform foundation. | Foundation CI passed; merged to main. |
| T-02 | Complete | German A0–C2 curriculum blueprint. | Initial blueprint merged; expert validation and detailed unit sequencing remain. |
| T-03 | Draft authored | A0/pre-A1 German course. | 6 units/12 lessons and assessment pack merged; educator review, audio assets and beginner pilot remain. |
| T-04 | Complete | Reusable player and playable routes for all 12 A0 lessons. | All twelve draft lessons have playable routes. |
| T-05a | Complete · PR #11 | Learner data foundation. | SQLAlchemy models, constraints, migration and SQLite tests pass. |
| T-05b | Complete · PR #12 | Registration, login and authenticated learner-progress API. | Argon2, short-lived JWT, per-learner authorization and API tests passed. |
| T-05c | Complete · PR #13 | Frontend account and progress sync. | Registration/login, account state, progress display and lesson completion sync pass CI. |
| T-06a | Complete · PR #14 | Browser-based German pronunciation playback. | Dialogue and vocabulary playback works with available de-DE system voices; unsupported browsers get a clear fallback. |
| T-06b | Complete · PR #16 | Interactive A0 listening comprehension. | All twelve A0 lesson routes offer line-by-line German audio, English meaning choices, feedback, score and replay; CI passed. |
| T-06c | Complete · PR #17 | Save listening results to learner accounts. | Authenticated aggregate attempts are saved; no answers are uploaded. |
| T-07a | Complete · PR #19 | A0 vocabulary review and spaced repetition. | Unique vocabulary from all 12 lessons can be reviewed, rated and scheduled locally; CI passed. |
| T-07b | Complete · PR #20 | Synchronise vocabulary schedules with learner accounts. | Authenticated GET/PUT schedule API merges per-word updates by timestamp; migration, API tests and frontend CI passed. |
| T-08 | Planned | Admin content management, analytics and multi-language onboarding. | Versioned course content manageable; second language needs no platform rewrite. |
| T-14 | In progress | Responsive mobile navigation and layout polish. | Keep primary navigation accessible on small screens; prevent header/content style leakage; align account and course controls without horizontal overflow; run web CI. |
| T-09 | In progress | Production deployment and end-to-end account sync. | Pages build and deploy succeed (workflow 53160431862); verify browser rendering, API CORS, registration/login, progress and vocabulary sync. |
| T-10 | Draft authored · PR #24 | German A1 course. | 6 units/12 lessons and assessment plan; educator review, audio and learner pilot pending. |
| T-11 | Complete · PR #25 | Integrate A1 draft into interactive player. | 12 routes, listening, four exercises per lesson, separate A1 progress/attempts and vocabulary schedule; CI passed. |
| T-13 | Complete · PR #28 | Integrate A2 draft into interactive player. | 12 routes, listening, four exercises per lesson, separate A2 progress/attempts and vocabulary schedule; CI passed. |
| T-15 | Complete · PR #33 | Author and integrate the German B1 course. | 6 units/12 lessons, original dialogues, English explanations, vocabulary, four checked exercises per lesson, listening, separate B1 progress and vocabulary review; educator review and learner pilot remain. |\n| T-16 | In progress | Author and integrate the German B2 course. | 6 units/12 lessons, original dialogues, advanced language focus, vocabulary, four checked exercises per lesson, listening, separate B2 progress and vocabulary review; educator review and learner pilot remain. |
| T-12 | Complete · PR #27 | Author German A2 course. | 6 units/12 lessons, original dialogues, grammar, reading/writing/mediation and assessment plan; educator review pending. |

## 9. Curriculum guardrails
The current matrix is a project blueprint and requires expert review; it is not an official CEFR mapping or a completed course. A0, A1, A2, B1 and B2 are authored drafts, not reviewed or piloted courseware.
