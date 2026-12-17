const CACHE_NAME = 'mi-panel-static-v11';
const APP_FILES = [
  './', './index.html', './manifest.json', './icon.svg',
  './js/load-components.js', './js/app.js',
  './components/header.html',
  './components/bottom-nav.html', './components/overlays.html',
  './css/01-tokens.css', './css/02-base.css', './css/03-layout.css',
  './css/04-components.css', './css/05-home.css', './css/06-records-calendar.css',
  './css/07-study.css', './css/08-other-tools.css', './css/09-forms.css',
  './css/10-responsive.css'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => Promise.all(APP_FILES.map(file => cache.add(file).catch(() => null)))));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('mi-panel-static-') && key !== CACHE_NAME).map(key => caches.delete(key))
  )));
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const requestUrl = new URL(event.request.url);
  if (event.request.method !== 'GET' || requestUrl.origin !== self.location.origin || !requestUrl.href.startsWith(self.registration.scope)) return;
  event.respondWith(fetch(event.request).then(response => {
    if (!response.ok) return response;
    return caches.open(CACHE_NAME).then(cache => {
      cache.put(event.request, response.clone());
      return response;
    });
  }).catch(() => caches.open(CACHE_NAME).then(async cache => {
    const cached = await cache.match(event.request);
    if (cached) return cached;
    if (event.request.mode === 'navigate') return cache.match('./index.html');
    return Response.error();
  })));
});
