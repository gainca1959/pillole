// Pillole: funziona anche offline. Prima prova la rete (così gli aggiornamenti arrivano subito),
// se manca la connessione usa la copia salvata.
const CACHE = 'pillole-v1';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icone/apple-touch-icon.png', 'icone/icona-192.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(r, copia)); }
      return res;
    }).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || caches.match('index.html')))
  );
});
