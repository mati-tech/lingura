# Project Status

**Overall:** Foundation and curriculum blueprint in progress  
**Product:** Lingura — language learning through English  
**First course:** Standard German (Germany), A0/pre-A1 through C2

## Completed in the current workstream
- T-01 foundation branch includes the static Next.js web shell, FastAPI starter, CI and A0–C2 navigation map.
- T-01 CI run 53134328766 passed: API pytest and frontend install, lint, typecheck, Vitest and static production build.
- T-02 initial curriculum blueprint authored:
  - progression and outcomes for A0/pre-A1 through C2;
  - cross-level coverage of all four skills, interaction, mediation, pragmatics, pronunciation and learner strategies;
  - German grammar and language-form inventory with staged introduction/development/consolidation/refinement;
- vocabulary progression map covering thematic domains, communicative functions, lexical depth, word formation and review;
  - assessment framework and stage-specific evidence requirements.

## In flight
- T-01: Foundation PR #1 remains open and unmerged.
- T-02: Curriculum blueprint PR is being prepared on a stacked feature branch. German educator review, detailed vocabulary inventories, unit sequencing and authoring are still required.

## Not implemented yet
- Complete authored lessons, exercises, explanations, answer keys and reviewed vocabulary lists across A0–C2.
- Learner accounts, Neon persistence/migrations, audio/speaking, AI tutor, operational assessments and admin.
- GitHub Pages and Render deployment.

## Owner decisions
- Hosting/stack: GitHub Pages frontend, Render backend, Neon PostgreSQL.
- Teaching language: English. Target: Standard German (Germany).
- Hosted provisioning, migrations, secrets, hosting changes and production deploy require explicit approval.
- A0/pre-A1 is an internal zero-beginner bridge, not an official CEFR level.
