# Team memory (lessons). Keep each lesson to one line.

- Old `upsc.ts` calendar text can go stale; dates live in `src/data/mission2027.ts`.
- `QUESTIONS` de-duplicates exact question text and balances answer positions by id hash, so statement option sets can be shuffled safely.
- Playwright `get_by_text` is case-insensitive substring; prefer `exact=True` for buttons.

## Cycle log
