<div align="center">

<img src="icon-512.png" width="112" alt="Mes feutres icon: nine glowing marker dots on black">

# Mes feutres · My markers

**The free notebook for your coloring markers.**<br>
Know what you own, never run out of a number without noticing, and find the right markers for any coloring page, from a photo.

No account · No ads · No tracking · Works offline · French and English

**[Open the app](https://lecyberbreton.github.io/mes-feutres/)** · [Français](README.fr.md) · [Changelog](CHANGELOG.md) · [License](LICENSE)

<br>

<table>
<tr>
<td align="center"><img src="docs/img/en/home.png" width="170" alt="Home screen: counters for out of stock, in stock and to buy, projects, and one card per product"><br><sub>Your collection at a glance</sub></td>
<td align="center"><img src="docs/img/en/set.png" width="170" alt="A set of 360 markers shown as numbered dots in the color of each marker"><br><sub>Every number, as a dot in its color</sub></td>
<td align="center"><img src="docs/img/en/marker.png" width="170" alt="Marker card with stock, buy later, favorite and a note"><br><sub>Stock, favorite, note</sub></td>
<td align="center"><img src="docs/img/en/find.png" width="170" alt="Find by color: a chosen color and the closest markers"><br><sub>Find by color</sub></td>
</tr>
<tr>
<td align="center"><img src="docs/img/en/project.png" width="170" alt="A coloring page project: the photographed palette and the suggested markers"><br><sub>Photo of a page, your markers</sub></td>
<td align="center"><img src="docs/img/en/cart.png" width="170" alt="Shopping list with quantities, prices and an estimated total"><br><sub>Shopping list with total</sub></td>
<td align="center"><img src="docs/img/en/tour.png" width="170" alt="The guided tour pointing at a dot"><br><sub>One-minute guided tour</sub></td>
<td align="center"><img src="docs/img/en/light.png" width="170" alt="The light theme"><br><sub>Neon or light theme</sub></td>
</tr>
</table>

</div>

## Why

Sets of 120, 238 or 360 numbered markers are easy to buy and hard to keep track of. Which numbers have run dry? Which marker is the closest to the blue on that coloring page? Is it worth buying a second one?

**Mes feutres** keeps all of that in your pocket: your sets as grids of colored dots, your stock, your shopping list, and a color-matching engine that reads the palette printed on a coloring page and tells you which of *your* markers to use.

## What you can do

**Know what you have**
- Each set is a grid of dots in the color of the marker, with the number of its cap.
- For each marker: spares in stock (− / +), out of stock, buy later. A pale dot with a cross means out of stock.
- Three counters on the home screen (out of stock, in stock, to buy) cover all your sets at once.
- Search by number (`612`, `BG 181`), color name (`blue`) or a word from your notes. Filter by color family or sort by hue.

**Find the right marker**
- **Photo to markers.** Take a photo of the palette printed on a coloring page. The app reads the dots and suggests, for each one, the closest marker you own, with how close it is. When the ideal one is out of stock, it proposes the best replacement you still have and shows what you would need to buy, which is already on your shopping list. Every page is kept as a project (name, notes, status).
- **Find by color.** Pick a color in the palette, with fine tuning, as `#RRGGBB`, or from a photo (a flower, a fabric…). Your closest markers appear across all your sets, with or without the ones you have run out of.
- **Similar colors** on every marker card show its neighbors in all your sets.

**Shop smartly**
- The shopping list gathers what is out of stock or flagged. Set a quantity, the price of one marker and a shop link for each set, and the total adds itself up. One tap on *Bought* restocks. Share or copy the whole list.
- Export your color chart as a printable **PDF** (numbered dots, out-of-stock markers crossed out) or as a **CSV** for a spreadsheet.

**Make it yours**
- Favorites (★) and a note on any marker; the search finds your notes.
- A color editor to correct any dot (palette, fine tuning, photo). Add your own sets or edit number ranges.
- Neon theme (default), light theme, or automatic. French and English.
- Long press on a dot for a quick menu, keyboard shortcuts on a computer, and shortcuts on the installed app icon.
- A one-minute guided tour on your first visit, which you can replay any time from ⋯ › Guided tour.

**Private by design**
- No account, no analytics, no network request: the app only loads its own files. Your data stays in your browser and your photos never leave your phone.
- Back up to a file and restore it. Opening someone else's backup shows what it would change, and lets you add only what is missing or let the backup win, with Undo.
- Works offline after the first visit and installs on the home screen.

## Get started

1. Open **<https://lecyberbreton.github.io/mes-feutres/>** on your phone.
2. Install it before entering anything, then always open it from its icon.
   iPhone (Safari): Share › *Add to Home Screen*. Android (Chrome): ⋮ › *Install app*.
3. Follow the one-minute tour. It starts on its own the first time.
4. Tap a set, tap a dot, and count your markers. Add your own sets with the **+** button.
5. Back up from time to time: ⋯ › *Backup and restore*. Without a backup, clearing the browser data or changing phones loses your data.

Handy links (add them to the address): `?go=cart` shopping list · `?go=out` out of stock · `?go=find` find by color · `?go=search` search · `?go=tour` guided tour.

## Sets included

| Brand and product | Sets | Colors already filled in |
|---|---|---|
| GuangNa, acrylic markers | 360 (numbers 600–959) and 120 | 360. For the 120, you enter the numbers printed on your caps |
| Flysea, fine markers 0.7–1 mm (ZX-1805) | 164 (001–010, 013–166) | 164 |
| Languo, markers | 238 (1–238) | None yet: set the ones you need |
| Languo, gel pens 1 mm | Standard BG 144 and Glitter SG 72 | 144 and 72 |
| Chen Rui, alcohol markers | 80 (numbers 1–198 and 12 grays CG, GG, BG, WG) | 80 |

The colors were read from color charts and photos, so they are **approximate**: fix any dot in two taps, and the matching will follow.

## How colors are matched

The app converts colors to the CIE Lab space and measures the distance with **CIEDE2000**, the standard formula that follows how people see differences. A distance up to 3 is shown as *almost identical*, up to 6 *very close*, up to 10 *close*, up to 16 *roughly*; beyond that, *different*. A photo is only as faithful as its light, the camera and the print: use daylight, no flash, and hold the camera flat.

## Build from source

No dependency to install: Python 3.9 or later is enough to build the site.

```sh
python3 build.py                         # writes the site to dist/public/
python3 -m http.server -d dist/public    # then open http://localhost:8000
```

`build.py` checks that every French text has its English text (`tools/check_i18n.py`), then bundles `src/*.js`, `src/style.css`, `catalog.json` and `en.json` into one `index.html`, together with the service worker, the manifest and the icons. The files at the root of this repository (`index.html`, `sw.js`, `manifest.webmanifest`, icons) are a copy of `dist/public/`, which is what GitHub Pages serves: after a build, run `cp -r dist/public/. .`. The icons and the link preview image come from `make_icons.py` and `make_preview.py` (they need Pillow, and the preview needs the fonts named in the script).

| Path | What it holds |
|---|---|
| `src/core.js`, `merge.js`, `palette.js` | state and storage, backup merging, color science and palette reading |
| `src/ui.js`, `proj.js`, `tour.js`, `boot.js` | screens, projects, guided tour, start-up |
| `src/i18n.js`, `en.json` | French is the key, `en.json` holds the English text |
| `catalog.json` | the products and sets included, with their colors |

## Contributing

Bug reports, ideas and corrections are welcome in the [issues](https://github.com/LeCyberBreton/mes-feutres/issues).

- **A color is off?** Tell us the set, the number and what you see on your marker.
- **A new set?** Add it to `catalog.json`: `{ id, name, nums, colors: { number: "RRGGBB" } }` inside a product. Please read the colors from **your own** markers, charts or photos, and do not copy data from other apps or sites unless you have the right to share it. Add the English names to `en.json`, then run `python3 build.py`.
- **A new language?** The French texts are the keys of the dictionary: start from `en.json` and `src/i18n.js`.

## License

Mes feutres is free software under the **GNU Affero General Public License v3.0** (AGPL-3.0-only): you can use it, study it, change it and share it. If you share a changed version, or run it for others on a server, you must offer them your source code under the same license, and say what you changed. In short, it stays free for everyone. The app has no warranty. Read the full text in [LICENSE](LICENSE), or from the app itself (⋯ › About and license).

Copyright (C) 2026 LeCyberBreton. No third-party code is bundled.

## Brands

GuangNa, Flysea, Languo, Chen Rui and the other names are used only to say which products the sets describe. They belong to their owners. This project is independent and has no connection with them.
