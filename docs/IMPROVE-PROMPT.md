# CivilOne: improvement prompt (from the 2 Jan 2027 code analysis)

**Evidence (measured, not guessed):** 110 source files, ~17,500 lines; 0 hard-coded secrets, 0 `http://` URLs, 0 `console.log`, 0 empty `catch`;
160 engine tests + 27 server tests pass. Gaps found: 95 `Pressable`s but only 3 accessibility labels; top bar buttons are 34 px (under 44 px);
no "॥ श्री राधा ॥" line on any screen; no `ops/audit` audit team; server tests have no attack cases (no login, other user's data, junk body, script text).

## Prompt (for an `auto/*` branch, tests first, honest report, no push to `main`)
1. **Shri Radha naam.** Show "॥ श्री राधा ॥" as one slim line at the very top of every screen including Terms, onboarding and errors
   (one place: `App.tsx`, above `TermsGate`). Readable contrast, below the status bar, not inside a button. Never in PDFs/exports. Add a test.
2. **Accessibility.** In `src/ui.tsx` give every `Pressable` a role, a label (from its visible text) and state (`selected`, `checked`, `disabled`).
   Make every tap target at least 44 px (top bar, chips, checks, tabs). Add a source-level test that no `Pressable` in `src/` lacks a role.
3. **Audit team.** Add `ops/audit/audit.py` (Python only, no AI credits) with checkers: secrets, `http://`, `console.log`, Pressable without role,
   missing Radha line, oversized files, unpinned risky patterns; `test_audit.py` with one planted bug per checker; `README.md`;
   `.github/workflows/team-audit.yml` (weekly + on pull requests, read-only permissions, no secrets). Never report "passed" for a checker that ran nothing.
4. **Attack tests for the server** in `server/test.js`: no login, wrong token, read/overwrite another user's state, 600 KB junk body, script in text,
   wrong dates. Run them on the CURRENT code first (before), fix what fails, run again (after).
5. **Report:** what changed, real test output, what was not checked (no real-device check), one next step for the owner.

## Not in this round (needs the owner, see BACKLOG)
Release of an APK; official UPESSC syllabus/dates; exam-pack PDFs for other exams; any new dependency, permission or data leaving the phone.
