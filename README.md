# Lingura

A language-learning platform for English-speaking learners. First course: Standard German (Germany), from internal A0/pre-A1 to CEFR C2.

## Stack
- Frontend: Next.js + TypeScript, statically exported for GitHub Pages.
- Backend: FastAPI, intended for Render.
- Database: Neon PostgreSQL (not connected yet).
- Content: version-controlled curriculum, separate from application code.

## Curriculum
The German curriculum blueprint is in [curriculum/README.md](curriculum/README.md). The first authored A0/pre-A1 course draft is available at [content/de-DE/en/a0/README.md](content/de-DE/en/a0/README.md). It contains 6 units and 12 lessons plus an assessment/review pack. This content is not yet educator-reviewed or piloted.

## Interactive lesson prototype
The A0 course overview is available at `/learn/german/a0/course`. It lists all 6 units and 12 drafted lessons. All 12 drafted lessons are now playable: sounds and alphabet; greetings; introductions; countries and languages; numbers; dates and appointments; objects and articles; identifying objects; family and haben; food and polite requests; questions and negation; and a first conversation. The reusable player supports multiple-choice, text-entry, matching and sentence-order exercises, with immediate feedback and a completion score. The course is still an A0 draft and needs educator review and learner testing.

The new lesson routes are generated as static pages for GitHub Pages. Learner progress is still session-only and is not saved to an account or database. Listening audio, writing feedback, recording and native-speaker pronunciation are not implemented; text examples are not presented as audio.

## Run locally
Web: `cd apps/web && npm install && npm run dev`

API: `cd apps/api && pip install -r requirements.txt && uvicorn app.main:app --reload`

See [AGENT.md](AGENT.md) for workflow, architecture, checks, and backlog. The current release is a platform foundation, curriculum specification and first authored course draft—not a complete, validated A0–C2 lesson library.
