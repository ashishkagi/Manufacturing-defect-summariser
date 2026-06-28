// Service Worker Placeholder
// TODO: Implement actual service worker for offline functionality
// This will be implemented when backend is ready

self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activated');
  return self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // TODO: Implement offline caching strategy
  event.respondWith(
    fetch(event.request).catch(() => {
      return new Response('Offline - No cached data available');
    })
  );
});
