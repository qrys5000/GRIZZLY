const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const store=new Map(),els={},messages=[]
let remote=[]
const ctx=vm.createContext({
 localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},
 document:{getElementById:k=>els[k]??={},addEventListener(){}},
 navigator:{},window:{addEventListener(){}},scrollTo(){},setInterval(){},AbortSignal,
 alert:m=>messages.push(m),fetch:async()=>Response.json(remote)
})
const run=s=>vm.runInContext(s,ctx)
run(fs.readFileSync('GRIZZLY-07/app.js','utf8'))
;(async()=>{
 run('ask=async()=>true; db.days["2020-05-04"]={meals:[],sets:[["Test",45,7,2]],workoutType:"A"};d.steps=123;save()')
 assert.match(run('home()'),/Niedokończone/)
 await run('resume14(0)');await run('resume14(0)')
 assert(run('db.log.length===1&&db.log[0].date==="2020-05-04"&&db.next===1'))
 run('d.sets=[["Test",10,8,2]];db.days["2020-05-05"]={meals:[],sets:[["Test",12,8,1]],workoutType:"B"};save()')
 await run('resume14(0)')
 assert(run('db.next===1&&d.sets.length===1&&db.log[0].date==="2020-05-05"'))
 const guest=store.get('grizzly-v1')
 run('cfg.ref="fixture";switchProfile({user:{id:"A"},access_token:"fixture"});d.steps=456;save();ask=async()=>false')
 await run('fromDevice14()')
 assert.equal(run('d.steps'),456)
 run('ask=async()=>true')
 await run('fromDevice14()')
 assert.equal(run('d.steps'),123)
 assert.match(run('stats()'),/Odzyskaj poprzedni/)
 await run('recover14()')
 assert.equal(run('d.steps'),456)
 assert.equal(store.get('grizzly-v1'),guest)
 remote=[{owner:'B',payload:JSON.parse(guest),revision:2}]
 await run('pull7()')
 assert.match(run('notice'),/Nie rozpoznano/)
 assert.equal(run('d.steps'),456)
 remote[0].owner='A'
 await run('pull7()')
 assert.equal(run('d.steps'),123)
 assert.equal(run('localStorage.getItem(versionKey())'),'2')
 run('switchProfile({user:{id:"B"},access_token:"other"})')
 assert.equal(run('recoveryPanel14()'),'')
 await run('recover14()')
 assert.equal(run('d.steps'),undefined)
 const invalid=JSON.parse(guest)
 invalid.log[0].date='2026-02-31'
 ctx.broken=JSON.stringify(invalid)
 await run('restore({files:[{text:()=>broken}]})')
 assert.equal(run('d.steps'),undefined)
 assert.equal(messages.length,1)
 console.log('Overnight sessions, recovery, account isolation and invalid backups PASS')
})()
