# Lingura

A language-learning platform for English-speaking learners. First course: Standard German (Germany), from internal A0/pre-A1 to CEFR C2.

## Stack
- Frontend: Next.js + TypeScript, statically exported for GitHub Pages.
- Backend: FastAPI, hosted on Render.
- Database: Neon PostgreSQL.
- Content: version-controlled curriculum, separate from application code.

## Curriculum
The German curriculum blueprint is in [curriculum/README.md](curriculum/README.md). The first authored A0/pre-A1 course draft is available at [content/de-DE/en/a0/README.md](content/de-DE/en/a0/README.md). It contains 6 units and 12 lessons plus an assessment/review pack. This content is not yet educator-reviewed or piloted.

## Interactive German A0 course
The A0 course overview is available at /learn/german/a0/course. It lists all 6 units and 12 drafted lessons. All 12 drafted lessons are playable: sounds and alphabet; greetings; introductions; countries and languages; numbers; dates and appointments; objects and articles; identifying objects; family and haben; food and polite requests; questions and negation; and a first conversation.

The reusable lesson player supports multiple-choice, text-entry, matching and sentence-order exercises, with immediate feedback and a completion score. German dialogue and vocabulary playback, listening-comprehension activities and spaced vocabulary review are included. Speech playback currently uses the learner's browser voice; it is not a native-speaker recording.

## Learner accounts
Learners can register and sign in. The API stores course completion, aggregate lesson/listening scores and vocabulary review schedules. Passwords are hashed; the frontend stores a short-lived bearer token in browser localStorage. Do not reuse passwords from other services. The Render API is deployed and its health endpoint has returned HTTP 200. The Pages publish and database-backed account smoke tests are still pending; treat cross-device sync as unverified until those tests pass.

## Production deployment
- Frontend target: https://mati-tech.github.io/lingura/
- API: https://lingura-api.onrender.com (deployed; health endpoint verified)
- Database: dedicated Neon project lingura, production branch.
- GitHub Pages build uses NEXT_PUBLIC_BASE_PATH=/lingura and NEXT_PUBLIC_API_URL=https://lingura-api.onrender.com. The Pages workflow is being added.
- The API's JWT_SECRET and database connection are stored as Render environment secrets; never commit them.

## Run locally
Web: cd apps/web && npm install && npm run dev

API: cd apps/api && pip install -r requirements.txt && uvicorn app.main:app --reload

See [AGENT.md](AGENT.md) for workflow, architecture, checks, and backlog. The current release is a platform foundation and first authored course draft—not a complete, validated A0–C2 lesson library.
