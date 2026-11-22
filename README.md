# Mes feutres

**English** · [Français](README.fr.md)

*Mes feutres* (French for “my markers”) is a notebook for coloring markers, felt-tip pens and gel pens, made for the phone: for every number, a dot in the right color, the quantity in stock, what you have run out of, and a shopping list.

**Free · no account · no ads · your personal data stays on your phone.**

**Open the app: https://lecyberbreton.github.io/mes-feutres/**

The app comes in English and French: English by default, French when the browser is set to French, and a 🌐 button at the top right switches language (the choice is remembered on the device).

## Getting started

Open it on your phone, then add it to your home screen (iPhone, in Safari: Share › Add to Home Screen; Android, in Chrome: ⋮ menu › Install app). Do it before entering anything, then always open the app from its icon. The user guide appears on first launch; you can find it later under the ⋯ menu › User guide. Remember to make a backup from time to time (⋯ menu › Backup and restore).

## Features

- One set per page, with all its numbers shown as colored dots.
- Per number: quantity in stock (− / +), “out of stock”, “buy later”.
- Search by number, by color or inside your notes; filters All · Out of stock · In stock · Buy later · Favorites · With note, filter by **color family** (red, blue, beige…), sort by hue.
- **Notes and favorites**: a free note and a ★ star on every marker.
- **Find by color**: pick a color (palette, fine tuning or photo) and the app ranks the markers of all your sets from closest to farthest, with or without the ones you ran out of.
- **Long press** on a dot (or right click): stock ± 1, out of stock, shopping list, favorite, without opening the card.
- Shopping list (out of stock + to buy): quantity per marker, price and shop link per set, estimated total, a “Bought” button that updates your stock, share or copy in one tap.
- **One coloring page = one project**: photograph the strip of printed color dots above your drawing and the app spots every color and suggests the closest marker in your collection (all sets together). If the best match is out of stock, it suggests an in-stock replacement; each choice can be changed with a tap. A project keeps its palette, a thumbnail, a name, notes and a status, and what you need to buy for it can be copied in one tap.
- “Similar colors” on every marker, and replacements suggested when it is out of stock.
- An **Undo** button after the important actions (stock, deleting a set or a project…).
- Color editor for the missing dots: palette, fine sliders, `#RRGGBB` code, or a color picker on a photo.
- Add and edit your own sets.
- Built-in user guide (⋯ menu).
- Backup and restore through a file, with merging of two backups (add what is missing, or let the backup win).
- **Exports**: a printable color chart as a PDF (numbered dots, out-of-stock ones crossed out) and a CSV file for a spreadsheet.
- Light, dark or automatic theme; shortcuts on the installed app’s icon (Android): To buy, Out of stock, Color, Search.
- English and French.
- Works offline after the first visit.

## Sets already included

| Brand | Product | Set | Numbers | Colors |
|---|---|---|---|---|
| GuangNa | Acrylic markers | 360 colors | 600–959 | all |
| GuangNa | Acrylic markers | 120 colors | to be entered | to be set |
| Flysea | Fine markers 0.7–1 mm (ZX-1805) | 164 colors | 001–010, 013–166 | all |
| Languo | Markers | 238 colors | 1–238 | to be set |
| Languo | Gel pens 1 mm | 144 colors · Standard · BG | BG codes… | all |
| Languo | Gel pens 1 mm | 72 colors · Glitter color · SG | SG codes… | all |
| Chen Rui | Alcohol markers | 80 colors | 68 numbers (1–198) and 12 grays: CG, GG, BG, WG | all |

The colors provided are approximate (read from screens or photos); the missing ones can be set in the app.

## Privacy

No account, no server, no analytics, no third-party service. Stock, chosen colors, projects, prices and links are saved only in the browser of the device (local storage). Photos are analyzed on the device and never uploaded: only a small thumbnail is kept in the project. This repository contains no personal data: everyone who uses the app starts with their own empty notebook.

As a consequence, data does not travel from one device to another. A backup (see “Getting started”) lets you recover it after changing phones or clearing the browser data.

## Technical details

Static site: a single page (`index.html`, no dependency, no network call) with a manifest and a service worker for installation and offline use. Hosted on GitHub Pages.
