# Lingura

A language-learning platform for English-speaking learners. First course: Standard German (Germany), from internal A0/pre-A1 to CEFR C2.

## Stack
- Frontend: Next.js + TypeScript, statically exported for GitHub Pages.
- Backend: FastAPI, intended for Render.
- Database: Neon PostgreSQL (not connected yet).
- Content: version-controlled curriculum, separate from application code.

## Curriculum
The current German curriculum is a **blueprint**, not a completed lesson library:
- [Curriculum overview](curriculum/README.md)
- [A0–C2 level and skill matrix](curriculum/german/level-matrix.md)
- [German grammar inventory](curriculum/german/grammar-inventory.md)
- [Vocabulary progression map](curriculum/german/vocabulary-map.md)
- [Assessment blueprint](curriculum/german/assessment-blueprint.md)

## Run locally
Web: `cd apps/web && npm install && npm run dev`

API: `cd apps/api && pip install -r requirements.txt && uvicorn app.main:app --reload`

See [AGENT.md](AGENT.md) for workflow, architecture, checks, and backlog. The current release is a foundation plus curriculum specification, not a claim that the full A0–C2 lesson library is already written.
