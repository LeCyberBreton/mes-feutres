# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: every French sentence shown by the application has its English text, and nothing is left over."""
import json
import subprocess
import sys
import unittest

import helpers
from buildlib import config, tree


class Translations(unittest.TestCase):
    """The French sentence is the key of the dictionary (src/data/i18n/en/)."""

    def test_checker_finds_no_problem(self):
        """tools/check_i18n.py: nothing missing, nothing unused, placeholders {0} {1} the same in both languages."""
        run = subprocess.run([sys.executable, helpers.ROOT + 'tools/check_i18n.py'], capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_every_entry_is_a_non_empty_string_and_a_key_is_defined_once(self):
        """Files of the dictionary: objects of strings, no key in two files."""
        seen, bad = {}, []
        for f in tree.ordered(config.SRC + 'data/i18n/en/', ext='.json'):
            for k, v in json.loads(tree.read(f)).items():
                if not isinstance(v, str) or not v.strip():
                    bad.append('%s: %r' % (f, k))
                if k in seen:
                    bad.append('%s defined in %s and %s' % (k, seen[k], f))
                seen[k] = f
        self.assertEqual(bad, [])


if __name__ == '__main__':
    unittest.main()
