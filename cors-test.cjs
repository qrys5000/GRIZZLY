const assert=require('node:assert/strict')
let handler
global.Deno={serve:f=>handler=f}
require('./grizzly-coach.ts')
;(async()=>{for(const slug of ['','6b31140712772dad543d9ebf--','6b31157b3c50845e05dd2c44--','other--']){
 const origin='https://'+slug+'incomparable-fairy-0cf4af.netlify.app'
 const res=await handler(new Request('https://localhost',{method:'OPTIONS',headers:{origin}}))
 assert.equal(res.status,slug==='other--'?403:200)
 assert.equal(res.headers.get('access-control-allow-origin'),slug==='other--'?null:origin)
}console.log('CORS PASS')})()
