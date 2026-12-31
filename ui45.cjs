const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict')
;(async()=>{
 const b=process.env.WEBKIT45?await webkit.launch():await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:393,height:852}}),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(7500)
 const click=x=>p.locator(x).first().click()
 const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow')
 const shot=async n=>{if(process.env.SHOTS45)await p.screenshot({path:process.env.SHOTS45+'/'+n+'.png'})}
 await p.goto(require('url').pathToFileURL(process.argv[2]||'GRIZZLY-07/index.html').href)
 await p.evaluate(()=>{
  const n=session17()[0];d.sleep=8;d.feel=0;db.log=[3,7].map(a=>({type:'A',date:daysAgo16(a),sets:[[n,40,9,3],[n,40,9,2]]}));db.increments=[[n,1]]
  db.busy17=[daysAgo16(-1)];db.calendar[day()]=[{j:0},{j:1}]
  save();go(0)
 })
 await click('details:has([data-action="defer42(1)"])>summary')
 await click('[data-action="defer42(1)"]')
 await p.reload()
 assert(await p.evaluate(()=>d.defer42&&next42()===daysAgo16(-2)))
 await click('[data-action="defer42(0)"]')
 await click('.reserve41 summary')
 await p.locator('.session30').evaluate(el=>el.scrollIntoView())
 await shot('set45')
 await click('[data-action="log41(0,2)"]')
 assert(await p.evaluate(()=>d.sets[0].slice(1).join()==='41,5,2'))
 await click('#rest')
 await click('.food30 details>summary')
 await click('.portions43 summary')
 const predicted=await p.evaluate(()=>total43(rows31(),0,125))
 for(const width of [320,375,393,430,1280]){
  await p.setViewportSize({width,height:852});await check()
 }
 await p.setViewportSize({width:393,height:852})
 await click('[data-action="meal30(0,0,125)"]')
 assert.deepEqual(await p.evaluate(()=>total43(rows31())),predicted)
 await p.evaluate(()=>{d.weight=95;d.waist=96;go(3)})
 await p.locator('.trend44').evaluate(el=>el.scrollIntoView())
 await shot('trend45')
 await click('#review45 ~ details summary')
 await p.locator('#hour45').fill('11:25')
 const download=p.waitForEvent('download')
 await click('[data-action="calendar45()"]')
 const file=await download,ics=fs.readFileSync(await file.path(),'utf8')
 assert(ics.includes('T112500')&&ics.includes('BYDAY=SU')&&!ics.includes('kg'))
 await click('[data-action="groceries45()"]')
 assert(await p.locator('#cook33>details').evaluate(x=>x.open))
 assert.deepEqual(errors,[])
 console.log('Reschedule and reload, quick reserve, portion forecast, five widths, ICS and shopping PASS')
 }finally{await b.close()}
})()
