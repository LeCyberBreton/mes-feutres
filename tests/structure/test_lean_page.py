# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the page is kept light: lines of code are unindented without touching strings, templates, regular expressions or comments, and the public site serves the English dictionary as a file."""
import json
import os
import re
import subprocess
import sys
import tempfile
import unittest

import helpers

sys.path.insert(0, helpers.ROOT + 'tools')
from buildlib.sources.compact import compact           # noqa: E402  (the path above must be set first)

TRICKY = '''const a = `x
   ${ `y
   z` + f({a: 1}) }
   end`;
  const r = /["'`]/.test(s) ? "//not a comment" : 'a\\'b';
    // a comment with a quote '
  const d = a / b; // trailing
  /* a block
     comment */
  return /ab/.test(x);
'''


class Compact(unittest.TestCase):
    """tools/buildlib/sources/compact.py."""

    def test_only_the_indentation_and_trailing_spaces_of_code_go(self):
        """Templates (with nested ${ } and templates), strings, regular expressions and block comments keep their lines as they are."""
        out = compact(TRICKY).split('\n')
        self.assertEqual(out[0:3], ['const a = `x', '   ${ `y', '   z` + f({a: 1}) }'])
        self.assertEqual(out[3], '   end`;const r = /["\'`]/.test(s) ? "//not a comment" : \'a\\\'b\';')
        self.assertEqual(out[4:8], ["// a comment with a quote '", 'const d = a / b; // trailing', '/* a block', '     comment */'])
        self.assertEqual(compact(compact(TRICKY)), compact(TRICKY))
        self.assertEqual(compact('a \n  b\t\n'), 'a\nb\n')

    def test_the_lines_of_the_real_bundle_only_lose_spaces_and_it_is_valid_javascript(self):
        """The bundle is already compact (compacting it again changes nothing) and node --check accepts it."""
        from buildlib.sources import js
        code = js.bundle()
        with tempfile.TemporaryDirectory() as tmp:
            path = os.path.join(tmp, 'bundle.js')
            with open(path, 'w', encoding='utf-8') as f:
                f.write('(function () {\n' + code + '\n})();')
            run = subprocess.run(['node', '--check', path], capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stderr)
        self.assertEqual(compact(code), code)


class EnglishFile(unittest.TestCase):
    """The public site: the dictionary is en.js, loaded for English readers only."""

    @classmethod
    def setUpClass(cls):
        """Builds the site once."""
        cls.tmp = tempfile.TemporaryDirectory()
        run = subprocess.run([sys.executable, helpers.ROOT + 'build.py'], capture_output=True, text=True, env=dict(os.environ, OUTDIR=cls.tmp.name))
        assert run.returncode == 0, run.stdout + run.stderr
        cls.pub = cls.tmp.name + '/public/'

    @classmethod
    def tearDownClass(cls):
        """Removes the build."""
        cls.tmp.cleanup()

    def test_the_dictionary_is_a_file_and_not_in_the_page(self):
        """en.js holds the translations; the page loads it only when the language is English, and does not hold them; the service
        worker keeps it for offline use and finds it whatever the fingerprint in its address."""
        with open(self.pub + 'en.js', encoding='utf-8') as f:
            en = f.read()
        with open(self.pub + 'index.html', encoding='utf-8') as f:
            html = f.read()
        self.assertTrue(en.startswith('window.__EN={'))
        self.assertEqual(json.loads(en.split('\n')[0][len('window.__EN='):].rstrip(';'))['Mes feutres'], 'My markers')
        self.assertNotIn('"Mes feutres": "My markers"', html)
        url = re.search(r"if\(s==='en'\)document\.write\('<script src=\"(en\.js\?v=[0-9a-f]{8})\"><\\/script>'\)", html).group(1)
        self.assertIn("const EN_URL = '%s'" % url, html, 'switching to English loads the same address as the start-up')
        with open(self.pub + 'sw.js', encoding='utf-8') as f:
            sw = f.read()
        self.assertIn("const KEEP = ['./en.js', './visages.js', './video.js'];", sw, 'kept for offline use')
        self.assertIn('caches.match(r, { ignoreSearch: true })', sw)

    def test_the_loader_chooses_the_language_like_the_application(self):
        """The loader in the head and detectLang() read the same key and apply the same rule."""
        with open(self.pub + 'index.html', encoding='utf-8') as f:
            html = f.read()
        loader = re.search(r"<script>\(function\(\)\{var s='';try\{s=localStorage\.getItem\('([^']+)'\).*?\}\)\(\)</script>", html).group(0)
        key = re.search(r"const LANG_KEY = '([^']+)'", helpers.read('src/js/i18n/lang.js')).group(1)
        self.assertIn("'%s'" % key, loader)
        self.assertIn('/^fr([-_]|$)/i', loader)
        self.assertIn('/^fr([-_]|$)/i', helpers.read('src/js/i18n/lang.js'))


if __name__ == '__main__':
    unittest.main()
