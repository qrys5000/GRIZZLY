const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),assert=require('assert/strict')
const server=http.createServer((r,s)=>{
 const name=r.url==='/'?'index.html':r.url.slice(1)
 if(!/^[\w.-]+$/.test(name)||!fs.existsSync('GRIZZLY-07/'+name))return s.writeHead(404).end()
 s.setHeader('content-type',name.endsWith('.js')?'application/javascript':name.endsWith('.html')?'text/html; charset=utf-8':'image/png')
 s.end(fs.readFileSync('GRIZZLY-07/'+name))
})
server.listen(0,'127.0.0.1',async()=>{
 let b
 try{
 b=await chromium.launch({channel:'chrome'})
 let p=await b.newPage(),errors=[]
 const url='http://127.0.0.1:'+server.address().port+'/'
 await p.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort())
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await p.goto(url)
 await p.evaluate(()=>{db.configured=true;save();render()})

 p.setDefaultTimeout(4000)
 const button=action=>p.locator('[data-action="'+action+'"]').first()
 const shot=async n=>{await p.waitForTimeout(240);if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+n+'.png'})}
 await p.setViewportSize({width:393,height:852})
 await p.evaluate(()=>{d.steps=4250;d.meals=[['Przykład',100,1250,109,-1]];go()})
 for(let i of [1,2,0]){
 await button('sheet23(1)').click()
 await button('look23('+i+')').click()
 await button('close23()').click()
 await shot('theme'+i)
 }
 await button('sheet23(0)').click()
 await shot('actions23')
 await button('pick23(4)').click()
 await p.locator('#ean9').waitFor()
 await button('go(0)').click()
 await button('start23()').click()
 await p.locator('[name=kg]').fill('40')
 await p.locator('[name=reps]').fill('8')
 await p.locator('[data-input20=rir][data-value20="2"]').click()
 await p.locator('.exercise26 summary').click()
 await p.locator('textarea[name=equipment]').fill('Siedzisko 4')
 await p.locator('[data-send^=saveNote26] button').click()
 assert.equal(await p.locator('[name=kg]').inputValue(),'40')
 assert.equal(await p.locator('.exercise26>p').innerText(),'Siedzisko 4')
 await p.evaluate(()=>{window.scrollTo(0,0);document.querySelector('#flash20').hidden=true})
 await shot('gym23')
 await p.locator('form[data-send^=setEntry] button.main').click()
 await button('quickSet23(0)').click()
 assert.equal(await p.evaluate(()=>d.sets.length),2)
 await button('focusNext16()').click()
 await p.reload()
 await button('start23()').click()
 assert.equal(await p.evaluate(()=>focus16),1)
 for(let width of [320,393,430,1280]){
  await p.setViewportSize({width,height:820})
  for(const mode of [0,1,2]){
   await p.evaluate(i=>{db.look23=i;render()},mode)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await button('sheet23(0)').click()
   assert(await p.evaluate(()=>{let e=document.querySelector('dialog');return e.scrollWidth<=e.clientWidth+1}))
   await button('close23()').click()
  }
 }
 await button('sheet23(1)').click()
 await button('pick23(12)').click()
 const date=await p.evaluate(()=>day())
 await p.locator('#file25').setInputFiles({name:'activity.csv',mimeType:'text/csv',buffer:Buffer.from(date+';07:40;8500;101,3;57;6,4')})
 await button('apply25()').click()
 assert(await p.evaluate(()=>d.steps===4250&&d.weight===101.3&&d.km25===6.4))
 console.log('Looks, quick actions, repeated set, reload, four widths',errors);assert(!errors.length)
 }finally{if(b)await b.close();server.close()}
})
