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
 for(let width of [393,320,430,1280]){
 await p.setViewportSize({width,height:850})
 for(let i=0;i<4;i++){
 await p.locator('nav button:not(.plus23)').nth(i).click()
 if(process.env.SHOTS&&[393,1280].includes(width))await p.screenshot({path:process.env.SHOTS+'/g'+width+'-'+i+'.png'})
 await p.evaluate(()=>document.querySelectorAll('details').forEach(x=>x.open=true))
 let bad=await p.evaluate(()=>[...document.querySelectorAll('button,input,summary,select,a,textarea')].filter(e=>{let r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+1||r.left< -1)}).map(e=>e.outerHTML.slice(0,100)))
 if(bad.length){console.log(width,i,bad.slice(0,4));errors.push([width,i,bad.length])}
 }
 }
 
 p.setDefaultTimeout(5000)
 await p.setViewportSize({width:320,height:780})
 await p.locator('nav button:not(.plus23)').nth(2).click()
 const open=async text=>p.locator('summary').filter({hasText:text}).first().click()
 await open('Twaróg chudy ·')
 const first=p.locator('form[data-send="saveLots21(this,0)"]')
 await first.locator('[name=g0]').fill('180')
 await first.locator('button').click()
 await open('Twaróg chudy · 180')
 await first.locator('[name=g1]').fill('125')
 await first.locator('button').click()
 await p.reload()
 assert.equal(await p.evaluate(()=>stock17(0,day())),305)
 await p.locator('nav button:not(.plus23)').nth(3).click()
 await open('Rozmowa tygodniowa')
 await p.locator('[name=answer]').fill('Krócej w tygodniu')
 await p.locator('button').filter({hasText:'Zapisz odpowiedź'}).click()
 assert(await p.locator('body').innerText().then(x=>x.includes('Dostosuj tydzień')))
 await open('Pamięć trenera')
 await open('Zmień preferencje dań')
 await p.locator('select[name=pref0]').selectOption('less')
 await p.locator('form[data-send="remember21(this)"] button').click()
 assert.equal(await p.evaluate(()=>preference21(0)),'less')
 await p.evaluate(()=>{db.dark17=true;go()})
 await p.locator('nav button:not(.plus23)').nth(0).click()
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/dark.png'})
 await p.locator('[data-action="skip22()"]').click()
 assert.equal(await p.locator('[data-action="skip22()"]').count(),0)
 await p.evaluate(()=>{
  const from=db.plan[0][1],to=candidates17(from)[1]
  db.log=[1,3].map(n=>({date:daysAgo16(n),type:'A',sets:[[to,10,8,2]],changes22:[{from,to,reason:'Wolę ten wariant',target:2}]}))
  go()
 })
 await p.locator('nav button:not(.plus23)').nth(3).click()
 await p.locator('[data-action="decide22(1)"]').scrollIntoViewIfNeeded()
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/memory22.png'})
 await p.locator('[data-action="decide22(1)"]').click()
 await open('Pamięć trenera')
 await p.locator('[data-action="ruleAction22(0,0)"]').click()
 assert(await p.locator('[data-action="ruleAction22(0,0)"]').isVisible())
 await p.locator('[data-action="ruleAction22(0,1)"]').click()
 assert.equal(await p.evaluate(()=>rules22().length),0)
 console.log('Expanded tabs, pantry, weekly interview, preferences, errors',errors);assert(!errors.length)
 }finally{if(b)await b.close();server.close()}
})

