# improvement.md

Open findings only; remove each when resolved.

## IMP-001 — Curriculum completeness audit
- Severity: High
- Where: German course content
- Risk: A0–C2 navigation could imply completeness while skills, grammar or assessments are missing.
- Fix: T-02 coverage matrix and editorial QA gate before publishing a level.
- Status: Open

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

## IMP-004 — Learner privacy not designed
- Severity: Medium
- Where: future API and Neon schema
- Risk: Accounts, progress and recordings need access controls, minimization, retention and deletion.
- Fix: Privacy-aware data model and authorization before collecting personal data.
- Status: Open
