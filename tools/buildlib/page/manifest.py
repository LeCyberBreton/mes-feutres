# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The web app manifest (name, icons, shortcuts and, on the public site, screenshots)."""
import os
import struct

from .. import config

SHOTS = [('home', 'Accueil : stock, à racheter, recherche · Home: stock, shopping list, search'), ('set', 'Un coffret : pastilles numérotées · A set of numbered dots'),
         ('marker', 'Un feutre : réserve, prix par fournisseur · One marker: stock, price per supplier'), ('find', 'Trouver par couleur · Find by color'),
         ('project', 'Un projet : gammes et tailles · A project: ranges and sizes'), ('cart', 'Liste à racheter par fournisseur · Shopping list by supplier'),
         ('a4', 'Page A4 à colorier, par taille · A4 coloring page, by size'), ('photo', 'Une image : ses feutres ou une page A4 · A picture: its markers or an A4 page')]


def base():
    """The manifest without screenshots."""
    return {
        "id": "./", "name": "Mes feutres", "short_name": "Mes feutres",
        "description": "Carnet gratuit de feutres de coloriage : réserve, épuisés, à racheter, photo d’un coloriage · Free coloring-marker notebook",
        "lang": "fr", "dir": "ltr", "start_url": "./", "scope": "./", "display": "standalone", "orientation": "portrait",
        "background_color": "#000000", "theme_color": "#000000", "categories": ["lifestyle", "productivity"],
        "icons": [
            {"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"},
            {"src": "icon-512-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}],
        "shortcuts": [
            {"name": "À racheter · Shopping list", "short_name": "À racheter", "url": "./?go=cart"},
            {"name": "Épuisés · Out of stock", "short_name": "Épuisés", "url": "./?go=out"},
            {"name": "Trouver par couleur · Find by color", "short_name": "Couleur", "url": "./?go=find"},
            {"name": "Rechercher · Search", "short_name": "Chercher", "url": "./?go=search"}]}


def png_size(path):
    """Width and height of a PNG file, read from its header."""
    with open(path, 'rb') as f:
        head = f.read(24)
    return struct.unpack('>II', head[16:24])


def with_screenshots():
    """The manifest of the public site: the same, plus the screenshots found in docs/img/fr/."""
    m = base()
    shots = [(n, lab) for n, lab in SHOTS if os.path.exists(config.ROOT + 'docs/img/fr/%s.png' % n)]
    if shots:
        m["screenshots"] = []
        for n, lab in shots:
            w, h = png_size(config.ROOT + 'docs/img/fr/%s.png' % n)
            m["screenshots"].append({"src": "docs/img/fr/%s.png" % n, "sizes": "%dx%d" % (w, h), "type": "image/png", "form_factor": "narrow", "label": lab})
    return m
