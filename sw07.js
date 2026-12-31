const cacheName='grizzly-045-v1'
const files=['./','./index.html','./app.js','./manifest.webmanifest','./icon.png','./wood.png']
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  const entries=await Promise.all(files.map(async path=>{
   const response=await fetch(path==='./index.html'?'./':path,{cache:'no-store',redirect:'error'})
   if(!response.ok)throw Error('Offline asset '+path)
   if(path==='./app.js'&&!(await response.clone().text()).includes('GRIZZLY 0.45 · OSTATNIE'))throw Error('Old app')
   if(path.endsWith('/')||path.endsWith('.html')){
    if(!(await response.clone().text()).includes('app.js'))throw Error('Invalid shell')
   }
   return [path,response]
  }))
  await Promise.all(entries.map(([path,res])=>cache.put(path,res)))
  await self.skipWaiting()
 })())
})
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 for(const key of await caches.keys())if(["grizzly-040-v1","grizzly-039-v1","grizzly-038-v1","grizzly-037-v1","grizzly-036-v1","grizzly-035-v1","grizzly-034-v1","grizzly-033-v1","grizzly-032-v1","grizzly-031-v1","grizzly-030-v1","grizzly-029-v1","grizzly-028-v1","grizzly-027-v1","grizzly-026-v1","grizzly-025-v1","grizzly-024-v1","grizzly-022-v1","grizzly-021-v1","grizzly-020-v1","grizzly-019-v1","grizzly-018-v1","grizzly-017-v1","grizzly-016-v1","grizzly-015-v1","grizzly-014-v1","grizzly-013-v1","grizzly-012-v2","grizzly-012-v1","grizzly-011-v2","grizzly-011-v1","grizzly-010-v1","grizzly-09-v1","grizzly-07-v2","grizzly-07-v3","grizzly-08-v1"].includes(key)||/^grizzly-0[457]-v1$/.test(key))await caches.delete(key)
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==location.origin||!files.includes('.'+u.pathname))return
 event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(req,{ignoreSearch:true}))||fetch(req)))
})


