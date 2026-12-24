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
TOUR_SLOT = "/*TOURURL*/''/*END*/"  # in tour/load.js: the address of visite.js (public site) or nothing
NET_SLOT = '/*NETS*/{}/*END*/'       # in mystery/face/nets.js: the two networks
FACE_SLOT = "/*FACEURL*/''/*END*/"  # in projects/page-a4-worker.js: the address of visages.js (public site) or nothing
FILM_SLOT = "/*FILMURL*/''/*END*/"  # in projects/page-a4-film.js: the address of video.js (public site) or nothing


def load():
    """The parts of the page: {'version', 'css', 'cat' (JSON text), 'js', 'js_lean', 'en_file' (the text of en.js), 'en_url',
    'fr_file' (the text of guide-fr.js), 'fr_url', 'tour_file' (the text of visite.js), 'tour_url', 'face_file' (the text of visages.js),
    'film_file' (the text of video.js)}."""
    code = js.bundle()
    assert NET_SLOT in code and FACE_SLOT in code, 'a slot of the faces mode is missing in the JavaScript'
    face_file = 'window.__FACES=' + json.dumps(nets(js.bundle(js.face_code)), ensure_ascii=False) + ';\n'
    face_url = 'visages.js?v=' + hashlib.sha1(face_file.encode('utf-8')).hexdigest()[:8]
    assert EN_SLOT in code, 'the slot of the English dictionary is missing in the JavaScript'
    dictionary = json.dumps(data.english(), ensure_ascii=False).replace('</', '<\\/')     # safe inside a script element
    assert URL_SLOT in code, 'the slot of the English file is missing in the JavaScript'
    en_file = english_file(dictionary)
    en_url = english_url(en_file)
    assert FR_SLOT in code, 'the slot of the French guide file is missing in the JavaScript'
    fr_file = french_file()
    fr_url = 'guide-fr.js?v=' + hashlib.sha1(fr_file.encode('utf-8')).hexdigest()[:8]
    assert TOUR_SLOT in code, 'the slot of the file of the tours is missing in the JavaScript'
    tour_file = tours_file()
    tour_url = 'visite.js?v=' + hashlib.sha1(tour_file.encode('utf-8')).hexdigest()[:8]
    assert FILM_SLOT in code, 'the slot of the file of the video is missing in the JavaScript'
    film_file = video_file()
    film_url = 'video.js?v=' + hashlib.sha1(film_file.encode('utf-8')).hexdigest()[:8]
    apart = (js.english_help, js.french_help, js.tour_steps, js.face_code, js.film_code)
    lean = js.bundle(lambda path: not any(is_apart(path) for is_apart in apart))
    lean = lean.replace(EN_SLOT, '{}').replace(URL_SLOT, "'%s'" % en_url).replace(FR_SLOT, "'%s'" % fr_url)
    lean = lean.replace(FACE_SLOT, "'%s'" % face_url).replace(TOUR_SLOT, "'%s'" % tour_url).replace(FILM_SLOT, "'%s'" % film_url)
    code = nets(code).replace(FACE_SLOT, "''").replace(EN_SLOT, dictionary).replace(URL_SLOT, "''").replace(FR_SLOT, "''").replace(TOUR_SLOT, "''").replace(FILM_SLOT, "''")
    return {'version': js.version(code), 'css': css.bundle(), 'cat': data.catalog(), 'js': code, 'js_lean': lean, 'en_file': en_file,
            'en_url': en_url, 'fr_file': fr_file, 'fr_url': fr_url, 'tour_file': tour_file, 'tour_url': tour_url, 'face_file': face_file, 'film_file': film_file}


def nets(code):
    """The code with the two networks of the « Visages » mode in their slot."""
    both = ','.join('%s:%s' % (k, tree.read(config.SRC + 'data/faces/%s.json' % k).strip()) for k in ('face', 'body'))
    return code.replace(NET_SLOT, '{%s}' % both)


def french_file():
    """The text of guide-fr.js: the French guide (window.__HELP_FR), code of the page that gets legendHTML()
    from it (the first argument is there for the pages of older versions); the public page loads it when the guide opens, and its service worker keeps it for offline use."""
    return ('window.__HELP_FR=function(_,legendHTML){\n' + js.bundle(js.french_help) + '\nreturn helpSectionsFR;\n};\n')


def tours_file():
    """The text of visite.js: the steps of the guided tours (window.__TOUR), code of the page that gets from it the names
    it uses; the public page loads it when a tour starts, and its service worker keeps it for offline use."""
    return ('window.__TOUR=function({T,M,$,$$,tourQ,tourTop,tourDot,pjAll}){\n' + js.bundle(js.tour_steps) + '\nreturn tourSteps;\n};\n')


def video_file():
    """The text of video.js: the video of a page (window.__FILM), code of the page that gets from it the names it uses; the
    public page loads it when a video is asked for."""
    return 'window.__FILM=function({T,$,KINDS,ACT,head,setR,ic,plural,deliver,paFileName}){\n' + js.bundle(js.film_code) + '\n};\n'


def english_file(dictionary):
    """The text of en.js: the dictionary (window.__EN) and the English guide (window.__HELP_EN), which is code of the page:
    the page hands it legendHTML() (the first argument is there for the pages of older versions)."""
    return ('window.__EN=' + dictionary + ';\nwindow.__HELP_EN=function(_,legendHTML){\n' + js.bundle(js.english_help)
            + '\nreturn helpSectionsEN;\n};\n')


def english_url(text):
    """The address of en.js, with a fingerprint of its text: a changed one is fetched anew, and the page loads the same
    address at start-up and when the person switches to English."""
    return 'en.js?v=' + hashlib.sha1(text.encode('utf-8')).hexdigest()[:8]


def seed():
    """The private sample data as JSON text, or None when the file is absent (public checkouts never have it)."""
    return tree.read(config.SEED).strip() if os.path.exists(config.SEED) else None
