// Scoped app-shell cache. Project media is never stored in Cache Storage.
const CACHE = 'memories-studio-pwa-v22-unified-';
const URLS = ["./", "./index.html", "./pwa.js", "./manifest.webmanifest", "./manifest.webmanifest?v=22", "./favicon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-180.png", "./social-preview.png", "./preview/social-preview.png", "./brand-v21.png", "./editor-v22.js", "./favicon-r3.png", "./favicon.ico?v=22", "./icons/memories-192-r3.png", "./icons/memories-512-r3.png", "./icons/memories-maskable-r3.png", "./icons/memories-apple-r3.png", "./social-preview-r3.jpg", "./social-preview.jpg", "./favicon.svg", "./favicon.ico"].map(path => new URL(path, self.registration.scope).href);
const HOME = new URL('./', self.registration.scope).href;
const INDEX = new URL('./index.html', self.registration.scope).href;
const NAME = CACHE + self.registration.scope;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(NAME).then(cache => cache.addAll(URLS.map(url => new Request(url, {cache:'reload'})))));
  // Do not force activation/reload while a user is editing.
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('memories-studio-pwa-') && key.endsWith('-'+self.registration.scope) && key !== NAME) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req=event.request, url=new URL(req.url);
  if(req.method !== 'GET' || url.origin !== self.location.origin || req.headers.has('range')) return;
  if(req.mode === 'navigate' && (url.pathname === new URL(HOME).pathname || url.pathname === new URL(INDEX).pathname)) {
    event.respondWith((async () => {
      try { const res=await fetch(req); if(res.ok) return res; } catch {}
      const cache=await caches.open(NAME);
      return (await cache.match(INDEX)) || (await cache.match(HOME)) || new Response('Memories Studio is not available offline yet. Connect once and reopen.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    })());
  } else if(URLS.includes(url.href)) {
    event.respondWith(caches.open(NAME).then(async cache => (await cache.match(req)) || fetch(req)));
  }
});
