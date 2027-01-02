# Lingura

A language-learning platform for English-speaking learners. First course: Standard German (Germany), from internal A0/pre-A1 to CEFR C2.

## Stack
- Frontend: Next.js + TypeScript, statically exported for GitHub Pages.
- Backend: FastAPI, hosted on Render.
- Database: Neon PostgreSQL.
- Content: version-controlled curriculum, separate from application code.

## Curriculum
The German curriculum blueprint is in [curriculum/README.md](curriculum/README.md). The A0/pre-A1 draft is in [content/de-DE/en/a0/README.md](content/de-DE/en/a0/README.md). The A1 course draft is in [content/de-DE/en/a1/README.md](content/de-DE/en/a1/README.md), with 6 units, 12 lesson drafts and an assessment/review plan. The A2 draft is in [content/de-DE/en/a2/README.md](content/de-DE/en/a2/README.md), with 6 units, 12 lesson drafts and an assessment/review plan. A0–A2 content still requires educator review and learner pilots.

## Interactive German courses
- A0 course: /learn/german/a0/course — 12 playable lessons, listening practice, browser-based pronunciation and spaced vocabulary review.
- A1 course: /learn/german/a1/course — 12 interactive lesson routes, listening comprehension, four exercises per lesson, A1-specific progress and vocabulary review.
- A2 course: /learn/german/a2/course — 12 interactive lesson routes, listening comprehension, four exercises per lesson, A2-specific progress and vocabulary review.
- All three levels reuse the same exercise player. Supported activities include multiple choice, text entry, matching and sentence ordering. Browser speech uses the learner's installed German voice, not native-speaker recordings.

## Learner accounts
Learners can register and sign in. The API stores course completion, aggregate lesson/listening scores and vocabulary review schedules. A0, A1 and A2 use separate course IDs and schedules. Passwords are hashed; the frontend stores a short-lived bearer token in browser localStorage. Do not reuse passwords from other services. The Render API is deployed and its health endpoint has returned HTTP 200. GitHub Pages build and deployment succeeded; browser rendering and database-backed account smoke tests remain pending.

## Responsive experience
The landing page, course overviews and lesson player include responsive layouts. The mobile navigation stays available in a compact, horizontally scrollable top bar, and account/course controls adapt to narrow screens. Mobile browser QA is ongoing.

## Production deployment
- Frontend: https://mati-tech.github.io/lingura/ (GitHub Actions build and deployment succeeded; browser-level verification pending)
- API: https://lingura-api.onrender.com (deployed; health endpoint verified)
- Database: dedicated Neon project lingura, production branch.
- GitHub Pages build uses NEXT_PUBLIC_BASE_PATH=/lingura and NEXT_PUBLIC_API_URL=https://lingura-api.onrender.com.
- The Pages workflow is .github/workflows/pages.yml. Repository Pages source is now GitHub Actions; workflow run 53160431862 completed successfully.
- API JWT_SECRET and database connection are stored as Render environment secrets; never commit them.

## Run locally
Web: cd apps/web && npm install && npm run dev

API: cd apps/api && pip install -r requirements.txt && uvicorn app.main:app --reload

See [AGENT.md](AGENT.md) for workflow, architecture, checks and backlog. The current release is a platform foundation and initial course drafts—not a complete, validated A0–C2 lesson library.
