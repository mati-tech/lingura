# improvement.md

Open findings only; remove each when resolved.

## IMP-001 — Curriculum completeness and expert validation
- Severity: High
- Where: curriculum/german/ and content/de-DE/en/
- Risk: A0–C2 navigation and a broad matrix can be mistaken for a complete or officially validated course.
- Progress: Initial A0–C2 outcomes, grammar inventory, vocabulary progression and assessment blueprint exist. A first A0 draft has 6 units and 12 lessons; all 12 have playable routes.
- Remaining fix: German educator review; validate A0 naturalness and answer keys; add native-speaker audio with rights metadata; pilot with beginners; author A1–C2; record completion evidence for each level.
- Status: In progress

## IMP-002 — Static frontend/API boundary
- Severity: High
- Where: apps/web, apps/api, GitHub Pages/Render
- Risk: Pages cannot run server-side Next.js; API URL, CORS and deep links must be explicit.
- Progress: Frontend remains a static-export-compatible Next.js application. A dedicated Render API service now exists at https://lingura-api.onrender.com, and CORS is configured for the GitHub Pages origin. A Pages workflow is being added to build with NEXT_PUBLIC_BASE_PATH=/lingura and NEXT_PUBLIC_API_URL set to the API origin.
- Remaining fix: Complete a successful Render deployment and health check; merge/run the Pages workflow; verify static routes and browser-to-API requests on the live site.
- Status: In progress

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
- Where: apps/web/src/app/learn/german/a0/ and apps/web/src/lib/
- Risk: Listening, writing and durable learner progress need further work.
- Progress: All 12 drafted A0 lessons are playable. T-05c account UI and authenticated API progress synchronisation are merged. T-06a browser speech playback is available for dialogue and vocabulary. T-06b adds line-by-line comprehension questions with answer feedback and replay. T-06c aggregate listening-score sync saves lesson attempts without transmitting submitted answers. T-07a adds spaced vocabulary review. T-07b adds authenticated cross-device schedule sync and a JSON migration. The dedicated Neon schema is applied at revision 20270101_0002; live API and frontend integration tests remain pending. Listening uses device-generated speech, not native-speaker recordings.
- Remaining fix: Validate completion and vocabulary sync end-to-end against the deployed API; add rights-cleared native-speaker recordings and writing activities; complete educator review and learner pilot.
- Status: In progress
