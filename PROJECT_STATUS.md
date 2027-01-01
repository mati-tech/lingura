# Project Status

**Overall:** Foundation and curriculum blueprint merged; A0 course draft and interactive lesson prototype in progress  
**Product:** Lingura — language learning through English  
**First course:** Standard German (Germany), A0/pre-A1 through C2

## Merged to main
- **T-01 — Platform foundation:** static Next.js web shell, FastAPI starter, Docker packaging, CI and A0–C2 navigation map. Foundation CI run 53134328766 passed API pytest and frontend install, lint, typecheck, Vitest and static production build. Merged via PR #1.
- **T-02 — Curriculum blueprint:** A0/pre-A1–C2 progression matrix, all-skill coverage, grammar inventory, vocabulary progression map and assessment blueprint. Merged via PR #4.
- **T-03 — A0 course draft:** 6 units and 12 lessons, English explanations, German examples/dialogues, pronunciation notes, controlled practice, answer keys, end task, formative checks and review plan. Merged via PR #5. Educator review, audio assets and learner pilot remain outstanding.

## In progress
- **T-04 — Interactive lesson player:** first A0 lesson route, reusable lesson types, multiple-choice and text-entry exercise evaluation, immediate feedback and unit tests are implemented on the T-04 branch. PR and CI validation are pending.

## Not implemented yet
- Complete interactive lesson coverage for all 12 A0 lessons.
- Matching, sentence ordering, listening and writing activity types.
- Persistent learner progress and accounts; Neon database and migrations.
- Native-speaker audio and pronunciation playback; speaking workflow.
- Reviewed/piloted A0 lesson content and complete authored lessons across A1–C2.
- AI tutor, admin content management and analytics.
- GitHub Pages and Render deployment.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- Hosted provisioning, migrations, secrets, hosting changes and production deploy require explicit approval.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
