# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the repository holds no personal data, no private file and no mention of the third-party app the first colours came from."""
import os
import re
import subprocess
import unittest

import helpers

FORBIDDEN = re.compile('Color' + 'Wave', re.I)           # written in two pieces so that this file does not contain the word
SECRET = re.compile(r'ghp_[0-9A-Za-z]{20,}|github_pat_[0-9A-Za-z_]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|AKIA[0-9A-Z]{16}')
PRIVATE_FILES = ('seed_stock.json',)


class RepoHygiene(unittest.TestCase):
    """What must never be published."""

    def test_private_files_are_ignored_by_git(self):
        """The sample data file is listed in .gitignore, together with the build output."""
        ignored = helpers.read('.gitignore').split('\n')
        for name in PRIVATE_FILES + ('dist/',):
            self.assertIn(name, ignored)

    def test_private_files_are_not_tracked(self):
        """When the folder is a git checkout, git does not know the private files."""
        if not os.path.isdir(helpers.ROOT + '.git'):
            self.skipTest('not a git checkout')
        tracked = subprocess.run(['git', 'ls-files'], cwd=helpers.ROOT, capture_output=True, text=True).stdout.split('\n')
        self.assertEqual([f for f in tracked if os.path.basename(f) in PRIVATE_FILES or f.startswith('dist/')], [])

    def test_no_mention_of_the_third_party_app(self):
        """The app, its documentation and its tests stay neutral about where the first colours were read."""
        files = helpers.walk(['src', 'tools', 'tests', 'Documentation', 'README.md', 'README.fr.md', 'CHANGELOG.md', 'CHANGELOG.fr.md'])
        self.assertEqual([f for f in files if FORBIDDEN.search(helpers.read(f))], [])

    def test_no_secret_in_the_files(self):
        """No access token or private key was pasted by mistake."""
        files = helpers.walk(['src', 'tools', 'tests', 'Documentation', 'build.py', 'README.md', 'README.fr.md'])
        self.assertEqual([f for f in files if SECRET.search(helpers.read(f))], [])

    def test_version_is_the_same_in_the_code_and_the_changelogs(self):
        """APP_VER, the first entry of CHANGELOG.md and of CHANGELOG.fr.md."""
        code = re.search(r"APP_VER = '([\d.]+)'", helpers.read('src/js/data/config.js')).group(1)
        for name in ('CHANGELOG.md', 'CHANGELOG.fr.md'):
            first = re.search(r'^##\s*\[?v?(\d+\.\d+(?:\.\d+)?)', helpers.read(name), re.M)
            self.assertIsNotNone(first, name)
            self.assertEqual(first.group(1), code, name)


if __name__ == '__main__':
    unittest.main()
