# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""All the sources of one build, loaded once: version, style sheet, catalogue and JavaScript (with the English dictionary, or
without it for the public site, which serves it as a file: js_lean and en)."""
import json
import os

from .. import config, tree
from . import css, data, js

EN_SLOT = '/*EN*/{}/*END*/'      # in i18n/lang.js: replaced by the dictionary
URL_SLOT = "/*ENURL*/''/*END*/"  # in i18n/lang.js: the address of en.js (public site) or nothing


def load():
    """The parts of the page: {'version', 'css', 'cat' (JSON text), 'js'}."""
    code = js.bundle()
    assert EN_SLOT in code, 'the slot of the English dictionary is missing in the JavaScript'
    dictionary = json.dumps(data.english(), ensure_ascii=False).replace('</', '<\\/')     # safe inside a script element
    assert URL_SLOT in code, 'the slot of the English file is missing in the JavaScript'
    lean = code.replace(EN_SLOT, '{}').replace(URL_SLOT, "'en.js'")
    code = code.replace(EN_SLOT, dictionary).replace(URL_SLOT, "''")
    return {'version': js.version(code), 'css': css.bundle(), 'cat': data.catalog(), 'js': code, 'js_lean': lean, 'en': dictionary}


def seed():
    """The private sample data as JSON text, or None when the file is absent (public checkouts never have it)."""
    return tree.read(config.SEED).strip() if os.path.exists(config.SEED) else None
