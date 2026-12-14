const CACHE="etchinstone-v5";
const IMGS=["all","fire","water","lightning","shadow"].map(k=>`img/dragon-${k}.png`).concat(["fire","water","lightning","shadow"].map(k=>`img/el-${k}.png`));
const FILES=["./","index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png",...IMGS];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&r.ok&&(r.type==="basic"||r.type==="cors")){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;}).catch(()=>hit);
    return hit||net;
  }));
});
