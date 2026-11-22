# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""All the sources of one build, loaded once: version, style sheet, catalogue and JavaScript (with the English dictionary)."""
import json
import os

from .. import config, tree
from . import css, data, js

EN_SLOT = '/*EN*/{}/*END*/'      # in i18n/lang.js: replaced by the dictionary


def load():
    """The parts of the page: {'version', 'css', 'cat' (JSON text), 'js'}."""
    code = js.bundle()
    assert EN_SLOT in code, 'the slot of the English dictionary is missing in the JavaScript'
    dictionary = json.dumps(data.english(), ensure_ascii=False).replace('</', '<\\/')     # safe inside a script element
    code = code.replace(EN_SLOT, dictionary)
    return {'version': js.version(code), 'css': css.bundle(), 'cat': data.catalog(), 'js': code}


def seed():
    """The private sample data as JSON text, or None when the file is absent (public checkouts never have it)."""
    return tree.read(config.SEED).strip() if os.path.exists(config.SEED) else None
