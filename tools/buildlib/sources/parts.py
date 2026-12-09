# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""All the sources of one build, loaded once: version, style sheet, catalogue and JavaScript (with the English dictionary, or
without it and the English guide for the public site, which serves both as a file: js_lean and en_file)."""
import hashlib
import json
import os

from .. import config, tree
from . import css, data, js

EN_SLOT = '/*EN*/{}/*END*/'      # in i18n/lang.js: replaced by the dictionary
URL_SLOT = "/*ENURL*/''/*END*/"  # in i18n/lang.js: the address of en.js (public site) or nothing
FR_SLOT = "/*FRURL*/''/*END*/"   # in ui/help/sections.js: the address of guide-fr.js (public site) or nothing


def load():
    """The parts of the page: {'version', 'css', 'cat' (JSON text), 'js', 'js_lean', 'en_file' (the text of en.js), 'en_url',
    'fr_file' (the text of guide-fr.js), 'fr_url'}."""
    code = js.bundle()
    assert EN_SLOT in code, 'the slot of the English dictionary is missing in the JavaScript'
    dictionary = json.dumps(data.english(), ensure_ascii=False).replace('</', '<\\/')     # safe inside a script element
    assert URL_SLOT in code, 'the slot of the English file is missing in the JavaScript'
    en_file = english_file(dictionary)
    en_url = english_url(en_file)
    assert FR_SLOT in code, 'the slot of the French guide file is missing in the JavaScript'
    fr_file = french_file()
    fr_url = 'guide-fr.js?v=' + hashlib.sha1(fr_file.encode('utf-8')).hexdigest()[:8]
    lean = js.bundle(lambda path: not js.english_help(path) and not js.french_help(path))
    lean = lean.replace(EN_SLOT, '{}').replace(URL_SLOT, "'%s'" % en_url).replace(FR_SLOT, "'%s'" % fr_url)
    code = code.replace(EN_SLOT, dictionary).replace(URL_SLOT, "''").replace(FR_SLOT, "''")
    return {'version': js.version(code), 'css': css.bundle(), 'cat': data.catalog(), 'js': code, 'js_lean': lean, 'en_file': en_file,
            'en_url': en_url, 'fr_file': fr_file, 'fr_url': fr_url}


def french_file():
    """The text of guide-fr.js: the French guide (window.__HELP_FR), code of the page that gets the two names of its own
    that the guide uses; the public page loads it when the guide opens, and its service worker keeps it for offline use."""
    return ('window.__HELP_FR=function(STANDALONE,legendHTML){\n' + js.bundle(js.french_help) + '\nreturn helpSectionsFR;\n};\n')


def english_file(dictionary):
    """The text of en.js: the dictionary (window.__EN) and the English guide (window.__HELP_EN), which is code of the page:
    the page hands it the two names of its own that the guide uses."""
    return ('window.__EN=' + dictionary + ';\nwindow.__HELP_EN=function(STANDALONE,legendHTML){\n' + js.bundle(js.english_help)
            + '\nreturn helpSectionsEN;\n};\n')


def english_url(text):
    """The address of en.js, with a fingerprint of its text: a changed one is fetched anew, and the page loads the same
    address at start-up and when the person switches to English."""
    return 'en.js?v=' + hashlib.sha1(text.encode('utf-8')).hexdigest()[:8]


def seed():
    """The private sample data as JSON text, or None when the file is absent (public checkouts never have it)."""
    return tree.read(config.SEED).strip() if os.path.exists(config.SEED) else None
