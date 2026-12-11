// Master: guarda la app en el celular. Los datos siempre se piden al servidor.
var VERSION = '1d218ef3e9';
var CACHE = 'master-' + VERSION;
var BASE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BASE.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('master-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function avisar() { self.clients.matchAll().then(function (cs) { cs.forEach(function (c) { c.postMessage('nueva-version'); }); }); }

self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  // Pantalla de la app: se abre la guardada y se busca la nueva por detrás.
  if (url.origin === self.location.origin) {
    var clave = req.mode === 'navigate' ? 'index.html' : req;
    e.respondWith(caches.open(CACHE).then(function (c) {
      return c.match(clave).then(function (guardada) {
        var red = fetch(req).then(function (r) {
          if (r && r.ok) {
            var copia = r.clone();
            if (req.mode === 'navigate' && guardada) {
              Promise.all([guardada.clone().text(), r.clone().text()]).then(function (t) { if (t[0] !== t[1]) avisar(); });
            }
            c.put(clave, copia);
          }
          return r;
        }).catch(function () { return guardada; });
        return guardada || red;
      });
    }));
    return;
  }
  // Letras de Google: se guardan la primera vez.
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open('master-letras').then(function (c) {
      return c.match(req).then(function (g) { return g || fetch(req).then(function (r) { c.put(req, r.clone()); return r; }); });
    }));
  }
});
