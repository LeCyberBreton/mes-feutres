/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the « new version » banner (web and installed builds only).
 */

//#STANDALONE
Object.assign(ACT, {
  /** « Recharger »: loads the new version. */
  updgo() { location.reload(); },
  /** « Plus tard »: hides the banner. */
  updno() { hideUpdate(); }
});
//#END
