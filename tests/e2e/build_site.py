# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The site under test: the public build, made once per run into a temporary folder, and the notebook the app starts with."""
import atexit
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'
FLAGS = {'w': 1, 't': 1}                                   # the welcome and the tour were seen: nothing covers the screen
_built = {}


def site():
    """The folder of the public site, built on the first call into a temporary folder that is removed at exit."""
    if 'dir' not in _built:
        tmp = tempfile.mkdtemp(prefix='feutres-e2e-')
        atexit.register(shutil.rmtree, tmp, True)
        run = subprocess.run([sys.executable, ROOT + 'build.py'], capture_output=True, text=True, env=dict(os.environ, OUTDIR=tmp))
        if run.returncode:
            raise RuntimeError(run.stdout + run.stderr)
        _built['dir'] = tmp + '/public'
    return _built['dir']


def notebook(**parts):
    """A notebook as the app stores it (stock s, colours c, sets e, ...), the welcome and the tour already seen."""
    base = {'v': 1, 's': {}, 'c': {}, 'e': {}, 'p': {}, 'f': dict(FLAGS), 'j': {}, 'k': {}, 'm': {}}
    base.update(parts)
    return base
