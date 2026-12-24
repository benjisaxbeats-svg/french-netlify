const C='french-atelier',F=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// serve the saved copy first, then refresh it when online
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const net=fetch(r).then(async res=>{if(res.ok)await(await caches.open(C)).put(r,res.clone());return res});
e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||net));e.waitUntil(net.catch(()=>{}))});
