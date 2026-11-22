/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The user guide in English, part 1: the app, what is new, searching, stock and shopping list.
 */

/**
 * The first sections of the guide in English: the app, what is new, searching, the stock and the shopping list.
 * @param {boolean} local - true when the data stays on this device
 * @returns {Array<Array>} [icon, title, html, open?]
 */
function helpStartEN(local) {
  const a = [];
  a.push(['book', 'What is this app for?', `
    <p><b>My markers</b> is your notebook for coloring markers: free, no account, no ads. Each set (GuangNa, Flysea, Languo, Chen Rui…) is stored with all its numbers, shown as dots in the marker’s color.</p>
    <p>For each number, you note how many spares you have <b>in stock</b>, whether it is <b>out of stock</b> (you no longer have it) and whether you want to <b>buy it again</b>. A photo of a coloring page tells you which markers in your collection come closest.</p>${local ? '\n    <p>Your data stays <b>on this device</b>: nothing is sent, nothing is tracked.</p>' : ''}${legendHTML()}`, true]);
  a.push(['spark', 'What’s new in version 2.9', `
    <ul><li><b>What to buy?</b>: in a project, the app looks for the sets of the catalogue (three at most) that would cover the colors your markers do not cover, and lets you add them to your shopping list.</li>
    <li><b>By range</b>: in “Find by color”, the closest marker of every range, to find the equivalent of a color from one brand to the next.</li>
    <li><b>Measure my range</b> (⋯ menu): the real color of the ink of your markers, read from a photo of small swatches.</li>
    <li><b>Delete a set</b>, with a double confirmation; ⋯ › Deleted sets puts it back.</li>
    <li>Photos are read more robustly: a page lying on a table, a photo taken in dim light.</li></ul>`]);
  a.push(['search', 'Finding a marker', `
    <p>On the home screen, tap a set to open it. In the search bar, type a <b>number</b> (e.g. 612), a <b>color</b> (e.g. “blue”) or a word from your <b>notes</b>.</p>
    <ul><li>The <b>All · Out of stock · In stock · Buy later</b> buttons (and <b>Favorites</b>, <b>With note</b> when there are some) filter the list.</li>
    <li><b>Color</b> keeps a single family: red, blue, beige…</li>
    <li><b>Hue</b> sorts the dots by color.</li>
    <li>The three boxes at the top of the home screen show, at a glance, every marker that is out of stock, in stock or to buy, across all your sets.</li></ul>`]);
  a.push(['layers', 'Keeping track of your stock', `
    <p>Tap a dot to open its card:</p>
    <ul><li><b>In stock</b>: the − and + buttons count your spare markers.</li>
    <li><b>I’ve run out</b>: the marker is marked as out of stock (pale dot with a cross). “I have it again” undoes it.</li>
    <li><b>Buy later</b>: adds it to your shopping list.</li>
    <li><b>Previous / Next</b>: jump to the neighboring number without closing the card.</li></ul>`]);
  a.push(['bag', 'Shopping list', `
    <p><b>Shopping</b>, in the bottom bar, gathers the markers that are out of stock and those marked “buy later”.</p>
    <ul><li><b>− / +</b>: how many of each marker to buy.</li>
    <li><b>Sets to buy</b>: the ones you add from “What to buy?” or from a marker suggestion are on the list too, and in the shared list.</li>
    <li><b>Bought</b>: the marker leaves the list and your stock goes up by the quantity bought. <b>All bought</b> does the same for a whole set. “Undo” fixes a mistake.</li>
    <li><b>Price and link</b>, under the set name: enter the price of one marker and the address of the page where you buy it. The total of the list adds itself up, and the link opens with one tap.</li>
    <li><b>Share</b> or <b>Copy</b>: the full list (quantities, prices, links) to send in a message or take to the shop.</li></ul>`]);
  return a;
}
