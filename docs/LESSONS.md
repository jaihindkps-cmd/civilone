# Team memory (lessons). Keep each lesson to one line.

- Old `upsc.ts` calendar text can go stale; dates live in `src/data/mission2027.ts`.
- `QUESTIONS` de-duplicates exact question text and balances answer positions by id hash, so statement option sets can be shuffled safely.
- Playwright `get_by_text` is case-insensitive substring; prefer `exact=True` for buttons.
- In 2026, GDP (Feb), IIP (May), WPI (Jun) and ICI (Jul, now 9 industries) moved to base 2022-23; frame 2011-12 base or "Eight Core" questions as history.
- MSME limits were raised from 1 Apr 2025; never write "revised in 2020" as the latest.
- Fact-checkers found 5 fixes in 290 items (all in economy/scitech): economy needs a web check of every "current" index/limit.
- SWM Rules 2026 (in force 1 Apr 2026, four-stream segregation) replaced the 2016 Rules; BNSS 2023 replaced CrPC from 1 Jul 2024 — never cite the old ones as current.
- Castigliano naming differs between Indian and international books: write the formula (δ = ∂U/∂P), not "first/second theorem".
- 'How many statements' items drift to answer "Only two" (70 of 110 in the first draft of A4); author from truth flags and check the answer histogram before commit.
- Split a content batch across two writers and two independent fact-checkers by subject: 72 items written and checked in ~15 min; only 1 wording fix (time-relative "so far" → "as of 2026").
- Avoid time-relative words ("so far", "currently", "latest") in statements; anchor them to a year.

## Cycle log
- 2026-12-10 · cycle 1 (manual) · C1–C6: +290 Prelims MCQs (polity, economy, env, geography, S&T, history) · 3 fact-checkers: 285 OK, 5 fixed, 0 dropped · TEAM-CHECK PASS
- 2026-12-10 · cycle 2 (manual) · C7 CSAT +70 (30 RC + 40 quant/reasoning), C8 Mains +52 prompts, C9 fixed papers (GS 3 + CSAT 3), U1 AI answer check prefilled, U2 weekly progress chart · fact-check 6 fixed, 0 dropped · TEAM-CHECK PASS
- A6 Hindi: key translations by question id and re-map options through the a0 swap in questions.ts; polity/history 'count' and statement sets reuse shared Hindi option constants (hindi_q.ts).
- 2026-12-11 · cycle 3 (portfolio director) · A4 batch 2: +72 new-format GS MCQs (id f, 47 at d3) · 2 fact-checkers: 71 OK, 1 fixed, 0 dropped · 155 engine + 27 server tests · TEAM-CHECK PASS
