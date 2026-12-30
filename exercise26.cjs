const fs=require('node:fs'),assert=require('node:assert/strict')
eval(fs.readFileSync('test07.cjs','utf8').split(';(async')[0]+';global.make26=start')
const t=global.make26()
t('flash20=()=>{};const n=session17()[0],record=(date,kg,r)=>({date,type:"A",sets:[[n,kg,r,2]]});db.log=[record(daysAgo16(2),40,8),record(daysAgo16(4),40,6)];const memo={dataset:{exercise:n},elements:{equipment:{value:"seat 4"}}};saveNote26(memo,0)')
assert(t('compare26(history26(n)).includes("6 → 8")&&note26(n)==="seat 4"&&!JSON.stringify(payload21("test")).includes("seat 4")'))
t('db.log.unshift(record(day(),50,5));memo.elements.equipment.value="";saveNote26(memo,0)')
assert(t('!note26(n)&&compare26(history26(n)).includes("Inne ciężary")'))
console.log('Exercise notes, privacy and matched-load comparison PASS')

