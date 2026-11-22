# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Builds "Mes feutres" from the sources in src/.

    python3 build.py      ->  dist/public/     the site (GitHub Pages): an empty notebook, no personal data

Next to a private seed_stock.json (never published, listed in .gitignore) it also writes the page for a Claude artifact
(dist/artifact/index.html) and dist/standalone + a zip for a person who has no account: the maintainer's private extras.
"""
import hashlib, json, os, re, shutil, struct, subprocess, sys, zipfile
from html import escape

os.chdir(os.path.dirname(os.path.abspath(__file__)))
REPO_URL = 'https://github.com/LeCyberBreton/mes-feutres'
PAGES_URL = 'https://lecyberbreton.github.io/mes-feutres/'      # public address (GitHub Pages): used for link previews
LICENSE_URL = 'https://www.gnu.org/licenses/agpl-3.0.html'

SRC = 'src/'
rd = lambda p: open(p, encoding='utf-8').read()
def wr(p, t, mode='w'):
    with open(p, mode, **({} if 'b' in mode else {'encoding': 'utf-8'})) as f: f.write(t)

def png_size(path):                         # width and height, read from the PNG header
    with open(path, 'rb') as f: head = f.read(24)
    return struct.unpack('>II', head[16:24])

def strip_spdx(t):                          # the licence header of each source file: one consolidated notice goes in the page
    return re.sub(r'^(?:/\* SPDX-License-Identifier:[^\n]*\*/|/\* Mes feutres — Copyright[^\n]*\*/)\n', '', t, flags=re.M)

VERSION = re.search(r"APP_VER = '([\d.]+)'", rd(SRC + 'core.js')).group(1)
PRIVATE = os.path.exists('seed_stock.json')

css = strip_spdx(rd(SRC + 'style.css'))
core = '\n'.join(strip_spdx(rd(SRC + f)) for f in ('palette.js', 'core.js', 'merge.js'))        # colour science + palette reading, state and helpers, backup merging
ui = '\n'.join(strip_spdx(rd(SRC + f)) for f in ('ui.js', 'proj.js', 'tour.js', 'boot.js'))
i18n = strip_spdx(rd(SRC + 'i18n.js'))
cat = rd('catalog.json')
subprocess.run([sys.executable, 'tools/check_i18n.py'], check=True)          # every French key has its English text
EN = json.load(open('en.json', encoding='utf-8'))
assert '/*EN*/{}/*END*/' in i18n
seed = rd('seed_stock.json').strip() if PRIVATE else 'null'

def strip_markers(js):                      # standalone: keep the blocks, drop the marker lines
    return re.sub(r'^[ \t]*//#(STANDALONE|END)[ \t]*\n', '', js, flags=re.M)

def drop_blocks(js):                        # artifact: remove the standalone-only blocks
    return re.sub(r'^[ \t]*//#STANDALONE[ \t]*\n.*?^[ \t]*//#END[ \t]*\n', '', js, flags=re.S | re.M)

NOTICE = f'''<!--
  Mes feutres {VERSION} — carnet de feutres de coloriage · coloring-marker notebook
  Copyright (C) 2026 LeCyberBreton
  Free software under the GNU Affero General Public License v3 (AGPL-3.0-only), without any warranty.
  Source code and license text: {REPO_URL}
-->
'''

PAGE = '''<!DOCTYPE html>
%(notice)s<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark light">
<title>Mes feutres</title>
%(extra)s<script>try{var t=localStorage.getItem('feutres-theme'),m=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.setAttribute('data-theme',t==='light'||(t==='auto'&&!m)?'light':'neon')}catch(e){document.documentElement.setAttribute('data-theme','neon')}</script>
<style>
%(css)s
</style>
</head>
<body>
<div id="app"></div>
<div id="layers"></div>
<div id="toast" class="toast" role="status" aria-live="polite"></div>
<noscript>Cette page a besoin de JavaScript. · This page needs JavaScript.</noscript>
<script>
(function () {
'use strict';
const CAT = %(cat)s;
%(i18n)s
%(core)s
%(ui)s
})();
</script>
</body>
</html>
'''

EXTRA = '''<meta name="theme-color" content="#000000">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Mes feutres">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-180.png">
'''

def en_js(d):                                     # dictionary as a JS object literal (safe inside <script>)
    return json.dumps(d, ensure_ascii=False).replace('</', '<\\/')
i18n_js = i18n.replace('/*EN*/{}/*END*/', en_js(EN))

def check_neutral(name, text):                    # the app never names the third-party app the first colours were read from
    assert 'ColorWave' not in text, name + ': third-party name found'

# ---------- 1. Claude artifact (private, synced through the Claude database) ----------
shutil.rmtree('dist', ignore_errors=True)
if PRIVATE:
    html = PAGE % dict(notice=NOTICE, extra='', css=css, cat=cat, i18n=i18n_js, core=core, ui=drop_blocks(ui))
    check_neutral('artifact', html)
    os.makedirs('dist/artifact')
    wr('dist/artifact/index.html', html)
    print('artifact bytes', len(html.encode()))

# ---------- 2. Standalone page (no Claude account: data stays in the browser) ----------
sa_core = core.replace('/*STANDALONE*/false', '/*STANDALONE*/true').replace('/*SEED*/null', '/*SEED*/' + seed)
assert '/*STANDALONE*/true' in sa_core and (not PRIVATE or '/*SEED*/' + seed in sa_core)
sa = PAGE % dict(notice=NOTICE, extra=EXTRA, css=css, cat=cat, i18n=i18n_js, core=sa_core, ui=strip_markers(ui))
check_neutral('standalone', sa)

manifest = {
    "id": "./", "name": "Mes feutres", "short_name": "Mes feutres",
    "description": "Carnet gratuit de feutres de coloriage : réserve, épuisés, courses, photo d’un coloriage · Free coloring-marker notebook",
    "lang": "fr", "dir": "ltr", "start_url": "./", "scope": "./", "display": "standalone", "orientation": "portrait",
    "background_color": "#000000", "theme_color": "#000000", "categories": ["lifestyle", "productivity"],
    "icons": [
        {"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
        {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"},
        {"src": "icon-512-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}],
    "shortcuts": [
        {"name": "À racheter · To buy", "short_name": "À racheter", "url": "./?go=cart"},
        {"name": "Épuisés · Out of stock", "short_name": "Épuisés", "url": "./?go=out"},
        {"name": "Trouver par couleur · Find by color", "short_name": "Couleur", "url": "./?go=find"},
        {"name": "Rechercher · Search", "short_name": "Chercher", "url": "./?go=search"}]}

def sw_js(index_html):
    cache = 'feutres-' + hashlib.sha1(index_html.encode('utf-8')).hexdigest()[:8]            # a new page = a new cache name: old copies are dropped
    return f'''/* Mes feutres : fonctionne aussi sans connexion après la première ouverture.
   Réseau d'abord (toujours la dernière version quand on est en ligne), cache en secours.
   SPDX-License-Identifier: AGPL-3.0-only */
const CACHE = '{cache}';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {{ e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); }});
self.addEventListener('activate', e => {{
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
}});
self.addEventListener('fetch', e => {{
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(res => {{
      if (res && res.ok && res.type === 'basic') {{ const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)).catch(() => {{ }}); }}
      return res;
    }}).catch(() => caches.match(r).then(m => m || caches.match('./index.html')))
  );
}});
'''

if PRIVATE:
    out = 'dist/standalone'
    os.makedirs(out)
    wr(out + '/index.html', sa)
    for f in ('icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png'):
        shutil.copy('assets/' + f, out + '/' + f)
    shutil.copy('LICENSE', out + '/LICENSE')
    wr(out + '/manifest.webmanifest', json.dumps(manifest, ensure_ascii=False, indent=1))
    wr(out + '/sw.js', sw_js(sa))
    wr(out + '/LISEZ-MOI.txt', f'''MES FEUTRES — version autonome (sans compte Claude)
====================================================

Ce dossier contient tout ce qu'il faut pour mettre l'appli en ligne :
  index.html              l'application (tout est dedans)
  manifest.webmanifest    pour l'installer sur l'écran d'accueil
  icon-*.png              les icônes
  sw.js                   permet de l'ouvrir sans connexion après la 1re visite
  LICENSE                 la licence (GNU AGPL v3)

IMPORTANT : mets en ligne TOUT le dossier (pas seulement index.html).

Les données (stock, couleurs choisies) restent dans le navigateur du téléphone
de la personne qui s'en sert. Le site lui-même ne contient aucune donnée
personnelle : il n'y a donc rien de confidentiel à protéger sur l'hébergement.


METTRE L'APPLI EN LIGNE (gratuit, depuis un ordinateur)
-------------------------------------------------------
Option A — Netlify Drop (la plus simple)
  1. Va sur app.netlify.com/drop et glisse-y ce dossier (ou le .zip).
  2. Tu obtiens une adresse en .netlify.app.
  3. Sans compte, le site est supprimé au bout d'environ une heure :
     crée un compte gratuit (e-mail ou Google) et "revendique" le site
     (bouton Claim) pour le garder.
  4. Pour une mise à jour plus tard : glisse le nouveau dossier sur la page
     du site dans ton tableau de bord Netlify. L'adresse ne change pas et
     les données de ta conjointe sont conservées.

Option B — Cloudflare Pages (envoi direct, compte gratuit)
  Tableau de bord Cloudflare > Workers et Pages > Créer > Pages > envoi direct
  (« Upload assets »), puis glisse le dossier.

Option C — GitHub Pages (si tu as un compte GitHub)
  Le dépôt doit être PUBLIC (c'est la condition de la formule gratuite).
  Envoie les fichiers dans un dépôt, puis Settings > Pages > Deploy from a branch.


MESSAGE À ENVOYER À TA CONJOINTE
--------------------------------
« Voici mon carnet de feutres : <ton lien>
  Ouvre-le sur ton téléphone, puis ajoute-le à l'écran d'accueil
  (iPhone, dans Safari : Partager > Sur l'écran d'accueil ;
   Android, dans Chrome : menu ⋮ > Installer l'application).
  Fais-le AVANT de saisir quoi que ce soit, puis ouvre toujours l'appli
  depuis son icône. Une visite guidée d'une minute se lance au premier
  lancement ; on la retrouve plus tard dans le menu ⋯ > Visite guidée,
  et la notice dans ⋯ > Notice d'utilisation. »

L'appli s'affiche en français si le téléphone est réglé en français (sinon en anglais) ;
le bouton « FR / EN » en haut à droite permet de changer de langue.
Le thème est néon (noir, couleurs fluo) par défaut ; ⋯ > Thème permet de choisir
le thème clair ou de suivre le téléphone.

Pense à lui dire de faire une sauvegarde de temps en temps
(menu ⋯ > Sauvegarde et restauration) : sans elle, un changement de téléphone
ou l'effacement des données du navigateur fait tout perdre.


LICENCE ET CODE SOURCE
----------------------
Mes feutres {VERSION} est un logiciel libre (GNU Affero General Public License v3).
Le texte de la licence est dans le fichier LICENSE ; le code source est sur
{REPO_URL}
''')
    zp = 'dist/feutres-conjointe.zip'
    with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
        for f in sorted(os.listdir(out)):
            z.write(out + '/' + f, f)
    print('standalone bytes', len(sa.encode()), '| zip', os.path.getsize(zp))

# ---------- 3. Public site (GitHub Pages): empty notebook, no personal data ----------
pub = 'dist/public'
os.makedirs(pub)
pub_html = sa.replace('/*SEED*/' + seed, '/*SEED*/null') if PRIVATE else sa
assert not PRIVATE or (pub_html != sa and '/*SEED*/' + seed not in pub_html and '/*SEED*/null' in pub_html)          # the sample reserves are gone
PUB_TITLE = 'Mes feutres — carnet gratuit de feutres de coloriage'
OG_TITLE = 'Mes feutres — le carnet gratuit de tes feutres de coloriage · Your free coloring-marker notebook'
DESC = ('Carnet gratuit de feutres de coloriage : réserve, épuisés, courses, et la photo d’un coloriage qui retrouve tes feutres. Sans compte, données privées. '
        '— Free coloring-marker notebook: stock, shopping list, photo-to-marker matching. No account, private data.')
ALT = 'Mes feutres — My markers : une grille de pastilles de couleur numérotées, néon sur fond noir / a grid of numbered neon color dots on black.'
KEYWORDS = 'feutres, marqueurs, coloriage, coloriage mystère, coloriage par numéros, stock, liste de courses, nuancier, GuangNa, Flysea, Languo, Chen Rui, markers, coloring, color matching, inventory, shopping list'
LD = {
    "@context": "https://schema.org", "@type": "SoftwareApplication",
    "name": "Mes feutres", "alternateName": "My markers", "softwareVersion": VERSION,
    "applicationCategory": "LifestyleApplication", "operatingSystem": "Any (web browser, installable)",
    "description": DESC, "url": PAGES_URL, "image": PAGES_URL + 'preview.png', "inLanguage": ["fr", "en"],
    "isAccessibleForFree": True, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "EUR"},
    "license": LICENSE_URL, "sameAs": REPO_URL, "author": {"@type": "Person", "name": "LeCyberBreton", "url": "https://github.com/LeCyberBreton"},
    "featureList": ["Stock, out-of-stock and shopping list per marker", "Photo of a coloring page palette to closest markers (CIEDE2000)",
                    "Find markers by color", "Notes and favorites", "PDF color chart and CSV export", "Backup and merge", "Works offline", "Neon and light themes", "French and English"]}
q = lambda t: escape(t, quote=True)
share = f'''<title>{q(PUB_TITLE)}</title>
<meta name="description" content="{q(DESC)}">
<meta name="keywords" content="{q(KEYWORDS)}">
<meta name="author" content="LeCyberBreton">
<meta name="application-name" content="Mes feutres">
<link rel="canonical" href="{PAGES_URL}">
<link rel="license" href="{LICENSE_URL}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Mes feutres">
<meta property="og:locale" content="fr_FR">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:url" content="{PAGES_URL}">
<meta property="og:title" content="{q(OG_TITLE)}">
<meta property="og:description" content="{q(DESC)}">
<meta property="og:image" content="{PAGES_URL}preview.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{q(ALT)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{q(OG_TITLE)}">
<meta name="twitter:description" content="{q(DESC)}">
<meta name="twitter:image" content="{PAGES_URL}preview.png">
<meta name="twitter:image:alt" content="{q(ALT)}">
<script type="application/ld+json">{json.dumps(LD, ensure_ascii=False).replace('</', '<\\/')}</script>
'''
assert pub_html.count('<title>Mes feutres</title>\n') == 1
pub_html = pub_html.replace('<title>Mes feutres</title>\n', share, 1)
check_neutral('public', pub_html)
wr(pub + '/index.html', pub_html)
SHOTS = [('home', 'Accueil : stock, courses, recherche · Home'), ('set', 'Un coffret : pastilles numérotées · A set of numbered dots'),
         ('marker', 'Un feutre : réserve, note, favori · One marker: stock, note, favorite'), ('find', 'Trouver par couleur · Find by color'),
         ('project', 'Photo d’un coloriage : feutres proposés · Photo of a coloring page: suggested markers'), ('cart', 'Liste de courses · Shopping list')]
pm = dict(manifest)
shots = [(n, lab) for n, lab in SHOTS if os.path.exists('docs/img/fr/%s.png' % n)]
if shots:
    pm["screenshots"] = []
    for n, lab in shots:
        w, h = png_size('docs/img/fr/%s.png' % n)
        pm["screenshots"].append({"src": "docs/img/fr/%s.png" % n, "sizes": "%dx%d" % (w, h), "type": "image/png", "form_factor": "narrow", "label": lab})
if os.path.isdir('docs/img'): shutil.copytree('docs/img', pub + '/docs/img')
wr(pub + '/manifest.webmanifest', json.dumps(pm, ensure_ascii=False, indent=1))
wr(pub + '/sw.js', sw_js(pub_html))
for f in ('icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png'):
    shutil.copy('assets/' + f, pub + '/' + f)
shutil.copy('assets/preview.png', pub + '/preview.png')
shutil.copy('LICENSE', pub + '/LICENSE')
wr(pub + '/.nojekyll', '')
print('public bytes', len(pub_html.encode()), '| version', VERSION)
