const assert=require('node:assert/strict')
let handler,authorized=true,allowed=true,key='fake',calls=0
global.Deno={env:{get:k=>k==='OPENAI_API_KEY'?key:'test'},serve:f=>handler=f}
global.fetch=async (url,opt)=>{
 if(url.endsWith('/user'))return Response.json({id:authorized?'test':'other'})
 if(url.includes('rpc'))return Response.json(allowed)
 calls++;assert.equal(JSON.parse(opt.body).store,false);return Response.json({output:[{type:'message',content:[{type:'output_text',text:'OK'}]}]})
}
require('./grizzly-coach.ts')
const call=async(body='{}',origin='https://incomparable-fairy-0cf4af.netlify.app')=>(await handler(new Request('https://localhost',{method:'POST',headers:{origin},body}))).status
;(async()=>{assert.equal(await call('{}','https://example.com'),403);authorized=false;assert.equal(await call(),401);authorized=true;assert.equal(await call('x'.repeat(6001)),413);allowed=false;assert.equal(await call(),429);allowed=true;assert.equal(await call(),200);key='';assert.equal(await call(),503);assert.equal(calls,1);console.log('Edge mock PASS')})()
