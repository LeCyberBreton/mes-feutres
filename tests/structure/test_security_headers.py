# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the public site sends strict security headers, and they allow exactly the scripts and the style of its page."""
import os
import re
import subprocess
import sys
import tempfile
import unittest

import helpers


class SecurityHeaders(unittest.TestCase):
    """The _headers file written next to the page."""

    @classmethod
    def setUpClass(cls):
        """One build in a temporary folder."""
        cls.tmp = tempfile.TemporaryDirectory()
        subprocess.run([sys.executable, helpers.ROOT + 'build.py'], check=True, capture_output=True, env=dict(os.environ, OUTDIR=cls.tmp.name))
        texts = []
        for name in ('index.html', '_headers'):
            with open(cls.tmp.name + '/public/' + name, encoding='utf-8') as f:
                texts.append(f.read())
        cls.html, cls.text = texts

    @classmethod
    def tearDownClass(cls):
        """Removes the temporary folder."""
        cls.tmp.cleanup()

    def test_every_expected_header_is_there(self):
        """The headers the security specification asks for, for every address."""
        self.assertTrue(self.text.startswith('/*\n'))
        for name in ('Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy'):
            self.assertIn('  %s: ' % name, self.text)

    def test_the_policy_never_opens_the_door(self):
        """No unsafe source and no other site."""
        for bad in ('unsafe-inline', 'unsafe-eval', 'http:', 'https:', ' * '):
            self.assertNotIn(bad, self.text)

    def test_one_fingerprint_per_inline_script(self):
        """As many fingerprints as scripts written in the page."""
        allowed = re.search(r'script-src ([^;]*)', self.text).group(1).count('sha256-')
        self.assertEqual(allowed, len(re.findall(r'<script>', self.html.split('(function () {')[0])))


if __name__ == '__main__':
    unittest.main()
