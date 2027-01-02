#!/bin/sh
# CivilOne quality gate: run before every merge. Prints TEAM-CHECK: PASS only if everything passes.
set -e
cd "$(dirname "$0")/../.."
echo "== typecheck"; npx tsc --noEmit
echo "== engine + content tests"; npm test 2>&1 | tail -25
npm test 2>&1 | grep -q " 0 failed" || { echo "TEAM-CHECK: FAIL (engine tests)"; exit 1; }
echo "== server tests"; npm run test:server 2>&1 | tail -3
npm run test:server 2>&1 | grep -q "passed" || { echo "TEAM-CHECK: FAIL (server tests)"; exit 1; }
echo "== audit team (planted-bug tests + repo audit)"; python3 ops/audit/test_audit.py 2>&1 | tail -3
python3 ops/audit/test_audit.py >/dev/null 2>&1 || { echo "TEAM-CHECK: FAIL (audit tests)"; exit 1; }
python3 ops/audit/audit.py --run | tail -12
python3 ops/audit/audit.py --run >/dev/null 2>&1 || { echo "TEAM-CHECK: FAIL (audit RED items)"; exit 1; }
echo "== web bundle builds"; rm -rf /tmp/civ-dist && npx expo export --platform web --output-dir /tmp/civ-dist >/tmp/civ-export.log 2>&1 || { tail -20 /tmp/civ-export.log; echo "TEAM-CHECK: FAIL (bundle)"; exit 1; }
echo "TEAM-CHECK: PASS"
