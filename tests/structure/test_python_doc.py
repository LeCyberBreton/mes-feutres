# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: every Python module, class and function of the tools and tests has a docstring."""
import ast
import unittest

import helpers


class PythonDoc(unittest.TestCase):
    """The build tools are code too: they are documented like the application."""

    def test_modules_classes_and_functions_have_docstrings(self):
        """Empty package markers (__init__.py with only a docstring) are fine; everything else needs a docstring."""
        bad = []
        for f in helpers.walk(['tools', 'tests', 'build.py'], ('.py',)):
            tree = ast.parse(helpers.read(f), f)
            if not ast.get_docstring(tree):
                bad.append(f + ': module')
            for node in ast.walk(tree):
                if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)) and not ast.get_docstring(node):
                    bad.append('%s:%d %s' % (f, node.lineno, node.name))
        self.assertEqual(bad, [])


if __name__ == '__main__':
    unittest.main()
