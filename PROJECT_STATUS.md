# Project Status

**Overall:** Foundation, curriculum blueprint and A0 authoring in progress  
**Product:** Lingura — language learning through English  
**First course:** Standard German (Germany), A0/pre-A1 through C2

## Completed in the current workstream
- T-01 foundation branch includes the static Next.js web shell, FastAPI starter, CI and A0–C2 navigation map.
- T-01 CI run 53134328766 passed: API pytest and frontend install, lint, typecheck, Vitest and static production build.
- T-02 initial curriculum blueprint authored:
  - progression and outcomes for A0/pre-A1 through C2;
  - cross-skill coverage of all four skills, interaction, mediation, pragmatics, pronunciation and learner strategies;
  - German grammar and language-form inventory;
  - vocabulary progression map covering thematic domains, communicative functions, lexical depth, word formation and review;
  - assessment framework and stage-specific evidence requirements.
- T-03 first A0/pre-A1 authored draft:
  - 6 units and 12 lessons;
  - English explanations, German examples and dialogues;
  - pronunciation notes, controlled practice and answer keys;
  - end-of-course task, formative checks and review plan.

## In flight
- T-01: Foundation PR #1 remains open and unmerged.
- T-02: Curriculum blueprint PR #2 remains open and unmerged.
- T-03: A0 course draft PR is being prepared. Educator review, audio, learner pilot and final QA remain outstanding.

## Not implemented yet
- Reviewed/piloted A0 lesson content and audio assets.
- Complete authored lessons across A1–C2.
- Learner accounts, Neon persistence/migrations, audio/speaking engine, AI tutor, operational assessments and admin.
- GitHub Pages and Render deployment.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- Hosted provisioning, migrations, secrets, hosting changes and production deploy require explicit approval.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
