#!/usr/bin/env python3
"""Team audit: 8 checkers, Python only, no AI credits.
Usage:  python3 ops/audit/audit.py --run            (this repo)
        python3 ops/audit/audit.py repoA repoB ...  (several repos)
Reads ops/audit/accepted.txt: lines like `CODE path  # reason` (only with the owner's yes).
Exit code 1 if anything is RED or a checker scanned nothing."""
import os, re, sys

SRC_EXT = ('.ts', '.tsx', '.js')
SKIP_DIRS = {'node_modules', 'dist', 'android', 'out', '.git', '.expo', 'data'}  # src/data = content, not logic


def files(root, subdirs, exts=SRC_EXT, skip_data=True):
    for sd in subdirs:
        base = os.path.join(root, sd)
        if os.path.isfile(base):
            yield base
            continue
        for dp, dn, fn in os.walk(base):
            dn[:] = [d for d in dn if d not in SKIP_DIRS or (d == 'data' and not skip_data)]
            for f in fn:
                if f.endswith(exts):
                    yield os.path.join(dp, f)


def read(p):
    try:
        return open(p, encoding='utf-8').read()
    except Exception:
        return ''


def rel(root, p):
    return os.path.relpath(p, root)


def accepted(root):
    out = set()
    for line in read(os.path.join(root, 'ops/audit/accepted.txt')).splitlines():
        line = line.split('#')[0].strip()
        if line:
            parts = line.split()
            if len(parts) >= 2:
                out.add((parts[0], parts[1]))
    return out


def pressable_tags(s):
    """Yield (line_no, tag_text) for each <Pressable ...> opening tag, brace-aware."""
    i = 0
    while True:
        j = s.find('<Pressable', i)
        if j < 0:
            return
        k = j + len('<Pressable')
        i = k
        if k >= len(s) or s[k] not in ' \n':
            continue
        d, e = 0, k
        while e < len(s):
            c = s[e]
            if c == '{': d += 1
            elif c == '}': d -= 1
            elif c == '>' and d == 0 and s[e - 1] != '=': break
            e += 1
        yield s.count('\n', 0, j) + 1, s[j:e]


# ---- checkers: each returns (scanned_count, [(path, line, message)], level) ----
def c_secrets(root):
    pat = re.compile(r'(sk-ant-[A-Za-z0-9_\-]{20,}|AIza[0-9A-Za-z_\-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:password|secret|api[_-]?key)\s*[:=]\s*[\'"][A-Za-z0-9_\-+/=]{12,}[\'"])', re.I)
    n, hits = 0, []
    for p in files(root, ['src', 'App.tsx', 'server', 'tools']):
        if p.endswith(('test.js', '.test.ts')) or 'test_' in os.path.basename(p):
            continue
        n += 1
        for ln, line in enumerate(read(p).splitlines(), 1):
            if pat.search(line):
                hits.append((rel(root, p), ln, 'looks like a secret'))
    return n, hits, 'RED'


def c_http(root):
    n, hits = 0, []
    for p in files(root, ['src', 'App.tsx']):
        n += 1
        for ln, line in enumerate(read(p).splitlines(), 1):
            for m in re.finditer(r'http://[^\s\'"`)]+', line):
                if not re.match(r'http://(localhost|127\.0\.0\.1|10\.0\.2\.2)', m.group(0)):
                    hits.append((rel(root, p), ln, 'plain http:// URL'))
    return n, hits, 'RED'


def c_console(root):
    n, hits = 0, []
    for p in files(root, ['src', 'App.tsx']):
        n += 1
        for ln, line in enumerate(read(p).splitlines(), 1):
            if re.search(r'console\.(log|debug|info)\(', line):
                hits.append((rel(root, p), ln, 'console output (may leak private text)'))
    return n, hits, 'YELLOW'


def c_pressable_role(root):
    n, hits = 0, []
    for p in files(root, ['src', 'App.tsx']):
        s = read(p)
        for ln, tag in pressable_tags(s):
            n += 1
            if 'accessibilityRole' not in tag:
                hits.append((rel(root, p), ln, 'Pressable without accessibilityRole (screen reader)'))
    return n, hits, 'RED'


def c_radha(root):
    app = read(os.path.join(root, 'App.tsx'))
    n, hits = 1, []
    i_r, i_t = app.find('<RadhaLine'), app.find('<TermsGate')
    if i_r < 0 or i_t < 0 or i_r > i_t:
        hits.append(('App.tsx', 0, '"॥ श्री राधा ॥" line missing or not above TermsGate (must be on every screen)'))
    ui = read(os.path.join(root, 'src/ui.tsx'))
    if '॥ श्री राधा ॥' not in ui:
        hits.append(('src/ui.tsx', 0, 'Radha naam text missing'))
    for p in files(root, ['src/pdf.ts', 'tools/notes']):
        n += 1
        if 'श्री राधा' in read(p) or 'RadhaLine' in read(p):
            hits.append((rel(root, p), 0, 'Radha naam must not go into PDF/export files'))
    return n, hits, 'RED'


def c_tap_target(root):
    n, hits = 0, []
    pat = re.compile(r'\b(btn\w*|\w*Btn|back|chip|tab\w*|row)\s*:\s*\{[^}]*?\b(?:min)?[Hh]eight:\s*(\d+)')
    for p in files(root, ['src/ui.tsx', 'App.tsx']):
        n += 1
        for ln, line in enumerate(read(p).splitlines(), 1):
            m = pat.search(line)
            if m and int(m.group(2)) < 44 and m.group(1) not in ('tabPill', 'tl'):
                hits.append((rel(root, p), ln, f'touch target {m.group(2)}px < 44px'))
    return n, hits, 'YELLOW'


def c_key_isolation(root):
    """AI key only in src/keystore.ts: state/backup/sync files must not touch it."""
    n, hits = 0, []
    for name in ['src/store.tsx', 'src/device.ts', 'src/api.ts']:
        p = os.path.join(root, name)
        if os.path.exists(p):
            n += 1
            if re.search(r'keystore|loadKey|saveKey|sk-ant', read(p)):
                hits.append((name, 0, 'AI key must never enter state, backup or sync'))
    return n, hits, 'RED'


def c_big_files(root):
    n, hits = 0, []
    for p in files(root, ['src/screens', 'src/ui.tsx', 'src/store.tsx', 'App.tsx', 'server/app.js']):
        n += 1
        lines = read(p).count('\n')
        if lines > 700:
            hits.append((rel(root, p), 0, f'{lines} lines: split into smaller modules'))
    return n, hits, 'YELLOW'


CHECKS = [('SECRET', c_secrets), ('HTTP', c_http), ('CONSOLE', c_console), ('A11Y-ROLE', c_pressable_role),
          ('RADHA', c_radha), ('TAP44', c_tap_target), ('KEY-ISOLATION', c_key_isolation), ('BIGFILE', c_big_files)]


def audit(root):
    acc = accepted(root)
    rows, bad = [], False
    for code, fn in CHECKS:
        n, hits, level = fn(root)
        hits = [h for h in hits if (code, h[0]) not in acc]
        if n == 0:
            rows.append((code, 'RED', 0, 'checker scanned nothing (broken)'))
            bad = True
        elif hits:
            rows.append((code, level, len(hits), f'{hits[0][0]}:{hits[0][1]} {hits[0][2]}'))
            bad = bad or level == 'RED'
        else:
            rows.append((code, 'OK', 0, f'{n} scanned'))
    return rows, bad


def main(argv):
    roots = [a for a in argv if not a.startswith('--')] or ['.']
    any_bad = False
    for r in roots:
        rows, bad = audit(os.path.abspath(r))
        any_bad = any_bad or bad
        print(f'\n== {os.path.abspath(r)}')
        print(f'{"CHECK":<14}{"STATUS":<8}{"N":<5}DETAIL')
        for code, st, n, d in rows:
            print(f'{code:<14}{st:<8}{n:<5}{d}')
    print('\nAUDIT:', 'FAIL (fix RED first)' if any_bad else 'PASS (yellow items are advice)')
    return 1 if any_bad else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
