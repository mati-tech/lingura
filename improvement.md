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
- Progress: Frontend remains a static-export-compatible Next.js application. Learner account requests use NEXT_PUBLIC_API_URL at build time and bearer authentication; no secret is exposed to the browser.
- Remaining fix: Set the API origin at deployment build time, configure exact CORS origins, test static export and deployed API connectivity.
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
- Progress: Learner/progress/attempt schema, Argon2 password hashing, expiring signed access tokens and per-learner ownership checks are implemented. The frontend keeps the bearer token in browser localStorage and sends it only to the configured API origin. Attempts store aggregate counts, not submitted answer text.
- Remaining fix: Add email verification, password reset, refresh/session revocation, rate limiting, consent/retention/deletion workflows and production secret management before public launch. Assess XSS mitigations and consider an HttpOnly cookie/session architecture if hosting supports it.
- Status: In progress

## IMP-005 — Lesson player and progress
- Severity: Medium
- Where: apps/web/src/app/learn/german/a0/ and apps/web/src/lib/
- Risk: Listening, writing and durable learner progress need further work.
- Progress: All 12 drafted A0 lessons are playable. T-05c account UI and authenticated API progress synchronisation are merged; deployed end-to-end verification is still pending. T-06a browser speech playback is merged and available for dialogue and vocabulary. This uses device voices; T-06b adds line-by-line comprehension questions with answer feedback and replay. T-06c aggregate listening-score sync is merged. Signed-in learners save their lesson ID and score through the existing learner-attempt API when configured; no answer text is transmitted. Recorded native-speaker audio remains open. T-07a adds spaced vocabulary review. T-07b authenticated cross-device schedule sync is merged via PR #20, with per-word timestamp merging and a JSON migration. Deployment and hosted migration remain pending.
- Remaining fix: Validate completion sync end-to-end against a deployed API; add rights-cleared native-speaker recordings and writing activities; deploy the API and apply the reviewed vocabulary-schedule migration before verifying cross-device sync; complete educator review and learner pilot.
- Status: In progress
