const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:393,height:852}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 p.setDefaultTimeout(5000)
 await p.goto(require('url').pathToFileURL(process.argv[2]||'GRIZZLY-07/index.html').href)
 const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+n+'.png'})}
 await p.evaluate(()=>{
 const n=session17()[0]
 d.feel=0;d.sleep=8
 db.log=[3,7].map(a=>({type:'A',date:new Date(Date.parse(day())-a*86400000).toISOString().slice(0,10),sets:[[n,40,9,3],[n,40,9,2]]}))
 db.increments=[[n,1]]
 db.calendar[day()]=[{j:1},{j:0}]
 db.skipRecipes=recipes.map((_,j)=>j).filter(j=>![0,1,5].includes(j))
 for(const [id,g] of recipes[5][1])put21(idx(id),[{g:g*2,date:''}])
 save();render()
 })
 await shot('day31')
 await p.locator('.prep31 summary').click()
 await p.locator('.food30 summary').first().click()
 const swap=p.locator('.options31 button').first()
 await swap.scrollIntoViewIfNeeded()
 for(let width of [320,375,393,430,1280]){
  await p.setViewportSize({width,height:852})
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'layout '+width)
 }
 await p.setViewportSize({width:393,height:852})
 await swap.click()
 assert(await p.evaluate(()=>rows31()[0].j===5&&d.meals.length===0))
 await p.reload()
 assert(await p.evaluate(()=>rows31()[0].j===5))
 await p.locator('.insight31 summary').click()
 await p.locator('[data-action="toggle17(1)"]').click()
 await p.locator('.session30').evaluate(el=>el.scrollIntoView({block:'start'}))
 await shot('goal31')
 await p.locator('[data-action="target31(0)"]').click()
 assert.equal(await p.locator('[name=kg]').inputValue(),'41')
 assert.equal(await p.locator('[name=reps]').inputValue(),'5')
 assert.equal(await p.locator('[name=rir]').inputValue(),'')
 assert(await p.evaluate(()=>d.sets.length===0))
 await p.locator('nav [data-action="go(0)"]').click()
 assert.equal(await p.locator('[data-action="confirm30(0)"]').count(),0)
 await p.locator('[data-action="start23()"]').click()
 assert.equal(await p.locator('[name=kg]').inputValue(),'41')
 assert.deepEqual(errors,[])
 console.log('Daily target, meals, return to draft, five widths PASS')
 }finally{await b.close()}
})()
