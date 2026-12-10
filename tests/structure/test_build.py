# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the build is reproducible and its public page is complete, clean and valid."""
import json
import os
import re
import subprocess
import sys
import tempfile
import unittest

import helpers

MAX_PAGE_BYTES = 545000          # the whole application is one page: keep it small


def content(path):
    """Bytes of a file."""
    with open(path, 'rb') as f:
        return f.read()


def build(out):
    """Runs build.py into the folder `out` (an absolute path)."""
    run = subprocess.run([sys.executable, helpers.ROOT + 'build.py'], capture_output=True, text=True, env=dict(os.environ, OUTDIR=out))
    assert run.returncode == 0, run.stdout + run.stderr


class Build(unittest.TestCase):
    """dist/public is what the public host serves."""

    @classmethod
    def setUpClass(cls):
        """Builds twice, in two temporary folders."""
        cls.tmp = tempfile.TemporaryDirectory()
        cls.a, cls.b = cls.tmp.name + '/a', cls.tmp.name + '/b'
        build(cls.a)
        build(cls.b)
        cls.html = content(cls.a + '/public/index.html').decode('utf-8')

    @classmethod
    def tearDownClass(cls):
        """Removes the temporary folders."""
        cls.tmp.cleanup()

    def test_two_builds_give_the_same_files(self):
        """Same sources, same bytes (the service worker cache name comes from the page itself)."""
        for name in ('index.html', 'sw.js', 'manifest.webmanifest'):
            self.assertEqual(content(self.a + '/public/' + name), content(self.b + '/public/' + name), name)

    def test_public_page_is_complete_and_clean(self):
        """Licence notice, language, no placeholder left, an empty notebook, no inline style attribute, a reasonable size."""
        h = self.html
        self.assertTrue(h.startswith('<!DOCTYPE html>\n<!--\n  Mes feutres '))
        self.assertIn('GNU Affero General Public License v3', h)
        self.assertIn('<html lang="fr">', h)
        for left in ('{{', '/*EN*/', '/*SEED*/{', '/*STANDALONE*/false'):
            self.assertNotIn(left, h)
        self.assertIn('/*SEED*/null', h)
        self.assertIn('/*STANDALONE*/true', h)
        self.assertNotRegex(h, r'style\s*=\s*["\']')
        self.assertLess(len(h.encode('utf-8')), MAX_PAGE_BYTES)

    def test_the_script_of_the_page_is_valid_javascript(self):
        """node --check accepts the script."""
        js = re.search(r'<script>\n\(function \(\) \{(.*?)\n\}\)\(\);\n</script>', self.html, re.S).group(0)[len('<script>'):-len('</script>')]
        with open(self.tmp.name + '/page.js', 'w', encoding='utf-8') as f:
            f.write(js)
        run = subprocess.run(['node', '--check', self.tmp.name + '/page.js'], capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stderr)

    def test_public_folder_holds_what_the_site_needs(self):
        """Every file the manifest and the service worker name exists."""
        pub = self.a + '/public/'
        manifest = json.loads(content(pub + 'manifest.webmanifest'))
        names = [i['src'] for i in manifest['icons']] + [s['src'] for s in manifest.get('screenshots', [])]
        sw = content(pub + 'sw.js').decode('utf-8')
        names += [n.lstrip('./').split('?')[0] for n in re.findall(r"'(\./[^']*)'", sw.split('const FILES')[1].split(';')[0]) if n != './']
        self.assertEqual([n for n in names if not os.path.exists(pub + n)], [])
        for must in ('LICENSE', '.nojekyll', 'preview.png'):
            self.assertTrue(os.path.exists(pub + must), must)


if __name__ == '__main__':
    unittest.main()
