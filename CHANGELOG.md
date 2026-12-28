# Changelog

All notable changes to **Mes feutres · My markers**. [Français](CHANGELOG.fr.md)

## 2.58 — 2026-12-28

### Added
- **Network error reports**: “Legal notice and data” explains that, if the connection to the site fails, your browser may send a technical report to the host, what it contains and why. Your notebook and your photos are never part of it.

### Under the hood
- These reports come from the `nel` and `report-to` headers that Cloudflare adds to the responses: the app does not turn them on and works as before. The data register (`20_projet.md`) lists them.

## 2.57 — 2026-12-24

### Added
- **Your photo colors itself, on video**: once the page is ready in “My mystery photo”, the **Video** button makes a vertical film of twelve seconds, without sound: the photo becomes a numbered page, then colors itself marker by marker. The app first says that the video shows the solution. Then “Share”, “Save the video” (MP4) or “Play again”.
- The video is made on the device, nothing is sent. The button only shows if the browser can make a video.

### Changed
- Under the finished page, “Video” and “Solution” are on their own line, beside the save button and no longer under it.

### Under the hood
- Code of the video in `src/js/film/`: frames drawn on a canvas, encoded in H.264 by WebCodecs, then put in an MP4 file written by hand, without any dependency. It is served as `video.js`, loaded the first time it is asked for, then kept for offline use: the public page only grows by about 1 KB.

## 2.56 — 2026-12-24

### Added
- **A question before a calculation is stopped**: tapping beside the window, the cross, Escape or the back button asks “Stop working on this photo?” while the calculation goes on. The browser also asks before the page is left or reloaded, when it can.
- **The screen stays on** while a photo is turned into a page, and as long as a coloring page, its project or its solution is shown, as in “At the table”. If the browser refuses, the calculation screen says so.

### Under the hood
- One screen lock for the whole app (`ui/core/awake.js`), asked for again when the app comes back and at each touch if it was refused.

## 2.55 — 2026-12-24

### Changed
- **Progress on the project cards**: under each thumbnail of “My other projects”, “7 of 18” shows in full. The text could be cut. “Continue” keeps the whole sentence.

## 2.54 — 2026-12-24

### Added
- **Choose a color**: a row of round buttons above the dots of a set keeps only the reds, the blues, the beiges… It replaces the small “Color” filter.

### Changed
- **Simpler marker card**: its color very large with its name, its stock, “I’ve run out” and “Buy later”. Favorite, color, price, note and similar colors are under “More”.
- The note of a marker and its star show at the top of the card; the replacements of a marker out of stock show at once.

## 2.53 — 2026-12-24

### Added
- **Home screen “What would you like to do?”**: three big choices, always there: find the markers for a coloring page, turn my photo into a coloring page, see my markers.
- **Continue**: the last unfinished project and how far it is (“7 of 18 colored”), before the other projects.

### Changed
- **Bottom bar**: Home, Markers, Shopping and Menu replace Projects, Collection, Shopping list and Menu. Only “Shopping” keeps a number.
- The search, the three counters and the + button are in “Markers”.
- The first guided tour ends on the home screen.

### Removed
- The picture button and its question “What to do with this picture?”: both uses are now directly on the home screen.

## 2.52 — 2026-12-24

### Added
- **“Large” display** (Menu › Display): text and buttons about 30% larger, four dots per row. The first tour offers it too. The choice stays on the device.

### Changed
- **Larger text everywhere**: no ordinary text under 14 px any more, and the text you read is now 16 px. The app also follows the text size set in the browser.
- **Buttons easier to touch**: at least 44 px, including − and + in “To buy”.
- **Numbers easier to read**: in black or white depending on the color of the marker. A marker out of stock turns pale and keeps its cross, but its number stays sharp.
- **Messages stay longer**: 5 seconds, and 12 seconds when you can undo.
- On a phone, the name of a marker in a project goes under its dot, over the full width.

### Fixed
- The browser’s back step could leave the app when a sheet opened right after another one closed.

### Under the hood
- Text sizes in `rem`, smallest side of a target in `--tap` (`base/size.css`), setting `feutres-size` (`ui/menu/size.js`).
- Texts of the guided tours in `visite.js`, loaded when a tour starts and kept for offline use: the public page loses about 11 KB.

## 2.51 — 2026-12-24

### Removed
- **No more sum before the solution** of “My mystery photo”: it opens as soon as you answer “Yes, show me”. The question “Do you really want to see the solution?” stays, so that the surprise is not spoiled by accident.

### Under the hood
- `page-a4-sol.js` and `page-a4-sol-kind.js`: the step of the sum (`paSolQuiz`, `paSolRight`, `pasolok`) is gone, with its texts and its style.

## 2.50 — 2026-12-24

### Added
- **Numbers on the solution** of “My mystery photo”: “Show the numbers of the areas” writes the number of each area over the colored picture, in black or white depending on the color, so that it stays readable. Works with projects already saved too. “Save the solution” keeps the numbers shown.

### Changed
- **Solution up close**: it now enlarges ×2 and ×4, like the page to color.

### Under the hood
- `page-a4-sol-nums.js` reads the digits of the blank page and the colors of its legend again: nothing new is stored. The contrast between a number and its color is at least 4.5.

## 2.49 — 2026-12-24

### Fixed
- **The app also opens when the network does not answer**: in airplane mode with a VPN on, or with a very weak network, it stayed stuck. It now opens its copy after two to three seconds.

### Under the hood
- Service worker (`src/html/sw.js`): a time limit for the network (`PATIENCE`), shortened once the network is known to be mute.

## 2.48 — 2026-12-24

### Added
- **Legal notice and data** (Menu › About and license): who publishes and hosts the app, what happens to your data, your rights and how to write to the publisher.
- **Source code**: the link is back in “About”.

### Under the hood
- Strict security headers, written by the build (`_headers`); the end-to-end tests run with them.
- The app has a single storage mode, the device. Nothing changes in the notebooks already saved.

## 2.47 — 2026-12-22

### Changed
- **Background a little closer to the photo in “Faces” mode** of “My mystery photo”: as in Precise and Ultra since 2.46, it can use markers of closer shades. About 4% more areas; skin, eyes and hair keep their settings.

### Under the hood
- Smallest distance between two markers of the background (`mysFaceShares`): 3 instead of 5.

## 2.46 — 2026-12-22

### Changed
- **Softer gradients** in “My mystery photo”, in Precise, Ultra and Stained glass: markers of closer shades can now be chosen for the same page. In Ultra with 99 colors, the step between two neighboring markers drops by about 20%, with about 20% more areas. Normal does not change; neither does Faces, when a face is found.
- **Gel and acrylic together by default** when you have both: twice as many shades. A setting kept with only one of these two ranges switches to both, once; to keep a single one, untick the other in “More options”.

### Under the hood
- `minSep` 3 instead of 6 in the `precise` preset and those built on it; `paDuo` for the ranges a page starts with.

## 2.45 — 2026-12-22

### Added
- **“Faces” mode** in “My mystery photo”, last on the Detail line: faces are found on the device (BlazeFace), their silhouette cut out (Selfie Segmentation), then skin, eyes, hair and mouth get their markers before the background (up to 60% of the colors). The areas of a face follow the photo, their markers are chosen together (no stained skin), irises, pupils and teeth have a marker kept for them, and the reflection of the light in the eye stays white paper. The relief of the skin is softened a little. The background is simplified and the outline of the faces is always drawn. 99 colors by default.
- The result says how many faces were found, and warns when they are small on the page.

### Removed
- The “Fine” level: a “Fine” setting kept on the device goes back to “Normal”.

### Under the hood
- Code and models of the mode in `visages.js` (366 KB), loaded at first use and kept offline.
- Needless line ends removed from the JavaScript: public page at 541 KB instead of 544, new mode included.

## 2.44 — 2026-12-20

### Removed
- The empty GuangNa acrylic “120 colors” set is no longer in the catalogue.

## 2.43 — 2026-12-20

### Added
- **GuangNa High Gloss 1 mm gel pens**: a new product in 10 packs of 12 (Bluish Green S, Grayish Green S, Pine & Sea Teal, Marine Blue, Grayish Cyan, Purple Lotus S, Twilight Lilac S, Peach Pink, Autumn Forest Brown, Brown), 116 colors read from a painted then scanned swatch chart. Four pens that were empty on the scan (G36, L07, L09, L11) keep their number without a color.

## 2.42 — 2026-12-16

### Removed
- About no longer links to the source code, the release notes or problem reporting.

### Under the hood
- No repository address left in the page, its structured data or the LISEZ-MOI.

## 2.41 — 2026-12-16

### Changed
- **Colors of 67 Languo gel pens** (44 in 0.6 mm, 23 in 1 mm) taken from a painted then scanned swatch sheet. Colors set by hand or measured still take priority.

## 2.40 — 2026-12-10

### Added
- **Hide the numbers of the white areas** (paper left blank, or white marker) on a “My mystery photo” page: switch above the page, no recalculation, can be changed in the project (`wn`, with Undo) and is remembered on the device. Pages made with 2.40 or later.

### Changed
- **Line colors one step darker**, as the light tone did not show in print: beiges `#B8A07E`, `#8A7352` (default), `#5C4A30`; grays `#999999`, `#666666`, `#3D3D3D`. Existing projects (2.35 and later) take the new value of their tone when opened.

## 2.39 — 2026-12-10

### Changed
- **“A4 coloring page” is now called “My mystery photo”** (in French « Ma photo mystère »): button in Projects, sheet title, guided tour, guide. New projects are named “Mystery photo, …”; existing projects keep their names.
- **Faster page calculation**, same page to the byte: about 15 to 19% less time depending on the detail level (measured on 34 pages, 2-core server; not yet measured on a phone). Smoothing the photo takes 30 to 40% less time.

### Under the hood
- `grid/smooth.js`: bilateral filter weights computed once (`mysSmoothWeights`); `grid/edt.js`: distance map by blocks of 16 columns.
- Incremental zone merge: `zones/rezone.js` (`mysRezone`, zones after a pass without scanning every pixel again) and `zones/distpatch.js` (`mysDistPatch`, distances computed again only around the absorbed zones, each value proved, otherwise the whole map); `mysApplyMerge` also returns the new colors and the neighbors.
- Tests: `mystery-same-grid.test.js`, `mystery-rezone.test.js` (against the former versions, `tests/unit/mystery/plain-grid.js` and `plain-merge.js`).

## 2.38 — 2026-12-10

### Added
- **Share a project as a picture.** The share button at the top of a project opens the preview of a readable picture: project name, each number with its marker (color dot, brand and number) and its set, out-of-stock markers flagged. Two switches: with or without the thumbnail (photo or page), with or without the progress (ticked numbers, “Colored: 7 of 18”). **Share** hands it to the phone’s apps when the browser allows; **Save the picture** gives a PNG 1080 px wide. Everything is made on the device.

### Under the hood
- `projects/share-draw.js` (drawn on a canvas, two columns above 12 colors), `projects/share.js` (sheet `pjshare`), `css/projects/share.css`.
- Tests: `projects-share.test.js`, `test_project_share.py`.

## 2.37 — 2026-12-10

### Added
- **Tick the colored numbers.** In a project (A4 page or photo), tapping the number of a row (or its circle) marks it as colored; a second tap removes the mark. The colors left move to the top, a bar shows the progress (“Colored: 7 of 18”) and, once everything is colored, **Mark as finished** sets the project to “Finished”. Kept in the project (`dn`), so in the backup.
- **At the table.** From the progress bar: the markers of the project in large print, in the order of the sets (to find them quickly in the box), with the number of the page and a box to tick; the screen stays on while the view is open.

### Changed
- **Lighter public page**: the French guide is served on its own (`guide-fr.js`), loaded the first time the guide opens and kept by the service worker from installation, so it is available offline. The artifact and the zip keep it in the page.

### Under the hood
- `projects/done.js`, `projects/table.js`, `css/projects/done.css`; `ui/help/sections.js` (`HELP_FR_URL`, `helpLoadFR`); build: `FR_HELP`, `french_file`, service worker files (`files`).
- Tests: `projects-done.test.js`, `test_project_done.py`, `test_guide_file.py`.

## 2.36 — 2026-12-09

### Changed
- **A4 page: shorter settings.** The photo comes first (thumbnail, “Change photo”, “Straighten”), then detail and number of colors; ranges, “By size”, orientation, mystery coloring and “Only my markers in stock” fold under **More options**, summed up in one line. A round button at the bottom right chooses the photo, then **creates the page**.

### Added
- **The last settings of the A4 page come back** for the next page (kept on the device, outside the backup); **Default settings** clears them.
- **Previous result.** The ← arrow keeps the page in memory: **Back to the result** finds it again from the settings; after a new calculation, **Other result** switches between the two, each with its settings. Closing asks whether to save, even from the settings. Nothing is saved, the photo neither.

### Under the hood
- `projects/page-a4-more.js`, `page-a4-prefs.js` (key `feutres-a4`), `page-a4-prev.js`; a new threshold on a result the Worker no longer holds computes again.
- Tests: `projects-a4-prefs.test.js`, `test_page_a4_settings.py`.

## 2.35 — 2026-12-09

### Added
- **A4 page: beige or gray lines and numbers.** Six tones (light, medium, dark beige; light, medium, dark gray), medium beige at first, chosen with a row of swatches above the page: the outlines and numbers show less through the coloring. The page changes at once, with no new calculation; the PDF, the SVG and the solution follow; the legend stays black. The last tone chosen is used for the next page.
- **The tone can also change after saving**, in the project (can be undone): page, PDF, SVG, solution and thumbnail follow. Pages made before 2.35 keep their black lines.
- **The page up close**: tapping the page opens it whole, ×2 or ×4, moved with a finger, to read the smallest numbers.
- **Project: “Put N out-of-stock markers on the list”** on the “To buy for this project” card, for every project.

### Changed
- **Save in one tap**: “Create a project” becomes a round button (floppy disk) at the bottom right; it saves the project and opens it. The ← arrow at the top replaces “Other settings”.
- **A lighter result**: “Solution” (with its icon) sits next to the number of colors and areas; PDF, SVG, legend and markers to buy move to the project.
- **Project of an A4 page**: short buttons **PDF**, **SVG**, **Legend** (above 30 colors, now kept with the page) and **Solution**; the markers to buy at the top; the suggested name is highlighted and replaced in one go.
- **By size: the threshold is set after the calculation**, on the page itself (small areas hatched, on screen only); there is no more preview of the photo in color. The step **“Share out the markers”** must be confirmed (✓) before saving.

### Under the hood
- `mystery/out/tone.js`: `mysToneSvg`, `mysTonePdf` (fixed-width color operator: the PDF changes tone without moving a byte), `mysToneOf`, `mysToneCan`. Outline group `class="mys-ink"`.
- `projects/page-a4-tone.js`, `page-a4-fab.js`, `page-a4-hatch.js`, `page-a4-zoom.js`, `page-a4-proj-html.js`, `page-a4-proj-tone.js`; `page-a4-cart.js` removed. Project field `ik` (tone). The size preview no longer carries colors (`mm2`, 480 points wide).
- Tests: `mystery-tone.test.js`, `test_page_a4_tone.py`; the A4 end-to-end tests updated.

## 2.34 — 2026-12-04

### Added
- **Colors for the Languo 0.6 mm gel pens (“234 colors” set).** All 234 numbers have their color, read from photos of a hand-made swatch chart (approximate): they now take part in the color search, projects, the A4 page and “What to buy?”. A color you set yourself still wins.

### Changed
- **The “Languo 238” set becomes “234 colors” and the “238-color markers” product becomes “Gel pen 0.6 mm”**: it only has 234 numbers, and they are gel pens, not acrylic markers. Your stock, favorites and notes for the set are kept; a color set by hand for a number from 235 to 238 is no longer used.

## 2.33 — 2026-12-04

### Added
- **Help: an “A4 coloring page” section**, which gathers how it works.

### Changed
- **Help: “What’s new” only keeps the latest version.** Earlier ones are in About › Release notes.

### Under the hood
- Lighter public page: the English guide comes with `en.js` (`window.__HELP_EN`), no longer in the page; the artifact and the zip keep it in the page.

## 2.32 — 2026-12-04

### Changed
- **A4 page: « Create a project » is at the top of the result**, in the action color; « Save the PDF » takes the quiet style.

### Added
- **No more page lost on closing.** Until the project is created, the cross (like a tap beside the sheet, Escape or the back button) asks: **Save the project and close**, **Close without saving** or **Back to the page**.

### Under the hood
- `askClose` (`ui/core/layers.js`) and the optional `KINDS.x.ask` hook; `projects/page-a4-leave.js`. Test: `test_page_a4_leave.py`.

## 2.31 — 2026-11-28

### Added
- **Install the app on your phone.** Opened in the browser of a phone, the app offers to be installed: **How to do it** shows the numbered steps for the phone and browser in use (iPhone, Chrome, Samsung Internet, Firefox); when Android allows it, a single **Install now** button is enough. From a link opened inside another app (Instagram, Facebook…), it explains how to move to Safari or Chrome. On an iPhone, if some data is already entered, it reminds to back it up first.
- **No thanks** removes the invitation; the steps stay under ⋯ › **Install the app**, on a computer too (with the address to open on the phone).

### Under the hood
- New folder `src/js/ui/install/`; the “No thanks” choice is kept on the device (`feutres-install`), outside the data and the backup. Test: `ui-install.test.js`.

## 2.30 — 2026-11-28

### Changed
- **New address**: https://mes-feutres.lecyberbreton.workers.dev/. The notebook is tied to the address: make a backup at the old one and restore it at the new one. The A4 pages kept with a project are not in the backup.

### Fixed
- An update no longer erases the offline cache of other applications published at the same address.

### Under the hood
- `wrangler.jsonc`: the site is published by Cloudflare Workers (static files only).
- The service worker only deletes the `feutres-…` caches and keeps the page under `./` (Cloudflare redirects `/index.html`). Test: `sw-worker.test.js`.

## 2.29 — 2026-11-27

### Improved
- **A4 page faster, the same page to the byte.** On 6 photos × 6 finenesses (42 pages compared: SVG, PDF and answer sheet): about −30 % overall, −32 % in Precise, −35 % in Ultra (measured on a 2-core server, ±10 %).
  - The anti-grain blur only works on the 32-pixel blocks that have grain, and each pixel is computed twice as fast.
  - Line fill, mean, minimum and maximum filters rewritten (3×, 1.7× and up to 2× faster).
  - **New calculation after « Other settings »**: when only the number of colors, the markers or the stock change, the lines and the smoothing are kept (about half the time in Precise and Ultra).
  - The Worker is kept between two calculations (code already compiled). It is stopped when the screen goes off.
  - With 4 processors or more, the smoothing of big photos is shared in bands between several Workers. With 2 processors, tried and slower: it stays on one.
  - No more full-size copy of the photo (up to 48 MB) to make the thumbnail.

### Under the hood
- `grid/blur.js`, `grid/blocks.js`, `grid/bands.js`, `ink/spread.js` (van Herk / Gil-Werman), `mystery/reuse.js`, `projects/page-a4-glue.js`, `projects/page-a4-spare.js`.
- Tests: `mystery-same.test.js` compares every fast filter with its former version (`tests/unit/mystery/plain*.js`) bit for bit, and the smoothing by bands with the whole smoothing; `mystery-reuse.test.js`; `test_page_a4_worker.py` (Worker kept, bands: same page). Page cap raised to 540,000 bytes.
- Set aside: rewriting the bilateral smoothing (slower) and computing the distance map again only around the merges (equality not proven, about 8 % gain).

## 2.28 — 2026-11-27

### Fixed
- **« Stop » answers at once.** The A4 page calculation was meant to run on its own (Web Worker); since the build unindents the code, the text sent to the Worker was cut in the middle of `mysBuildAsync` and the Worker stopped on a syntax error. The app then fell back, silently, on the main thread: the screen froze during every stage (several seconds in Precise and Ultra on a phone) and the button did not answer. The Worker works again: the screen stays smooth and the button stops the calculation at once.
- **Sleep no longer blocks the calculation.** The screen stays on during the calculation (when the browser allows it); if the phone went to sleep and stopped the calculation, it starts again from the beginning when the screen comes back, with a message.

### Under the hood
- `paWorkerSource` (`projects/page-a4-worker.js`) cuts at the end of the file (`\n}\n\n`); `projects/page-a4-awake.js` (`paAwake`: Wake Lock, `paBeat`, `paWake`: restart after at least 12 s of silence, or twice the longest silence seen). Tests: the Worker test checks that it gives the page itself without error; `test_page_a4_sleep.py` (restart after sleep, immediate stop).

## 2.27 — 2026-11-27

### New
- **« Ultra » level of detail.** After *Precise*, the most detailed page: even smaller areas and digits (1.4 mm digits, down to 0.9 mm), to color with a magnifier. It takes the longest; it pays off with a sharp, well-framed photo.
- **The calculation says what it is doing.** Under « step 3 of 10 », the name of the step: finding the lines, smoothing the photo, choosing the markers, coloring the pixels, cleaning the specks, grouping the areas, tracing the outlines, smoothing the curves, laying out the page, writing the file.

### Changed
- **Levels of detail from the least to the most detailed**: Normal, Fine, Precise, Ultra, then Stained glass. *Fast* is no longer offered (*Normal* replaces it).
- **Precise keeps details better.** A guitar neck no longer turns into a large white patch: the small cells between strings and frets, too small for a number, join their neighbours instead of becoming paper. Reflections and grain are smoothed better, and dark or close colours are told apart better. On five test photos the page is a little closer to the photo, above all along the outlines.

### Under the hood
- `smoothMm` (`grid/smooth.js`, `mysSmoothSteps`: "à trous" passes), `histBits` (`color/hist.js`, `color/assign.js`), `maxBins` 4000, `mysUnwall` (`zones/unwall.js`, called by `mysApplyMerge`), preset `ultra` (`mystery/config.js`), `paStageName` (`projects/page-a4-html.js`). Measures in `docs/app/architecture/mystery-ink.md`. Tests `mystery-detail.test.js`, `projects-a4-busy.test.js`.

## 2.26 — 2026-11-27

### New
- **See the solution without the outlines.** In the solution of an A4 page, the switch « Hide the outlines and the numbers » keeps only the colored picture: the frame, the outlines of the zones and the numbers of the legend go; the swatches and the marker names stay. « Save the solution (SVG) » saves what is shown (`…-solution-dessin.svg` without the outlines).

### Under the hood
- `paSolBare` (`projects/page-a4-sol.js`), action `pasolbare`, property `bare` of the sheet `pasol`. Tests `projects-solution.test.js` and `test_page_a4_solution.py`.

## 2.25 — 2026-11-27

### New
- **Straighten to A4.** The step « Straighten the photo » has three choices: *Free* (the 4 corners, as before), *A4 portrait* and *A4 landscape*. In A4, the zone keeps the proportions of an A4 sheet: a drag from inside moves the whole zone, a drag from a corner makes it follow the diagonal (the opposite corner stays put), without leaving the photo. « Find the edges » and « Whole photo » give the largest A4 zone that fits. After « Straighten », the page takes the orientation chosen.
- The photo is darkened around the zone, to see better what will be kept.

### Changed
- The guided tour « A4 coloring page », the guide and the README talk about the two A4 modes; a new screenshot `warp.png` (straightening in A4 portrait).

### Under the hood
- `projects/page-a4-warp-lock.js` (geometry: `paRectFit`, `paRectDiag`, `paRectMove`, `paWarpLock`, modes `PA_WMODE`) and `projects/page-a4-warp-wire.js` (drags); action `pawmode`, property `wmode` of the sheet. Tests `projects-warp-lock.test.js` and `test_page_a4_warp_lock.py`; `make_screens.py warp`.

## 2.24 — 2026-11-26

### New
- **One navigation bar, at the bottom**: *Projects*, *Collection*, *Shopping list* and *Menu*, with the number of projects, sets and markers to buy. The « Collection | Projects » tabs at the top are gone, and so is the *Scan* button.
- **A picture button in Projects** (in place of the +). It loads a picture or a photo, then asks what to make of it: *Find the markers for a coloring page* or *A4 coloring page* (the page opens with the photo already loaded).
- **A4 page: 6 to 99 colors** (6, 10, 20, 30, 50, 70, 99; 10 by default). Above 30, the legend moves to a **2nd page of the PDF**, and a button also saves the legend as an SVG. If the photo only gives 30 or fewer and leaves room beside or below, the legend stays on page 1. The app keeps only the useful colors: often fewer than asked, and the result says how many.
- **Mystery coloring: cells of 18, 13, 9, 6, 4 or 3 mm.** For the smallest, the digits are made smaller (about 1.3 mm at 3 mm, 1.7 mm at 4 mm) to fit each cell, and a line reminds you to color with a magnifier and good light.

### Changed
- The guided tours, the guide and the README follow the new bar; the screenshots are made again and a new one shows the choice after the photo.

### Fixed
- **Straightening a vertical photo without scrolling.** The photo fits the room left and the buttons always show below it (beside it when the phone is held sideways).

### Under the hood
- The styles of the straightening are in `css/projects/page-a4-warp.css`; the sheet takes its full height during that step. Test `test_page_a4_warp_fit`.
- Bar: `bbarSync()` (numbers, `aria-current`); both sections go through the action `tab`; `segHTML`, `bhome` and `scan` are gone. Deep link `?go=pro`. Sheet `pjnew` (`projects/new.js`) and action `pjadd`.
- Module: `legOnPage` (30) and `mysLayout2` (legend on page 2), `mysLegFit` (back to page 1), a two-page PDF, `mysSvgLeg`. `PA_SMALL` and `paDigits()` make the digits of small cells smaller. Tests `mystery-legpage.test.js`, `test_home_nav.py`; `make_screens.py` adds the `photo` screenshot.

## 2.23 — 2026-11-26

### New
- **« Sold here » on a marker’s card.** Each supplier has a switch: off, that supplier does not sell this marker. The price of the set no longer counts there for this marker, and the list sends it elsewhere (or sets it apart with « One supplier only »). On again, the price of the set is back. « Undo » works as everywhere.

### Fixed
- **« 4 numbers · 5 markers » in English.** The header of the shopping list (and of the list of spares) said « numbers » for distinct markers; it now says « 4 items · 5 markers ». French does not change.

### Changed
- **Clearer names for reading the shopping list**, with a sentence below that says what the choice does:
  - *Set prices* (was « By set »): each set keeps the price and link you gave it; the suppliers are not used.
  - *Cheapest* (was « By suppliers »): the markers are shared between your suppliers so you pay as little as possible, shipping included. « The cheapest for each marker », without shipping, stays in the comparison with its own sentence.
  - *One supplier only* (was « One supplier »): the whole list at the chosen supplier; what it does not sell is set apart.
- The guided tour and the guide follow these names and mention « Sold here ».
- **Screenshots, manifest and README up to date.** The eight French and six English screenshots are made again in one size (1170 × 2532, before: two sizes) on invented data: the home screen and the « Shopping list » tab, the list and its three modes, the card of a marker with « Sold here », the light theme with more contrast. The install screen of the site shows seven screenshots (the A4 page is added) with today's words; the shortcut is called « Shopping list ». The link-preview image says « À racheter » instead of « Courses ». The README describes the three modes of the list and « Sold here ».

### Under the hood
- `S.k.f[key][supplier] = [0, "", 1]`: that supplier does not sell this marker; `supRec()` reads it (`no`), and `supQuote()` then leaves the price of the set out. Action `supno`, switch `.sw.s`. The choice of the mode moves to `ui/cart/mode.js` (`cartModeHTML`, `cartModeNote`). Tests: `model-suppliers`, end-to-end `test_ergonomics`.
- `tools/make_screens.py` (with `tools/artwork/screens*.py`) makes the screenshots again: site built and served locally, Playwright, invented notebooks (`screens_data.py`), the date fixed at November 25. `python3 tools/make_screens.py [fr|en] [screen…]`.

## 2.22 — 2026-11-26

### Fixed
- **Search finds « GuangNa 612 »**, the way the app names markers everywhere (list, copied texts): a text that starts with a brand or a product looks for the rest in that product.
- **A link can be typed without https://.** The site of a supplier and the links of a marker accept « shop.example/x », like the link of a set, and add https:// by themselves.
- An end-to-end test read the size of an image before it was decoded and failed one time in two; it now waits for the image.

### Changed
- **By suppliers opens on the best total, shipping included.** « The cheapest for each marker », which ignores shipping, stays in the comparison.
- **Every line of the list by supplier can be acted on**: the × takes a marker off the list, and a marker without a price has « Add a price » (which opens its card), its quantities and « Bought ». By set, a sentence says that the list then uses the prices of the sets, not those of the suppliers.
- **One name for the list.** The bottom tab, the home counter and the list itself have the same name (« Shopping list » in English, « À racheter » in French); « Put … on the shopping list » replaces « Add … to Shopping ».
- **« Remove this number from the set »** is no longer squeezed between Previous and Next: it is a button of its own at the bottom of the card.
- **The menu is in groups**: Find, My collection, My data, Settings and help, with a title. The Theme line says which one is on (light, neon or automatic).
- The counters of Collection and Projects no longer look like the badge of the shopping list; a screen reader says « Collection, 5 products ».
- « Find by color » no longer shows the same instruction twice. A set without numbers no longer shows filters or a search field. The prices of a marker always have two decimals (« 1.00 »).
- The guided tour points at the Projects tab at the step « A photo, a page to color ».

### Accessibility and readability
- **The light theme reaches the WCAG AA contrast (4.5:1).** The main buttons (Bought, Next…), the tags, the grey texts and the reserve badges are darker; before, white text on salmon had only 2.8:1.
- The home search has a name for screen readers and an example text that fits in the field (« Number, color, note… »).
- The leafy backdrop no longer runs behind the palette button.

### Under the hood
- `searchRest()` (`model/filter.js`), `cartQtyHTML()` and `cartUnpricedHTML()` (`ui/cart/html.js`), `themeLabel()`, menu headings `{ h }` (`.mgh`), a choice field with its own handler (`f.in`). Light theme tokens: `--mute`, `--accent`, `--accent-d`, `--reserve`, `--out`. Tests: `model-search`, `ui-home-tabs`, `ui-bottombar`, end-to-end `test_ergonomics`, `test_cart_suppliers`.

## 2.21 — 2026-11-26

### Fixed
- **A price typed with its currency is no longer lost.** On a marker card, « 1.50 € » was silently ignored; a shipping cost « 4.90 € » became 0. Prices, shipping costs and free-shipping amounts now accept the currency and spaces (« 1,234.50 € »); a text that is not a price is reported instead of being erased.
- **« Same price for the whole set » shows the price already given** at the chosen supplier (it follows the supplier), and emptying it takes that set price away. Before, the form always opened empty and the price could not be removed.
- **The × of the shopping list really removes the marker.** An out-of-stock marker stayed on the list despite the message « Removed from the list ». It now leaves it (it stays marked out of stock); it comes back if you set it to « Buy later » again, or if it runs out again after you had it.
- **English stays without a connection.** An app read in English could open in French offline (the first time after installing, or after an update). The English page now asks the service worker to keep the translations, and each new version takes them again; a device in French still never downloads them.
- **The numbers of a set are read better.** « BG 101, BG 102 » gave three markers (« BG », « 101 », « 102 »); « 1 - 120 » was refused; « BG101-BG120 » gave a single marker. All three now give what you expect.

### Under the hood
- `parseAmount()` (`model/cart/parse.js`) reads every supplier amount; `supNum` and `supRec` use it. `specTidy()` and `specRange()` in `model/spec.js`.
- `S.k.x`: the out-of-stock markers taken off the list (`{key: 1}`), forgotten by `stockPart()`; `mInfo()` gives `c` (on the list), used by the list, the counters and « All bought ».
- Service worker: `KEEP` (files kept on request, taken again when a version installs), message `{ keep }`, cache looked up without the `?…` part of the address; `EN_URL` carries the same fingerprint as the tag of the head. Tests: `model-cart-skip`, `model-spec`, `model-suppliers`, structure `test_lean_page`.

## 2.20 — 2026-11-26

### Changed
- **A lighter page.** The public page goes from 571 to 496 kB (from 171 to about 150 kB once compressed). The English translations are now a separate file, `en.js`, that the site loads only for readers whose language is English, or when you switch to English (the first time needs a connection). The JavaScript of the page is also unindented. Nothing changes on screen.
- The build test allows 520 kB again (it was raised to 640 kB with the supplier features).
- **The guided tour and the guide are up to date.** The tour of the shopping list names the real choices (By set, By suppliers, One supplier), the swap, « Copy » and « All bought », and a new step shows the shipping costs of a supplier. The guide (« ? ») has a section « Ranges, sizes and suppliers ».
- **Limits are said where they apply.** The best total says when it tried eight suppliers only; the photo of the whole coloring says that the sizes are an estimate, as if the photo framed an A4 page.
- **A tidier project card.** The « small » / « large » tags of a color, the threshold row and the choice « By color / By size » no longer overlap or wrap.
- **Fewer, lighter pictures.** `docs/img` goes from 8.9 to 2.5 MB: eight screenshots per language at most (the ones the README and the install screen use, refreshed for the ranges, sizes, suppliers and the list by supplier), reduced to 256 colors, and shorter captions. A structure test refuses a picture that nothing uses, or one over 330 kB.

### Under the hood
- `tools/buildlib/sources/compact.py`: removes the indentation and the trailing spaces of the lines of code, never joining lines and never touching a string, a template, a regular expression or a comment. `EN` is `let EN = window.__EN || …`, `EN_URL`, `loadEnglish()`; the public build writes `en.js` and a loader tag in the head with a fingerprint of the dictionary; the artifact and the standalone page keep the dictionary inside. Tests: structure `test_lean_page`.

## 2.19 — 2026-11-25

### New
- **The shopping list by supplier.** In « To buy again », a choice at the top: *By set* (as before), *Cheapest* (each marker goes to the supplier that sells it the cheapest, with a subtotal per supplier) or *One supplier* (everything at the same place, chosen from the comparison). Each line shows the quantity, the price and a button that opens the link; « Bought » works as before. Markers with no price at the chosen supplier are listed apart.
- **Shipping costs.** A supplier can have a shipping cost and an amount from which shipping is free. They are added to each supplier's subtotal, and a comparison card shows what the whole list would cost at each supplier, shipping included, with the cheapest marked.
- **The total is always shown** at the bottom of the list. With no price yet it says to add one, and it tells how much of the total is shipping and how many markers have no price.
- The text shared or copied follows the mode (a block per supplier).
- The suppliers tour has a step on the list.
- **Best total.** Besides « the cheapest for each marker », the comparison offers *Best total, shipping included*: every combination of up to eight suppliers is tried and the cheapest one kept, which can use fewer suppliers when shipping outweighs a lower price.
- **A supplier for one marker.** In the list by supplier, a swap button on a line moves that marker to another supplier that sells it (or back to the cheapest); the choice is kept.
- **By supplier: copy and bought.** Each supplier has « Copy » (its order as text, ready to paste into its shop) and « All bought ». The footer gives the total of each supplier under the grand total.
- **A lighter comparison.** The card is one line (the current choice and its total) that opens to the options, and closes once one is chosen.
- **A clearer price card on a marker.** « Where to buy » comes right under the stock card, prices show the currency, and a price that comes from the set is grey instead of repeating « Price of the set » on every line. Prices show two decimals.

### Under the hood
- `model/cart/plan.js` (`cartMode`, `cartOne`, `cartPlan`, `supShipping`) and `compare.js` (`cartOptimal`, `cartCurrent`, `cartCompare`); `S.k.sm`, `S.k.so`, `S.k.ov`; `S.u[id].sp`, `.fr`. `ui/cart/supplier.js`, `ui/actions/cart-sup.js`. Tests: unit `model-cart-plan`, e2e `cart_suppliers`.

## 2.18 — 2026-11-25

### New
- **Several ranges on one coloring.** On an A4 page and in a project you tick the ranges to combine (acrylic, gel pens, alcohol…); the proposals come from all of them, one at least stays ticked, and your choice carries over to the next project. **Glitter** is never chosen by itself: with *Glitter as accents* a marker can be swapped for a glitter one by hand, and that choice is kept.
- **By color or by size.** *By color* takes the closest marker of every ticked range. *By size* uses one range for the small areas (gel by default) and another for the large ones (acrylic), with a threshold in mm². On an A4 page (mystery cut included: a cell counts for its whole shape) the result shows the whole drawing with the small areas hatched, and moving the threshold updates the legend, the PDF and the SVG without computing the page again. On a classic project you add a photo of the whole coloring: the size of the areas of each color is measured on it, and you can correct each row.
- **Types of set.** Standard, glitter, metallic, neon, pastel, or a type of your own, in the form of a set. The catalogue types the glitter gel set.
- **Suppliers.** *Menu › Suppliers*: a list of your own (a shop or a site, not a brand). On each marker, a price, a link and a button that opens it per supplier, the cheapest marked; *Same price for the whole set* fills a set, and a marker with its own price keeps it. The prices and links of the shopping list per set become a first supplier, « My shop ».
- **Guided tours by theme.** *Menu › Guided tours*: the discovery, the A4 page, ranges and sizes, suppliers. The discovery tour mentions the new features.

### Changed
- The build test allows a page of 640 kB (it was 500 kB): the app now holds the size mode and the suppliers.

### Under the hood
- New saved sections `t` (types) and `u` (suppliers), `S.k.f` / `S.k.h` (prices), project fields `gr`, `pa`, `rp`, and colour values `[hex, key, x, y, n, , class, area]`; backups and merges handle them.
- `mystery/size/` (`mysSizeApply`, `mysTwin`, `mysSizePreview`): the Worker stays open in size mode and answers `{ th }`. `detect/size.js` (`detZoneSizes`). `projects/gammes.js`, `size*.js`, `page-a4-gam.js`, `page-a4-size*.js`; `model/types.js`, `model/suppliers.js`; `ui/prices/`; `tour/steps-*.js`, `tour/choose.js`. Tests: unit `projects-gammes`, `mystery-size`, `projects-size`, `model-suppliers`; e2e `page_a4_size`, `project_size`, `suppliers`, `tour_themes`.

## 2.17 — 2026-11-23

### Changed
- **The « About and license » sheet says more**: a line that says what the app is for, two new links (*Release notes*, in your language, and *Report a problem*), and a reminder that the A4 pages kept with a project stay on the device and are not in the backup, so they are worth saving as PDF or SVG.

### Under the hood
- `ui/help/about.js`: `changesUrl()`; the privacy sentence with the A4 pages is shown with the other one in local mode.

## 2.16 — 2026-11-23

### New
- **See the solution of an A4 page**: « See the solution » shows the page as it looks once colored (each area filled with its marker, outlines kept, numbers hidden), and it can be saved as an SVG. To keep the surprise, it is guarded twice: « Do you really want to see the solution? », then a little random sum (such as 2 + 7 = ?); a wrong answer asks another one. It is offered on the finished page and in the project made from it (for pages made from this version on).

### Under the hood
- `mystery/out/solution.js` (`mysSolution`): the label map painted with the legend colors and placed on the page; `mysResult` gives `k` (millimetres per grid pixel); the Worker sends it with the PDF. `projects/page-a4-sol.js` (`paSolSvg`, `paSolMark`, `paSolQuiz`, `paSolRight`, `paSolOpen`, `paSolOf`) and `page-a4-sol-kind.js` (sheets `pasol`, `pasolbig`). The project keeps the solution SVG in IndexedDB (`sol`). Tests: `projects-solution`, e2e `test_page_a4_solution`.

## 2.15 — 2026-11-23

### Fixed
- **Saving the A4 page on a phone**: the PDF and the SVG are now downloaded to the phone. Before, an Android phone opened the share sheet, which often has no way to save the file, and the SVG could not be shared at all. On an iPhone or an iPad the share sheet still comes first, as it offers « Save to Files ». The message now says the download has started instead of claiming the file was saved.
- **The project of an A4 page showed no colors**: its palette was written in a form the list did not read. Projects made with earlier versions show their colors again.

### Changed
- **A project made from an A4 page opens on the blank page**, not on the photo: the page is shown large (tap to enlarge), with « Save the PDF » and « Save the SVG » to get it again. Its thumbnail in *My projects* is the page itself. The page is kept on the device that made it.
- **« Color reading » of an A4 page project reads the page legend**: it shows the numbered palette of the page, and each marker of the list shows its number on the page. The photo controls (white balance, source) only belong to projects made from a photo.

### Under the hood
- `exporters/deliver.js`: `dlShareFirst(navigator)`; a plain download first except on iOS. `projects/page-a4-keep.js`: the blank page (SVG, PDF) in IndexedDB `feutres-pages`, under the project id, pruned when the project is gone. `projects/page-a4-proj.js`: `paProject` (moved from `page-a4-run.js`), `paPageThumb`, `paProjView`, `paReadHTML`, `pjpdf`, `pjsvg`. A project gets `a: 1` and colors `[hex, key, null, null, n]`; `pjRows` accepts `#rrggbb` and gives `n`. Tests: `projects-page`, e2e `test_page_a4_project`.

## 2.14 — 2026-11-23

### Changed
- **A sharper and more faithful *Precise* page**:
  - **Thin light lines are kept**: a white or silver binding, frets, a light seam were too narrow for a number and vanished. They are now areas to leave white; the legend shows a « Paper » row that says so.
  - **Corners stay sharp**: rectangles (inlays, fret cells, windows) keep their corners.
  - **Finer work grid** (8 points per mm instead of 5), so 1 mm details are seen. The page takes longer to make (about 10 s on a computer, more on a phone).
  - Only fine textures (a woven grille, a fabric) are softened; frets, seams and outlines stay sharp; outlines are smoothed lightly.

### Under the hood
- `ink/light.js` (`lineLight`, `lineHat`, `lineLenMm`): white top-hat, out of textures, at least 3 mm long; kept as zones through the merge and given the paper (`mysPaper`). `trace/corner.js` (`cornerMm` 0.8): chains cut at turns over 60° before smoothing. `grid/texture.js` (`mysTexture`, `mysDetex`): blur only in balanced textures. `trace/gauss.js` (`curveMm` 0.3). `grid/vote.js` (`voteMm`, off): tried and left off. Tests: `mystery-lines`, `mystery-smooth`.

## 2.13 — 2026-11-23

### Changed
- **Number of colors for the A4 page: 10, 14, 18, 22, 26 or 30** (was 10 to 20). More colors bring the page closer to the photo with a large range, or make it harder to color. When the range has fewer distinct colors than asked for, the page uses the ones it has.
- **More room for the drawing**: the legend is now compact (number, swatch and name on one line) and goes beside or under the picture, whichever leaves the larger drawing; in *Auto* both orientations are tried. A square photo gets 47 % more drawing, a wide one 38 %.

### Under the hood
- `mystery/layout.js` (`mysLegBox`, options `legW`, `legH` replace `palW`, `palWLand`) and `out/legend.js`: compact cells, side or bottom block. README examples remade with the best settings. Tests: 30-color palette, legend placement.

## 2.12 — 2026-11-23

### New
- **Precise mode** for the A4 page (*Precise* in the level of detail), for any photo: many small areas (down to 2 mm²), smaller numbers in small areas (down to 1.1 mm), every area numbered, and bright colours get a better chance in the palette. A fine texture (a woven grille, a fabric) no longer breaks into blotches. On test photos the colored page is closer to the photo, with two to four times more areas than *Fine*.
- **Stained glass mode** (*Stained glass*): the dark leads of a stained glass or of a drawing with black outlines are detected and drawn as areas of their own, between two lines, to color with your darkest marker (the legend says so: « areas with no number »). Every glass cell is its own area. Nothing is printed in black. The colors of a dull photo are restored (white balance, levels, saturation).
- **Straighten the photo**: after choosing a photo, drag its 4 corners onto the edges of the picture (they are found by themselves on a plain background), and the page is made from the straightened picture.
- **Mystery coloring**: *Mystery coloring* cuts every area into cells of 4, 6, 8, 10 or 12 mm. Neighbouring cells often carry the same number, so the outlines no longer show the picture: it only appears once colored. The colors stay exactly the same.
- **Up to 20 colors** (10 to 20, by steps of 2). In *Precise* and *Stained glass* every color asked for is used when the range allows it: with a large range, more colors bring the page closer to the photo.
- A short line under the level of detail says what each one is for.
- The README shows two examples: photo, page to color, colored page.

### Under the hood
- `src/js/mystery/`: new stage `ink` (`ink/`), `warp/` (homography, warp, automatic corners), `color/vivid.js`, `ink/pen.js`; presets `precise` and `lead`; options `ink*`, `inkZone`, `penNote`, `vivid`, `chromaW`, `digitMinMm`, `blurMm` (`grid/blur.js`), `cellMm` (`zones/cells.js`, `zones/split.js`) (all off in the other presets); 10 stages. Screen: `projects/page-a4-warp.js`.
- Tests: `mystery-ink`, `mystery-lead`, `mystery-warp`, `mystery-cells` (unit), `test_page_a4_warp` (end to end, with a drawn photo). Docs: `docs/app/architecture/mystery-ink.md`.

## 2.11 — 2026-11-23

### New
- **A4 coloring page.** In the **Projects** tab, a photo becomes a numbered A4 page to color, with a column of the markers to use (name and color). Choose the kind of markers, the orientation, the level of detail (fast, normal, fine) and 10 to 14 colors, and keep only the markers you have in stock if you wish. Save the page as a **PDF** or an **SVG**, or keep it as a **project** (the list of markers and a thumbnail). Markers of the page that are out of stock can be added to **Shopping** in one tap. Everything is computed on the phone, offline: the photo is never sent anywhere.

### Under the hood
- New: `src/js/mystery/` (the module, 38 files, `mys…` names, about 69 KB, 22 KB compressed), `projects/page-a4-*.js` (the sheet « pa »), `css/projects/page-a4.css`, `data/i18n/en/projects-a4.json`, three architecture pages and the generated reference.
- The calculation runs in a Web Worker (the module is cut out of the page script), with a progress bar and a stop button that ends it at once; without a Worker it runs on the main thread, one stage at a time.
- `tools/bench/mystery/`: Node bench, phone benchmark page, headless Chrome runner.
- The size limit of the page in `tests/structure/test_build.py` goes from 400 000 to 500 000 bytes (the page is now about 435 KB).
- Tests: 42 unit tests for the module, an end-to-end test (photo, page, PDF, SVG, project, English).

## 2.10 — 2026-11-22

### New
- **A lighter home page.** A **Collection | Projects** switch sits under the title: your sets on one side, your coloring projects on the other (as a grid of thumbnails). Searching always shows the collection; the *+* button only appears there.
- **A new title.** The mark of the app icon, “Mes” in a light weight and “feutres” in a bold, rounded one with a marker stroke under it, in the colors of the theme.
- **Counters as pills.** Out of stock, in reserve and to buy are three small pills instead of three big tiles; they still open the same lists.
- **An adult coloring-book backdrop**: a mandala (Neon theme) and botanical foliage (Light theme), drawn in fine lines with a few areas “colored in”. The pictures are drawn by code (`python3 tools/make_backdrop.py`) and live in the style sheet: nothing is downloaded.

### Changed
- **The Light theme is now the starting one** (nothing chosen yet). Menu › Theme still offers Neon and Automatic; a choice already made is kept.
- The header is slightly see-through, so that the backdrop shows behind it.

### Under the hood
- New: `brand.js` (`ui/home`) (mark, title, switch), `css/header/brand.css`, `css/theme/backdrop.css` (generated), `tools/artwork/backdrop.py`. `ui.tab` holds the section (`col` or `pro`); the action `tab` changes it; `body[data-tab]` hides the add button on the projects side.
- The home search now refreshes the whole home (`renderHome`), so that a search from the projects side shows the collection.
- Tests: the switch and the title; the end-to-end tests that open a project first go to the Projects side.

## 2.9 — 2026-11-22

### New
- **What to buy?** In a project, when some colours have no marker close enough in your collection, a card says so and suggests the fewest sets of the catalogue (three at most, of the type of the project) that would cover them, with what each one covers. Add a set to your shopping list, or tell the app you already have it. A colour no set of the catalogue covers is listed apart.
- **By range** in *Find by colour*: besides the closest markers, the closest marker of every range, to find the equivalent of a colour from one brand to the next. Filters set how close it must be (*almost identical* to *roughly*), what you own or not, and the marker type.
- **Measure my range** (⋯ menu, or a set’s menu): colour a small swatch with each marker on white paper, in the order of the numbers, photograph the sheet, and the app reads the real colour of the ink and keeps it as the colour of that marker. You can swap two rows, skip a marker or set aside a mark; rows where a swatch looks more like another marker are flagged and left out until you confirm them. Saving can be undone.
- **Delete a set**, with a double check: a sheet shows what goes with it (stock, favourites, notes, projects), you tick a box, and only then does the red button work. Nothing is lost: ⋯ › *Deleted sets* puts a set back with its stock, favourites and notes. A deleted set is no longer proposed for your projects.
- **Sets on the shopping list**: a set you want to buy appears in the list (and in the shared text) next to the markers to buy, with its price and link.
- **A bench for the photo reader**: charts photographed in 22 simulated conditions, with the right answer known, measure how many swatches are found, how far the colours are off, and how often the right marker is in the first three. `python3 tests/run.py bench` runs it. The photographs are simulated, not real ones.

### Improved
- **Photos of a page on a table** are read: a page that covers less than half of the picture was taken for a hole in the table and read as nothing.
- **Grainy photos** (a dim room, a yellow lamp, a dark colour) are read: the reader measures the noise on the paper and raises its thresholds to match. A sharp photo is read exactly as before. On the hardest simulated photograph (everything wrong at once), the share of swatches found went from 2 % to 100 %.
- A glare or a hard shadow across a swatch can still give a wrong colour without any warning: this is now measured, and written in the documentation.

### Under the hood
- New folders: `calibrate/` (measuring a range), `detect/` gains the stroke reader and the noise measure, `projects/buy-*.js` (what to buy), `ui/sets/` (deleting, putting back, buying a set), `ui/find/range.js`, `tools/bench/`. The state gains `k.w` (sets to buy); a deleted set keeps its data under `e[id].z`. Backups and merges carry both.
- Tests: the reader on hard photographs, the stroke reader, the pairing of strokes, the planner of purchases, the limits of the bench, and end-to-end journeys for each new sheet. Documentation: *The bench*, *Measuring your own range*, *What to buy* in Projects.

## 2.8 — 2026-11-22

### New
- **One marker type per project**: acrylics, alcohol markers and gel pens are never proposed together in the same colouring. A switch above the list (*Acrylic · Alcohol · Gel*) chooses the type; the app starts with the type of your latest project, or the one you own the most of, and remembers the choice for each project. A marker you had picked by hand in another type is set aside (not lost) while the project is on a different type.
- **The type of each product** is set from its sheet (⋯ › *Edit the product*, formerly *Rename the product*), and when you add a product. The catalogue already knows: GuangNa, Flysea and Languo 238 are acrylic, Chen Rui is alcohol, Languo gel pens are gel. A product you add takes its type from its name when it says “alcohol”, “acrylic” or “gel” (also for the products you added before), until you choose one. Searching by colour and *Similar colors* still look across all your sets.
- **Enlarge the thumbnail**: in a project, touch the thumbnail (next to the name) to see the picture large; touch it again, the cross or Escape to come back. New projects keep a sharper thumbnail (up to 480 pixels, while it stays light); projects made earlier keep their small one.

### Improved
- **New icon**: the grid of neon dots is back, on black, with a drawing marker that takes the place of the last dot. One colour per dot.
- The user guide has an entry for the update banner in *Install it like an app*, and the *What’s new* entry follows this version.

### Under the hood
- New files: `model/kinds.js` (the kinds of marker), `projects/group.js` (the type of a project), `projects/viewer.js` (the enlarged picture). `nearest()` accepts a `kind`. The catalogue has a `kind` per product; the state has `p[id].k` (product) and `j[id].g` (project). Backups and merges handle both without changes.
- Tests: kinds and project types (unit), the switch, the product form and the enlarged thumbnail (end to end in a browser).

## 2.7 — 2026-11-22

### New
- **Bottom bar** on the home screen: Collection, a large **Scanner** button, Courses (shopping list) and Menu. The camera is one tap away.
- **Colour reading, made visible**: each project gets a *Colour reading* card. By default the paper counts as white, so the lamp and the shadows are corrected (**automatic white balance**). You can switch the correction off, or tap something white on the photo to use it as the reference. The colours are read again at the same places, and the change can be undone.
- **Exact mode for screenshots and PDF pages**: the colours are read as they are, with no correction. The app suggests it by itself when the picture is flat (a screenshot, a PDF page); switch between *Photo* and *Screenshot* whenever you like.
- **How sure is each proposal**: when two different markers come as close to a colour, the row shows a warning and a *Compare* sheet puts them side by side so you can pick one.
- **New version banner** in the web and installed app: *New version available*, with *Reload* and *Later*. The app also looks for an update each time it comes back to the screen.
- **New icons** that follow the Neon theme (flat, fluorescent, readable when small), and a new link-preview image.

### Improved
- A number printed inside a swatch no longer hides it: small holes are filled before the swatches are counted.
- The guided tour has a step for the Scanner button, and the guide has a new *What’s new* entry.
- On a product card, the counters (number of sets, out of stock, in reserve) no longer run into each other on a narrow screen: a small box icon with the number replaces “2 sets” on phones, and the full label comes back on wider screens.

### Under the hood
- The source code is split into small files of 100 lines at most, in folders named after what they do, each with a comment that says what it is for. No inline CSS, and every JavaScript function is documented.
- **Tests** in `tests/`: unit tests, structure tests (rules of the code base) and end-to-end tests in a real browser. Run them with `python3 tests/run.py all`.
- **Documentation** in `docs/app/`: structure of the application, reference of the functions and the rules for future development.

## 2.6 — 2026-11-22

### New
- **Neon theme**, now the default: black background and one glowing color per function (pink to buy, cyan in stock, orange out of stock, yellow favorite, violet find by color). The light theme stays, and *Automatic* follows the phone. Whoever had picked the old dark theme gets the neon one. New app icon and link preview image to match.
- **Guided tour**: eleven steps that point at the real controls (search, counters, a set, a dot, stock, shopping list, menu) and say what each is for. It starts on the first visit and never changes your data. Replay it any time from ⋯ › Guided tour, from the top of the user guide, from the About screen, or with `?go=tour`. People who already use the app see an invitation on the home screen, with a *No thanks* button. It can be driven with the keyboard (Esc, ← →).
- **About and license** screen (⋯ › About and license, or the version line at the bottom of the guide): license, source code, privacy and brand notice.
- **Free software**: Mes feutres is released under the GNU Affero General Public License v3.0. The source code is published in this repository, with the license text in `LICENSE`.
- **Documentation**: README and changelog in English and French, with screenshots.

### Improved
- The user guide opens with what the app is for, gets a *What’s new* section and a button to start the tour.
- Page title, description, link previews (Open Graph and Twitter cards), structured data and the install manifest (description, categories, shortcuts, screenshots) now say what the app does and how it respects your data.

## 2.5 — 2026-11-22

### New
- **Notes and favorites** on each marker (a star on favorite dots). New filters *Favorites*, *With note* and by color family. The search also reads your notes.
- **Find by color**: pick a color from the palette, with fine tuning, as `#RRGGBB` or from a photo, and see the closest markers in all your sets, with or without those you have run out of.
- **Long press** (or right click) on a dot: stock +1 / −1, out of stock, shopping list, favorite, without opening the card.
- **Export** the color chart as a printable PDF (numbered dots) or as a CSV for a spreadsheet, for one set or all of them.
- Themes: automatic, light, dark. Keyboard shortcuts on a computer. `?go=` links and shortcuts on the installed app icon.

### Improved
- Backups include notes and favorites, and merging handles them.
- Reading a backup is hardened against booby-trapped files; backup file names use the local date.

## 2.4 — 2026-11-22

### New
- **Richer shopping list**: a quantity for each marker (− / +), the price of one marker and a shop link per set, a currency of your choice, an estimated total, a *Bought* button that updates your stock (*All bought* for a whole set), and sharing or copying of the full text.
- **Merging backups**: opening a backup shows what it brings; you can add only what is missing, or let the backup win, with the list of differences. *Undo* after a merge or a replacement.

### Improved
- Links from a file are only opened when they start with http or https, and the currency is cleaned.
- Interface, guide and README in French and English.

## 2.3 — 2026-11-21

### New
- **Photo to markers**: a coloring page becomes a project. Photograph the palette of dots printed above the drawing; it is analyzed on your phone (nothing is sent anywhere) and each dot is matched with the closest marker of your collection (CIEDE2000). When the ideal one is out of stock, a replacement you still have is suggested.
- **Similar colors** on every marker card, and replacements.
- *Undo* after the important actions.

## Earlier releases — 2026-11-21

- First release: numbered sets as dots, stock, out of stock and shopping list, in a single page with no dependency. Data stays in the browser.
- All the colors: GuangNa 360 (600–959), Flysea 164 (001–010, 013–166), Languo gel pens Standard BG 144 and Glitter SG 72. Letter codes show on two lines; the search understands `BG 181` as well as `BG181`.
- Chen Rui 80 with the real cap numbers, including the grays CG, GG, BG and WG.
- French and English: the app follows the browser language (English by default) and has a language button.
