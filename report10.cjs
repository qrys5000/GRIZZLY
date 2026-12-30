const fs=require('fs'),vm=require('vm'),src=fs.readFileSync('GRIZZLY-07/app.js','utf8'),assert=require('assert')
let store={},clock=Date.now(),reload=0
function start(){
let els={},env=vm.createContext({document:{getElementById:k=>els[k]??={},addEventListener(){}},window:{addEventListener(){}},navigator:{},location:{reload(){reload++}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v},setInterval(){},scrollTo(){},alert:console.log,Date:class extends Date{constructor(...a){super(...(a.length?a:[clock]))}}})
let run=s=>vm.runInContext(s,env);run(src);run("ask=async()=>true");return run}
const r=start()
r('go(3);$("ask8").value="Test";draft8()')
assert(r('$("out8").value.includes("Brak zakończonych")'))
r('db.log=Array.from({length:4},(_,i)=>({date:day(),type:"A",pain:true,sets:[["Test"+i,75,8,2]]}));draft8()')
assert(r('$("out8").value.includes("Test2 | 75 | 8 | 2")&&!/Test3|pain|sleep|token/.test($("out8").value)'))
r('navigator.clipboard={writeText:async t=>navigator.test=t};copy8()').then(()=>{assert(r('navigator.test===$("out8").value'));console.log("Report PASS")})
