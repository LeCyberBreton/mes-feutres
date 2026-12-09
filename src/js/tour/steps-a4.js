/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The tour on the A4 page to colour: from the photo to the solution.
 */

/**
 * Puts the sheet « Page A4 à colorier » on screen; in size mode it also ticks two ranges (when you have two) and
 * chooses « Par taille », for the sheet only (nothing is saved), so that the controls of that mode are there.
 * @param {boolean} size - show the settings of the mode « Par taille »
 * @returns {boolean} true when a sheet was opened or changed (the step then waits for the animation)
 */
function tourScenePa(size) {
  const top = layers.length ? layers[layers.length - 1] : null, had = !!(top && top.kind === 'pa');
  if (!had) { tourCloseAll(); if (!pjKinds().length) return true; openLayer('pa', {}); }
  const P = layers[layers.length - 1];
  if (!P || P.kind !== 'pa') return true;
  if (size && P.props.kinds.length < 2 && pjKinds().length >= 2) P.props.kinds = pjKinds().slice(0, 2);
  if (size) P.props.mode = 'size';
  P.props.more = true;                                   /* every setting shown */
  KINDS.pa.update(P);
  return !had;
}

/**
 * A row of the settings of the page, found by its title.
 * @param {string} title - the French title of the row
 * @returns {?Element}
 */
const tourPaRow = title => $$('.pa-row', tourTop()).find(r => { const b = $('b', r); return b && b.textContent.trim().indexOf(T(title)) === 0; }) || null;

/**
 * The steps of the tour « Page A4 à colorier ».
 * @returns {Array<Object>}
 */
function tourStepsA4() {
  const A = [];
  A.push({ scene: 'projects', el: () => tourQ('.fab-pj'), ok: T('Commencer'),
    title: T('Une photo, une page à colorier'),
    text: T('Touche ce bouton, choisis une photo puis « Page A4 à colorier » : elle devient une page numérotée à imprimer, avec la légende des feutres que tu as. Le calcul se fait sur ton téléphone et la photo ne le quitte pas.') });
  A.push({ scene: 'pa',
    title: T('Redresser et cadrer la photo'),
    text: T('Une fois la photo choisie, « Redresser » corrige une photo prise de biais : en Libre, tu poses les 4 coins sur les bords de l’image. En A4 portrait ou A4 paysage, la zone garde les proportions d’une feuille : glisse-la pour la déplacer, tire un coin pour l’agrandir.') });
  A.push({ scene: 'pa', el: () => tourPaRow('Finesse'),
    title: T('Le niveau de détail'),
    text: T('De Normal (grandes zones) à Ultra (très petites zones, traits fins gardés). Vitrail transforme les plombs d’un vitrail en zones à colorier avec ton feutre le plus foncé.') });
  A.push({ scene: 'pa', el: () => tourPaRow('Nombre de couleurs'),
    title: T('Le nombre de couleurs'),
    text: T('De 6 à 99 numéros sur la page : plus il y en a, plus la page ressemble à la photo, et plus elle est longue à colorier. Au-delà de 30, la légende passe sur une 2ᵉ page.') });
  A.push({ scene: 'pa', el: () => tourPaRow('Coloriage mystère (cellules en mm)'),
    title: T('Le coloriage mystère'),
    text: T('Chaque zone est découpée en cellules de 18 à 3 mm : le dessin ne se devine qu’une fois colorié. Avec les plus petites, les chiffres sont minuscules : une loupe et un bon éclairage aident.') });
  A.push({ scene: 'pa', el: () => tourQ('.pj-gam', tourTop()),
    title: T('Plusieurs gammes sur une page'),
    text: T('Coche les gammes à combiner, par exemple acryliques et gel pens. Le pailleté reste à part : il n’est jamais choisi tout seul. Avec « Pailleté en touches », tu remplaces toi-même un feutre par un pailleté dans le projet.') });
  A.push({ scene: 'pa-size', el: () => tourPaRow('Choisir les feutres'),
    title: T('Par couleur ou par taille'),
    text: T('Par couleur : chaque couleur prend le feutre le plus proche. Par taille : une gamme pour les petites zones (le gel, plus fin), une autre pour les grandes (l’acrylique, plus large).') });
  A.push({ scene: 'pa-size',
    title: T('Le seuil de taille'),
    text: T('Une zone plus petite que ce seuil, en mm², prend un feutre des petites zones. Il se règle après le calcul : les petites zones sont hachurées sur la page elle-même, le seuil se déplace sans refaire le calcul, puis tu valides avec ✓ avant d’enregistrer.') });
  A.push({ scene: 'pa', ok: T('Terminer'),
    title: T('Le résultat et la solution'),
    text: T('Au-dessus de la page, choisis la couleur des traits (beige ou gris). Le bouton rond enregistre le projet et l’ouvre : PDF, SVG et légende s’y trouvent. « Solution » montre le dessin déjà colorié : une question et un petit calcul t’évitent de gâcher la surprise.') });
  return A;
}
