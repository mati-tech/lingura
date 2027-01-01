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
- Where: apps/web, apps/api, Pages/Render
- Risk: Pages cannot run server-side Next.js; API URL, CORS and deep links must be explicit.
- Fix: Static export, centralized public API URL, base-path tests and strict CORS origins.
- Status: Open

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
- Progress: Learner/progress/attempt schema is merged. T-05b adds Argon2 password hashing, expiring signed access tokens and per-learner ownership checks for progress and attempts. Attempts store aggregate counts, not submitted answer text. API tests cover duplicate accounts, bad credentials, missing tokens and cross-account progress access.
- Remaining fix: Add email verification, password reset, refresh/session revocation, rate limiting, consent/retention/deletion workflows and production secret management before public launch. Configure HTTPS and JWT_SECRET in the hosting environment.
- Status: In progress

## IMP-005 — Lesson player is still a prototype
- Severity: Medium
- Where: apps/web/src/app/learn/german/a0/ and apps/web/src/lib/
- Risk: Listening, writing and persistent learner progress are not yet implemented.
- Progress: All 12 drafted A0 lessons are playable through the shared static lesson route and reusable exercise player. Activities include multiple-choice, text-entry, matching and sentence-order.
- Remaining fix: Add genuine listening and writing activities; connect the authenticated progress API to the learner interface; complete educator review and learner pilot.
- Status: In progress
