const CACHE="hermes-cloud-v1";
const ASSETS=["/hermes-chat/","/hermes-chat/index.html","/hermes-chat/manifest.json","/hermes-chat/icon-192.png","/hermes-chat/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{const c=resp.clone();caches.open(CACHE).then(cc=>cc.put(e.request,c)).catch(()=>{});return resp;}).catch(()=>caches.match("/hermes-chat/index.html"))));});
