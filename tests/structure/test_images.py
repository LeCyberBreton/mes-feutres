# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the pictures of docs/img weigh on every clone of the repository for good, so only those that are used are kept, and they stay light."""
import os
import re
import unittest

import helpers

MAX_ONE = 330 * 1024             # one picture
MAX_ALL = 4600 * 1024            # all of docs/img


def files():
    """Every file of docs/img, as a path relative to docs/img."""
    out = []
    for folder, _, names in os.walk(helpers.ROOT + 'docs/img'):
        out += [os.path.relpath(os.path.join(folder, n), helpers.ROOT + 'docs/img') for n in names]
    return sorted(out)


class Images(unittest.TestCase):
    """docs/img: the screenshots and the examples of the README."""

    def test_every_picture_is_used_by_a_readme_or_the_manifest(self):
        """A picture that no README and no manifest (the French screenshots) names is deleted: it would only weigh on the repository."""
        text = helpers.read('README.md') + helpers.read('README.fr.md')
        manifest = re.findall(r"\('([a-z0-9-]+)', '", helpers.read('tools/buildlib/page/manifest.py').split('def base')[0])
        unused = [f for f in files() if 'docs/img/' + f not in text and not (f.startswith('fr/') and os.path.splitext(f[3:])[0] in manifest)]
        self.assertEqual(unused, [], 'unused pictures: delete them (git keeps the history)')

    def test_the_pictures_stay_light(self):
        """No picture over 330 kB, no more than 4.6 MB in all (screenshots are quantized to 256 colours)."""
        sizes = {f: os.path.getsize(helpers.ROOT + 'docs/img/' + f) for f in files()}
        self.assertEqual([f for f, s in sizes.items() if s > MAX_ONE], [])
        self.assertLess(sum(sizes.values()), MAX_ALL)


if __name__ == '__main__':
    unittest.main()
