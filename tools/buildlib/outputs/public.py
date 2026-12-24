# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Output 2: the public site (Cloudflare Workers): an empty notebook, link-preview tags, screenshots; never any personal data."""
import os
import shutil

from .. import config, tree
from ..page import assemble, manifest, security
from .common import check_neutral, write_install_files


def build(parts, private_seed):
    """Writes dist/public/. private_seed: the sample data JSON (or None), only used to prove that none of it was published."""
    folder = config.OUT + 'public/'
    os.makedirs(folder)
    html = assemble.public(assemble.page(parts, 'null', lean=True), parts['version'])
    assert '/*SEED*/null' in html and not (private_seed and private_seed in html), 'sample data found in the public page'
    check_neutral('public', html)
    check_neutral('public en.js', parts['en_file'])
    check_neutral('public guide-fr.js', parts['fr_file'])
    check_neutral('public visite.js', parts['tour_file'])
    check_neutral('public visages.js', parts['face_file'])
    check_neutral('public video.js', parts['film_file'])
    tree.write(folder + 'en.js', parts['en_file'])
    tree.write(folder + 'guide-fr.js', parts['fr_file'])
    tree.write(folder + 'visite.js', parts['tour_file'])
    tree.write(folder + 'visages.js', parts['face_file'])
    tree.write(folder + 'video.js', parts['film_file'])
    write_install_files(folder, html, manifest.with_screenshots(), keep=['en.js', 'visages.js', 'video.js'], files=[parts['fr_url'], parts['tour_url']])
    if os.path.isdir(config.ROOT + 'docs/img'):
        shutil.copytree(config.ROOT + 'docs/img', folder + 'docs/img')
    shutil.copy(config.ASSETS + 'preview.png', folder + 'preview.png')
    tree.write(folder + '_headers', security.headers_file(tree.read(folder + 'index.html')))
    print('public bytes', len(html.encode()), '| version', parts['version'])
