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
| A0 course overview | 🟡 | apps/web/src/app/learn/german/a0/course/ |
| First interactive A0 lesson | 🟡 | apps/web/src/app/learn/german/a0/ |
| Exercise engine | 🟡 | apps/web/src/lib/exercise-engine.ts |
| Neon persistence/migrations | ❌ | planned |
| Render / Pages deployment | ❌ | planned; owner approval required |
| CI | 🟡 | .github/workflows/ci.yml |

## 3. Architecture
- Frontend: Next.js + React + TypeScript, statically exported to `apps/web/out` for GitHub Pages.
- Backend: FastAPI/Python, Dockerized for Render.
- Database: Neon PostgreSQL; SQLAlchemy 2 + Alembic when persistence is implemented.
- Tests: Vitest and pytest; CI via GitHub Actions.
- GitHub Pages cannot host a Next.js server runtime: keep the frontend fully static. Never put secrets in browser code.
- App traffic should use Neon's pooled URL; migrations use its direct/unpooled URL.
- Course content is version-controlled and language-neutral in structure. Initial instruction locale is English (`en`); target locale is Standard German (`de-DE`).
- A0 is our internal absolute-beginner bridge, not an official CEFR level.
- Rejected: Next.js server deployment (incompatible with Pages), Supabase (owner selected Neon), and a single full-stack host (conflicts with Pages/Render split).

## 4. Setup and commands
Web: `cd apps/web && npm install && npm run dev`; checks: `npm run lint && npm run typecheck && npm test && npm run build`.
For project Pages build set `NEXT_PUBLIC_BASE_PATH=/lingura`.
API: `cd apps/api && pip install -r requirements.txt && uvicorn app.main:app --reload`; tests: `pytest`.
Docker: `cd apps/api && docker build -t lingura-api .`.
Health endpoint: `GET /api/v1/health`.

## 5. Conventions
- One meaningful task per branch and PR; commit coherent milestones, never individual lines.
- Branches: `feat/T-XX-slug`, `fix/T-XX-slug`, `docs/T-XX-slug`.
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
Definition of done: lint ✅ typecheck ✅ tests ✅ build ✅ CI green ✅ docs updated ✅ PR references task.
A curriculum blueprint is not authored lesson content. A level is not complete until lessons, answer keys, media metadata, assessments and editorial review pass their own gates.

## 8. Backlog
| ID | Status | Description | Acceptance |
|---|---|---|---|
| T-01 | Complete · merged 2027-01-01 | Bootstrap docs, CI, static web shell, API health and German level map. | Foundation CI passed; merged to main. |
| T-02 | Complete · merged 2027-01-01 | German A0–C2 curriculum matrix, skill coverage, grammar inventory, vocabulary themes and assessment blueprint. | Initial blueprint merged; expert validation and detailed unit sequencing remain. |
| T-03 | Draft authored · merged 2027-01-01 | Author A0/pre-A1 German course. | 6 units/12 lessons and assessment pack merged; educator review, audio assets and beginner pilot remain. |
| T-04 | In progress | Reusable lesson player and exercise engine. | A0 course overview, lesson player and multiple-choice, text-entry, matching and sentence-order tasks; listening, writing, all-lesson coverage and progress persistence remain. |
| T-05 | Planned | Accounts, learner profiles, Neon schema and migrations. | Auth/progress tested; local migration verified; hosted migration only with approval. |
| T-06 | Planned | Audio, pronunciation, listening and speaking. | Rights metadata, playback, recording permissions and fallbacks tested. |
| T-07 | Planned | Reviewed A1–C2 course content releases. | Every level passes the same content and editorial QA gates. |
| T-08 | Planned | Admin content management, analytics and multi-language onboarding. | Versioned course content manageable; second language needs no platform rewrite. |
| T-09 | Planned | GitHub Pages and Render production deployment. | Static app/API/CORS/health verified; owner approves settings and deployment. |

## 9. Curriculum guardrails
Scope is A0/pre-A1 through C2, not C1. CEFR describes communicative competence; do not invent official vocabulary-count requirements. Separate general CEFR preparation from protected Goethe/telc exam content and do not imply endorsement. The current matrix is a project blueprint and requires expert review; it is not an official CEFR mapping or a completed course. The A0 content is an authored draft, not reviewed or piloted courseware.
