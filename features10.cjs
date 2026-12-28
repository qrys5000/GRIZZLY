const fs=require('fs'),assert=require('assert/strict')
eval(fs.readFileSync('test07.cjs','utf8').split(';(async')[0]+ ';global.run9=start()')
const r=global.run9
const left='0001101 0011001 0010011 0111101 0100011 0110001 0101111 0111011 0110111 0001011'.split(' ')
const invert=s=>s.replace(/[01]/g,c=>1-c)
for(const [code,parity] of [['4006381333931','LGLLGG'],['96385074','LLLL'],['4006381333932','LGLLGG']]){
 let bits='0000000000101'
 for(let [i,d] of [...code.slice(-parity.length*2)].entries()){
 let b=left[d]
 bits+=i<parity.length?(parity[i]=='L'?b:invert([...b].reverse().join(''))):(i===parity.length?'01010':'')+invert(b)
 }
 bits+='1010000000000'
 let arr=[...bits].flatMap(c=>Array(4).fill(+c))
 assert.equal(r('line9('+JSON.stringify(arr)+')'),code.endsWith('32')?undefined:code)
}
r('go(1);d.sleep=8;d.feel=0;db.log=[{date:day(),sets:[["X",40,7,3],["X",40,8,2]]}]')
assert.match(r('goal9("X")'),/40 kg × 8/)
r('d.sets=[["X",40,7,1]]')
assert.doesNotMatch(r('goal9("X")'),/kg/)
r('d.pain=true')
assert.doesNotMatch(r('goal9("X")'),/kg/)
r('go(2);saveProduct9({elements:{title9:{value:"Produkt"},g:{value:150},p:{value:10},k:{value:80}}})')
assert.equal(r('sum(2)'),120);assert.equal(r('sum(3)'),15)
console.log('EAN, targets, nutrition PASS')
r('go(0);document.querySelector=()=>({form:{elements:{sleep:$("s9"),steps:$("t9")}}});$("health9").value=day()+";07:30;6200";health9()')
assert.equal(r('$("s9").value'),7.5);assert.equal(r('$("t9").value'),6200)
r('$("health9").value="2000-01-01;01:30;1";health9()')
assert.equal(r('$("t9").value'),6200)
console.log('Health import PASS')
