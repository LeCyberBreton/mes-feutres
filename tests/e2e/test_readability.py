# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: on a phone, no text is under 14 px and what a finger touches is at least 44 px, in both displays; « Grand » enlarges texts and buttons, is offered by the first tour and by the menu, and stays; the numbers of the markers that are out of stock stay readable."""
import helpers

STOCK = {'gn-360:600': [2, 0, 0], 'gn-360:601': [0, 1, 0], 'gn-360:603': [1, 0, 1]}
SEEN = """() => [...document.querySelectorAll('.sheet')].pop() || document.body"""
TEXTS = """() => { const root = (%s)(), out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const e = n.parentElement, r = e.getBoundingClientRect(), z = parseFloat(getComputedStyle(e).fontSize);
    if (n.nodeValue.trim() && r.width && z < 13.99) out.push(n.nodeValue.trim().slice(0, 30) + ' ' + z); } return out; }""" % SEEN
TARGETS = """() => [...(%s)().querySelectorAll('button, a[href], select, textarea, input:not([type=file])')].map(e => {
  const r = e.getBoundingClientRect(), b = getComputedStyle(e, '::before'), wide = b.content !== 'none' && b.position === 'absolute';
  const plus = wide ? Math.max(0, -parseFloat(b.top) - parseFloat(b.bottom)) : 0;
  return [r.width ? Math.min(r.width, r.height + plus) : 99, e.dataset.act || e.dataset.in || e.className]; }).filter(x => x[0] < 43.9)""" % SEEN


class Readability(helpers.AppCase):
    """Sizes on the main screens, the display « Grand », markers out of stock."""

    def check(self, page, where):
        """No small text, no small target, nothing wider than the screen."""
        page.wait_for_timeout(400)                           # the sheet has finished sliding
        self.assertEqual(page.evaluate(TEXTS), [], where)
        self.assertEqual(page.evaluate(TARGETS), [], where)
        self.assertLessEqual(page.evaluate('document.documentElement.scrollWidth - innerWidth'), 0, where)

    def walk(self, page):
        """Checks the home screen, a set, a marker, the shopping list and the menu."""
        self.check(page, 'collection')
        page.click('.pcard')
        self.check(page, 'set')
        page.click('.dotb[data-num="602"]')
        self.check(page, 'marker')
        page.click('[data-act="mkmore"]')
        self.check(page, 'marker, more')
        for _ in range(2):
            page.keyboard.press('Escape')
            page.wait_for_timeout(400)
        for opener, where in (('.bbar [data-k="cart"]', 'shopping list'), ('.bbar [data-act="hmenu"]', 'menu')):
            page.click(opener)
            self.check(page, where)
            page.keyboard.press('Escape')
            page.wait_for_timeout(400)

    def choose_big(self, page):
        """Menu, Affichage, Grand."""
        page.click('.bbar [data-act="hmenu"]')
        page.click('.mi:has-text("Affichage")')
        page.click('.mi:has-text("Grand")')
        page.wait_for_selector('html[data-size="big"]')
        page.wait_for_timeout(400)

    def test_the_sizes_hold_in_the_normal_display(self):
        """On an ordinary phone, then on a narrow one."""
        for size in ((390, 844), (320, 640)):
            self.walk(self.open_page(nb=helpers.notebook(s=STOCK), size=size))

    def test_the_sizes_hold_in_the_large_display_which_stays_after_a_reload(self):
        """« Grand » enlarges the texts, puts four dots on a row and is still there when the app opens again."""
        page = self.open_page(nb=helpers.notebook(s=STOCK))
        before = page.eval_on_selector('.pcard b', 'e => parseFloat(getComputedStyle(e).fontSize)')
        self.choose_big(page)
        self.assertGreater(page.eval_on_selector('.pcard b', 'e => parseFloat(getComputedStyle(e).fontSize)'), before * 1.25)
        self.walk(page)
        page.reload()
        page.wait_for_selector('html[data-size="big"] .bbar')
        page.click('.bbar [data-k="col"]')
        page.click('.pcard')
        self.assertEqual(page.eval_on_selector('.grid', 'e => getComputedStyle(e).gridTemplateColumns.split(" ").length'), 4)

    def test_the_first_tour_offers_the_display(self):
        """The first card holds the two displays; touching « Grand » applies at once, and the next card no longer shows them."""
        page = self.open_page(nb=helpers.notebook(f={}), section=None)
        page.click('.tour-sz [data-t="big"]')
        page.wait_for_selector('html[data-size="big"] .tour-sz [data-t="big"][aria-pressed="true"]')
        page.click('[data-t="next"]')
        page.wait_for_selector('#tour-t:has-text("Tout part de la barre du bas")')
        self.assertFalse(page.is_visible('.tour-sz'))

    def test_a_marker_out_of_stock_keeps_a_readable_number(self):
        """The dot turns pale and shows its cross; the number is not faded."""
        page = self.open_page(nb=helpers.notebook(s=STOCK))
        page.click('.pcard')
        dot = page.locator('.dotb[data-num="601"]')
        self.assertEqual(dot.locator('.bo').count(), 1)
        self.assertEqual(dot.locator('.dot').evaluate('e => getComputedStyle(e).opacity'), '1')
        self.assertEqual(dot.locator('.dot').evaluate('e => getComputedStyle(e).color'), 'rgb(42, 37, 34)')
