const CACHE_NAME = 'mi-panel-static-v1';
const APP_FILES = [
  './', './index.html', './manifest.json', './icon.svg',
  './js/load-components.js', './js/app.js',
  './components/sidebar.html', './components/header.html',
  './components/bottom-nav.html', './components/overlays.html',
  './css/01-tokens.css', './css/02-base.css', './css/03-layout.css',
  './css/04-components.css', './css/05-home.css', './css/06-records-calendar.css',
  './css/07-study.css', './css/08-other-tools.css', './css/09-forms.css',
  './css/10-responsive.css'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
  )));
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => {
    if (cached) return cached;
    return fetch(event.request).then(response => {
      if (new URL(event.request.url).origin === self.location.origin) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match('./index.html'));
  }));
});
