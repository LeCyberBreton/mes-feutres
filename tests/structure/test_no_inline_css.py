# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: no inline CSS. Styling lives in src/css; the only styling decided at run time goes through src/js/ui/css."""
import re
import unittest

import helpers

INLINE = re.compile(r"""style\s*=|\.style\b|\.style\[|setAttribute\(\s*['"]style|cssText|insertRule|<style|adoptedStyleSheets|createElement\(\s*['"]style""")


class NoInlineCss(unittest.TestCase):
    """An element never gets a style attribute: colours and sizes chosen at run time are classes (see Documentation/guidelines)."""

    def test_javascript_does_not_write_styles_outside_ui_css(self):
        """Only the files of src/js/ui/css/ may touch style sheets."""
        bad = []
        for f in helpers.walk(['src/js'], ('.js',)):
            if '/ui/css/' in f:
                continue
            for n, line in enumerate(helpers.read(f).split('\n'), 1):
                if INLINE.search(line):
                    bad.append('%s:%d %s' % (f, n, line.strip()[:80]))
        self.assertEqual(bad, [])

    def test_templates_and_style_sheets_have_no_style_attribute(self):
        """No style= in the HTML templates, and no CSS file imports or inlines one."""
        bad = [f for f in helpers.walk(['src/html', 'src/css'], ('.html', '.css', '.txt')) if re.search(r'style\s*=', helpers.read(f))]
        self.assertEqual(bad, [])

    def test_run_time_rules_are_made_by_a_small_set_of_helpers(self):
        """The helpers of ui/css exist: cc (colour class), dynPct, dynZ, dynSet."""
        text = helpers.read('src/js/ui/css/classes.js') + helpers.read('src/js/ui/css/colors.js') + helpers.read('src/js/ui/css/live.js')
        for name in ('function dynClass', 'const dynPct', 'function dynPct', 'dynZ', 'cc =', 'function dynSet'):
            self.assertTrue(name in text or name.replace('function ', 'const ') in text or name.split()[-1] in text, name)


if __name__ == '__main__':
    unittest.main()
