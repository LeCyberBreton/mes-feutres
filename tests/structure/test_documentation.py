# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the Documentation folder is complete, up to date, short per page and free of broken links."""
import os
import re
import unittest

import helpers
from docgen import reference, writer

LINK = re.compile(r'\[[^\]]*\]\(([^)\s]+)\)')
CODE_FENCE = re.compile(r'```.*?```', re.S)
SECTIONS = ('architecture/index.md', 'guidelines/index.md', 'reference/index.md')


def pages():
    """Relative paths of every Markdown file of Documentation/."""
    return helpers.walk(['Documentation'], ('.md',))


def broken_links(path):
    """The relative links of a page that point to nothing (addresses, anchors and mail links are not checked)."""
    text = CODE_FENCE.sub('', helpers.read(path))
    folder = os.path.dirname(helpers.ROOT + path)
    bad = []
    for target in LINK.findall(text):
        if re.match(r'^(https?:|mailto:|#)', target):
            continue
        if not os.path.exists(os.path.normpath(os.path.join(folder, target.split('#')[0]))):
            bad.append('%s -> %s' % (path, target))
    return bad


class Documentation(unittest.TestCase):
    """The reference is generated from the sources; the rest is written by hand and kept true."""

    def test_reference_pages_are_up_to_date(self):
        """What python3 tools/make_docs.py would write is what is on disk."""
        self.assertEqual(writer.differences(reference.build()), [], 'run python3 tools/make_docs.py')

    def test_every_page_has_at_most_one_hundred_lines(self):
        """A page is read on a phone: long lists are cut into several pages."""
        long = [f for f in pages() if helpers.line_count(f) > 100]
        self.assertEqual(long, [])

    def test_the_index_leads_to_every_section(self):
        """The first page links to the architecture, the guidelines and the reference."""
        index = helpers.read('Documentation/index.md')
        for section in SECTIONS:
            self.assertIn('](' + section + ')', index, section)

    def test_every_hand_written_page_is_reachable_from_its_index(self):
        """No page is an orphan: each is linked from the index of its folder."""
        orphans = []
        for folder in ('architecture', 'guidelines'):
            index = helpers.read('Documentation/%s/index.md' % folder)
            for f in pages():
                name = os.path.basename(f)
                if f.startswith('Documentation/%s/' % folder) and name != 'index.md' and '](' + name + ')' not in index:
                    orphans.append(f)
        self.assertEqual(orphans, [])

    def test_hand_written_pages_start_with_a_title_and_a_way_back(self):
        """A first line « # Title » and a link to the page above (the index has no parent)."""
        bad = []
        for f in pages():
            if f.startswith('Documentation/reference/') or f == 'Documentation/index.md':
                continue
            lines = helpers.read(f).split('\n')
            if not lines[0].startswith('# ') or '](' not in lines[2]:
                bad.append(f)
        self.assertEqual(bad, [])

    def test_no_relative_link_is_broken(self):
        """Every link between pages, and from a page to a file of the repository, leads somewhere."""
        bad = []
        for f in pages():
            bad += broken_links(f)
        self.assertEqual(bad, [])


if __name__ == '__main__':
    unittest.main()
