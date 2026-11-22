# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Output 2: the standalone folder (and its zip) for a person without a Claude account; private, it holds the sample data."""
import os
import zipfile

from .. import config, tree
from ..page import assemble, manifest
from ..page.render import render
from .common import check_neutral, write_install_files


def zip_folder(folder, target):
    """Zips the files of a folder (flat)."""
    with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as z:
        for name in sorted(os.listdir(folder)):
            z.write(folder + name, name)


def build(parts, seed):
    """Writes dist/standalone/ (with LISEZ-MOI.txt) and dist/feutres-conjointe.zip."""
    folder = config.OUT + 'standalone/'
    os.makedirs(folder)
    html = assemble.page('standalone', parts, seed)
    check_neutral('standalone', html)
    write_install_files(folder, html, manifest.base())
    tree.write(folder + 'LISEZ-MOI.txt', render('lisez-moi.txt', version=parts['version'], repo=config.REPO_URL))
    zip_folder(folder, config.OUT + 'feutres-conjointe.zip')
    print('standalone bytes', len(html.encode()), '| zip', os.path.getsize(config.OUT + 'feutres-conjointe.zip'))
