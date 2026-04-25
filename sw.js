const CACHE_NAME = "weather-offline-v2";

const ASSETS = [
  "./",
  "./index.html"
];

/* INSTALL */
self.addEventListener("install", e=>{
  e.waitUntil(
    caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS))
  );
});

/* FETCH STRATEGY (CACHE FIRST + NETWORK UPDATE) */
self.addEventListener("fetch", e=>{
  e.respondWith(
    caches.match(e.request).then(cacheRes=>{
      return cacheRes || fetch(e.request).then(networkRes=>{
        return caches.open(CACHE_NAME).then(cache=>{
          cache.put(e.request, networkRes.clone());
          return networkRes;
        });
      }).catch(()=>cacheRes);
    })
  );
});