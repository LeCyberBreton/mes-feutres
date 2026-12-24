# Page projects and sharing

[Documentation](../index.md) › [Architecture](index.md) › [Projects](projects.md)

What is special about a project made from a « Ma photo mystère », how the sheet of the page keeps its settings and its previous result, how numbers are ticked while colouring, and how any project becomes a picture to share. Code: [`js/projects/`](../reference/js/projects/index.md) (`page-a4-*.js`, `done.js`, `table.js`, `share*.js`).

## The project

The floating save button of the sheet « Ma photo mystère » (`page-a4-fab.js`, `paSave` → `page-a4-proj.js`, `paProject`) makes a project, waits until its page is kept, closes the sheet and opens the project (`fresh`: the suggested name is highlighted). It is refused while a new threshold is computed, and in « Par taille » until the sharing out is checked (✓, `pasplit`). The project has with `a: 1`, the exact reading mode (`m` 3) and one colour per number of the page, `[hex, markerKey, null, null, n]`: the marker is the one printed in the legend, so it counts as chosen by hand, and `n` is the number on the page (`pjRows` gives it as `row.n`, and it survives a removed colour). Its thumbnail is the blank page drawn on a canvas (`paPageThumb`), the photo's when that fails.

The page itself (SVG text, PDF bytes, solution and, above 30 colours, the legend page) is too large for the notebook, so `page-a4-keep.js` keeps it in IndexedDB (`feutres-pages`, store `pages`, key = project id): `paKeepPut`, `paKeepGet`, and `paKeepPrune`, which forgets the pages of projects that are gone, each time a new page project is made. Every call resolves, never rejects: without IndexedDB, or on another device, the project shows its thumbnail and says the page is kept on the device that made it.

In the project sheet (`kind.js` → `paProjView`, markup in `page-a4-proj-html.js`) the page takes the place of the photo (`data-r="ppage"`), under the row of tone swatches, with short buttons **PDF**, **SVG**, **Légende** and **Solution** (`pjpdf`, `pjsvg`, `pjleg`, `pjsol`, see [mystery](mystery.md)); a tap opens it up close (« pazoom », whole page, ×2, ×4). The card « À racheter pour ce projet » comes first when markers are missing.

**Tone of the lines (2.35).** `mystery/out/tone.js` changes the colour of the frame, outlines and digits of a finished page: the SVG outline group is `<g class="mys-ink" …>`, and the PDF writes its stroke colour as a fixed 20-byte operator, so a new tone replaces bytes at the same place (offsets stay right). The sheet applies the tone of this device (`localStorage` `feutres-a4-ink`) to every result; the project keeps its tone in `ik`, and `page-a4-proj-tone.js` brings the kept page and the thumbnail back to `ik` on every display (so « Annuler » works). Pages made before 2.35 cannot change (`mysToneCan`).

**Settings and previous result (2.36).** The last settings are kept on this device (`page-a4-prefs.js`, `localStorage` `feutres-a4`, checked one by one on reading). « ← » keeps the result aside with its settings (`page-a4-prev.js`, `paSnap`); « Revenir au résultat » and « Autre résultat » bring it back. A result carries a number (`res.n`); the Worker answers a new threshold only for the result it computed (`wres`), otherwise the page is computed again. The card « Lecture des couleurs » becomes `paReadHTML`: the numbered palette of the page, without the photo controls.

## Sharing a project as a picture

The share button of the project sheet opens « pjshare » (`share.js`): `pjShareDraw` (`share-draw.js`) draws on a canvas, 1080 px wide on a paper background whatever the theme, the thumbnail (optional), the name, the progress (optional, from `dn`) and one line per colour (number, colour read for a photo, marker dot, brand and number, set, « épuisé », ✓), in two columns above 12 colours. The PNG goes to `navigator.share` with a file when `navigator.canShare` accepts one (not in the artifact), otherwise to `deliver`. Nothing leaves the device unless the person shares it.

## Numbers ticked and « À la table » (2.37)

`done.js` keeps the colours already coloured in `dn` (key `n12` on a page, `x,y` on a photo, so a removed or re-read colour keeps its tick); `pjRows` gives `row.dn`, the rows still to colour come first, and a bar shows the progress with « Marquer terminé » once all are ticked. `table.js` (« pjtable ») lists the same rows in large print, in the order of the boxes (`M.prods` → sets → `list`), and keeps the screen on, like every sheet that shows a page (see [screens](screens.md)).

## Video

The button « Vidéo » of the result (`page-a4-film.js`) opens [the video of the page](video.md), whose code is loaded on demand.

## Next

[Projects](projects.md) · [Mystery page](mystery.md) · [Reference of `js/projects/`](../reference/js/projects/index.md)
