/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The photo panel: empty state, scroll area with reticle and zoom bar.
 */

/**
 * Markup of the photo panel: the empty state, or the scroll area with its zoom bar and hint.
 * @returns {string}
 */
function phHTML() {
  if (!PH.cv) {
    return `<div class="ph-empty">${ic('camera')}<p>${T('Prends en photo la planche de couleurs de ton coffret (ou fais une capture d’écran d’un nuancier), puis touche la couleur voulue sur l’image.')}</p>
      <label class="btn">${T('Choisir une photo')}<input type="file" accept="image/*" data-in="phfile" hidden></label>
      <small>${T('Astuce : lumière du jour, sans flash, appareil bien à plat. La couleur d’une photo reste approximative.')}</small></div>`;
  }
  const i = ZOOMS.indexOf(PH.zoom);
  return `<div class="ph-scroll"><div class="ph-in ${dynPct('w', 'width', PH.zoom * 100)}"><i class="ph-ret"></i></div></div>
    <div class="ph-bar"><canvas class="lens" width="72" height="72" aria-hidden="true"></canvas>
      <div class="zoom"><button class="stp" data-act="phz" data-d="-1" aria-label="${T('Zoom arrière')}"${i <= 0 ? ' disabled' : ''}>${ic('minus')}</button><b>${PH.zoom}×</b><button class="stp" data-act="phz" data-d="1" aria-label="${T('Zoom avant')}"${i >= ZOOMS.length - 1 ? ' disabled' : ''}>${ic('plus')}</button></div>
      <label class="btn ghost sm">${T('Autre photo')}<input type="file" accept="image/*" data-in="phfile" hidden></label></div>
    <p class="hint tight">${T('Touche la couleur voulue. Fais glisser pour te déplacer ; zoome pour viser précisément.')}</p>`;
}

/** Puts the reticle where PH.x / PH.y say (one live rule: only one photo is in memory). */
function phRetPlace() { dynSet('.ph-ret', { left: PH.x * 100 + '%', top: PH.y * 100 + '%' }); }

/**
 * Redraws the photo panel, optionally keeping the centre of the view.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {boolean} [keepCenter] - keep what is in the middle of the view
 */
function phRender(L, keepCenter) {
  const box = $('[data-r="ph"]', L.el); if (!box) return;
  let fx = 0.5, fy = 0.5;
  const old = $('.ph-scroll', box);
  if (old && keepCenter && old.scrollWidth && old.scrollHeight) {
    fx = (old.scrollLeft + old.clientWidth / 2) / old.scrollWidth;
    fy = (old.scrollTop + old.clientHeight / 2) / old.scrollHeight;
  }
  box.innerHTML = phHTML();
  if (!PH.cv) return;
  const inner = $('.ph-in', box), sc = $('.ph-scroll', box);
  inner.insertBefore(PH.cv, inner.firstChild); phRetPlace();
  if (keepCenter) { sc.scrollLeft = fx * sc.scrollWidth - sc.clientWidth / 2; sc.scrollTop = fy * sc.scrollHeight - sc.clientHeight / 2; }
  else { sc.scrollLeft = PH.sx; sc.scrollTop = PH.sy; }
  sc.addEventListener('scroll', () => { PH.sx = sc.scrollLeft; PH.sy = sc.scrollTop; }, { passive: true });
  phLens(box);
}
