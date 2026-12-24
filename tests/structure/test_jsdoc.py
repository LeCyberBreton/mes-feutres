# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: every JavaScript function, constant and handler is documented (JSDoc), parameters included."""
import os
import unittest

import helpers
from buildlib import config, tree
from docgen.jsfile import parse
from docgen.jsparse import param_names, summary


def items():
    """(file, item) for every top-level declaration of src/js (the typedef files only hold JSDoc)."""
    for f in tree.ordered(config.SRC + 'js/', ext='.js'):
        if '/js/types/' in f:
            continue
        for it in parse(tree.read(f))['items']:
            yield os.path.relpath(f, config.ROOT), it


class JsDoc(unittest.TestCase):
    """The reference documentation is generated from these comments."""

    def test_everything_has_a_description(self):
        """A JSDoc block with a sentence sits right above each function, constant and handler."""
        bad = [f + ': ' + it['name'] for f, it in items() if it['doc'] is None or len(summary(it['doc'])) < 8]
        self.assertEqual(bad, [])

    def test_every_parameter_is_documented(self):
        """Each parameter of a function has an @param line (properties such as opt.max are optional)."""
        bad = [f + ': ' + it['name'] + '(' + p + ')' for f, it in items() if it['kind'] == 'function' and it['doc']
               for p in it['params'] if p not in param_names(it['doc'])]
        self.assertEqual(bad, [])

    def test_function_names_are_unique(self):
        """All the files share one scope when built: a name must not be declared twice."""
        seen, twice = {}, []
        for f, it in items():
            if it['kind'] in ('function', 'const'):
                if it['name'] in seen:
                    twice.append('%s (%s and %s)' % (it['name'], seen[it['name']], f))
                seen[it['name']] = f
        self.assertEqual(twice, [])

    def test_handlers_have_unique_names_per_registry(self):
        """ACT and IN are looked up by name: two handlers with the same name would silently replace each other."""
        seen, twice = {}, []
        for f, it in items():
            if it['kind'] == 'handler':
                key = (it['target'], it['name'])
                if key in seen:
                    twice.append('%s.%s (%s and %s)' % (it['target'], it['name'], seen[key], f))
                seen[key] = f
        self.assertEqual(twice, [])


if __name__ == '__main__':
    unittest.main()
