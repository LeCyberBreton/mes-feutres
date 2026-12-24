# js / ui / actions

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [actions](index.md)

### `editor.js` (continued)

- **`ACT.phz(t, L)`** — Zooms the photo in or out (data-d).
- **`ACT.phtap(t, L, e)`** — Reads the colour where the photo was touched.
- **`ACT.csave(t, L)`** — Saves the editor colour as the colour of the marker.
- **`ACT.creset(t, L)`** — Removes the personal colour of the marker (catalogue colour or none again).
- **`ACT.qpick(t, L)`** — Quick mode: picks a palette colour for the current number and moves on.
- **`ACT.qmove(t, L)`** — Quick mode: previous or next number (data-d).
- **`ACT.qskip(t, L)`** — Quick mode: skips to the next number.
- **`ACT.qok(t, L)`** — Quick mode: saves the working colour and moves on.

### `cart.js`

Handlers of the shopping list.

- **`ACT.cqty(t)`** — Changes the quantity to buy of a marker (data-d).
- **`ACT.cbought(t)`** — Records one marker as bought (with undo).
- **`ACT.cboughtall(t)`** — Records every marker of a set as bought (with undo).
- **`ACT.cunbuy(t)`** — Removes a marker from the shopping list (with undo): « acheter plus tard » is turned off, and an épuisé marker stays épuisé but is no longer to buy.
- **`ACT.cprice(t)`** — Opens the price and link form of a set.
- **`ACT.cclear(t, L)`** — Clears the price and link of a set (with undo).
- **`ACT.fchip(t, L)`** — Copies a suggestion chip (a currency, say) into its form field.
- **`ACT.cshare()`** — Shares the shopping list (share sheet), or copies it.
- **`ACT.ccopy()`** — Copies the shopping list.

### `cart-sup.js`

Handlers of the shopping list by supplier.

- **`cartGroupOf(id)`** → `?Object` — The group of the plan being shown that belongs to a supplier.
  - `id` `string` — the supplier id
- **`ACT.cmode(t, L)`** — Chooses how the list is read: by set, by supplier (the cheapest or the best total) or one supplier.
- **`ACT.cone(t, L)`** — Chooses one supplier for the whole list (and reads the list that way).
- **`ACT.ccmp(t, L)`** — Opens or closes the comparison of the suppliers.
- **`ACT.cgbought(t)`** — Records every marker of a supplier as bought (with undo).
- **`ACT.cgcopy(t)`** — Copies the order of one supplier.
- **`ACT.cmove(t)`** — Changes the supplier of one marker in the list by supplier (a menu: automatic, or a supplier that sells it).

### `export.js`

Handlers of the export sheet.

- **`ACT.xscope(t, L)`** — Chooses what is exported: this set or all of them.
- **`ACT.xmark(t, L)`** — Toggles « barrer les feutres épuisés » on the PDF.
- **`ACT.xpdf(t, L)`** — Creates and delivers the PDF colour chart.
- **`ACT.xcsv(t, L)`** — Creates and delivers the CSV table.

### `forms.js`

Handlers of the form sheets.

- **`ACT.fsubmit(t, L)`** — Submits a form: reads the fields, shows the error or closes the sheet.
- **`ACT.newtype(t, L)`** — Opens the form that adds a type of set, from the form of a set.
- **`ACT.unhide(t, L)`** — Shows again the hidden numbers of a set.
- **`ACT.delset(t, L)`** — Closes the « edit set » form and opens the sheet that asks twice before the set is deleted.

### `backup.js`

Handlers of the backup sheet.

- **`ACT.bkcopy(t, L)`** — Copies the backup text.
- **`ACT.bkdl()`** — Saves or shares the backup file.
- **`ACT.bkcheck(t, L)`** — Checks the pasted or chosen backup and shows what it contains.
- **`ACT.bkmerge(t, L)`** — Adds what is missing from the backup to the data (nothing else changes).
- **`ACT.bkmergeb(t, L)`** — Merges the backup into the data; its values win where both differ.
- **`ACT.bkapply(t, L)`** — Replaces all the data by the backup (touch twice to confirm; with undo).

### `inputs.js`

Input handlers (IN): fields that react while typing or when a file is chosen.

- **`IN.note(el, e)`** — Marker note field: saved shortly after the last key, and at once when the field is left.
- **`IN.hq(el)`** — Home search field.
- **`IN.pq(el)`** — Product search field.
- **`IN.nums(el)`** — Live preview under a numbers field (« = 120 feutres »).
- **`IN.hex(el)`** — Hex code field of the editor.
- **`IN.sl(el)`** — A slider of the editor.
- **`IN.phfile(el)`** — A photo chosen in the editor.
- **`IN.bkfile(el)`** — A backup file chosen in the backup sheet.
- **`IN.kguess(el)`** — Name or brand typed in a product form: the choice « Type de feutres » follows what the text says, until the person has chosen one.
- **`IN.kset(el)`** — The person chose a kind of marker in a product form: it is no longer guessed from the name.
- **`IN.qgo(el)`** — Quick mode: the « go to number » field.


[← detail-1.md](detail-1.md)
