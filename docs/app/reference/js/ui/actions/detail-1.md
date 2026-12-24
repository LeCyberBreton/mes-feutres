# js / ui / actions

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [actions](index.md)

### `registry.js`

The ACT and IN registries and two helpers shared by handlers.

- **`ACT`** — Click handlers keyed by data-act. Each is called as handler(t, L, e): t = the clicked element, L = its layer (or null), e = the event.
- **`IN`** — Input handlers keyed by data-in. Each is called as handler(t, e): t = the field that changed, e = the event.
- **`armed(L, key, btn, label, fn)`** — Two-step confirmation: the first touch relabels the button, a second touch within four seconds runs the action.
  - `L` `Layer` — the sheet (layer) the function works on
  - `key` `string` — name of the flag kept in L.props
  - `btn` `Element` — the button
  - `label` `string` — text shown while armed
  - `fn` `Function` — the action
- **`copyText(txt, okMsg)`** → `Promise<boolean>` — Copies a text to the clipboard and shows a message.
  - `txt` `string` — the text
  - `okMsg` `string` — message shown

### `nav.js`

Handlers for navigation: open a sheet, close, tiles, language.

- **`ACT.prod(t)`** — Opens the product sheet of a card (data-pid; data-sid; data-q keeps the home search).
- **`ACT.close(t, L)`** — Closes the sheet the button is in.
- **`ACT.mk(t)`** — Opens the marker card of a dot (data-set, data-num; data-more: with « Plus » unfolded, to reach a price or a note).
- **`ACT.help()`** — Opens the user guide.
- **`ACT.tour()`** — Starts the guided tour.
- **`ACT.tours()`** — Opens the choice of guided tours.
- **`ACT.about()`** — Opens the About sheet.
- **`ACT.legal()`** — Opens the legal notice.
- **`ACT.tourno()`** — Dismisses the tour invitation for good (flags t and w).
- **`ACT.bkopen()`** — Opens the backup sheet.
- **`ACT.tile(t)`** — Opens the list behind a home tile (data-k: out, res or cart).
- **`ACT.find()`** — Opens « Trouver par couleur ».
- **`ACT.tab(t)`** — « Accueil » or « Feutres », in the bottom bar and on the home screen (data-k: pro or col): clears the search, shows the section, back to the top.
- **`ACT.pjfind()`** — « Trouver les feutres d’un coloriage »: opens the photo chooser.
- **`ACT.lang()`** — Opens the language menu.
- **`ACT.mi(t, L)`** — Closes the menu and runs the action of the item that was touched (data-i).
- **`ACT.newset()`** — Opens the « new set » form, then the sheet of the new product.

### `menu.js`

Handler of the main menu (⋯).

- **`ACT.hmenu()`** — Opens the main menu (⋯ on the home screen), in groups: find, the collection, buying, the data, settings and help.

### `find.js`

Handlers of « Trouver par couleur ».

- **`ACT.fstock(t, L)`** — Colour search: toggles « only the ones I have ».
- **`ACT.fmore(t, L)`** — Colour search: shows ten more results.
- **`ACT.mfind(t)`** — Opens the colour search from a marker card (data-hex, data-key, data-stock).
- **`ACT.mrange(t)`** — Opens the « by range » view from a marker card (data-hex, data-key, data-stock).
- **`ACT.fview(t, L)`** — Colour search: switches between the list and the « by range » view (data-v).
- **`ACT.fown(t, L)`** — « By range »: what to look at (data-v: all, mine, buy).
- **`ACT.flvl(t, L)`** — « By range »: how exact the markers have to be (data-v: index in RANGE_LEVELS).
- **`ACT.fkd(t, L)`** — « By range »: the kind of marker (data-v, empty for all).

### `product.js`

Handlers of the product sheet.

- **`ACT.setsel(t, L)`** — Selects another set in a product sheet.
- **`ACT.filt(t, L)`** — Applies a filter chip (data-f).
- **`ACT.sort(t, L)`** — Toggles number order / hue order.
- **`ACT.fam(t, L)`** — Keeps one colour family (data-f); the same one again, or none, shows every colour.
- **`ACT.pmenu(t, L)`** — Opens the ⋯ menu of a product sheet.
- **`ACT.qc(t, L)`** — Starts the quick colour mode on the current set, at the first marker without a colour.
- **`ACT.addset(t, L)`** — Opens the « new set » form for the current product.
- **`ACT.editset(t, L)`** — Opens the « edit set » form for the current set.

### `marker.js`

Handlers of the marker card.

- **`ACT.adj(t, L)`** — Changes the reserve of the open marker by data-d.
- **`ACT.buy(t, L)`** — Toggles « À acheter » for the open marker.
- **`ACT.mkmore(t, L)`** — « Plus »: unfolds or folds the rest of the card.
- **`ACT.fav(t, L)`** — Toggles the favourite star of the open marker.
- **`ACT.out(t, L)`** — Marks the open marker as épuisé (with undo).
- **`ACT.unout(t, L)`** — Marks the open marker as available again (with undo).
- **`ACT.mgo(t, L)`** — Jumps to another marker (a « couleurs proches » cell) inside the same sheet.
- **`ACT.mnav(t, L)`** — Goes to the previous or next marker of the set (data-d).
- **`ACT.rmnum(t, L)`** — Hides the number from the set (with undo).
- **`ACT.color(t, L)`** — Opens the colour editor of the open marker.

### `editor.js`

Handlers of the colour editor and the quick colour mode.

- **`ACT.ctab(t, L)`** — Switches the editor tab (data-t).
- **`ACT.cpal(t, L)`** — Picks a palette colour in the editor (data-hex).
- **`ACT.crestore(t, L)`** — Puts back the colour the editor started with.

[← index.md](index.md) · [detail-2.md →](detail-2.md)
