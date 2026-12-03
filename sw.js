// Minimal service worker: lets the site install as an app.
// It does not cache anything, so checks always hit the live server.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
