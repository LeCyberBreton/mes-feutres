# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Constants of the build: folders, public addresses, titles and descriptions of the public page."""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'     # the folder that holds build.py
SRC = os.path.join(ROOT, os.environ.get('FEUTRES_SRC', 'src')) + '/'                            # sources: js/, css/, html/, data/ (a relative path is read from ROOT)
OUT = os.path.join(ROOT, os.environ.get('OUTDIR', 'dist')) + '/'                                # where the pages are written (a relative path is read from ROOT)
ASSETS = ROOT + 'assets/'                                                                      # icons and preview image
SEED = ROOT + 'seed_stock.json'                                                                # private sample data (never published)

EN_HELP = 'ui/help/text-en'       # start of the paths (below src/js/) of the English guide: in en.js on the public site, not in its page
FR_HELP = 'ui/help/text-fr'       # same for the French guide: in guide-fr.js on the public site, loaded when the guide opens
TOUR_STEPS = 'tour/steps'         # same for the texts of the guided tours: in visite.js, loaded when a tour starts
FACE_CODE = 'mystery/face/'      # same for the « Visages » mode: in visages.js, loaded when it is used
FILM_CODE = 'film/'               # same for the video of a page: in video.js, loaded when it is asked for

PAGES_URL = 'https://mes-feutres.lecyberbreton.workers.dev/'   # public address (Cloudflare Workers, wrangler.jsonc): used for link previews
LICENSE_URL = 'https://www.gnu.org/licenses/agpl-3.0.html'

PUB_TITLE = 'Mes feutres — carnet gratuit de feutres de coloriage'
OG_TITLE = 'Mes feutres — le carnet gratuit de tes feutres de coloriage · Your free coloring-marker notebook'
DESC = ('Carnet gratuit de feutres de coloriage : réserve, épuisés, à racheter, et la photo d’un coloriage qui retrouve tes feutres. Sans compte, données privées. '
        '— Free coloring-marker notebook: stock, shopping list, photo-to-marker matching. No account, private data.')
ALT = 'Mes feutres — My markers : une grille de pastilles de couleur numérotées, néon sur fond noir / a grid of numbered neon color dots on black.'
KEYWORDS = 'feutres, marqueurs, coloriage, coloriage mystère, coloriage par numéros, stock, liste de courses, nuancier, GuangNa, Flysea, Languo, Chen Rui, markers, coloring, color matching, inventory, shopping list'
FEATURES = ["Stock, out-of-stock and shopping list per marker", "Photo of a coloring page palette to closest markers (CIEDE2000)",
            "Find markers by color", "Notes and favorites", "PDF color chart and CSV export", "Backup and merge", "Works offline", "Neon and light themes", "French and English"]
ICONS = ('icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png')
