const fs=require('fs'),vm=require('vm'),assert=require('assert')
let h={},cache=new Map(),skip=false,claimed=false,job,deleted=[]
vm.runInNewContext(fs.readFileSync('sw07.js','utf8'),{URL,location:{origin:'https://example.org'},fetch:async p=>new Response(fs.readFileSync('GRIZZLY-07/'+(p==='./'?'index.html':p))),self:{addEventListener:(k,f)=>h[k]=f,skipWaiting:()=>skip=true,clients:{claim:()=>claimed=true}},caches:{open:async()=>({put:(k,v)=>cache.set(k,v),match:r=>cache.get('.'+new URL(r.url).pathname)}),keys:()=>['grizzly-04-v1','other'],delete:k=>deleted.push(k)}})
;(async()=>{for(const t of ['install','activate']){h[t]({waitUntil:p=>{job=p}});await job}
assert(skip&&claimed&&cache.size===6);assert.deepEqual(deleted,['grizzly-04-v1'])
for(const path of ['/','/app.js','/wood.png','/.netlify/callback']){job=null;h.fetch({request:new Request('https://example.org'+path),respondWith:p=>job=p});assert(path.includes('callback')?!job:(await job).ok)}
console.log('SW PASS')})()

