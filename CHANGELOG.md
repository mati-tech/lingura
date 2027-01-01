# Changelog

## Unreleased
- T-01 platform foundation merged to main via PR #1; CI run 53134328766 passed API and frontend checks.
- T-02 German A0/pre-A1–C2 curriculum blueprint merged via PR #4: progression matrix, grammar inventory, vocabulary progression and assessment blueprint.
- T-03 A0/pre-A1 course draft merged via PR #5: 6 units, 12 lessons, English explanations, German dialogues, practice, answer keys and assessment/review pack. Educator review, audio and learner pilot remain outstanding.
- T-04a interactive lesson prototype merged via PR #6; CI run 53141236244 passed.
- T-04b matching and sentence-order exercises merged via PR #7; CI run 53141473985 passed.
- T-04c responsive A0 course overview merged via PR #8; CI run 53141667770 passed.
- T-04d five additional structured A0 lessons merged via PR #9; CI run 53142066835 passed.
- T-04e final six A0 lessons merged via PR #10; all 12 drafted A0 lessons now have playable routes. CI run 53142350313 passed API pytest, frontend lint, typecheck, Vitest and static build.
- T-05a learner-data persistence foundation merged via PR #11: SQLAlchemy learner, course-progress and lesson-attempt models, Alembic migration and SQLite lifecycle tests; CI run 53143982794 passed.
- T-05b implementation on feat/T-05b-auth-progress-api: Argon2 registration/login, short-lived JWT authentication, learner profile, per-course progress read/write and aggregate attempt endpoints. Automated API tests and CI validation pending.
