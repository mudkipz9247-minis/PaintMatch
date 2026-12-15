
const prefix="paintmatch:"+new URL(self.registration.scope).pathname+":";
const cacheName=prefix+"da0a610e40c05947";
const files=["icon-192.png","icon-512.png","index.html","manifest.webmanifest"];
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:"reload"})));

})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=="GET"||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{const cache=await caches.open(cacheName);const key=event.request.mode==="navigate" && (url.pathname.endsWith("/")||url.pathname.endsWith("/index.html"))?new URL("index.html",self.registration.scope):event.request;
 return (await cache.match(key,{ignoreVary:true}))||fetch(event.request);})());
});