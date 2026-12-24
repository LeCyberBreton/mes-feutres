# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the page loses the block comments after code and the needless line ends of the styles, and nothing else."""
import sys
import unittest

import helpers

sys.path.insert(0, helpers.ROOT + 'tools')
from buildlib.sources.compact import compact          # noqa: E402  (the path above must be set first)
from buildlib.sources.css import join_lines             # noqa: E402
from buildlib.sources.trim import drop_inline_comments  # noqa: E402


class Trim(unittest.TestCase):
    """tools/buildlib/sources/trim.py and the line ends of the style sheet."""

    def test_only_the_block_comments_after_code_go(self):
        """Markers, strings, templates, regular expressions and comments that start a line stay."""
        keep = 'const S = /*SEED*/null;\nconst t = `a /* b */ ${c} /* d */`, u = "/* e */", r = /[/*]x/;\n/* alone */\n'
        self.assertEqual(drop_inline_comments(keep), keep)
        self.assertEqual(drop_inline_comments('x = 1;   /* one */\ntry { f(); } catch (e) { /* ignore */ }\ny = a/* two */in b;\n'),
                         'x = 1;\ntry { f(); } catch (e) { }\ny = a in b;\n')

    def test_lines_are_joined_after_punctuation_only_and_never_near_a_comment_or_a_closing_brace(self):
        """A line end that follows a word, a bracket or a // comment stays, and so does the one before a build marker."""
        self.assertEqual(compact('if (a) {\n  b();\n  c(1,\n    2);\n}\n'), 'if (a) {b();c(1,2);\n}\n')
        for kept in ('a\n(b)\n', 'x = 1; // y;\nz\n', 'a;\n//#END\nb\n', 'a;\n\nb\n', 'const t = `a;\nb`\n'):
            self.assertEqual(compact(kept), kept)

    def test_the_style_sheet_only_joins_lines_after_punctuation(self):
        """A line end that separates two words of a value stays."""
        self.assertEqual(join_lines('a,\nb{\n  margin:0\n  auto;\n  top:0\n}\nc{}'), 'a,b{margin:0\n  auto;top:0\n}c{}')


if __name__ == '__main__':
    unittest.main()
