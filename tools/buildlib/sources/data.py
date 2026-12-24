# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The data sources: the product catalogue (one folder per product) and the English dictionary (themed files)."""
import json

from .. import config, tree


def catalog():
    """The catalogue as the compact JSON text embedded in the page: {"v":1,"products":[{..., "sets":[...]}]}."""
    root = config.SRC + 'data/catalog/'
    index = json.loads(tree.read(root + 'index.json'))
    products = []
    for folder in index['order']:
        files = list(tree.ordered(root, folder))
        product = json.loads(tree.read(files[0]))
        product['sets'] = [json.loads(tree.read(f)) for f in files[1:]]
        products.append(product)
    return json.dumps({'v': index['v'], 'products': products}, ensure_ascii=False, separators=(',', ':'))


def english():
    """The French -> English dictionary, merged from src/data/i18n/en/ (a key in two files is an error)."""
    merged = {}
    for f in tree.ordered(config.SRC + 'data/i18n/en/', ext='.json'):
        part = json.loads(tree.read(f))
        dup = set(part) & set(merged)
        if dup:
            raise SystemExit('translation defined twice: %r (%s)' % (sorted(dup)[0], f))
        merged.update(part)
    return merged
