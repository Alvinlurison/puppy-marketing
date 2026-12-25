const V="v1",F=["./","index.html","styles.css","app.js","puppies.json","offline.html","manifest.json","assets/images/sample.svg","assets/icons/icon-192.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F))));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||!r.url.startsWith(location.origin))return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x}).catch(async()=>await caches.match(r)||caches.match("offline.html")))});
