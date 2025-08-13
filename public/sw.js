// ===== SERVICE WORKER - MEMORY LANE =====
// Version: 1.0.0
// Cache Strategy: Cache First with Network Fallback

const CACHE_NAME = 'memory-lane-v1.0.0';
const STATIC_CACHE = 'memory-lane-static-v1.0.0';
const DYNAMIC_CACHE = 'memory-lane-dynamic-v1.0.0';

// ===== RESSOURCES À CACHER =====
const STATIC_ASSETS = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json',
  '/favicon.ico',
  '/logo192.png',
  '/logo512.png',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
  'https://espngnsyyfutfumwvvhv.supabase.co'
];

// ===== INSTALLATION DU SERVICE WORKER =====
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => {
        console.log('Service Worker: Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('Service Worker: Static assets cached');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('Service Worker: Cache installation failed', error);
      })
  );
});

// ===== ACTIVATION DU SERVICE WORKER =====
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
              console.log('Service Worker: Deleting old cache', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('Service Worker: Activated');
        return self.clients.claim();
      })
  );
});

// ===== INTERCEPTION DES REQUÊTES =====
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // ===== STRATÉGIE CACHE FIRST POUR LES ASSETS STATIQUES =====
  if (isStaticAsset(request)) {
    event.respondWith(
      caches.match(request)
        .then((response) => {
          if (response) {
            console.log('Service Worker: Serving from cache', request.url);
            return response;
          }
          
          return fetch(request)
                      .then((response) => {
            if (response && response.status === 200) {
              const responseClone = response.clone();
              caches.open(DYNAMIC_CACHE)
                .then((cache) => {
                  // Vérifier que la requête n'est pas une extension Chrome
                  if (!request.url.startsWith('chrome-extension://')) {
                    cache.put(request, responseClone).catch(err => {
                      console.log('Service Worker: Cache put failed', err);
                    });
                  }
                });
            }
            return response;
          })
            .catch(() => {
              // Fallback pour les images
              if (request.destination === 'image') {
                return caches.match('/logo192.png');
              }
            });
        })
    );
    return;
  }
  
  // ===== STRATÉGIE NETWORK FIRST POUR LES API =====
  if (isApiRequest(request)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(DYNAMIC_CACHE)
              .then((cache) => {
                // Vérifier que la requête n'est pas une extension Chrome
                if (!request.url.startsWith('chrome-extension://')) {
                  cache.put(request, responseClone).catch(err => {
                    console.log('Service Worker: Cache put failed', err);
                  });
                }
              });
          }
          return response;
        })
        .catch(() => {
          return caches.match(request)
            .then((response) => {
              if (response) {
                return response;
              }
              // Retourner une réponse d'erreur personnalisée
              return new Response(
                JSON.stringify({ error: 'Hors ligne - Impossible de récupérer les données' }),
                {
                  status: 503,
                  statusText: 'Service Unavailable',
                  headers: { 'Content-Type': 'application/json' }
                }
              );
            });
        })
    );
    return;
  }
  
  // ===== STRATÉGIE STALE-WHILE-REVALIDATE POUR LES AUTRES REQUÊTES =====
  event.respondWith(
    caches.match(request)
      .then((cachedResponse) => {
        const fetchPromise = fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              const responseClone = response.clone();
              caches.open(DYNAMIC_CACHE)
                .then((cache) => {
                  // Vérifier que la requête n'est pas une extension Chrome
                  if (!request.url.startsWith('chrome-extension://')) {
                    cache.put(request, responseClone).catch(err => {
                      console.log('Service Worker: Cache put failed', err);
                    });
                  }
                });
            }
            return response;
          })
          .catch(() => {
            console.log('Service Worker: Network failed, using cached version');
          });
        
        return cachedResponse || fetchPromise;
      })
  );
});

// ===== FONCTIONS UTILITAIRES =====

function isStaticAsset(request) {
  const staticExtensions = ['.js', '.css', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico', '.woff', '.woff2', '.ttf'];
  const url = request.url.toLowerCase();
  
  return staticExtensions.some(ext => url.includes(ext)) ||
         url.includes('fonts.googleapis.com') ||
         url.includes('fonts.gstatic.com') ||
         url.includes('static/');
}

function isApiRequest(request) {
  const url = request.url.toLowerCase();
  return url.includes('/api/') ||
         url.includes('supabase.co') ||
         url.includes('memorylane.com/api');
}

// ===== GESTION DES MESSAGES =====
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: '1.0.0' });
  }
  
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    event.waitUntil(
      caches.keys()
        .then((cacheNames) => {
          return Promise.all(
            cacheNames.map((cacheName) => {
              return caches.delete(cacheName);
            })
          );
        })
        .then(() => {
          event.ports[0].postMessage({ success: true });
        })
    );
  }
});

// ===== GESTION DES PUSH NOTIFICATIONS =====
self.addEventListener('push', (event) => {
  console.log('Service Worker: Push notification received');
  
  const options = {
    body: event.data ? event.data.text() : 'Nouvelle notification Memory Lane',
    icon: '/logo192.png',
    badge: '/logo192.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Voir',
        icon: '/logo192.png'
      },
      {
        action: 'close',
        title: 'Fermer',
        icon: '/logo192.png'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification('Memory Lane', options)
  );
});

// ===== GESTION DES CLICS SUR NOTIFICATIONS =====
self.addEventListener('notificationclick', (event) => {
  console.log('Service Worker: Notification clicked');
  
  event.notification.close();
  
  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  } else if (event.action === 'close') {
    // Notification fermée
  } else {
    // Clic sur la notification principale
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// ===== GESTION DES ERREURS =====
self.addEventListener('error', (event) => {
  console.error('Service Worker: Error', event.error);
});

self.addEventListener('unhandledrejection', (event) => {
  console.error('Service Worker: Unhandled rejection', event.reason);
});

// ===== SYNC EN ARRIÈRE-PLAN =====
self.addEventListener('sync', (event) => {
  console.log('Service Worker: Background sync', event.tag);
  
  if (event.tag === 'background-sync-memories') {
    event.waitUntil(syncMemories());
  }
});

async function syncMemories() {
  try {
    // Synchroniser les souvenirs en attente
    const clients = await self.clients.matchAll();
    clients.forEach(client => {
      client.postMessage({
        type: 'SYNC_MEMORIES',
        data: { timestamp: Date.now() }
      });
    });
  } catch (error) {
    console.error('Service Worker: Sync failed', error);
  }
}

// ===== PERFORMANCE MONITORING =====
self.addEventListener('fetch', (event) => {
  const startTime = performance.now();
  
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const endTime = performance.now();
        console.log(`Service Worker: ${event.request.url} - ${endTime - startTime}ms`);
        return response;
      })
      .catch((error) => {
        const endTime = performance.now();
        console.error(`Service Worker: ${event.request.url} failed - ${endTime - startTime}ms`, error);
        throw error;
      })
  );
});

console.log('Service Worker: Loaded successfully'); 