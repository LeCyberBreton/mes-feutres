/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Build-time constants: storage key, document path, standalone flag, optional seed data and the version number.
 */

/** localStorage key of the saved data. */
const LS = 'feutres-v1';

/** Path of the document in the Claude database (artifact build). */
const DOC = 'inv/state';

/** True in the web and installed builds, false in the Claude artifact (replaced at build time). */
const STANDALONE = /*STANDALONE*/false;

/** Optional start data of a private build, null in the public one (replaced at build time). */
const SEED = /*SEED*/null;

/** Version number shown in the About sheet. */
const APP_VER = '2.23';
