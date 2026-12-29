// Run from the repository root with Playwright installed. Uses a fresh, isolated context.
const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const http=require('node:http'), fs=require('node:fs')
const mime={'aktualizacja.html':'text/html;charset=utf-8','index.html':'text/html;charset=utf-8','app.js':'text/javascript','sw.js':'text/javascript','manifest.webmanifest':'application/manifest+json','wood.png':'image/png','icon.png':'image/png'}
let legacy=false
let unreachable=false
const server=http.createServer((req,res)=>{
 if(unreachable)return req.socket.destroy()
 const f=req.url==='/'?'index.html':req.url.slice(1)
 if(!Object.hasOwn(mime,f)){res.writeHead(404);res.end();return}
 res.setHeader('content-type',mime[f])
 if(legacy&&f==='sw.js')return res.end(fs.readFileSync('legacy-worker.fixture.js'))
 if(legacy&&f==='index.html')return res.end('<title>Legacy</title><script>navigator.serviceWorker.register("./sw.js")</script>')
 res.end(fs.readFileSync('GRIZZLY-07/'+f))
})
async function exercise(engine,base){
 const browser=await engine.launch()
 try{
  const upgrade=await browser.newContext()
  try{
   legacy=true
   const old=await upgrade.newPage()
   old.setDefaultTimeout(15000)
   await upgrade.route('**/*',route=>route.request().url().startsWith(base)?route.continue():route.abort())
   old.on('pageerror',err=>console.error(err.message))
   await old.goto(base)
   await old.waitForFunction(()=>!!navigator.serviceWorker.controller)
   await old.evaluate(()=>localStorage.setItem('grizzly-v1',JSON.stringify({
    days:{},plan:[['Legacy A'],['Legacy B']],next:0,log:[],goals:[2100,110,7200],
    food:Array.from({length:8},(_,i)=>['Food '+i,1,1,0])
   })))
   legacy=false
   await old.evaluate(async()=>{
    const r=await navigator.serviceWorker.ready
    const changed=new Promise((resolve,reject)=>{
     const timeout=setTimeout(()=>reject(Error('No controller change')),12000)
     navigator.serviceWorker.addEventListener('controllerchange',()=>{clearTimeout(timeout);resolve()},{once:true})
    })
    await r.update()
    await changed
   })
   await old.waitForFunction(()=>navigator.serviceWorker.controller.state==='activated')
   console.log('Cached versions',await old.evaluate(()=>caches.keys()))
   assert.equal(await old.evaluate(()=>caches.has('grizzly-04-v1')),false)
   assert.equal(await old.evaluate(()=>caches.has('grizzly-014-v1')),true)
   await old.reload({waitUntil:'domcontentloaded'})
   console.log('After upgrade',await old.title(),(await old.locator('body').innerText()).slice(0,200))
   await old.getByText('Mój plan i cele',{exact:true}).click()
   assert.equal(await old.locator('[name=walking]').inputValue(),'7200')
   await old.getByRole('button',{name:'Trening',exact:true}).click()
   await old.getByText('Legacy A',{exact:true}).first().waitFor()
   console.log('Legacy cache upgrade with existing journal PASS')
  }finally{legacy=false;await upgrade.close()}
  const c=await browser.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,locale:'pl-PL'})
  await c.route('**/*',route=>route.request().url().startsWith(base)?route.continue():route.abort())
  const page=await c.newPage(),errors=[]
  page.setDefaultTimeout(7500)
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  const role=(name)=>page.getByRole('button',{name,exact:true})
  const click=async name=>role(name).click()
  const fill=async(sel,v)=>page.locator(sel).first().fill(v)
  const see=async text=>page.getByText(text,{exact:false}).filter({visible:true}).first().waitFor({state:'visible'})
  await page.goto(base)
  await see('Gotowe offline')
  for(const width of [320,393,430]){
   await page.setViewportSize({width,height:852})
   for(const tab of ['Trening','Dieta','Postępy','Dziś']){
    await click(tab)
    const w=await page.evaluate(()=>document.documentElement.scrollWidth)
    assert(w<=width+1,tab+' width '+w+' at '+width)
    assert.equal(await page.locator('#warning').innerText(),'')
   }
  }
  console.log('Four tabs / three widths PASS')
  await page.setViewportSize({width:393,height:852})
  await fill('[name=steps]','6200');await click('Zapisz dzień')
  await page.reload()
  assert.equal(await page.locator('[name=sleep]').inputValue(),'')
  assert.equal(await page.locator('[name=steps]').inputValue(),'6200')
  await fill('[name=sleep]','7.5');await click('Zapisz dzień')
  await see('6200')
  await click('Trening')
  await fill('[name=kg]','37.5');await fill('[name=reps]','8');await fill('[name=rir]','2')
  await page.getByRole('button',{name:/Zapisz serię/}).first().click()
  await see('37.5 kg');await page.locator('#rest').waitFor()
  await click('Zakończ trening');await click('Anuluj');await see('37.5 kg')
  await click('Zakończ trening');await click('OK');await click('Nie')
  await click('Przygotuj analizę w ChatGPT')
  assert.match(await page.locator('#out10').inputValue(),/37\.5 \/ 8 \/ 2/)
  console.log('Workout, timer, cancel, finish, monthly export PASS')
  await click('Dieta')
  await page.locator('summary').filter({hasText:'Skanuj produkt'}).click()
  await fill('#ean9','5901939000770');await click('Szukaj w Open Food Facts')
  await page.locator('[name=unit9]').waitFor()
  assert.equal(await page.locator('[name=unit9]').inputValue(),'ml')
  await fill('#product9 [name=g]','250')
  await page.locator('#product9 button').click()
  await see('250 ml')
  await click('Dziś')
  assert.deepEqual(await page.locator('.dial b').allTextContents(),['125','8','6200'])
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  unreachable=true
  if(engine===chromium)await c.setOffline(true)
  await page.reload({waitUntil:'domcontentloaded'})
  await see('Trening B')
  assert.deepEqual(await page.locator('.dial b').allTextContents(),['125','8','6200'])
  await click('Dieta');await page.getByRole('button',{name:'Cofnij',exact:true}).first().click()
  await click('Dziś')
  assert.deepEqual(await page.locator('.dial b').allTextContents(),['0','0','6200'])
  await page.locator('summary').filter({hasText:'Mój plan i cele'}).click()
  await fill('[name=energy]','2222')
  await fill('[name=planB]','Test B1\nTest B2')
  await click('Zapisz plan i cele')
  await see('Zapisano plan i cele')
  await page.reload()
  assert.equal(await page.locator('[name=energy]').inputValue(),'2222')
  await click('Trening')
  await see('Test B2')
  await click('Postępy')
  await see('Sesje · 1')
  unreachable=false
  if(engine===chromium)await c.setOffline(false)
  await page.goto(base+'aktualizacja.html')
  await click('Pobierz aktualizację')
  await see('Wersja 0.14 gotowa')
  await page.getByRole('link',{name:'Wróć do GRIZZLY'}).click()
  await see('Trening B')
  assert.equal(await page.locator('[name=energy]').inputValue(),'2222')
  await click('Postępy')
  const fixture=await page.evaluate(()=>JSON.parse(localStorage.getItem('grizzly-v1')))
  fixture.goals[0]=2345
  const file={name:'journal.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fixture))}
  await page.locator('input[accept=".json"]').setInputFiles(file)
  await see('Zastąpić dziennik?')
  await click('Zastąp')
  await click('Dziś')
  assert.equal(await page.locator('[name=energy]').inputValue(),'2345')
  await click('Postępy')
  await click('Odzyskaj poprzedni dziennik')
  await click('Zastąp')
  await click('Dziś')
  assert.equal(await page.locator('[name=energy]').inputValue(),'2222')
  console.log('Backup preview, import and undo PASS')
  console.log('Plan edits, session history and update page PASS')
  assert.deepEqual(errors,[])
  console.log('Offline lookup, portions, offline reload and undo PASS')
 }finally{unreachable=false;await browser.close()}
}
server.listen(0,'127.0.0.1',async()=>{
 try{for(const engine of [chromium,webkit]){
  console.log(engine.name())
  try{await exercise(engine,'http://127.0.0.1:'+server.address().port+'/')}catch(e){console.error(e);process.exitCode=1}
 }}finally{server.close()}
})
