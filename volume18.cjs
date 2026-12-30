const fs=require('node:fs'),assert=require('node:assert/strict')
eval(fs.readFileSync('test07.cjs','utf8').split(';(async')[0]+';global.make18=start')
const run=global.make18()
const value=expr=>JSON.parse(run('JSON.stringify('+expr+')'))
const audit=expr=>{
 const before=run('JSON.stringify(db)')
 const result=value(expr)
 assert.equal(run('JSON.stringify(db)'),before)
 for(const name of ['now','prev','planned']){
  const missing=result.totals['unknown'+name[0].toUpperCase()+name.slice(1)]
  assert.equal(result.totals[name],result.rows.reduce((s,x)=>s+x[name],missing))
 }
 assert.equal(result.days.reduce((a,x)=>a+x.sets,0),result.totals.planned)
 return result
}
assert(run('moves17().flat().every(name=>!!tag18(name))'))
assert.equal(run('tag18("constructor")'),null)
assert.equal(run('tag18("   WIOSŁOWANIE  siedząc ").primary'),'Plecy')
run(`
 db.log=[]
 db.next=0
 db.days={}
 render()
 db.plan=[['Wiosłowanie siedząc','Dead bug'],['Biceps na wyciągu']]
 const set18=x=>[x,0,10,3]
 const logged18=(n,x)=>({date:daysAgo16(n),type:'A',sets:[set18(x)]})
 db.log=[logged18(14,'Poza'),logged18(13,'Dead bug'),logged18(7,'Inny ruch'),logged18(6,'Wiosłowanie siedząc')]
 db.days[daysAgo16(2)]={sets:[set18('Inny ruch')],meals:[]}
 db.busy17=[dates16(day())[2]]
`)
let result=audit('volume18()')
assert.deepEqual(result.totals,{now:2,prev:2,planned:10,unknownNow:1,unknownPrev:1,unknownPlanned:0})
assert.deepEqual(result.unknown,['Inny ruch'])
assert.deepEqual(result.days.map(x=>x.type),['A','B','A'])
assert.deepEqual(result.days.map(x=>x.date),value('dates16(day()).filter((_,i)=>[0,3,5].includes(i))'))
const biceps=result.rows.find(x=>x.muscle==='Biceps')
assert.equal(biceps.secondaryNow,1)
assert.equal(biceps.secondaryPlanned,4)
assert.equal(biceps.planned,2)
run(`
 db.tags18=[null,{name:'Inny ruch',primary:'Unknown'},{
  name:'INNY RUCH',primary:'Klatka',secondary:['Klatka','Triceps','Triceps','?']
 }]
 d.order17=['Wiosłowanie na maszynie z podparciem']
 d.easy17=true
`)
result=audit('volume18()')
assert.deepEqual(result.unknown,[])
assert.equal(result.rows.find(x=>x.muscle==='Triceps').secondaryNow,1)
assert.equal(result.rows.find(x=>x.muscle==='Klatka').secondaryNow,0)
assert.equal(result.days[0].sets,1)
assert.equal(result.totals.planned,7)
run('d.sets=[set18(d.order17[0]),set18(d.order17[0])]')
result=audit('volume18()')
assert.equal(result.totals.now,4)
assert.equal(result.totals.planned,6)
assert.equal(result.days[0].type,'B')
run('d.sets=[];d.pain=true;db.busy17.push(day())')
const regular=audit('volume18()')
assert.notEqual(regular.days[0].date,run('day()'))
const alt=audit('volume18(["Inny ruch","Nowy"])')
assert.equal(alt.days[0].date,run('day()'))
assert.equal(alt.totals.unknownPlanned,1)
assert.equal(alt.totals.now,regular.totals.now)
assert.equal(alt.days[1].date,run('dates16(day())[3]'))
assert.equal(alt.days[1].type,'B')
run('db.busy17=dates16(day())')
assert.equal(audit('volume18()').days.length,0)
assert.equal(audit('volume18(["Dead bug"])').days.length,1)
console.log('Volume windows, secondary groups, custom tags, unfinished sessions and alternatives PASS')
const t=global.make18()
t('db=JSON.parse(initialDiary);prepare();render();go(1);replace17(3,0);const sub=session17()[3];setEntry({elements:{kg:{value:0},reps:{value:6},rir:{value:3}}},3);mode17(25)')
assert(t('session17().includes(sub)&&train().includes("Cofnij")'))
t('db.log=[{type:"B",date:day(),sets:[]}];d.easy17=true')
assert(t('workout16(day()).startsWith("W toku")&&context17(1,0).setsPerExerciseToday===1'))
t('const originalSave=localStorage.setItem;localStorage.setItem=()=>{throw Error("quota")};save()')
assert(t('dirty18'))
assert.throws(()=>t('switchProfile(null)'))
t('localStorage.setItem=originalSave;retry18()')
assert(t('!dirty18&&JSON.parse(localStorage.getItem(key)).days[day()].sets[0][0]===sub'))
assert(!t('validTags18([{name:"a",primary:"wrong",secondary:[]}])'))
console.log('Last exercise replacement, second workout and failed storage recovery PASS')
