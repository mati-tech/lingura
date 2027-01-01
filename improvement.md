# improvement.md

Open findings only; remove each when resolved.

## IMP-001 — Curriculum completeness and expert validation
- Severity: High
- Where: curriculum/german/ and content/de-DE/en/
- Risk: A0–C2 navigation and a broad matrix can be mistaken for a complete or officially validated course.
- Progress: Initial level outcomes, cross-skill coverage, grammar inventory, vocabulary progression and assessment framework exist. A first A0 course draft now contains 6 units and 12 lessons with exercises and answer keys.
- Remaining fix: German educator review; detailed vocabulary/lexical progression; A0 lesson naturalness and answer-key validation; native-speaker audio and rights metadata; learner pilot; A1–C2 lesson authoring; explicit completion evidence for each level.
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

## IMP-004 — Learner privacy not designed
- Severity: Medium
- Where: future API and Neon schema
- Risk: Accounts, progress and recordings need access controls, minimization, retention and deletion.
- Fix: Privacy-aware data model and authorization before collecting personal data.
- Status: Open
