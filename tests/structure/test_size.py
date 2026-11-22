# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: no source, tool, test or documentation file is longer than 100 lines."""
import unittest

import helpers

LIMIT = 100


class FileSize(unittest.TestCase):
    """Small files are easy to read, to review and to replace."""

    def test_no_file_over_the_limit(self):
        """Every file of src/, tools/, tests/, Documentation/ and build.py has at most 100 lines."""
        long = [(helpers.line_count(f), f) for f in helpers.walk(['src', 'tools', 'tests', 'Documentation', 'build.py']) if helpers.line_count(f) > LIMIT]
        self.assertEqual(long, [], 'files over %d lines: split them by theme' % LIMIT)


if __name__ == '__main__':
    unittest.main()
