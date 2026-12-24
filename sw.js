// Fresh files first, the saved copy when offline. Accounts and posts are never cached here.
const C = 'diito-3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; const u = new URL(e.request.url), code = e.request.mode === 'navigate' || /\.(js|css)$/.test(u.pathname); u.search = ''; e.respondWith(fetch(e.request, code ? { cache: 'no-cache' } : {}).then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(u.href, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
