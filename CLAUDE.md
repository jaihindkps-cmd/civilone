# CivilOne: rules for every Claude session and team agent

CivilOne is an offline-first Expo / React Native (TypeScript strict) app for civil engineers and UPSC/ESE/GATE aspirants.
The owner's priority (Dec 2026): **UPSC CSE 2027, Prelims on 23 May 2027 — his last attempt (General, DOB 10 Apr 1996), target IPS.** He is a working civil engineer: ~1.5 h on weekdays, full weekends. Content is Hinglish (Hindi first, simple), for someone who finds study hard to enjoy.

## Branches and releases
- `main` = release branch. **Every push to main builds and publishes an APK (GitHub Actions).** Only the owner approves a push or merge to `main`. Agents never push to main, tags or releases.
- `develop` = integration branch. The team works on `auto/<id>-<slug>` branches and merges into `develop` when `sh tools/team/check.sh` ends with `TEAM-CHECK: PASS`.

## Content rules (most important)
- Original writing only. Never copy text from books, coaching material or past papers. PYQ-*style* questions are fine.
- Every fact must be standard and stable, or dated. No guessed numbers. If unsure, leave it out. Current figures (schemes, rankings, counts) belong to current affairs, not static lessons.
- Every new MCQ/lesson batch is checked by the `fact-checker` agent, who did not write it, before merge.
- Question tuple: `[topic, difficulty 1|2|3, question, options[4], correctIndex, explanation]`. The topic must exist in `SUBJECT[s].topics`. Options must be 4 distinct strings. New files are `src/data/questions_bN.ts` (export `MOREN`) and are wired into `src/data/questions.ts` with a unique id letter.
- Lessons use `L(concept, points, example, exam)` from `src/data/lessonfmt.ts`; chapter ids are `<courseId>-<n>`.

## Code rules
- TypeScript strict, no new dependencies without the owner (🔒). Pure logic lives in small modules and gets a test in `tests/engine.test.ts`.
- The user's AI key lives only in `src/keystore.ts` (a separate file). Never put it in state, backup, sync or logs.
- Visual check for UI changes: `npx expo export --platform web`, then Playwright at 360×780 (see `ops/PLAYBOOK.md`).

## Team
See `ops/AUTONOMY.md`, `ops/TEAM-CHARTER.md`, `ops/PLAYBOOK.md`, `docs/BACKLOG.md`, `docs/LESSONS.md`. Kill switch: the file `ops/PAUSE` on develop.
