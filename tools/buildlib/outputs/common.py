# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Helpers shared by the outputs: neutrality check, and the files every installable page needs."""
import json
import shutil

from .. import config, tree
from ..page.stamp import stamp
from ..page.sw import sw_js


THIRD_PARTY = 'Color' + 'Wave'          # written in two pieces so that the repository itself never contains the name


def check_neutral(name, text):
    """The app never names the third-party app the first colours were read from."""
    assert THIRD_PARTY not in text, name + ': third-party name found'


def write_install_files(folder, html, manifest, keep=(), files=()):
    """index.html (stamped with its build number), manifest, service worker, icons, licence and third-party notices of an installable page.
    keep: files of the folder the service worker keeps for offline use on the devices that ask for them; files: more
    files it keeps on every device from the start (the public site: guide-fr.js, visite.js)."""
    html, build = stamp(html)
    tree.write(folder + 'index.html', html)
    tree.write(folder + 'manifest.webmanifest', json.dumps(manifest, ensure_ascii=False, indent=1))
    tree.write(folder + 'sw.js', sw_js(build, keep, files))
    for name in config.ICONS:
        shutil.copy(config.ASSETS + name, folder + name)
    for name in ('LICENSE', 'THIRD-PARTY.md'):
        shutil.copy(config.ROOT + name, folder + name)
