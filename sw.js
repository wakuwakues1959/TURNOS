const C="turnos-v1",F=["./","index.html","manifest.json","icono192.png","icono512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request)))});
