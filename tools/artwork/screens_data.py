# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The invented notebooks of the screenshots: a large collection (home, sets, marker, search, pages) and a small shopping list. Nothing here is real data."""
import glob
import json
import random
import re

from buildlib import config

SUPPLIERS = {'a': {'n': 'Boutique Créa', 'w': 'https://boutique.example', 'sp': 4.9, 'fr': 30},
             'b': {'n': 'Marché en ligne', 'w': 'https://marche.example', 'sp': 2},
             'c': {'n': 'Papeterie du coin', 'w': 'https://papeterie.example', 'sp': 3.5}}
FLAGS = {'w': 1, 't': 1}                      # the welcome and the tour were seen: nothing covers the screen


def expand(nums):
    """The numbers of a set from its text (« 600-959 », « 001-010,013-166 », « BG902, BG903 »), in order."""
    out = []
    for piece in re.split(r'[\s,;]+', nums or ''):
        m = re.fullmatch(r'(\d+)-(\d+)', piece)
        if m:
            width = len(m.group(1)) if m.group(1).startswith('0') else 0
            out += [str(i).zfill(width) for i in range(int(m.group(1)), int(m.group(2)) + 1)]
        elif piece:
            out.append(piece)
    return out


def catalogue():
    """Every set of the catalogue that has numbers, as {set id: [numbers]}."""
    sets = {}
    for path in sorted(glob.glob(config.SRC + 'data/catalog/*/*.json')):
        with open(path, encoding='utf-8') as fh:
            data = json.load(fh)
        if isinstance(data, dict) and data.get('id') and data.get('nums'):
            sets[data['id']] = expand(data['nums'])
    return sets


def stock(seed=11):
    """A lived-in stock: about one marker in twenty is out, two in three are in reserve (one to three spares)."""
    rnd, out = random.Random(seed), {}
    for sid, numbers in catalogue().items():
        for num in numbers:
            r = rnd.random()
            if r < 0.05:
                out['%s:%s' % (sid, num)] = [0, 1, 0]
            elif r < 0.68:
                out['%s:%s' % (sid, num)] = [rnd.choice([1, 1, 1, 2, 2, 3]), 0, 0]
    return out


def collection():
    """The large notebook: stock everywhere, two favourites, a note, three suppliers and the prices of marker 602 (the one the sheet shows)."""
    s = stock()
    s.update({'gn-360:602': [0, 1, 0], 'gn-360:600': [2, 0, 0], 'gn-360:612': [0, 1, 1], 'gn-360:613': [2, 0, 0], 'gn-360:620': [1, 0, 1]})
    k = {'h': {'gn-360': {'a': [1.6, ''], 'b': [1.45, '']}}, 'f': {'gn-360:602': {'a': [1.9, 'https://boutique.example/602'], 'b': [1.45, 'https://marche.example/602'], 'c': [0, '', 1]}}}
    return {'v': 1, 's': s, 'c': {}, 'e': {}, 'p': {}, 'f': dict(FLAGS), 'j': {}, 'k': k, 'u': SUPPLIERS,
            'm': {'gn-360:612': {'f': 1, 'n': 'Parfait pour les ciels'}, 'gn-360:613': {'f': 1}}}


def shopping():
    """The small notebook of the shopping list: three markers out, one to buy later, and two suppliers that sell different ones."""
    s = {'gn-360:604': [0, 1, 0], 'gn-360:602': [0, 1, 0], 'gn-360:603': [0, 1, 0], 'gn-360:615': [1, 0, 1]}
    f = {'gn-360:604': {'a': [1.6, '']}, 'gn-360:602': {'a': [1.9, ''], 'b': [1.45, '']}, 'gn-360:603': {'b': [1.45, '']}, 'gn-360:615': {'b': [1.45, '']}}
    return {'v': 1, 's': s, 'c': {}, 'e': {}, 'p': {}, 'f': dict(FLAGS), 'j': {}, 'm': {}, 'u': {k: {x: y for x, y in SUPPLIERS[k].items() if x != 'w'} for k in 'ab'},          # no site: the list is shorter
            'k': {'q': {'gn-360:602': 2}, 'f': f, 'sm': 'opt'}}
