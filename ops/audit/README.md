# Audit team (free, Python only)

`audit.py` has 8 checkers: SECRET, HTTP, CONSOLE, A11Y-ROLE (every Pressable has a role), RADHA (the "॥ श्री राधा ॥" line is on every screen
and never in PDFs), TAP44 (touch targets 44 px or more), KEY-ISOLATION (the AI key never enters state/backup/sync), BIGFILE.
RED = fix first (the gate fails). YELLOW = advice. A checker that scans nothing is RED: it never reports "passed" for nothing.

    python3 ops/audit/audit.py --run             # this repo
    python3 ops/audit/audit.py repoA repoB ...   # several repos
    python3 ops/audit/test_audit.py              # planted-bug tests

Deliberate exceptions go in `ops/audit/accepted.txt` as `CODE path  # reason`, only with the owner's yes.
`sh tools/team/check.sh` runs both. When a new kind of bug is found, add a checker and a planted-bug test, then copy these files to the other repos.
Not checked by scripts: real-phone look at 360 px in Hindi and English, screen-reader reading order.
