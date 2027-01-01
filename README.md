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
The first playable lesson is available at `/learn/german/a0` in the web app. It demonstrates lesson explanations, dialogue, vocabulary and a small multiple-choice, text-entry, matching and sentence-order exercise flow with immediate feedback. It is a prototype: it does not yet save progress or provide a full activity catalogue.

## Run locally
Web: `cd apps/web && npm install && npm run dev`

API: `cd apps/api && pip install -r requirements.txt && uvicorn app.main:app --reload`

See [AGENT.md](AGENT.md) for workflow, architecture, checks, and backlog. The current release is a platform foundation, curriculum specification and first authored course draft—not a complete, validated A0–C2 lesson library.
