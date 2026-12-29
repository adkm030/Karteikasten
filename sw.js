// Speichert die App auf dem Gerät, damit sie ohne Internet startet. Neue Fassungen gelten ab dem nächsten Öffnen.
const V = 'karteikasten-58f6462ab865', DATEIEN = ["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(DATEIEN.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('karteikasten-') && k !== V).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
