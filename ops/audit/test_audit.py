#!/usr/bin/env python3
"""Planted-bug tests: every checker must catch its bug, and a clean tree must pass. Run: python3 ops/audit/test_audit.py"""
import os, sys, tempfile, shutil, unittest
sys.path.insert(0, os.path.dirname(__file__))
import audit as A

GOOD_APP = "import {RadhaLine} from './src/ui';\nexport default () => (<><RadhaLine /><TermsGate/></>);\n"
GOOD_UI = "export const RADHA_NAAM = '॥ श्री राधा ॥';\nconst Btn = () => <Pressable accessibilityRole=\"button\" onPress={() => {}} />;\nconst s = { btn: { minHeight: 48 } };\n"


def make(**extra):
    d = tempfile.mkdtemp()
    for sub in ('src', 'server', 'tools', 'ops/audit'):
        os.makedirs(os.path.join(d, sub), exist_ok=True)
    files = {'App.tsx': GOOD_APP, 'src/ui.tsx': GOOD_UI, 'src/store.tsx': 'export const x = 1;\n', 'src/device.ts': 'export const y = 1;\n',
             'src/api.ts': 'export const z = 1;\n', 'src/pdf.ts': 'export const p = 1;\n', 'server/app.js': 'module.exports = {};\n'}
    files.update(extra)
    for k, v in files.items():
        os.makedirs(os.path.dirname(os.path.join(d, k)), exist_ok=True)
        with open(os.path.join(d, k), 'w', encoding='utf-8') as f:
            f.write(v)
    return d


def status(d, code):
    rows, _ = A.audit(d)
    return {r[0]: r[1] for r in rows}[code]


class T(unittest.TestCase):
    def tearDown(self):
        for d in getattr(self, 'dirs', []):
            shutil.rmtree(d, ignore_errors=True)

    def mk(self, **kw):
        d = make(**kw); self.dirs = getattr(self, 'dirs', []) + [d]; return d

    def test_clean_tree_passes(self):
        rows, bad = A.audit(self.mk())
        self.assertFalse(bad, rows)
        self.assertTrue(all(r[1] == 'OK' for r in rows), rows)

    def test_secret(self):
        self.assertEqual(status(self.mk(**{'src/x.ts': "const k = 'sk-ant-abcdefghijklmnopqrstuvwxyz123';\n"}), 'SECRET'), 'RED')

    def test_http(self):
        self.assertEqual(status(self.mk(**{'src/x.ts': "fetch('http://example.com/a');\n"}), 'HTTP'), 'RED')
        self.assertEqual(status(self.mk(**{'src/x.ts': "fetch('http://localhost:3000/a');\n"}), 'HTTP'), 'OK')

    def test_console(self):
        self.assertEqual(status(self.mk(**{'src/x.ts': "console.log('hi');\n"}), 'CONSOLE'), 'YELLOW')

    def test_pressable_role(self):
        self.assertEqual(status(self.mk(**{'src/x.tsx': "const a = <Pressable onPress={() => go()}><Text>x</Text></Pressable>;\n"}), 'A11Y-ROLE'), 'RED')
        self.assertEqual(status(self.mk(**{'src/x.tsx': "const a = <Pressable accessibilityRole=\"button\" onPress={() => go()}><Text>x</Text></Pressable>;\n"}), 'A11Y-ROLE'), 'OK')

    def test_radha_missing_and_order(self):
        self.assertEqual(status(self.mk(**{'App.tsx': '<TermsGate/>\n'}), 'RADHA'), 'RED')
        self.assertEqual(status(self.mk(**{'App.tsx': '<TermsGate/><RadhaLine />\n'}), 'RADHA'), 'RED')

    def test_radha_in_pdf(self):
        self.assertEqual(status(self.mk(**{'src/pdf.ts': "const t = '॥ श्री राधा ॥';\n"}), 'RADHA'), 'RED')

    def test_tap_target(self):
        self.assertEqual(status(self.mk(**{'src/ui.tsx': GOOD_UI + "const t = { chip: { minHeight: 30 } };\n"}), 'TAP44'), 'YELLOW')

    def test_key_isolation(self):
        self.assertEqual(status(self.mk(**{'src/store.tsx': "import { loadKey } from './keystore';\n"}), 'KEY-ISOLATION'), 'RED')

    def test_big_file(self):
        self.assertEqual(status(self.mk(**{'src/screens/Big.tsx': 'x\n' * 800}), 'BIGFILE'), 'YELLOW')

    def test_checker_that_scans_nothing_is_red(self):
        d = self.mk(); os.remove(os.path.join(d, 'App.tsx')); os.remove(os.path.join(d, 'src/ui.tsx'))
        rows, bad = A.audit(d)
        self.assertTrue(bad)

    def test_accepted_list(self):
        d = self.mk(**{'src/x.ts': "console.log('hi');\n", 'ops/audit/accepted.txt': 'CONSOLE src/x.ts  # debug helper, owner ok\n'})
        self.assertEqual(status(d, 'CONSOLE'), 'OK')


if __name__ == '__main__':
    unittest.main(verbosity=1)
