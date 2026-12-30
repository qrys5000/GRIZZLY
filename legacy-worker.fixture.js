const cacheName='grizzly-04-v1'
const files=['./','./index.html','./app.js','./manifest.webmanifest','./icon.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?c.match('./'):fetch(e.request))))
})
