/* Offline-Cache für die App-Dateien. Deine Finanzdaten werden hier NICHT gespeichert. */
const CACHE = 'finanzplaner-v5';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => {
  // Jede Datei einzeln – eine fehlende Datei verhindert nicht mehr die Installation
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return; // Microsoft-Anfragen nie anfassen
  if (url.search.includes('code=') || url.search.includes('error=')) return; // Anmelde-Rückkehr nicht cachen
  const fresh = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html') || url.pathname.endsWith('config.js') || url.pathname.endsWith('vorlage.xlsx');
  if (fresh) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req.mode === 'navigate' ? 'index.html' : req, c)); } return r; })
      .catch(() => caches.match(req.mode === 'navigate' ? 'index.html' : req)));
  } else {
    e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return r; })));
  }
});
