/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The user guide in English, part 2: colours, photos, notes and export.
 */

/**
 * The sections of the guide in English about colours: dot colours, the photo of a colouring page, notes, finding by colour and export.
 * @returns {Array<Array>} [icon, title, html, open?]
 */
function helpToolsEN() {
  const a = [];
  a.push(['palette', 'The colors of the dots', `
    <p>Many dots already have their color, read from screenshots: it is <b>approximate</b>. The <b>dashed gray</b> dots have no color yet: it is up to you to set them.</p>
    <ul><li><b>A single marker</b>: tap its dot, then <b>More</b> and <b>Color</b>.</li>
    <li><b>Several in a row</b>: open the set and tap <b>Set colors</b> (or ⋯ › Set colors). The app moves on to the next number by itself.</li>
    <li><b>From a photo of your ink</b>: ⋯ › <b>Measure my range</b>. Color a small swatch with each marker on white paper, in the order of the numbers, in a column from top to bottom, then photograph the sheet from above in full light. The app reads the ink color; you check the flagged rows, then save (“Undo” fixes a mistake).</li></ul>
    <p>The color editor has three tabs:</p>
    <ul><li><b>Palette</b>: tap the closest color.</li>
    <li><b>Fine tuning</b>: three sliders (Hue, Saturation, Lightness) and − / + buttons to adjust one step at a time. You can also type a #RRGGBB code.</li>
    <li><b>Photo</b>: pick a photo of your color chart (or a screenshot of one), then tap the color you want. Zoom in to aim precisely.</li></ul>
    <p class="tip">For a faithful photo: daylight, no flash, camera held flat.</p>`]);
  a.push(['camera', 'Finding the markers for a coloring page', `
    <p>Many coloring pages have a <b>palette of color dots</b> printed above the drawing. Take a photo of it: the app reads the colors and looks, across <b>all your sets</b>, for the markers that come closest.</p>
    <ul><li>In <b>Home</b> (bottom bar), tap “Find the markers for a coloring page”, then take or pick a photo (or ⋯ › Photo of a color chart).</li>
    <li>Each dot that is found gets a suggested marker, with how close it is. If the closest one is <b>out of stock</b>, the app suggests the one you still have.</li>
    <li><b>⇄</b> picks another marker, <b>✕</b> removes a color, and tapping the photo adds a dot that was missed.</li>
    <li><b>Color reading</b>, under the project name: <b>Auto</b> takes the paper as white and corrects the lamp and the shadows, <b>Manual</b> lets you tap something white on the photo, <b>None</b> keeps the camera’s colors. For a screenshot or a PDF, choose <b>Screenshot</b>: the colors are exact. These settings only work while the photo is open. For a project made with <b>My mystery photo</b>, it shows the numbered palette of the page, and the blank page is shown at the top of the project, ready to be saved again.</li>
    <li><b>What to buy?</b>: when some colors have no marker close enough in your collection, a card says so and suggests the sets of the catalogue that would cover them (three at most, of the project’s type). <b>Add to the shopping list</b> to remember it, <b>I have it</b> if you already do.</li>
    <li>When two markers are almost equally close, a <b>Hesitation</b> line appears: <b>Compare</b> shows them side by side, large, with their gap.</li>
    <li><b>Marker type</b>, above the list: acrylic, alcohol or gel, never mixed. The app starts with the type you own the most of. A product’s type is set on its sheet (⋯ › Edit the product).</li>
    <li>The project is kept with its name, notes, status (in progress, done) and a thumbnail of the photo: tap it to enlarge. Markers that are out of stock are already on your shopping list.</li></ul>
    <p>On a marker’s card, under <b>More</b>, <b>Similar colors</b> shows its neighbors in all your sets.</p>
    <p class="tip">For a faithful reading: daylight, no flash, page held flat. The photo is analyzed on your phone and is not sent anywhere.</p>`]);
  a.push(['palette', 'My mystery photo', `
    <p>A photo becomes a numbered page to color with your markers, ready to print. In <b>Home</b>, tap <b>Turn my photo into a coloring page</b>, then choose a photo.</p>
    <ul><li>The photo comes first, then <b>Detail</b> and <b>Number of colors</b>; the rest (ranges, orientation, mystery coloring, stock) is folded under <b>More options</b>, summed up in one line. The round button chooses the photo, then <b>creates the page</b>. Your last settings come back for the next page; <b>Default settings</b> clears them.</li>
    <li><b>Straighten</b>: in <b>Free</b>, drag the 4 corners onto the edges of the picture; in <b>A4 portrait</b> or <b>A4 landscape</b>, frame a zone with the proportions of a sheet.</li>
    <li><b>Detail</b>: from <b>Normal</b> to <b>Ultra</b>, more and more detail and smaller digits (have a magnifier at hand). <b>Stained glass</b> suits drawings with black outlines. <b>Faces</b> finds the faces on your phone, gives them most of the colors and simplifies the background; irises, pupils and teeth keep a marker of their own, and the small circle without a number in the eye stays white: it is the reflection that brings the look to life. For softer skin, tick several ranges: there are more skin tones then. The larger the face on the page, the more detail it gets: crop with <b>Straighten</b>.</li>
    <li><b>6 to 99 colors</b>; above 30, the legend goes to a 2nd page. You can keep only the markers you have in stock.</li>
    <li><b>Mystery coloring</b>: areas are cut into cells from 18 to 3 mm; the picture only shows once colored.</li>
    <li>The page is made on your phone, even without a connection. The screen stays on; stay in the app until the end. If you close the window, the app first asks whether to stop.</li>
    <li><b>Lines</b>: above the page, choose the color of the outlines and numbers (three beiges, three grays), so they show less through the coloring. You can change it later, in the project.</li>
    <li><b>White areas</b>: “Hide the numbers of the white areas” removes the numbers of the areas left blank or colored with a white marker.</li>
    <li>Tap the page to see it larger (<b>×2</b>, <b>×4</b>) and read the smallest numbers before printing.</li>
    <li>The round button (floppy disk) <b>saves the project</b> and opens it: there you find <b>PDF</b>, <b>SVG</b>, <b>Legend</b> (above 30 colors) and the markers to buy again (on an iPhone, “Save to Files”). The ← arrow goes back to the settings without losing the page: <b>Back to the result</b> finds it again, and after a new calculation <b>Other result</b> switches between the two so you keep the better one.</li>
    <li><b>Video</b>, under the finished page: your photo becomes a numbered page, then colors itself marker by marker, in twelve seconds. It is made on your phone; keep the app on the screen, then <b>Share</b> or <b>Save the video</b>. Make it before you save the project, which does not keep the photo. It shows the solution. The button does not show if your browser cannot make a video.</li>
    <li><b>Solution</b> shows the colored picture, after a question; <b>Show the numbers of the areas</b> writes them over the colors, in black or white so they stay readable (tap the picture to zoom). The outlines and the numbers can also be hidden.</li></ul>
    <p>While coloring, <b>tick the numbers</b> in the project (tap the number); <b>At the table</b> shows the markers in large print, in the order of the sets. The screen stays on while the coloring page or its solution is shown. The share button at the top of the project turns it into a picture to send.</p>
    <p class="tip">The full coloring page of a project stays on this device: it is not in the backup.</p>`]);
  a.push(['bag', 'Ranges, sizes and suppliers', `
    <p>A coloring can combine <b>several ranges</b> (acrylic, gel pens, alcohol…): tick them on the « Ranges to combine » card of a project or an A4 page. <b>Glitter</b> is never chosen by itself; with « Glitter as accents », the ⇄ button of a row also offers close glitter markers.</p>
    <ul><li><b>By color</b> takes the closest marker; <b>By size</b> puts one range on the small areas (gel) and another on the large ones. For a project, add the photo of the whole coloring: the size of the areas is <b>estimated</b> and can be corrected row by row. On an A4 page the sizes are exact: after the calculation the small areas are hatched on the page, the threshold moves without computing the page again, then you confirm with <b>✓</b> before saving.</li>
    <li>The <b>type of a set</b> (standard, glitter, metallic, neon, pastel, or your own) is set in its form.</li>
    <li><b>Suppliers</b> (⋯ › Suppliers): your shops, with shipping and free shipping. Each marker has a price and a link there. In “Shopping”, <b>Cheapest</b> looks for the <b>best total</b>, shipping included; <b>One supplier only</b> buys everything in one place. On a marker’s card, <b>Sold here</b> is switched off for a supplier that does not sell it.</li></ul>
    <p class="tip">Guided tours by theme explain it step by step: ⋯ › Guided tours.</p>`]);
  a.push(['star', 'Notes and favorites', `
    <p>On a marker’s card, under <b>More</b>:</p>
    <ul><li><b>Favorite</b>: puts a ★ star on its dot. Find them with a set’s <b>Favorites</b> button, or with ⋯ › <b>My favorites</b> for all sets.</li>
    <li><b>Note</b>: write whatever you like (“perfect for skies”, “buy again at…”). It saves by itself. The <b>With note</b> button and the search find it.</li></ul>`]);
  a.push(['palette', 'Finding a color', `
    <p>On the home screen, tap the <b>palette</b> next to the search bar (or ⋯ › Find by color).</p>
    <ul><li>Pick a color: from the <b>palette</b>, with <b>fine tuning</b>, by typing a #RRGGBB code, or on a <b>photo</b> (a flower, a fabric, a picture…).</li>
    <li>The markers of <b>all your sets</b> are listed from the closest to the farthest, with how close they are.</li>
    <li><b>Only the ones I have</b> leaves out the markers that are out of stock.</li>
    <li><b>By range</b> shows the closest marker of every range (GuangNa, Flysea…): the equivalent of the color from one brand to the next. Buttons set how close it must be, what you have or not, and the marker type.</li></ul>`]);
  a.push(['down', 'Exporting your color chart', `
    <p>⋯ › <b>Export the color chart</b> (or ⋯ › Export this set, inside a set) creates:</p>
    <ul><li>a <b>PDF to print</b>: each set as numbered color dots, the markers out of stock crossed out;</li>
    <li>a <b>CSV</b> file for a spreadsheet: color, stock, out of stock, to buy, favorite and note for every marker.</li></ul>`]);
  return a;
}
