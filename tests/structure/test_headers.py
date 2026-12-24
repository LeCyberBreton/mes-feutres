# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: every JavaScript, CSS and Python file starts with the licence lines and says what the file is for."""
import re
import unittest

import helpers

JS_LICENCE = ['/* SPDX-License-Identifier: AGPL-3.0-only */', '/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */']
PY_LICENCE = ['# SPDX-License-Identifier: AGPL-3.0-only', '# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres']


class Headers(unittest.TestCase):
    """A reader opening any file learns at once what it is."""

    def test_js_and_css_files_have_licence_and_file_description(self):
        """Two licence lines, then a /** @file ... */ block with a real sentence."""
        bad = []
        for f in helpers.walk(['src/js', 'src/css', 'tests/unit'], ('.js', '.css')):
            lines = helpers.read(f).split('\n')
            m = re.search(r'/\*\*\s*\n\s*\*\s*@file\s+(\S.{8,})', '\n'.join(lines[2:12]))
            if lines[:2] != JS_LICENCE or not m:
                bad.append(f)
        self.assertEqual(bad, [], 'missing licence or @file description')

    def test_python_files_have_licence_and_docstring(self):
        """Two licence comment lines, then a module docstring."""
        bad = []
        for f in helpers.walk(['tools', 'tests', 'build.py'], ('.py',)):
            lines = helpers.read(f).split('\n')
            if lines[:2] != PY_LICENCE or not lines[2].startswith('"""'):
                bad.append(f)
        self.assertEqual(bad, [], 'missing licence or module docstring')

    def test_every_index_json_says_what_its_folder_is_for(self):
        """The "about" of each index.json is a sentence of at least four words."""
        bad = []
        for f in helpers.walk(['src', 'tools', 'tests'], ('index.json',)):
            import json
            about = json.loads(helpers.read(f)).get('about', '')
            if len(about.split()) < 4:
                bad.append(f)
        self.assertEqual(bad, [])


if __name__ == '__main__':
    unittest.main()
