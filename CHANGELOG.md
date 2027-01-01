# Changelog

## Unreleased
- T-01 platform foundation merged to main; API and frontend CI passed.
- T-02 German A0/pre-A1–C2 curriculum blueprint merged via PR #4: progression matrix, grammar inventory, vocabulary progression and assessment blueprint.
- T-03 A0/pre-A1 course draft merged via PR #5: 6 units, 12 lessons, English explanations, German dialogues, practice, answer keys and assessment/review pack. Educator review, audio and learner pilot remain outstanding.
- T-04a–T-04e interactive A0 course milestones merged via PRs #6–#10; all 12 drafted A0 lessons now have playable routes.
- T-05a learner-data persistence foundation merged via PR #11; CI run 53143982794 passed.
- T-05b learner authentication and progress API merged via PR #12; API pytest and frontend lint, typecheck, Vitest and static build passed in CI run 53146367125.
- T-05c learner account and progress sync merged via PR #13; API pytest, frontend lint, typecheck, Vitest and static production build passed in CI run 53148902591.
- T-06a browser-based German pronunciation playback merged via PR #14; API pytest, frontend lint, typecheck, Vitest and production build passed in CI run 53151992259.
- T-06b listening comprehension merged via PR #16; line-by-line listening practice, meaning choices, feedback, scoring and replay integrated into all 12 A0 lesson routes. API pytest, frontend lint, typecheck, Vitest and static production build passed in CI run 53156231414.
- T-06c listening-result account sync merged via PR #17; aggregate listening attempts save to the authenticated learner API without transmitting submitted answers. API pytest, frontend lint, typecheck, Vitest and static production build passed in CI run 53156677685.
- T-07a vocabulary review merged via PR #19; flashcards, Again/Hard/Good/Easy ratings and device-local spaced-repetition scheduling cover vocabulary from all 12 A0 lessons.
- T-07b vocabulary schedule account sync merged via PR #20; authenticated GET/PUT API, per-word timestamp merging, frontend cloud load/save and Alembic migration. API pytest, migration upgrade/downgrade, frontend lint, typecheck, Vitest and static production build passed in CI run 53158410504.
- T-09a production database provisioned and schema applied in Neon; Render API service deployed successfully, with Render health probes returning HTTP 200. Database-backed learner-flow smoke tests remain.
- T-09b GitHub Pages static-export workflow merged via PR #23. The first run fails before build because Pages has not been enabled for the repository; set Source to GitHub Actions in Settings → Pages.
- T-10 German A1 authored course merged via PR #24: six units, 12 lesson drafts, original dialogues, grammar explanations, exercises, reading/writing/mediation checks and assessment/review plan. Educator review and learner pilot remain.
- T-11 interactive A1 implementation merged via PR #25: 12 static lesson routes, dialogue listening comprehension, browser pronunciation, four structured exercises per lesson, separate A1 progress/attempts and vocabulary schedule. Frontend lint, typecheck, Vitest, static build and API pytest passed.
- T-12 German A2 authored course merged via PR #27: six units, 12 lesson drafts, original dialogues, grammar explanations, reading/writing/mediation tasks and integrated assessment/review plan. Educator review and learner pilot pending.
- T-13 interactive A2 implementation merged via PR #28: 12 static lesson routes, dialogue listening comprehension, browser pronunciation, four structured exercises per lesson, separate A2 progress/attempts and vocabulary schedule. Frontend lint, typecheck, Vitest, static build and API pytest passed.
