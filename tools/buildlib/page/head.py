# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Tags of the page head: licence notice, install tags, and the link-preview tags of the public page."""
import json
from html import escape

from .. import config
from .render import render


def notice(version):
    """The HTML comment at the top of every page (licence and source code)."""
    return render('notice.html', version=version, repo=config.REPO_URL)


def extra():
    """Install tags (manifest, icons, theme colour) for the standalone and public pages."""
    return render('extra-head.html')


def json_ld(version):
    """Structured data (schema.org) of the public page, as JSON safe inside a script element."""
    data = {
        "@context": "https://schema.org", "@type": "SoftwareApplication",
        "name": "Mes feutres", "alternateName": "My markers", "softwareVersion": version,
        "applicationCategory": "LifestyleApplication", "operatingSystem": "Any (web browser, installable)",
        "description": config.DESC, "url": config.PAGES_URL, "image": config.PAGES_URL + 'preview.png', "inLanguage": ["fr", "en"],
        "isAccessibleForFree": True, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "EUR"},
        "license": config.LICENSE_URL, "sameAs": config.REPO_URL,
        "author": {"@type": "Person", "name": "LeCyberBreton", "url": "https://github.com/LeCyberBreton"},
        "featureList": config.FEATURES}
    return json.dumps(data, ensure_ascii=False).replace('</', '<\\/')


def share(version):
    """Title, description, Open Graph, Twitter and JSON-LD tags of the public page."""
    q = lambda t: escape(t, quote=True)
    return render('share.html', title=q(config.PUB_TITLE), desc=q(config.DESC), keywords=q(config.KEYWORDS), pages=config.PAGES_URL,
                  license=config.LICENSE_URL, og_title=q(config.OG_TITLE), alt=q(config.ALT), json_ld=json_ld(version))
