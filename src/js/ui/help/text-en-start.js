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
  a.push(['spark', 'What’s new in version 2.32', `
    <ul>${STANDALONE ? '<li><b>Install the app on your phone</b>: the home screen offers it, with the steps for your phone; they stay under ⋯ › Install the app.</li>' : ''}
    <li><b>A4 page</b>: <b>Create a project</b> is at the top of the result; closing without it asks first whether to save.</li>
    <li><b>The app has a new address</b>: <b>mes-feutres.lecyberbreton.workers.dev</b>. Your notebook is tied to the address: at the old one, make a backup (⋯ › Backup and restore), then restore it at the new one. The A4 pages kept with a project are not in the backup.</li>
    <li><b>The A4 page is calculated faster</b>, exactly the same: about a third less time in Precise and Ultra, and half again for a new calculation where only the number of colors or the markers change.</li>
    <li><b>The A4 page calculation no longer freezes the screen</b>: it runs on its own, the <b>Stop</b> button answers at once, the screen stays on during the calculation, and if the phone went to sleep anyway, the calculation starts again when you come back.</li>
    <li><b>Ultra level of detail</b>: after <b>Precise</b>, the most detailed A4 page, with very small areas and very small digits; color it with a magnifier. The level of detail now goes from <b>Normal</b> to <b>Ultra</b> (<b>Fast</b> is no longer offered), then <b>Stained glass</b>.</li>
    <li><b>Precise keeps details better</b>: a guitar neck no longer turns into a white patch, reflections are smoothed better and dark colours told apart better.</li>
    <li><b>The calculation says what it is doing</b>: under « step 3 of 10 », the name of the step (choosing the markers, tracing the outlines…).</li>
    <li><b>See the solution without the outlines</b>: in the solution of an A4 page, the switch <b>Hide the outlines and the numbers</b> keeps only the colored picture; “Save the solution” saves what is shown.</li>
    <li><b>Straighten to A4</b>: when you straighten the photo, choose <b>A4 portrait</b> or <b>A4 landscape</b>. The zone then keeps the proportions of an A4 sheet: drag it to move it, pull a corner to make it bigger or smaller (it follows the diagonal). The page takes the orientation chosen.</li>
    <li><b>One bar, at the bottom</b>: <b>Projects</b>, <b>Collection</b>, <b>Shopping list</b> and <b>Menu</b>, with the number of projects, sets and markers to buy. The tabs at the top and the Scan button are gone.</li>
    <li><b>The picture button of Projects</b> loads a picture or a photo, then offers to find its markers or to turn it into an A4 page.</li>
    <li><b>Straighten a vertical photo</b> without scrolling: the photo fits the screen and the buttons stay in view.</li>
    <li><b>The shopping list by supplier</b>: at the top of the shopping list, three choices, and a sentence below that says what the chosen one does. <b>Set prices</b> uses the price given to each set in the list. <b>Cheapest</b> shares the markers between your suppliers to pay as little as possible, <b>shipping costs</b> included (eight suppliers tried at most); in the comparison, “The cheapest for each marker” leaves shipping out. <b>One supplier only</b> buys everything in one place. The total is always shown at the bottom, with the detail per supplier; a swap button changes the supplier of a marker; each supplier has “Copy” and “All bought”. On a marker’s card, switch off <b>Sold here</b> for a supplier that does not sell it.</li>
    <li><b>Several ranges on one coloring</b>: tick acrylic, gel pens, alcohol… to combine them on an A4 page or in a project. <b>Glitter</b> is never chosen by itself; with <b>Glitter as accents</b> you swap a marker for a glitter one yourself.</li>
    <li><b>By color or by size</b>: the closest marker for each color, or one range for the small areas (gel) and another for the large ones (acrylic). On an A4 page the whole drawing is shown with the small areas hatched and the threshold changes without computing the page again; on a project, add the photo of the whole coloring.</li>
    <li><b>Types of set</b> (standard, glitter, metallic, neon, pastel, or your own) in the form of a set.</li>
    <li><b>Suppliers</b> (Menu ⋯ › Suppliers): a list of your own, apart from brands; on each marker, a price and a link per supplier, the best price marked, and “Same price for the whole set”.</li>
    <li><b>Guided tours by theme</b>: Menu ⋯ › Guided tours, the A4 page, ranges and sizes, suppliers.</li>
    <li><b>About</b>: the release notes and a link to report a problem. Reminder: the A4 pages kept with a project are not in the backup.</li>
    <li><b>See the solution</b> of an A4 page: the picture already colored, guarded by a question and a little sum so the surprise is not spoiled; the outlines and the numbers can be hidden.</li>
    <li><b>Save on your phone</b>: the PDF and the SVG of the A4 page are downloaded to the phone (on an iPhone, choose « Save to Files »).</li>
    <li><b>An A4 page project opens on the blank page</b>, to enlarge or save again; <b>Color reading</b> shows the numbered palette of the page.</li>
    <li><b>A more faithful Precise</b>: thin light lines (a binding, frets) are kept as areas to leave white, and corners stay sharp. It takes a little longer.</li>
    <li><b>6 to 99 colors</b> for the A4 page (6, 10, 20, 30, 50, 70 or 99): closer to the photo with a large range, or harder to color. Up to 30, the legend goes where it leaves the most room for the drawing; above, it moves to a 2nd page of the PDF (and to a second SVG), unless the photo gives fewer and leaves room.</li>
    <li><b>A closer A4 page</b>: the <b>Precise</b> level of detail makes many small areas, all numbered; <b>Stained glass</b> turns the leads of a stained glass or of an outlined drawing into areas to color with your darkest marker.</li>
    <li><b>Mystery coloring</b>: every area is cut into cells of 18, 13, 9, 6, 4 or 3 mm; the picture only shows once colored. With the smallest ones the digits go down to about 1.3 mm: color with a magnifier and good light.</li>
    <li><b>Straighten the photo</b>: in <b>Free</b> mode, drag the 4 corners onto the edges of the picture, they are found by themselves on a plain background; in <b>A4 portrait</b> or <b>A4 landscape</b>, you frame a zone with the proportions of an A4 sheet.</li>
    <li><b>A4 coloring page</b>: in <b>Projects</b>, tap the picture button, then « A4 coloring page », to turn a photo into a numbered page ready to print (PDF or SVG), using the markers of your collection. It is made on your phone, offline.</li>
    <li>Choose the orientation, the level of detail, the number of colors, and keep only the markers you have in stock.</li>
    <li><b>Create a project</b> keeps the list of markers used.</li></ul>`]);
  a.push(['search', 'Finding a marker', `
    <p>On the home screen, tap a set to open it. In the search bar, type a <b>number</b> (e.g. 612), a <b>color</b> (e.g. “blue”) or a word from your <b>notes</b>.</p>
    <ul><li>The <b>All · Out of stock · In stock · Buy later</b> buttons (and <b>Favorites</b>, <b>With note</b> when there are some) filter the list.</li>
    <li><b>Color</b> keeps a single family: red, blue, beige…</li>
    <li><b>Hue</b> sorts the dots by color.</li>
    <li>The three small pills under the title show, at a glance, every marker that is out of stock, in stock or to buy, across all your sets.</li></ul>`]);
  a.push(['layers', 'Keeping track of your stock', `
    <p>Tap a dot to open its card:</p>
    <ul><li><b>In stock</b>: the − and + buttons count your spare markers.</li>
    <li><b>I’ve run out</b>: the marker is marked as out of stock (pale dot with a cross). “I have it again” undoes it.</li>
    <li><b>Buy later</b>: adds it to your shopping list.</li>
    <li><b>Previous / Next</b>: jump to the neighboring number without closing the card.</li></ul>`]);
  a.push(['bag', 'Shopping list', `
    <p><b>Shopping list</b>, in the bottom bar, gathers the markers that are out of stock and those marked “buy later”.</p>
    <ul><li><b>− / +</b>: how many of each marker to buy.</li>
    <li><b>Sets to buy</b>: the ones you add from “What to buy?” or from a marker suggestion are on the list too, and in the shared list.</li>
    <li><b>Bought</b>: the marker leaves the list and your stock goes up by the quantity bought. <b>All bought</b> does the same for a whole set. “Undo” fixes a mistake.</li>
    <li><b>Price and link</b>, under the set name: enter the price of one marker and the address of the page where you buy it. The total of the list adds itself up, and the link opens with one tap.</li>
    <li><b>Share</b> or <b>Copy</b>: the full list (quantities, prices, links) to send in a message or take to the shop.</li></ul>`]);
  return a;
}
