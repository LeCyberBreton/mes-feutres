/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The open project in memory and the readers of the stored projects (S.j).
 */

/**
 * The project open in memory: id, photo canvas, the two readings of the photo (det: as a photograph, dex:
 * as a screenshot, each made when first needed), zoom and focus point.
 */
const PJ = { id: '', cv: null, det: null, dex: null, zoom: 1, focus: null };

/** Zoom levels of the project photo. */
const PJ_ZOOMS = [1, 1.5, 2, 3, 4, 6];

/**
 * The stored projects, newest first.
 * @returns {Array<Object>}
 */
const pjAll = () => { const o = []; for (const id in S.j) { const p = S.j[id]; if (isObj(p) && !p.z) o.push(Object.assign({ id }, p)); } return o.sort((a, b) => (b.at || 0) - (a.at || 0)); };

/**
 * One stored project, or null (also for a deleted one).
 * @param {string} id - project id
 * @returns {?Object}
 */
const pjGet = id => { const p = S.j && S.j[id]; return isObj(p) && !p.z ? Object.assign({ id }, p) : null; };

/**
 * The colours of a project: [[hex, markerKey, x, y], …].
 * @param {Object} p - the project
 * @returns {Array}
 */
const pjList = p => (Array.isArray(p.p) ? p.p : []);

/**
 * The name of a project, with a default.
 * @param {Object} p - the project
 * @returns {string}
 */
const pjName = p => (p.n && String(p.n).trim()) || T('Projet');
