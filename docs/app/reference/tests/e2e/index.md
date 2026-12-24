# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

End-to-end tests: the public site is built, served on a local port and driven in Chromium (Playwright). They are skipped when Playwright or Chromium is missing.

## Files

- [`build_site.py`](detail-1.md) — The site under test: the public build, made once per run into a temporary folder, and the notebook the app starts with.
- [`server.py`](detail-1.md) — A small web server for the end-to-end tests: serves a folder on a free local port, in a thread, with the headers of its _headers file.
- [`strict.py`](detail-1.md) — Lets the tests look into a page that has the strict security policy of the real site, without loosening that policy.
- [`helpers.py`](detail-1.md) — Shared by the end-to-end tests: a test case that drives the app in Chromium (Playwright); the site is built by build_site.py, served by server.py.
- [`calibrate_case.py`](detail-1.md) — Shared by the tests of « Mesurer ma gamme »: a set of your own, the photo of strokes and the colours the notebook holds.
- [`fixtures.py`](detail-1.md) — Pictures drawn for the tests: a screenshot of a palette and its photograph (warm light, shadow, noise). Nothing here comes from a real person.
- [`portrait.py`](detail-1.md) — A drawn portrait (nobody real) for the tests of the « Visages » mode; the same head as tests/unit/mystery/portrait.js.
- [`test_boot.py`](detail-1.md) — Rule: the app starts without a single error in the console, in both languages and both themes, and serves what it needs to be installed.
- [`test_buy.py`](detail-1.md) — Rule: « Quoi acheter » proposes only the sets you do not own; a set goes on the shopping list and comes home with « Acheté ».
- [`test_gloss_catalog.py`](detail-1.md) — Rule: the GuangNa High Gloss 1 mm gel pens are in the catalogue as ten packs of twelve, with the colours read on the swatch charts.
- [`test_cart_suppliers.py`](detail-2.md) — Rule: the shopping list can be read by supplier (the cheapest for each marker, or one supplier), with shipping, a comparison and a total that is always shown.
- [`test_calibrate.py`](detail-2.md) — Rule: « Mesurer ma gamme » reads strokes on white paper, shows what it understood and saves nothing before the person says so.
- [`test_calibrate_fix.py`](detail-2.md) — Rule: what « Mesurer ma gamme » got wrong can be fixed row by row before anything is saved.
- [`test_collection.py`](detail-2.md) — Rule: counting markers, running out of one and finding it on the shopping list works, and survives a reload.
- [`test_backup.py`](detail-2.md) — Rule: a backup saved from one notebook restores the same stock into another one.
- [`test_delete_set.py`](detail-2.md) — Rule: a set leaves the collection only after two deliberate steps, and comes back from the list of deleted sets.
- [`test_english_file.py`](detail-2.md) — Rule: the English translations are a file (en.js) that the public site loads only for readers whose language is English, or when they switch to English.
- [`test_guide_file.py`](detail-2.md) — Rule: the public site serves the French guide as a file (guide-fr.js), fetched the first time the guide opens and kept by the service worker for offline use; the page itself no longer holds it.
- [`test_kinds.py`](detail-2.md) — Rule: a project proposes the ranges (acrylic, alcohol, gel) you tick, one at least, glitter apart; the kind of a product can be changed.
- [`test_home_nav.py`](detail-2.md) — Rule: the bottom bar is the only navigation (Accueil, Feutres, Courses, Menu); Accueil always offers three large choices, then the project to go on with, then the others.
- [`test_page_a4.py`](detail-3.md) — Rule: « Ma photo mystère » turns a photo into a numbered page, which can be saved as a PDF or an SVG and kept as a project.
- [`test_page_a4_buy.py`](detail-3.md) — Rule: the markers of a page project that are épuisé go on the shopping list from one button at the top of the project.
- [`test_page_a4_faces.py`](detail-3.md) — « Ma photo mystère », mode « Visages »: its place, its 99 colours, its file loaded at the first use, the faces told on the result.
- [`test_page_a4_worker.py`](detail-3.md) — Rule: the Worker of « Ma photo mystère » answers « Interrompre » at once, is kept for the next calculation, and a calculation the phone stopped in its sleep starts again.
- [`test_page_a4_warp.py`](detail-3.md) — Rule: a photo taken at an angle can be straightened before the page is made (four corners, found by themselves on a plain background).
- [`test_page_a4_warp_fit.py`](detail-3.md) — Rule: while a photo is straightened, the photo, its four corners, the choice of the zone and the buttons all show at once, without scrolling or overlapping.
- [`test_page_a4_warp_lock.py`](detail-3.md) — Rule: in « A4 portrait » or « A4 paysage », the zone keeps the proportions of an A4 sheet; the inside moves it, a corner slides on the diagonal.
- [`test_page_a4_project.py`](detail-3.md) — Rule: a project made from a « Ma photo mystère » shows the blank page, saves it again and reads its colours from the page legend; a phone downloads the files.
- [`test_page_a4_leave.py`](detail-3.md) — Rule: a « Ma photo mystère » that is not yet a project is never closed without asking.
- [`test_page_a4_halt.py`](detail-3.md) — Rule: a calculation is never stopped by a stray touch, and the screen stays on during it and while the page or its solution is shown.
- [`test_page_a4_film.py`](detail-3.md) — Rule: the page made from a photo can become a video of it colouring itself: made on the device, after a warning that it shows the solution, then saved as an MP4 file.
- [`test_page_a4_solution.py`](detail-3.md) — Rule: the solution of a page (the picture already coloured) is shown only after « are you sure? », from the page and from its project.
- [`test_page_a4_tone.py`](detail-4.md) — Rule: the lines and numbers of an A4 page take a beige or grey tone, chosen above the page without a new calculation, kept for the next page, and changed again from the project (with « Annuler »).
- [`test_page_a4_white.py`](detail-4.md) — Rule: the numbers of the white zones of an A4 page can be hidden above the page without a new calculation, the choice follows into the project and its PDF, and can be changed there.
- [`test_page_a4_settings.py`](detail-4.md) — Rule: the settings of the A4 page put the photo first and fold the rarer options; the floating button chooses the photo then computes; the last settings come back; the previous result can be brought back and compared.
- [`test_page_a4_size.py`](detail-4.md) — Rule: the A4 page can combine ranges and choose the markers by size of area (gel for the small areas, acrylic for the large ones), with a threshold that can change.
- [`test_product_kinds.py`](detail-4.md) — Rule: the kind of a product (acrylic, alcohol, gel) can be changed, and a new product takes it from its name.
- [`test_range.py`](detail-4.md) — Rule: « Par gamme » shows the closest marker of every range, whether you own it or could buy it.
- [`test_readability.py`](detail-4.md) — Rule: on a phone, no text is under 14 px and what a finger touches is at least 44 px, in both displays; « Grand » enlarges texts and buttons, is offered by the first tour and by the menu, and stays; the numbers of the markers that are out of stock stay readable.
- [`test_marker_card.py`](detail-4.md) — Rule: the card of a marker shows its colour in large, its stock, « Je ne l'ai plus » and « À acheter »; the rest waits under « Plus ». Above the dots of a set, one touch on a colour keeps that family.
- [`test_suppliers.py`](detail-4.md) — Rule: the suppliers are a list the person edits, apart from the brands; each marker has a price and a link at each one, the cheapest is marked, and a whole set can share a price.
- [`test_list_fixes.py`](detail-4.md) — Rule: a price typed with its currency is kept, a text that is not a price is reported, the price of a whole set can be read and taken away, and the × of the shopping list takes any marker off it, an épuisé one included.
- [`test_ergonomics.py`](detail-4.md) — Rule: a marker is found the way the app names it (« GuangNa 612 »), a link can be typed without https://, the list by supplier opens on the best total and every line of it can be acted on, the menu is in groups, and an empty set shows no filter.
- [`test_projects.py`](detail-5.md) — Rule: a page scanned from the bottom bar is read the right way (exact for a screenshot, white balance for a photo), and the reading can be changed and undone.
- [`test_project_done.py`](detail-5.md) — Rule: in a project, a touch on a number marks it as coloured (kept, undone by a second touch); the rows still to colour come first; « À la table » shows the markers in large print, in the order of the boxes, and ticks them too; once all is coloured the project can be marked as finished.
- [`test_project_share.py`](detail-5.md) — Rule: a project can be shared as a picture made on the device: a preview first, with or without the thumbnail and the progress, then the apps of the phone or a PNG file.
- [`test_project_size.py`](detail-5.md) — Rule: a project made from a photo can choose its markers by size of area, from a photo of the whole coloring, with a threshold and a size you can correct.
- [`test_thumbnail.py`](detail-5.md) — Rule: the thumbnail of a project opens enlarged when it is touched, and one tap brings the project back.
- [`test_tour_file.py`](detail-5.md) — Rule: the public site serves the texts of the guided tours as a file (visite.js), fetched when a tour starts and kept by the service worker for offline use; the page itself no longer holds them.
- [`test_tour_themes.py`](detail-5.md) — Rule: besides the discovery, the guided tour has one tour on each theme (A4 page, ranges of a project, suppliers), chosen from the menu, which never changes the data.
- [`test_update.py`](detail-5.md) — Rule: when a new version of the app is published, the page that is open says so once, and offers to reload.
- [`test_legal.py`](detail-5.md) — Rule: the legal notice is two touches away, complete in both languages, and offers a public contact.
- [`test_mute_network.py`](detail-5.md) — Rule: the app opens in a few seconds when the network never answers (a VPN in airplane mode, a very weak network).

[detail-1.md →](detail-1.md)
