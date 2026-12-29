const fs=require('fs'),vm=require('vm'),src=fs.readFileSync('GRIZZLY-07/app.js','utf8'),assert=require('assert')
let store={},clock=Date.now(),reload=0
function start(){
let els={},env=vm.createContext({document:{getElementById:k=>els[k]??={},addEventListener(){}},window:{addEventListener(){}},navigator:{},location:{reload(){reload++}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v},setInterval(){},scrollTo(){},alert:console.log,Date:class extends Date{constructor(...a){super(...(a.length?a:[clock]))}}})
let run=s=>vm.runInContext(s,env);run(src);run("ask=async()=>true");return run}
;(async()=>{
let r=start();console.log(r('[0,1,2,3].map(i=>{go(i);return $("app").innerHTML.length})'))
r('setEntry({elements:{kg:{value:75},reps:{value:8},rir:{value:2}}},0)')
await r('finish()');r=start();assert(r('db.next===1&&db.log[0].sets[0][1]===75'))
r('weekAt(0);qty(0,2)')
for(let [i,g] of r('needs()'))await r('buy('+i+','+g+')')
await r('portion(0)');await r('restore({files:[{text:()=>JSON.stringify(db)}]})');assert(r('localStorage.getItem(key+"-previous")'));await r('undo(0)');assert(r('db.qty[0]===2&&!needs().length&&!d.meals.length'))
r('weekAt(1);qty(0,1);weekAt(0)');clock+=7*86400000;r=start();assert(r('db.week===monday(0)&&db.qty[0]===1'))
clock+=86400000;assert(!r('fresh()'));assert(r('d===db.days[day()]'))
let b=start();r('qty(1,2)');b('qty(1,1)');assert(reload&&start()('db.qty[1]===2'));console.log('PASS')
})()


{
 const ui=start()
 assert.equal(ui('home().split("class=\\"dial\\"").length-1'),3)
 assert(ui('diet().includes("gallery9")&&train().includes("Zapisz serię")'))
 assert(ui('weightChart12("2000-02").includes("dwóch")'))
 ui('db.days["2000-02-01"]={weight:78};db.days["2000-02-29"]={weight:78}')
 assert(ui('weightChart12("2000-02").includes("polyline")&&!weightChart12("2000-02").includes("NaN")'))
 console.log('Wilderness views PASS')
}


{
 const ui=start()
 const snapshot={...store}
 const record=(sleep,steps)=>ui('checkin({elements:{sleep:{value:"'+sleep+'"},steps:{value:"'+steps+'"}},feel:{selectedIndex:1},pain:{checked:false}})')
 record('',6200)
 assert(ui('d.sleep===null&&d.steps===6200&&report7().sleep===null&&stats().includes("6200 kroków")'))
 assert(start()('d.sleep===null&&d.steps===6200'))
 record(7.5,'')
 assert(ui('d.steps===null&&report7().sleep===7.5&&!stats().includes("null kroków")'))
 assert.equal(ui('month10(day().slice(0,7)).rows[5][1]'),'—')
 record(0,0)
 assert(ui('month10(day().slice(0,7)).sleep.startsWith("0 (1")&&report7().sleep===0&&d.steps===0'))
 store=snapshot
 console.log('Partial check-ins PASS')
}
