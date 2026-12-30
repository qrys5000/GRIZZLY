const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:393,height:852}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(5000)
 await p.goto(require('url').pathToFileURL(process.argv[2]||'GRIZZLY-07/index.html').href)
 const click=a=>p.locator('[data-action="'+a+'"]:visible').first().click()
 const sync=p.locator('#sync32')
 assert(await sync.isHidden())
 await p.context().setOffline(true)
 await p.evaluate(()=>{
 switchProfile({user:{id:'demo'},access_token:'test'})
 window.remote32=null
 api7=async(path,data,method)=>{
 if(method==='GET')return [window.remote32]
 window.remote32=data
 return [data]
 }
 writeState24({on:true})
 d.steps=4100;save()
 })
 await sync.filter({hasText:'Offline'}).waitFor()
 await sync.click()
 await p.locator('#label24').filter({hasText:'Offline'}).waitFor()
 await p.context().setOffline(false)
 await sync.waitFor({state:'hidden'})
 assert(await p.evaluate(()=>window.remote32.payload.days[day()].steps===4100))
 await p.evaluate(()=>{
 window.remote32.revision=2
 window.remote32.payload.days[day()].steps=9900
 window.remote32.payload.goals[0]=3000
 })
 await click('compare24()')
 await p.locator('#diff24').filter({hasText:'Różne wpisy'}).waitFor()
 assert(await p.locator('#retry32').isHidden())
 assert.match(await p.locator('#diff24').innerText(),/4100 \/ 9900/)
 assert(await p.locator('[data-action="push7()"]').isDisabled())
 assert(await p.evaluate(()=>d.steps===4100&&state24().conflict))
 for(const width of [320,375,393,430,1280]){
  await p.setViewportSize({width,height:852})
  await p.evaluate(()=>document.querySelector('#account16').scrollIntoView())
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'layout '+width)
  if(width===393&&process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/sync32.png'})
 }
 await click('pull7()')
 await p.getByRole('button',{name:'Anuluj',exact:true}).click()
 assert(await p.evaluate(()=>d.steps===4100&&state24().conflict))
 await click('logout7()')
 assert(await sync.isHidden())
 assert.deepEqual(errors,[])
 console.log('Mobile offline, reconnect, visible conflict, cancel and logout PASS')
 }finally{await b.close()}
})()
