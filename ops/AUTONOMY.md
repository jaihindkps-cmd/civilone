# Autonomous team operating model (CivilOne)

Schedule: one cycle every 2 hours (set Dec 2026; the owner can change it). Each cycle is a fresh session led by `orchestrator`.

Teams: **Content** (product-owner, gs-expert, civil-expert, fact-checker) · **Build** (frontend-engineer, accessibility-ux, performance-engineer) · **Quality** (qa-automation, security-reviewer) · **Ship** (release-manager, support-docs) · Lead: orchestrator.

Loop per cycle: lock → pick ONE backlog item → acceptance criteria → implement (content or code) with tests → `sh tools/team/check.sh` → independent review (fact-checker for content; security/accessibility for code) → CHANGELOG → merge into `develop` → unlock → report.

Guard rails
- One item per cycle; at most ~600 changed lines; at most 3 fix attempts, then mark the item `blocked: <reason>`.
- `ops/LOCK` on develop prevents two cycles at once (stale after 90 minutes).
- Kill switch: create `ops/PAUSE` on develop (or tell Claude "टीम रोको") and every cycle stops.
- If develop fails the check at the start of a cycle, fix that first (no new work until green).
- **Releases: only the owner.** When develop has merged work that is not on main, the report ends with "release ready: N items". The owner says "release करो" and a session merges develop into main.
- Every 6th cycle is R&D: study the UPSC syllabus, the PYQ trend and app gaps, and add backlog items only.
- 🔒 needs the owner: new dependencies, anything that sends user data off the phone, payments, signing keys, public repo, main/releases.
