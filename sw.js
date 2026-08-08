// Minimal service worker — required for Chrome/Android to treat this
// as an installable PWA (no bookmark badge) rather than a plain shortcut.
// It doesn't need to do real caching for this to work; it just needs
// to exist and handle the fetch event.

const CACHE_NAME = 'health-lab-pro-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass-through network fetch. This handler existing is what
  // satisfies Chrome's installability requirement.
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
