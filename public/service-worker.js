/* Service Worker para Progressive Web App */

const CACHE_NAME = 'tercer-tiempo-fc-v1';
const STATIC_CACHE = 'tercer-tiempo-static-v1';
const DYNAMIC_CACHE = 'tercer-tiempo-dynamic-v1';

// Archivos esenciales para cachear (offline-first)
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/static/css/main.css',
  '/static/js/main.js',
  '/escudo-v2.webp',
  '/iconos_o_elementos_de_navegacion.png',
  '/manifest.json',
];

// Instalación del Service Worker
self.addEventListener('install', (event) => {
  console.log('[ServiceWorker] Installing...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      console.log('[ServiceWorker] Caching static assets');
      return cache.addAll(STATIC_ASSETS.map(url => new Request(url, {cache: 'reload'})));
    }).catch((error) => {
      console.error('[ServiceWorker] Cache failed:', error);
    })
  );
  
  // Forzar activación inmediata
  self.skipWaiting();
});

// Activación del Service Worker
self.addEventListener('activate', (event) => {
  console.log('[ServiceWorker] Activating...');
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => {
            return name !== STATIC_CACHE && name !== DYNAMIC_CACHE;
          })
          .map((name) => {
            console.log('[ServiceWorker] Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    })
  );
  
  // Tomar control inmediatamente
  return self.clients.claim();
});

// Estrategia de fetch: Network First, fallback to Cache
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Solo cachear requests del mismo origen
  if (url.origin !== location.origin) {
    return;
  }
  
  // Estrategia: Network First (mejor para contenido dinámico)
  event.respondWith(
    fetch(request)
      .then((response) => {
        // Clonar response para cachear
        const responseClone = response.clone();
        
        // Guardar en dynamic cache
        caches.open(DYNAMIC_CACHE).then((cache) => {
          cache.put(request, responseClone);
        });
        
        return response;
      })
      .catch(() => {
        // Si falla network, intentar cache
        return caches.match(request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          
          // Fallback offline page
          if (request.mode === 'navigate') {
            return caches.match('/index.html');
          }
          
          return new Response('Offline - No disponible', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: new Headers({
              'Content-Type': 'text/plain',
            }),
          });
        });
      })
  );
});

// Manejo de mensajes
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Background Sync (opcional - para cuando vuelva la conexión)
self.addEventListener('sync', (event) => {
  console.log('[ServiceWorker] Background sync:', event.tag);
  
  if (event.tag === 'sync-sponsors') {
    event.waitUntil(
      // Aquí podrías sincronizar datos cuando vuelva la conexión
      Promise.resolve()
    );
  }
});

// Push Notifications (futuro)
self.addEventListener('push', (event) => {
  console.log('[ServiceWorker] Push received:', event);
  
  const title = 'Tercer Tiempo FC';
  const options = {
    body: event.data ? event.data.text() : 'Nueva notificación del club',
    icon: '/escudo-v2.png',
    badge: '/iconos_o_elementos_de_navegacion.png',
    vibrate: [200, 100, 200],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Ver más',
        icon: '/iconos_o_elementos_de_navegacion.png'
      },
      {
        action: 'close',
        title: 'Cerrar',
        icon: '/iconos_o_elementos_de_navegacion.png'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Notification Click Handler
self.addEventListener('notificationclick', (event) => {
  console.log('[ServiceWorker] Notification click:', event.action);
  
  event.notification.close();
  
  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});
