# improvement.md

Open findings only; remove each when resolved.

## IMP-001 — Curriculum completeness and expert validation
- Severity: High
- Where: curriculum/german/ and content/de-DE/en/
- Risk: A0–C2 navigation and a broad matrix can be mistaken for a complete or officially validated course.
- Progress: Initial A0–C2 outcomes, grammar inventory, vocabulary progression and assessment blueprint exist. A0 has 6 units/12 authored lessons and playable routes. A1 has a merged 6-unit/12-lesson authored draft, reading/writing/mediation checks and assessment plan. A2 now has a first 6-unit/12-lesson authored draft with an integrated assessment and review plan. B1 now has a 6-unit/12-lesson interactive draft with original dialogues, vocabulary, explanations, listening practice and four exercises per lesson. B2 now has a 6-unit/12-lesson interactive draft with advanced argumentation, reported speech, collocations, nuanced connectors, listening and four exercises per lesson.
- Remaining fix: German educator review; validate grammar, naturalness and answer keys; add native-speaker audio with rights metadata; pilot with beginners; author C1–C2; record review evidence for each level. B2 educator review and learner pilot remain required. B1 educator review and learner pilot are also required.
- Status: In progress

## IMP-002 — Static frontend/API boundary
- Severity: High
- Where: apps/web, apps/api, GitHub Pages/Render
- Risk: Pages cannot run server-side Next.js; API URL, CORS and deep links must be explicit.
- Progress: Frontend remains static-export-compatible. GitHub Actions workflow run 53160431862 completed both build and deploy successfully. Published target: https://mati-tech.github.io/lingura/. Render API is live and its health endpoint has returned HTTP 200. Build uses NEXT_PUBLIC_BASE_PATH=/lingura and NEXT_PUBLIC_API_URL=https://lingura-api.onrender.com.
- Remaining fix: Verify page rendering and deep links in a real browser; test browser-to-API CORS, registration/login, lesson completion, listening attempts and vocabulary schedule sync against Neon.
- Status: In progress — deployment succeeded; end-to-end verification pending

## IMP-003 — Rights for course media
- Severity: High
- Where: content and future storage
- Risk: Unlicensed audio, images, articles or textbook content.
- Fix: Prefer original assets; track source, creator, licence, attribution and review status.
- Status: Open

## IMP-004 — Learner privacy and data lifecycle
- Severity: High
- Where: apps/api/app/models.py and apps/api/app/learners.py
- Risk: Accounts, progress and recordings need access controls, retention, deletion and secure authentication.
- Progress: Learner/progress/attempt schema, Argon2 password hashing, expiring signed access tokens and per-learner ownership checks are implemented. The frontend keeps the bearer token in browser localStorage and sends it only to the configured API origin. Attempts store aggregate counts, not submitted answer text. A dedicated Neon database is provisioned; production JWT_SECRET is stored only in Render.
- Remaining fix: Add email verification, password reset, refresh/session revocation, rate limiting, consent/retention/deletion workflows before public launch. Assess XSS mitigations and consider an HttpOnly cookie/session architecture if hosting supports it.
- Status: In progress

## IMP-005 — Lesson player and progress
- Severity: Medium
- Where: apps/web/src/app/learn/german/
- Risk: Listening, writing and durable learner progress need further work.
- Progress: All 12 A0 lessons and all 12 A1 lessons now have static interactive routes. T-13 adds 12 A2 static interactive routes, listening, four exercises per lesson and a separate A2 progress/vocabulary schedule. Merged via PR #28 after frontend lint, typecheck, Vitest, static build and API pytest passed. A1 reuses the tested lesson player, browser speech, listening comprehension and spaced-review component. A1 and A2 completion, listening attempts and vocabulary schedules use distinct course IDs and local schedule keys from lower levels. T-11 merged via PR #25 after lint, typecheck, Vitest, static build and API pytest passed. T-13 is merged via PR #28 and its CI passed. T-15 adds 12 B1 interactive lesson routes, listening, four exercises per lesson, separate B1 progress and vocabulary review; merged via PR #33 after lint, typecheck, Vitest, static build and API tests passed. Educator review remains pending. T-16 adds 12 B2 interactive routes with B2-specific progress and vocabulary review; merged via PR #35 after lint, typecheck, Vitest, static build and API tests passed. Educator review remains pending. Listening uses device-generated speech, not native-speaker recordings.
- Remaining fix: Validate deployed account/progress flows after Pages is enabled; add rights-cleared native-speaker audio and interactive writing feedback; complete educator review and learner pilot for A0–B2; author and integrate C1–C2.
- Status: In progress


## IMP-006 — Mobile navigation and responsive page headers
- Severity: Medium
- Where: apps/web/src/app/page.tsx and apps/web/src/app/globals.css
- Risk: The mobile breakpoint hides all sidebar navigation links, leaving the brand only; users cannot quickly move between the learning path, course levels and skills. A broad global `header` selector also applies top-bar layout rules to course and lesson content headers, creating inconsistent spacing and alignment. Text glyph navigation icons can render inconsistently across mobile fonts.
- Progress: T-14 replaces the navigation glyphs with consistent inline SVG icons, keeps primary navigation reachable in a horizontally scrollable sticky mobile bar, scopes top-bar styles to the landing-page header, and tightens mobile account/course navigation and small-screen spacing.
- Remaining fix: Run CI and inspect the deployed pages on narrow mobile widths; adjust if any overflow or touch-target issues remain.
- Status: In progress
