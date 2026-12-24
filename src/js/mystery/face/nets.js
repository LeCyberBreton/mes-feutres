/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The two networks (weights written by the build, from src/data/faces/) and the first stage
 * of the « Visages » mode: find the faces, then map their parts.
 */

/**
 * BlazeFace (faces) and Selfie Segmentation (silhouettes), Google, Apache-2.0.
 * @returns {Object<string, {ops: Array, w: string}>} operations and weights, by name
 */
function mysFaceData() {
  return /*NETS*/{}/*END*/;
}

/**
 * One of the networks, read the first time and kept.
 * @param {string} k "face" or "body"
 * @returns {Object} network for mysNetRun
 */
function mysFaceNet(k) {
  const c = mysFaceNet.kept || (mysFaceNet.kept = {});
  return c[k] || (c[k] = mysNetLoad(mysFaceData()[k]));
}

/**
 * The faces of a grid, best first.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @returns {Array<{s: number, x: number, y: number, r: number, p: number[]}>} faces (see
 *   mysFaceRead)
 */
function mysFaceFind(g) {
  const net = mysFaceNet('face'), all = [];
  for (const sq of mysFaceSquares(g.w, g.h)) {
    all.push(...mysFaceRead(mysNetRun(net, mysFaceCrop(g, sq, 128, -1)), sq, 0.75));
  }
  return mysFaceKeep(all);
}

/**
 * First stage: sets st.faces and, when there are some, st.part (the map); without a face the other
 * stages are those of any page.
 * @param {Object} st state
 */
function mysFaceStage(st) {
  st.faces = mysFaceFind(st.grid);
  if (!st.faces.length) return;
  const part = mysFaceMap(mysFaceNet('body'), st.grid, st.faces);
  st.part = mysVote(part, st.w, st.h, Math.round(0.3 / st.plan.s));
}

/**
 * The stages this mode replaces, by name (see mysRun).
 * @returns {Object<string, function(Object)>} stages
 */
function mysFaceKit() {
  return { ink: mysFaceStage, smooth: mysFaceSmooth, palette: mysFacePalette,
    assign: mysFaceAssign, merge: mysFaceMerge };
}
