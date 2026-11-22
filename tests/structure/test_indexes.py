# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: every folder is described by an index.json that lists exactly the files and folders it contains."""
import json
import os
import unittest

import helpers

FOLDERS = ('src', 'tools', 'tests')
IGNORED = ('index.json', '__init__.py', '__pycache__')


def listed(folder):
    """The names an index.json declares for its folder."""
    return json.loads(helpers.read(folder + '/index.json'))['order']


class Indexes(unittest.TestCase):
    """The index gives the reading order (and, for src/, the order of the build)."""

    def test_every_folder_has_an_index_that_matches_its_content(self):
        """Nothing listed is missing; nothing present is unlisted."""
        problems = []
        for top in FOLDERS:
            if not os.path.isdir(helpers.ROOT + top):
                continue
            for d, dirs, names in os.walk(helpers.ROOT + top):
                dirs[:] = sorted(x for x in dirs if x not in helpers.SKIP_DIRS)
                rel = os.path.relpath(d, helpers.ROOT)
                if not os.path.exists(d + '/index.json'):
                    problems.append(rel + ': no index.json')
                    continue
                present = {n for n in names if n not in IGNORED and not n.endswith('.pyc')} | {x + '/' for x in dirs}
                declared = set(listed(rel))
                problems += [rel + ': listed but missing: ' + n for n in sorted(declared - present)]
                problems += [rel + ': not listed: ' + n for n in sorted(present - declared)]
        self.assertEqual(problems, [])

    def test_no_name_is_listed_twice(self):
        """A file appears once in its index (otherwise it would be built twice)."""
        twice = []
        for f in helpers.walk(list(FOLDERS), ('index.json',)):
            order = listed(os.path.dirname(f))
            twice += [f + ': ' + n for n in set(order) if order.count(n) > 1]
        self.assertEqual(twice, [])


if __name__ == '__main__':
    unittest.main()
