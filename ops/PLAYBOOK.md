# Playbook (CivilOne)

## 1. Every cycle
- `git fetch origin && git checkout develop && git pull --ff-only`. Branch `auto/<id>-<slug>`.
- Gate: `sh tools/team/check.sh` → must end `TEAM-CHECK: PASS`.
- Merge: `git checkout develop && git merge --no-ff auto/...`, run the check again, `git push origin develop`. Never push main.

## 2. Content quality (gs-expert, civil-expert, fact-checker)
- UPSC Prelims priority (2020–25 trend): Environment ≈ Economy ≈ Polity ≈ Geography (15–16 Q each) > S&T (12) > Ancient/Medieval/Art (12) > IR (7) > Modern History (5–6).
- Statement-type questions: use the shared option sets (`1 only / 2 only / Both / Neither`, `1 and 2 only …`). Every statement must be clearly true or clearly false.
- Explanations: one or two lines in Hinglish saying WHY, not just the answer.
- Fact-checker checklist: Article numbers, years, amendment numbers, HQs, formulas and units, numerical arithmetic recomputed, one correct option only, no outdated "current" figure.
- Batch size: 40–80 MCQs per item or 6–10 lessons per item.

## 3. UI (frontend-engineer, accessibility-ux)
- Screens live in `src/screens/`, routes are registered in `App.tsx` `SCREENS`. Use `src/ui.tsx` components and `src/theme.ts` colours.
- Visual QA: `npx expo export --platform web`, serve `dist` with `python3 -m http.server 8123`, Playwright with `/usr/bin/google-chrome` at 360×780; the onboarding taps are 'शुरू करें →', 'Student / Aspirant', 'आगे →', '✓ तैयार'; the Study tab text is 'पढ़ाई'. Look at the screenshot before merging.

## 4. Tests (qa-automation)
- `tests/engine.test.ts` already checks: every question topic is in the syllabus, valid options, no duplicates, every chapter has a lesson, Mission weeks map to chapters. Add a test for every new pure function or data file.

## 5. R&D cycle (every 6th)
- Compare the UPSC syllabus + PYQ trend with app content; count questions per subject/topic; list the weakest areas as backlog items with acceptance criteria.

## 6. Self-discovery (backlog < 3 open items)
- Run the app's web build, walk the Mission 2027 flow, note confusing screens, missing chapters, thin topics; add items.
