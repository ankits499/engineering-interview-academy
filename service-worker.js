/* Engineering Interview Academy — Service Worker */

const CACHE_VERSION = 'v1.2.0';
const STATIC_CACHE = 'eia-static-' + CACHE_VERSION;
const RUNTIME_CACHE = 'eia-runtime-' + CACHE_VERSION;

const PRECACHE_PATHS = [
  './',
  'index.html',
  'offline.html',
  'manifest.json',
  'assets/css/app.css',
  'assets/js/catalog.js',
  'assets/js/search-data.js',
  'assets/js/sync-config.js',
  'assets/js/sync.js',
  'assets/js/app.js',
  'assets/icons/favicon.svg',
  'assets/icons/favicon-32.png',
  'assets/icons/apple-touch-icon.png',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-192.png',
  'assets/icons/icon-maskable-512.png',
  'topics/index.html',
  'topics/kafka/index.html',
  'topics/kafka/chapter-01.html',
  'topics/kafka/chapter-02.html',
  'topics/kafka/chapter-03.html',
  'topics/kafka/chapter-04.html',
  'topics/kafka/chapter-05.html',
  'topics/kafka/chapter-06.html',
  'topics/kafka/chapter-07.html',
  'topics/kafka/chapter-08.html',
  'topics/kafka/chapter-09.html',
  'topics/kafka/chapter-10.html',
  'topics/kafka/chapter-11.html',
  'topics/kafka/chapter-12.html',
  'topics/kafka/chapter-13.html',
  'topics/kafka/chapter-14.html',
  'topics/kafka/glossary.html',
  'topics/kafka/self-assessment.html',
  'topics/kafka/images/ecommerce-kafka-architecture.jpg',
  'topics/kafka/images/kafka-consumer-group-partitions.jpg',
  'topics/kafka/images/kafka-kraft-architecture.jpg',
  'topics/kafka/images/kafka-partition-replication-isr.jpg',
  'topics/kafka/images/kafka-retry-dlq-workflow.jpg',
  'topics/kafka/images/kafka-zero-copy-comparison.jpg',
  'topics/kafka/images/transactional-outbox-pattern.jpg'
];

function scopeUrl(rel) {
  return new URL(rel, self.registration.scope).href;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      const urls = PRECACHE_PATHS.map(scopeUrl);
      return Promise.allSettled(
        urls.map((u) =>
          fetch(u, { cache: 'reload' }).then((res) => {
            if (res && res.ok) return cache.put(u, res);
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('eia-') && k !== STATIC_CACHE && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Navigation / HTML pages: Network-First so study guide updates propagate quickly,
  // falling back to cache and finally offline.html when disconnected.
  const isNav = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (isNav && url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(req, { ignoreSearch: true });
          if (cached) return cached;
          return caches.match(scopeUrl('offline.html'));
        })
    );
    return;
  }

  // Same-origin static assets (CSS, JS, images, icons): Stale-While-Revalidate
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(STATIC_CACHE).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
    return;
  }

  // Cross-origin CDN resources (Mermaid, fonts): Stale-While-Revalidate in runtime cache
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && (res.ok || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
