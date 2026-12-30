const fs=require('node:fs'),assert=require('node:assert/strict')
eval(fs.readFileSync('test07.cjs','utf8').split(';(async')[0]+';global.makeFood20=start')
;(async()=>{
 const t=global.makeFood20()
 if(!t('typeof quickFood20==="function"'))t(fs.readFileSync('quickFood20.js','utf8'))
 assert(t('matchesFood20("RYZ").includes(3)&&matchesFood20("chudy twarog").includes(0)&&keyFood20("ŁÓDŹ")==="lodz"'))
 assert(t('matchesFood20("qxyz").length===0&&previewFood20(-1,20,false).error'))
 assert(t('previewFood20(3,50,false).html.includes("175 kcal")&&previewFood20(3,0,false).error'))
 t('db.food[3][3]=80;db.exp17=[];db.exp17[3]=daysAgo16(1)')
 assert(t('previewFood20(3,10,true).error&&previewFood20(3,90,false).html'))
 t('db.exp17[3]=day();db.starsFood20=[3,3,null,-1,9999];db.food.push(["<x>",1,1,1])')
 assert(t('starsFood20().length===1&&quickFood20().includes("&lt;x&gt;")&&!quickFood20().includes("<x>")'))
 t(`const controlsFood={item:{value:'3'},grams:{value:90},stock:{checked:true}}
 const formFood={elements:controlsFood,querySelector:()=>({})}
 $('quickFood20').elements=controlsFood
 $('quickFood20').querySelector=formFood.querySelector
 $('starFood20').setAttribute=()=>{}
 submitFood20(formFood)`)
 assert(t('!d.meals.length&&db.food[3][3]===80'))
 t('amountFood20(50,0);amountFood20(10,1);submitFood20(formFood)')
 assert(t('d.meals.length===1&&d.meals[0][1]===60&&db.food[3][3]===20&&recentFood20().get(3)===60'))
 assert(t('portionChange20(0,81).error&&portionChange20(0,0).error'))
 t('saveMeal20({elements:{portion:{value:70}}},0)')
 assert(t('d.meals[0][1]===70&&db.food[3][3]===10'))
 await t('undo(0)')
 assert(t('d.meals.length===0&&db.food[3][3]===80'))
 t('starFood20()')
 assert(!t('starsFood20().includes(3)'))
 console.log('Food search, favorites, macro preview, stock constraints and undo PASS')
})().catch(err=>{console.error(err);process.exitCode=1})
