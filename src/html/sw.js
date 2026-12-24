/* Mes feutres : fonctionne aussi sans connexion après la première ouverture.
   Réseau d'abord (toujours la dernière version quand on est en ligne), cache en secours si le réseau manque ou ne répond pas.
   SPDX-License-Identifier: AGPL-3.0-only */
const CACHE = '{{cache}}';
const FILES = ['./', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'{{files}}];
/* Fichiers gardés seulement sur un appareil qui s'en sert (en.js : la page en anglais le demande) ; une mise à jour les reprend. */
const KEEP = [{{keep}}];
const kept = u => KEEP.some(f => new URL(f, location).pathname === new URL(u, location).pathname);
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).then(() => Promise.all(KEEP.map(f =>
    caches.match(f, { ignoreSearch: true }).then(had => had && c.add(new Request(f, { cache: 'reload' }))).catch(() => { }))))).then(() => self.skipWaiting()));
});
self.addEventListener('message', e => {
  const u = e.data && e.data.keep;
  if (typeof u === 'string' && kept(u)) e.waitUntil(caches.open(CACHE).then(c => c.match(u, { ignoreSearch: true }).then(m => m || c.add(u))).catch(() => { }));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('feutres-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
    .then(() => self.clients.matchAll({ type: 'window' })).then(cs => cs.forEach(c => c.postMessage({ build: '{{build}}' }))));
});
/* Un réseau peut sembler présent et ne jamais répondre (VPN en mode avion, réseau très faible) : passé ce délai, la copie
   gardée s'ouvre. Une fois le réseau reconnu muet, les demandes suivantes n'attendent presque plus. */
const PATIENCE = 2500, MUTE = 60000;
let muteSince = 0;
const saved = r => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('./') : undefined));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const net = fetch(r).then(res => {
    muteSince = 0;
    if (res && res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)).catch(() => { }); }
    return res;
  });
  const late = new Promise(ok => setTimeout(ok, Date.now() - muteSince < MUTE ? 200 : PATIENCE)).then(() => saved(r))
    .then(m => { if (!m) return net; muteSince = Date.now(); return m; });
  late.catch(() => { });
  e.respondWith(Promise.race([net, late]).catch(() => saved(r).then(m => m || Response.error())));
});
