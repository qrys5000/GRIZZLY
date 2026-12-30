const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:393,height:852}}),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(6000)
 let requests=0
 await p.route('https://world.openfoodfacts.org/**',r=>{requests++;return r.fulfill({status:404,json:{}})})
 await p.goto(require('url').pathToFileURL(process.argv[2]||'GRIZZLY-07/index.html').href)
 const open=async()=>{await p.locator('nav [data-action="go(2)"]').click();await p.locator('summary').filter({hasText:'Skanuj produkt'}).click()}
 await open()
 const png=await p.evaluate(()=>{
  const left='0001101 0011001 0010011 0111101 0100011 0110001 0101111 0111011 0110111 0001011'.split(' ')
  const invert=s=>s.replace(/[01]/g,c=>1-c)
  const digits='901939000770',parity='LGGLLG'
  let bits='0000000000101'
  for(const [i,d] of [...digits].entries()){
   const x=left[d]
   bits+=i<6?(parity[i]==='L'?x:invert([...x].reverse().join(''))):(i===6?'01010':'')+invert(x)
  }
  bits+='1010000000000'
  const c=document.createElement('canvas'),ctx=c.getContext('2d')
  c.width=bits.length*4;c.height=180
  ;[...bits].forEach((v,i)=>{ctx.fillStyle=v==='1'?'black':'white';ctx.fillRect(i*4,0,4,c.height)})
  return c.toDataURL().split(',')[1]
 })
 await p.locator('#gallery9').setInputFiles({name:'code.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')})
 await p.waitForFunction(()=>document.querySelector('#ean9').value==='5901939000770')
 await p.locator('[data-action="lookup9()"]').click()
 await p.locator('#product9 [name=g]').fill('250')
 await p.locator('#product9 [name=title9]').fill('Mleko testowe')
 await p.locator('#product9 button').click()
 assert.equal(requests,1)
 await p.context().setOffline(true)
 await p.reload()
 await open()
 await p.locator('#filter33').fill('mleko')
 await p.locator('[data-action="open33(0)"]').click()
 assert.equal(requests,1)
 assert.equal(await p.locator('#product9 [name=g]').inputValue(),'250')
 assert.equal(await p.locator('#product9 select').inputValue(),'ml')
 await p.locator('#product9 [name=g]').fill('150')
 await p.locator('#product9 button').click()
 assert(await p.evaluate(()=>library33().length===1&&sum(2)===200&&d.meals[0][1]===250))
 await p.evaluate(()=>{db.calendar[day()]=[{j:0},{j:0}];db.pack21=[250];db.prices=[8];go()})
 await p.locator('#cook33>details>summary').click()
 assert.match(await p.locator('#cook33').innerText(),/2 × 250 g/)
 const grocery=p.locator('#cook33 .cart37').first()
 await grocery.click()
 assert.equal(await grocery.getAttribute('aria-pressed'),'true')
 await p.locator('nav [data-action="go(0)"]').click()
 await p.locator('#times36 summary').click()
 await p.locator('#times36 [name=t3]').fill('19:15')
 await p.getByRole('button',{name:'Zapisz godziny'}).click()
 await p.reload()
 await p.locator('nav [data-action="go(0)"]').click()
 assert.equal(await p.locator('#times36 [name=t3]').inputValue(),'19:15')
 await p.locator('nav [data-action="go(2)"]').click()
 await p.locator('#cook33>details>summary').click()
 assert.equal(await grocery.getAttribute('aria-pressed'),'true')
 await grocery.click()
 assert.equal(await grocery.getAttribute('aria-pressed'),'false')
 await p.locator('#cook33 details details summary').click()
 for(const width of [320,375,393,430,1280]){
  await p.setViewportSize({width,height:852})
  await p.locator('#cook33').evaluate(e=>e.scrollIntoView())
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'layout '+width)
  if(width===393&&process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/cook33.png'})
 }
 await p.locator('summary').filter({hasText:'Skanuj produkt'}).click()
 await p.locator('[data-action="forget33(0)"]').click()
 await p.getByRole('button',{name:'OK',exact:true}).click()
 assert(await p.evaluate(()=>library33().length===0&&d.meals.length===2))
 assert.deepEqual(errors,[])
 console.log('Barcode PNG, offline label reuse, ml, meal prep, packages, deletion and five widths PASS')
 }finally{await b.close()}
})()
