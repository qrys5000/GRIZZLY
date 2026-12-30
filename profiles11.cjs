const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const store=new Map(),els={}
let user='alpha',finishRead
const ctx=vm.createContext({
 localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},
 document:{getElementById:k=>els[k]??={},addEventListener(){}},
 navigator:{},window:{addEventListener(){}},scrollTo(){},setInterval(){},AbortSignal,
 fetch:async()=>Response.json({access_token:'token-fixture',user:{id:user,email:user+'@example.org'}}),
 delayed:{text:()=>new Promise(resolve=>{finishRead=resolve})}
})
const run=s=>vm.runInContext(s,ctx)
run(fs.readFileSync('GRIZZLY-07/app.js','utf8'))
run('ask=async()=>true;go(3);d.steps=321;save()')
async function login(id){
 user=id
 await run('$("email7").value="test";$("pass7").value="password-fixture";login7()')
 assert.equal(run('session.user.id'),id)
 assert.match(els.profile11.textContent,new RegExp(id))
}
;(async()=>{
 const guest=store.get('grizzly-v1')
 await login('alpha')
 assert.equal(run('d.steps'),undefined)
 run('configure13({elements:{energy:{value:2123},protein:{value:111},walking:{value:7000},planA:{value:"A1"},planB:{value:"B1"},pause:{value:60}}})')
 assert(run('db.goals[0]===2123&&db.plan[0][0]==="A1"&&db.pause===60'))
 run('d.steps=401;auto7=true;until=123;save()')
 const keyA=run('key'),pending=run('restore({files:[delayed]})')
 run('logout7()')
 assert.equal(run('d.steps'),321)
 assert(run('!auto7&&!session&&!until'))
 await login('beta')
 assert.equal(run('d.steps'),undefined)
 assert(run('db.goals[0]!==2123&&db.plan[0][0]!=="A1"'))
 assert.notEqual(run('key'),keyA)
 finishRead(store.get(keyA));await pending
 assert.equal(run('d.steps'),undefined)
 run('d.steps=502;save();logout7()')
 await login('alpha')
 assert.equal(run('d.steps'),401)
 assert(run('db.goals[0]===2123&&db.plan[1][0]==="B1"'))
 run('logout7()')
 await login('beta')
 assert.equal(run('d.steps'),502)
 assert.equal(store.get('grizzly-v1'),guest)
 assert.doesNotMatch(JSON.stringify([...store]),/token-fixture|password-fixture/)
 console.log('Guest, two accounts and delayed import PASS')
})()
