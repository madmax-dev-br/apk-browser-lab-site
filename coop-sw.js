// Optional COOP/COEP Service Worker for APK Web Lab (off by default).
// Registered only when the user enables "Real multithreading (SharedArrayBuffer + COOP)" on a static host that does not send COOP/COEP headers.
// Adds Cross-Origin-Opener-Policy: same-origin, Cross-Origin-Embedder-Policy: require-corp and Cross-Origin-Resource-Policy: same-origin to same-origin responses so the page
// becomes crossOriginIsolated and SharedArrayBuffer + parallel WebAssembly Workers are available. Unregistered cleanly when the user turns the option off.
self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });

self.addEventListener('message', event => {
  if (event.data?.type === 'coop-unregister') event.waitUntil(self.registration.unregister());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') return;
  let url;
  try { url = new URL(request.url); } catch { return; }
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const response = await fetch(request);
    if (response.status === 0 || response.type === 'opaque') return response;
    const headers = new Headers(response.headers);
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    headers.set('Cross-Origin-Resource-Policy', 'same-origin');
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  })());
});
