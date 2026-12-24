# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a backup saved from one notebook restores the same stock into another one."""
import json
import os
import tempfile

import helpers

STOCK = {'gn-360:600': [2, 0, 0], 'gn-360:601': [0, 1, 1]}


class Backup(helpers.AppCase):
    """Save, then restore."""

    def open_backup(self, page):
        """Menu, then « Sauvegarde et restauration »."""
        page.click('.bbar [data-act="hmenu"]')
        page.click('.mi:has-text("Sauvegarde")')
        page.wait_for_selector('[data-act="bkcopy"]')

    def test_a_backup_file_restores_the_stock_in_an_empty_notebook(self):
        """Download the file from the first notebook, give it to the second one, confirm: same counters."""
        first = self.open_page(nb=helpers.notebook(s=STOCK))
        self.open_backup(first)
        with first.expect_download() as dl:
            first.click('[data-act="bkdl"]')
        path = os.path.join(tempfile.mkdtemp(), 'backup.json')
        dl.value.save_as(path)
        with open(path, encoding='utf-8') as f:
            saved = json.load(f)
        self.assertEqual((saved['app'], saved['state']['s']), ('feutres', STOCK))
        second = self.open_page()
        self.assertEqual([second.inner_text('.tile.%s b' % k) for k in ('out', 'res', 'buy')], ['0', '0', '0'])
        self.open_backup(second)
        second.set_input_files('[data-in="bkfile"]', path)
        second.wait_for_selector('[data-act="bkapply"]')
        second.click('[data-act="bkapply"]')
        second.click('[data-act="bkapply"]')                 # « Toucher encore pour confirmer »
        second.wait_for_selector('.sheet', state='detached')
        self.assertEqual([second.inner_text('.tile.%s b' % k) for k in ('out', 'res', 'buy')], ['1', '1', '1'])

    def test_text_that_is_not_a_backup_is_refused(self):
        """Pasting nonsense shows a message and changes nothing."""
        page = self.open_page(nb=helpers.notebook(s=STOCK))
        self.open_backup(page)
        page.fill('[data-f="bkpaste"]', 'ceci n’est pas une sauvegarde')
        page.click('[data-act="bkcheck"]')
        self.assertIn('pas une sauvegarde valide', page.inner_text('[data-r="bkprev"]'))


if __name__ == '__main__':
    import unittest
    unittest.main()
