const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const url='https://incomparable-fairy-0cf4af.netlify.app/'
async function check(engine){
 const browser=await engine.launch()
 try{
  const ctx=await browser.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true})
  const page=await ctx.newPage()
  page.on('pageerror',err=>console.error(err.message))
  page.on('response',res=>{if(res.url().startsWith(url))console.log(engine.name(),res.status(),new URL(res.url()).pathname)})
  const response=await page.goto(url,{waitUntil:'domcontentloaded'})
  if(response.status()===401){
   await page.waitForURL(u=>u.origin==='https://app.netlify.com'&&u.pathname==='/edge-access'&&u.searchParams.get('domain')===new URL(url).hostname,{waitUntil:'commit',timeout:15000})
   console.log(engine.name(),'Netlify team protection confirmed. Signed-in production checks skipped.')
   return
  }
  assert.equal(response.status(),200)
  console.log(engine.name(),await page.title())
  await page.getByText('Gotowe offline',{exact:true}).waitFor({timeout:20000})
  await page.getByRole('button',{name:'Postępy',exact:true}).click()
  const version=await page.getByText(/GRIZZLY .*OSTATNIE 7 DNI/).innerText({timeout:5000})
  console.log(engine.name(),version)
  const deployed=version.match(/GRIZZLY (0\.\d+) /)?.[1]
  assert.equal(deployed,process.env.GRIZZLY_LIVE_VERSION||'0.28','Unexpected production version')
  await page.goto(url+'aktualizacja.html',{waitUntil:'domcontentloaded'})
  await page.getByRole('button',{name:'Pobierz aktualizację'}).click({timeout:5000})
  await page.getByText('Wersja '+deployed+' gotowa',{exact:false}).waitFor({timeout:20000})
  await page.getByRole('link',{name:'Wróć do GRIZZLY'}).click()
  await page.getByText('Na start · ustaw cele i treningi').waitFor({timeout:5000})
  console.log(engine.name(),'Live install and update PASS')
 }finally{await browser.close()}
}
;(async()=>{for(const engine of [chromium,webkit])try{await check(engine)}catch(e){console.error(e);process.exitCode=1}})()
