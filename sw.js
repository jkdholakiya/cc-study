// Newest page when online, saved copy when offline.
const C="cc-study";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.add("./")).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.mode!=="navigate")return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put("./",k)))}return r}).catch(()=>caches.open(C).then(c=>c.match("./"))));
});
