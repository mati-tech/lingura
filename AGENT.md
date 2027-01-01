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
| Interactive A0 lessons | ✅ | all twelve drafted lessons have playable routes |
| Learner data and migration | ✅ | apps/api/app/models.py; apps/api/migrations/ |
| Learner auth and progress API | ✅ | apps/api/app/learners.py; T-05b merged |
| Learner account and progress sync UI | ✅ | apps/web/src/components/LearnerAccount.tsx; T-05c merged via PR #13 |
| Lesson completion sync | ✅ | authenticated A0 progress and attempt sync; end-to-end hosting test pending |
| Browser speech playback | ✅ | apps/web/src/components/SpeakButton.tsx; T-06a merged via PR #14 |
| Listening comprehension | ✅ | apps/web/src/components/ListeningPractice.tsx; T-06b and T-06c merged via PRs #16–#17 |
| Vocabulary review | ✅ | apps/web/src/components/VocabularyReview.tsx; T-07a and T-07b merged via PRs #19–#20 |
| Neon hosted database | ❌ | not connected; owner approval required |
| Render / Pages deployment | ❌ | planned; owner approval required |
| CI | 🟡 | .github/workflows/ci.yml |

## 3. Architecture
- Frontend: Next.js + React + TypeScript, statically exported to apps/web/out for GitHub Pages.
- Backend: FastAPI/Python, Dockerized for Render.
- Database: Neon PostgreSQL; SQLAlchemy 2 + Alembic. Application requests use pooled DATABASE_URL; migrations use direct DATABASE_URL_UNPOOLED where configured.
- Authentication: Argon2 password hashes via pwdlib and short-lived HS256 access tokens via PyJWT. JWT_SECRET must be configured as a secret with at least 32 characters; there is no insecure default.
- Frontend session: bearer token in browser localStorage; API base URL supplied at build time with NEXT_PUBLIC_API_URL. Never put secrets in frontend environment variables.
- Tests: Vitest and pytest; CI via GitHub Actions.
- GitHub Pages cannot host a Next.js server runtime: keep the frontend fully static. Never put secrets in browser code.
- Course content is version-controlled and language-neutral in structure. Initial instruction locale is English (en); target locale is Standard German (de-DE).
- A0 is our internal absolute-beginner bridge, not an official CEFR level.

## 4. Setup and commands
Web: cd apps/web && npm install && npm run dev; checks: npm run lint && npm run typecheck && npm test && npm run build.
For project Pages build set NEXT_PUBLIC_BASE_PATH=/lingura and NEXT_PUBLIC_API_URL to the deployed HTTPS API origin.
API: cd apps/api && pip install -r requirements.txt && uvicorn app.main:app --reload; tests: pytest.
Set JWT_SECRET in the API environment to a random secret of at least 32 characters before using registration/login. Set JWT_ACCESS_TOKEN_MINUTES only when a different access-token lifetime is required (default 20 minutes; maximum 60).
Migrations: from apps/api, alembic upgrade head (local/test DB only unless hosted migration is explicitly approved).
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
| T-04 | Complete | Reusable player and playable routes for all 12 A0 lessons. | Listening, writing and persistent progress remain follow-ups. |
| T-05a | Complete · PR #11 | Learner data foundation. | SQLAlchemy models, constraints, migration and SQLite tests pass. |
| T-05b | Complete · PR #12 | Registration, login and authenticated learner-progress API. | Argon2, short-lived JWT, per-learner authorization and API tests passed. |
| T-05c | Complete · PR #13 | Frontend account and progress sync. | Registration/login, account state, progress display and lesson completion sync pass CI. |
| T-06a | Complete · PR #14 | Browser-based German pronunciation playback. | Dialogue and vocabulary playback works with available de-DE system voices; unsupported browsers get a clear fallback. |
| T-06 | In progress | Audio, pronunciation, listening and speaking. | T-06a playback, T-06b listening practice and T-06c account sync complete; native recordings and speaking assessment remain. |
| T-06b | Complete · PR #16 | Interactive A0 listening comprehension. | All twelve A0 lesson routes offer line-by-line German audio, English meaning choices, feedback, score and replay; CI passed. |
| T-06c | Complete · PR #17 | Save listening results to learner accounts. | Authenticated aggregate attempts are saved through the existing learner-progress API; guests receive a sign-in prompt and no answers are uploaded. |
| T-07 | In progress | A0 review loop and reviewed A1–C2 course content releases. | T-07a vocabulary review and T-07b account sync merged; hosted database migration and expert-reviewed A1–C2 content remain future work. |
| T-07a | Complete · PR #19 | A0 vocabulary review and spaced repetition. | Unique vocabulary from all 12 lessons can be reviewed, rated and scheduled locally; CI passed. |
| T-07b | Complete · PR #20 | Synchronise vocabulary schedules with learner accounts. | Authenticated GET/PUT schedule API merges per-word updates by timestamp; migration, API tests and frontend CI passed. Hosted migration remains pending. |
| T-08 | Planned | Admin content management, analytics and multi-language onboarding. | Versioned course content manageable; second language needs no platform rewrite. |
| T-09 | Planned | GitHub Pages and Render production deployment. | Static app/API/CORS/health verified; owner approves settings and deployment. |

## 9. Curriculum guardrails
The current matrix is a project blueprint and requires expert review; it is not an official CEFR mapping or a completed course. The A0 content is an authored draft, not reviewed or piloted courseware.
