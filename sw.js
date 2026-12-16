'use strict';
const cacheName = 'shunlu-shell-v4';
const shell = ['./', './manifest.webmanifest', './weather.jpg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('shunlu-shell-') && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('./')));
    return;
  }
  const url = new URL(request.url);
  const asset = shell.slice(1).some(file => new URL(file, self.registration.scope).pathname === url.pathname);
  if (asset) event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
