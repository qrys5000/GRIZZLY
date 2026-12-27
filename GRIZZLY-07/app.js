window.addEventListener('error',()=>{document.getElementById('warning').textContent='Problem z działaniem aplikacji. Odśwież stronę w Safari. Nie usuwaj danych.'})

const $=id=>document.getElementById(id),day=()=>{let t=new Date();return [t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-')},key='grizzly-v1',esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let tab=0,until=0,db={days:{},plan:[['Wiosłowanie siedząc','Uginanie nóg','Triceps z liną','Dead bug'],['Ściąganie neutralne','Prostowanie nóg','Biceps na wyciągu','Dead bug']],next:0,log:[],food:[['Twaróg chudy',99,20,0],['Majonez',680,1,0],['Cebula',40,1,0],['Ryż suchy',350,7,0],['Pierś kurczaka surowa',110,23,0],['Skyr naturalny',64,12,0],['Makaron suchy',355,12,0],['Oliwa',900,0,0]],goals:[2600,190,6000]}
let baseline=null,activeDay=day(),locked=false
try{baseline=localStorage.getItem(key);db=JSON.parse(baseline)||db}catch{locked=true;$('warning').textContent='Brak dostępu do pamięci. Eksportuj wpisy.'}
let d
function fresh(){
 if(locked)return false
 if(localStorage.getItem(key)!==baseline){location.reload();return false}
 if(day()!==activeDay){activeDay=day();prepare();render();$('warning').textContent='Nowy dzień. Sprawdź datę i ponów wpis.';return false}
 return true
}
function save(){try{if(!fresh())return;if(db.week&&db.weeks)db.weeks[db.week]=db.qty.slice();let raw=JSON.stringify(db);localStorage.setItem(key,raw);baseline=raw;$('warning').textContent=''}catch{$('warning').textContent='Nie zapisano na urządzeniu. Zrób eksport.'}}
function go(n=tab){if(arguments.length===0)save();tab=n;render();scrollTo(0,0)}
const btn=(t,fn,c='')=>'<button class="'+c+'" data-action="'+fn+'">'+t+'</button>',field=(t,k,v='',step='any')=>'<label>'+t+'<input type=number min=0 step="'+step+'" name="'+k+'" value="'+esc(v??'')+'" required></label>',form=(fn,html,t)=>'<form data-send="'+fn+'">'+html+'<button class=main>'+t+'</button></form>',row=(a,b)=>'<div class=row>'+a+b+'</div>',card=x=>'<section>'+x+'</section>',fold=(t,x)=>'<details><summary>'+t+'</summary>'+x+'</details>',txt=(t,k)=>'<input maxlength=60 required pattern=".*\\S.*" name="'+k+'" placeholder="'+t+'">',num=(f,k)=>Number(f.elements[k].value),sum=i=>Math.round(d.meals.reduce((a,m)=>a+m[i]*m[1]/100,0)),fmt=x=>Math.round(x*10)/10
function render(){
d=db.days[day()]||(db.days[day()]={meals:[],sets:[]})
$('date').textContent=new Date().toLocaleDateString('pl',{weekday:'short',day:'numeric',month:'short'})
$('nav').innerHTML=['Dziś','Trening','Dieta','Postępy'].map((t,i)=>btn('<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><path d="'+['M3 11L12 3 21 11V21H15V14H9V21H3Z','M2 12H22M5 6V18M8 4V20M16 4V20M19 6V18','M4 3V9Q7 14 10 9V3M7 3V21M19 21V3Q13 7 15 13H19','M4 20V14H7V20ZM11 20V9H14V20ZM18 20V3H21V20Z'][i]+'"/></svg>'+t,'go('+i+')',tab===i?'lit':'')).join('')
$('app').innerHTML=[home,train,diet,stats][tab]()}
function home(){
let v=[sum(2),sum(3),d.steps||0],colors=['#ff437f','#bdff32','#29e3ef'],g=db.goals
let rings=v.map((n,i)=>{let r=100-i*27;return '<g stroke="'+colors[i]+'" stroke-width="23" fill="none"><circle opacity=".18" cx="115" cy="115" r="'+r+'"/>'+(n?'<circle transform="rotate(-90 115 115)" cx="115" cy="115" r="'+r+'" pathLength="100" stroke-linecap="round" stroke-dasharray="'+Math.min(100,n/g[i]*100)+' 100"/>':'')+'</g>'}).join('')
return '<h1>Dzisiaj</h1>'+card('<strong>'+advice()+'</strong><br><small>Ostatni trening · '+(db.log.length?esc(db.log[0].date):'brak wpisu')+'</small>')+'<svg style="display:block;width:58%;margin:auto" viewBox="0 0 230 230">'+rings+'</svg>'+card(v.map((n,i)=>row('<b style="color:'+colors[i]+'">● '+['Energia','Białko','Kroki'][i]+'</b>','<b>'+n+' / '+g[i]+[' kcal',' g',''][i]+'</b>')).join('<hr>'))+
row(btn('＋ Posiłek','go(2)','main'),btn('Trening '+('AB'[db.next])+' →','go(1)','main'))+
card('<h2>Jak się czujesz?</h2>'+form('checkin(this)',row(field('Sen · godz.','sleep',d.sleep),field('Kroki','steps',d.steps||0,1))+'<label>Energia<select name=feel>'+['Dobra','Średnia','Niska'].map((t,i)=>'<option '+(d.feel===i?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label><input style="width:auto" type=checkbox name=pain '+(d.pain?'checked':'')+'> Ból lub niestabilność</label>','Zapisz dzień')+'<p>'+advice()+'</p>')+
card(fold('Cele dzienne',form('targets(this)',field('kcal','k',g[0])+field('Białko · g','p',g[1])+field('Kroki','s',g[2]),'Zmień cele')))}
function targets(f){let a=['k','p','s'].map(k=>num(f,k));if(a.every(x=>x>0))db.goals=a;else return alert('Wpisz dodatnie cele');go()}
function checkin(f){if(num(f,'sleep')>24)return alert('Sprawdź godziny snu');Object.assign(d,{sleep:num(f,'sleep'),steps:num(f,'steps'),feel:f.feel.selectedIndex,pain:f.pain.checked});render();save()}
function advice(){
 let last=db.log[0],gap=last?(Date.parse(day())-Date.parse(last.date))/86400000:Infinity
 if(!d.pain&&gap<2&&!d.sets.length)return gap===0?'Trening zapisany na dziś. Odpoczynek lub spacer.':'Wczoraj był trening. Dziś spacer lub odpoczynek.'
 return d.pain?'Przerwij ruch wywołujący objawy. Bez progresji. Skonsultuj niestabilność ze specjalistą.':d.sleep==null?'Wpisz sen ręcznie na ekranie Dziś.':d.feel===2||d.sleep<6?'Rozważ spacer lub odpoczynek.':d.feel===1||d.sleep<7?'Lżejsza sesja bez zwiększania ciężarów.':'Jeśli czujesz się dobrze, kontynuuj rotację co drugi dzień.'}
const guides={'Wiosłowanie siedząc':['CsROhQ1onAg','Stabilny tułów, prowadź łokcie w tył bez szarpania.'],'Ściąganie neutralne':['kVB6SlEyjQM','Prowadź łokcie w dół. Pomiń przy niepewności barku.'],'Triceps z liną':['7OF77JMEXhM','Łokcie przy ciele, prostuj ramiona bez kołysania.'],'Biceps na wyciągu':['NFzTWp2qpiE','Utrzymaj łokcie przy tułowiu.'],'Dead bug':['UIL7VI5_EQg','Poruszaj kończynami powoli w komfortowym zakresie. Zapisuj powtórzenia na stronę.'],'Uginanie nóg':['_2Kd0d-JEUM','Ustaw oś maszyny na wysokości kolana.'],'Prostowanie nóg':['GMFFZnDz6wE','Unikaj gwałtownego prostowania kolan.']}
function hint(n){let last=db.log.find(l=>l.sets.some(s=>s[0]===n));if(!last)return 'Pierwszy zapis • dobierz komfortowe obciążenie.'
let a=last.sets.filter(s=>s[0]===n),r=a.map(s=>s[2]),msg=last.pain||d.pain?'Zgłoszony ból · bez progresji.':d.sleep==null?'Uzupełnij sen i energię.':d.sleep<7||d.feel!==0?'Regeneracja · bez progresji.':a.some(s=>s[3]<2)?'Mały zapas powtórzeń · utrzymaj obciążenie.':'Bez zwiększania ciężaru.'
if(!last.pain&&!d.pain&&d.sleep>=7&&d.feel===0&&n!=='Dead bug'&&a.length===2&&a[0][1]===a[1][1]&&a.every(s=>s[3]>=2)){
if(Math.min(...r)>=9)msg='Przy stabilnej technice rozważ najmniejszy dostępny przyrost.'
else if(Math.min(...r)>=5){r[r.indexOf(Math.min(...r))]++;msg='Cel przy tym samym ciężarze: '+r.join(' / ')}}
return 'Ostatnio '+a.map(s=>s[1]+' kg × '+s[2]+' (RIR '+s[3]+')').join(' · ')+'<br>'+msg}
function train(){let plan=db.plan[db.next];return '<h1>Trening '+('AB'[db.next])+'</h1><p><strong>'+d.sets.length+' zapisanych serii</strong> · '+plan.length+' ćwiczeń</p>'+row('<small>Przerwa</small>',[60,90,120].map(v=>btn(v+' s','pauseFor('+v+')',v===(db.pause||90)?'chip lit':'chip')).join(''))+'<p>'+advice()+'</p><p>5 min rozgrzewki · 2 serie po 5–9 w komfortowym zakresie · 10 min marszu lub roweru. Do oceny barku pomijamy ciężkie wyciskania. RIR oznacza powtórzenia w zapasie.</p>'+plan.map((n,i)=>{let g=Object.prototype.hasOwnProperty.call(guides,n)?guides[n]:null;return card(row('<h2>'+esc(n)+'</h2>',g?'<a target=_blank rel=noreferrer href="https://www.youtube.com/watch?v='+g[0]+'">▶ Film</a>':'')+(g?'<small>'+g[1]+'</small>':'')+'<p>'+hint(n)+'</p>'+d.sets.map((s,j)=>s[0]===n?row('<strong>'+s[1]+' kg × '+s[2]+' · RIR '+s[3]+'</strong>',btn('Cofnij','removeSet('+j+')','chip')):'').join('')+form('setEntry(this,'+i+')',row(field('kg','kg',n==='Dead bug'?0:d.sets.filter(s=>s[0]===n).slice(-1)[0]?.[1]),field('Powt.','reps','',1)+field('RIR','rir','',1)),'＋ Zapisz serię')+btn('Edytuj plan','change('+i+')','chip'))}).join('')+
btn('＋ Dodaj ćwiczenie','change(-1)')+btn('Zakończ trening','finish()','main')}
async function change(i){let p=db.plan[db.next],n=await ask('Nazwa w planie. Puste pole usuwa ćwiczenie z planu. Zapisane serie pozostają.',p[i]||'');if(n===null)return;n=n.trim();if(n&&p.includes(n))return;if(n)i<0?p.push(n):p[i]=n;else if(i>=0)p.splice(i,1);save();render()}
function setEntry(f,i){let s=[db.plan[db.next][i],...['kg','reps','rir'].map(k=>num(f,k))];if(!s[2])return alert('Podaj liczbę powtórzeń');d.sets.push(s);until=Date.now()+(db.pause||90)*1000;save();render()}
setInterval(()=>{let t=Math.ceil((until-Date.now())/1000);$('rest').hidden=t<=0;$('rest').textContent='Przerwa '+t+' s ×'},300)
async function finish(){if(!d.sets.length)return alert('Zapisz serię');if(!await ask('Zakończyć sesję i zmienić trening?'))return;db.log.unshift({date:day(),type:'AB'[db.next],sets:d.sets,pain:d.pain||await ask('Czy wystąpił ból lub niestabilność?',undefined,'Tak','Nie')});db.next=1-db.next;d.sets=[];until=0;save();go(3);if(auto7&&session)analyze7(true)}
function diet(){let left=db.goals[0]-sum(2);return '<h1>'+Math.abs(left)+' kcal</h1><small>'+(left<0?'Ponad cel':'Pozostało')+' · Białko '+sum(3)+' / '+db.goals[1]+' g</small><progress max="'+db.goals[0]+'" value="'+sum(2)+'"></progress>'+card('<h2>Dodaj do dziennika</h2>'+form('eat(this)','<select name=item>'+db.food.map((a,i)=>'<option value="'+i+'">'+esc(a[0])+' · '+fmt(a[3])+' g w domu</option>').join('')+'</select>'+field('Porcja · g','grams',100)+'<label><input style="width:auto" name=stock type=checkbox> Odejmij z lodówki</label>','Dodaj posiłek')+'<small>Produkty startowe mają orientacyjne wartości. Dodaj własne z etykiety.</small>')+
card('<h2>Dzisiaj</h2>'+ (d.meals.map((m,i)=>row('<div>'+esc(m[0])+' · '+m[1]+' g<br><small>'+Math.round(m[1]*m[2]/100)+' kcal · '+fmt(m[1]*m[3]/100)+' g białka</small></div>',btn('Cofnij','undo('+i+')','chip'))).join('<hr>')||'Brak wpisów'))+
card(fold('＋ Własny produkt lub danie',form('addfood(this)',txt('Nazwa','title1')+row(field('kcal / 100 g','k'),field('Białko / 100 g','p'))+field('Zapas · g','g',0),'Zapisz produkt')))+
card('<h2>Moja lodówka</h2>'+db.food.map((a,i)=>row(esc(a[0]),btn(fmt(a[3])+' g  ＋','stock('+i+')','chip'))).join(''))+
shop()}
function eat(f){let i=+f.item.value,a=db.food[i],g=num(f,'grams'),use=f.stock.checked;if(!g||use&&a[3]<g)return alert('Sprawdź porcję i zapas');if(use)a[3]-=g;d.meals.push([a[0],g,a[1],a[2],use?i:-1]);go()}
async function undo(i){
 let m=d.meals[i],group=m[5]
 if(group&&!await ask('Cofnąć cały przepis i przywrócić zapasy?'))return
 d.meals=d.meals.filter(x=>{if(group?x[5]!==group:x!==m)return true;if(x[4]>=0)db.food[x[4]][3]+=x[1];return false})
 if(group&&m[8]){let q=m[6]===db.week?db.qty:db.weeks[m[6]];if(q)q[m[7]]=Math.min(15,q[m[7]]+1)}
 go()
}
function addfood(f){db.food.push([f.title1.value,...['k','p','g'].map(k=>num(f,k))]);go()}
async function stock(i){let v=await ask('Nowy łączny zapas w gramach',db.food[i][3]);if(v===null)return;let n=Number(v.replace(',','.'));if(Number.isFinite(n)&&n>=0)db.food[i][3]=n;save();render()}
function stats(){return '<h1>Postępy</h1>'+coach7()+card(fold('Ustawienia i diagnostyka', '<p>GRIZZLY 0.7 · '+(navigator.onLine?'Online':'Bez sieci')+'<br>Wpisy lokalne · '+Object.keys(db.days).length+' dni<br>Przerwa · '+(db.pause||90)+' s</p>'+btn('Sprawdź aktualizacje','updateApp()')+'<p>Cele zmienisz w zakładce Dziś, a czas przerwy w Treningu.</p>'))+trends()+card(form('measure(this)',row(field('Waga · kg','weight',d.weight),field('Pas · cm','waist',d.waist)),'Zapisz pomiar'))+card('<h2>Historia dni</h2>'+Object.entries(db.days).reverse().map(([k,a])=>'<p>'+esc(k)+' · '+(a.weight?a.weight+' kg / '+a.waist+' cm · ':'')+(a.sleep!=null?a.sleep+' h snu · '+a.steps+' kroków · ':'')+a.meals.length+' wpisów diety</p>').join(''))+card('<h2>Sesje · '+db.log.length+'</h2>'+db.log.map(l=>fold(esc(l.date)+' · '+esc(l.type),l.sets.map(s=>'<p>'+esc(s[0])+' · '+s[1]+' kg × '+s[2]+' · RIR '+s[3]+'</p>').join(''))).join(''))+card('<h2>Kopia lokalna</h2><p>Usunięcie danych przeglądarki może skasować dziennik. Zapisuj kopię w prywatnym miejscu. Plik jest niezaszyfrowany.</p>'+btn('Eksportuj JSON','backup()')+'<label>Przywróć własną kopię<input type=file accept=".json" ></label>')}
function measure(f){d.weight=num(f,'weight');d.waist=num(f,'waist');go()}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='GRIZZLY-'+day()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
async function restore(f,before=baseline){try{let raw=await f.files[0].text(),obj=JSON.parse(raw);let numOk=n=>Number.isFinite(n)&&n>=0,nums=a=>a.every(numOk),sets=a=>a.every(s=>typeof s[0]==='string'&&s.length===4&&nums(s.slice(1)));if(!obj||!Array.isArray(obj.log)||!Array.isArray(obj.food)||!Array.isArray(obj.plan)||!Array.isArray(obj.goals)||!obj.goals.every(x=>Number.isFinite(x)&&x>0)||!obj.days||Array.isArray(obj.days)||typeof obj.days!=='object'||!Object.keys(obj.days).every(x=>/^\d{4}-\d{2}-\d{2}$/.test(x))||(obj.pause!=null&&![60,90,120].includes(obj.pause))||![0,1].includes(obj.next)||obj.plan.length!==2||!obj.plan.every(p=>p.every(n=>typeof n==='string'))||obj.food.length<8||!obj.food.every(a=>a.length===4&&typeof a[0]==='string'&&nums(a.slice(1)))||obj.goals.length!==3||!nums(obj.goals)||!obj.log.every(l=>sets(l.sets))||!Object.values(obj.days).every(a=>sets(a.sets)&&a.meals.every(m=>(m.length===5||(m.length===9&&typeof m[5]==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(m[6])&&Number.isInteger(m[7])&&recipes[m[7]]&&typeof m[8]==="boolean"))&&nums(m.slice(1,4))&&Number.isInteger(m[4])&&m[4]>=-1&&m[4]<obj.food.length)&&['sleep','weight','waist','steps','feel'].every(k=>a[k]==null||numOk(a[k]))))throw Error();if(!await ask('Zastąpić lokalny dziennik kopią? Najpierw wyeksportuj ważne wpisy.'))return;if(!fresh()||before!==baseline)return;localStorage.setItem(key+'-previous',baseline||JSON.stringify(db));localStorage.setItem(key,raw);baseline=raw;db=obj;prepare();until=0;go(0);return true}catch{alert('Nie udało się odczytać kopii.')}}
const recipes=[
['Twarożek z cebulą',[[0,200],[1,15],[2,35]],'Posiekaj cebulę, rozgnieć twaróg i wymieszaj z majonezem. Dopraw pieprzem.'],
['Penne z kurczakiem',[[6,90],[4,180],[7,8],[8,150],[9,40]],'Ugotuj makaron. Na oliwie podsmaż kurczaka do pełnego ścięcia. Dodaj passatę i oregano. Wymieszaj z penne i mozzarellą.'],
['Pikantny bowl',[[3,80],[4,180],[7,8],[10,100],[8,100]],'Ugotuj ryż. Podsmaż kurczaka z chili i wędzoną papryką do pełnego ścięcia. Dodaj fasolę i passatę, podaj z ryżem.'],
['Skyr z malinami',[[5,250],[11,100],[12,20]],'Wymieszaj skyr z malinami i posyp posiekaną czekoladą.']]
const catalog=[['Passata',30,1.4],['Mozzarella',250,18],['Fasola odsączona',100,7],['Maliny',52,1.2],['Czekolada gorzka',570,8]]
function monday(offset){
 let t=new Date(); t.setHours(12,0,0,0); t.setDate(t.getDate()-(t.getDay()+6)%7+7*offset)
 return [t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-')
}
function weekAt(i){
 db.weeks[db.week]=db.qty.slice()
 db.week=monday(i)
 let q=db.weeks[db.week]
 db.qty=Array.isArray(q)&&q.length===recipes.length&&q.every(n=>Number.isInteger(n)&&n>=0&&n<=15)?q.slice():recipes.map(()=>0)
 save();render()
}
function showList(){
 let box=$('listText')
 box.hidden=false;box.focus();box.select()
 if(navigator.clipboard)navigator.clipboard.writeText(box.value).then(()=>$('copyMsg').textContent='Skopiowano').catch(()=>{})
}
function prepare(){
 if(!db.weeks||typeof db.weeks!=='object'||Array.isArray(db.weeks))db.weeks={}
 if(!/^\d{4}-\d{2}-\d{2}$/.test(db.week))db.week=monday(0)
 db.ids=catalog.map(([name,k,p])=>{let i=db.food.findIndex(a=>a[0]===name);return i<0?db.food.push([name,k,p,0])-1:i})
 if(!Array.isArray(db.qty)||db.qty.length!==recipes.length||!db.qty.every(n=>Number.isInteger(n)&&n>=0&&n<=15))db.qty=recipes.map(()=>0)
 if(db.week!==monday(0)){db.weeks[db.week]=db.qty.slice();db.week=monday(0);let q=db.weeks[db.week];db.qty=Array.isArray(q)&&q.length===recipes.length&&q.every(n=>Number.isInteger(n)&&n>=0&&n<=15)?q.slice():recipes.map(()=>0)}
}
const idx=i=>i<8?i:db.ids[i-8]
function needs(){let req={};recipes.forEach((r,j)=>r[1].forEach(([i,g])=>req[idx(i)]=(req[idx(i)]||0)+db.qty[j]*g));return Object.entries(req).filter(([i,g])=>g>db.food[i][3])}
function shop(){
let list=needs()
return card('<h2>Menu i zakupy</h2>'+row(btn('Ten tydzień','weekAt(0)',db.week===monday(0)?'lit':''),btn('Następny','weekAt(1)',db.week===monday(1)?'lit':''))+(db.week?'<p>Tydzień od '+esc(db.week)+'</p>':'')+'<small>Wybierz liczbę porcji na tydzień. Odliczę zapasy. Wartości są orientacyjne, ryż i makaron waż na sucho.</small>'+recipes.map(([n,arr,t],j)=>{
let a=arr.map(([i,g])=>[db.food[idx(i)],g]),total=k=>Math.round(a.reduce((s,[x,g])=>s+x[k]*g/100,0))
return '<hr>'+row('<b>'+n+'</b>','<div style="white-space:nowrap">'+btn('−','qty('+j+',-1)','chip')+' '+db.qty[j]+' '+btn('+','qty('+j+',1)','chip')+'</div>')+fold(total(1)+' kcal · '+total(2)+' g białka / porcję','<p>'+a.map(([x,g])=>esc(x[0])+' · '+g+' g').join('<br>')+'</p><p>'+t+'</p>'+btn('Zjedz jedną porcję','portion('+j+')','main'))}).join('')+'<hr><h2>Do kupienia</h2>'+(list.map(([i,g])=>row(esc(db.food[i][0]),btn('＋ '+fmt(g-db.food[i][3])+' g','buy('+i+','+g+')','chip'))).join('')||'<small>'+(db.qty.some(Boolean)?'Masz wszystkie składniki.':'Zwiększ liczbę porcji powyżej.')+'</small>')+(list.length?btn('Kopiuj listę','showList()','main')+'<small id="copyMsg">Możesz też zaznaczyć tekst ręcznie.</small><textarea hidden readonly id="listText" style="width:100%;height:160px;font-size:16px">'+esc('GRIZZLY · '+db.week+'\n'+list.map(([i,g])=>'□ '+db.food[i][0]+' — '+Math.ceil(g-db.food[i][3])+' g').join('\n'))+'</textarea>':'')+'<p>Dotknij ilości po zakupie, żeby uzupełnić zapas.</p>')}
function qty(j,n){db.qty[j]=Math.min(15,Math.max(0,db.qty[j]+n));save();render()}
async function buy(i,g){if(await ask('Dodać brakującą ilość do lodówki?')){db.food[i][3]=g;save();render()}}
async function portion(j){let arr=recipes[j][1];let use=await ask('Odjąć składniki z lodówki?',undefined,'Odejmij','Bez odejmowania',true);if(use===null)return
if(use&&arr.some(([i,g])=>db.food[idx(i)][3]<g))return alert('Za mało składników. Uzupełnij zapasy.')
let batch=String(Date.now());for(let [i,g] of arr){let a=db.food[idx(i)];if(use)a[3]-=g;d.meals.push([a[0],g,a[1],a[2],use?idx(i):-1,batch,db.week,j,!!db.qty[j]])}
if(db.qty[j])db.qty[j]--;go()}
function trends(){
let days=Object.entries(db.days).sort(([a],[b])=>a.localeCompare(b))
return card('<h2>Ostatnie pomiary</h2>'+[['weight','Masa','kg'],['waist','Pas','cm'],['steps','Kroki',''],['sleep','Sen','h']].map(([k,name,u])=>{
let a=days.map(x=>x[1][k]).filter(Number.isFinite).slice(-14)
if(!a.length)return '<p>'+name+' · brak danych</p>'
let min=Math.min(...a),max=Math.max(...a),delta=fmt(a[a.length-1]-a[0])
return row('<b>'+name+' · '+a[a.length-1]+' '+u+'</b>','<small>'+(a.length>1?'Zmiana '+(delta>0?'+':'')+delta+' '+u:'Pierwszy pomiar')+'</small>')+'<div style="display:flex;align-items:end;gap:4px;height:53px;margin:6px 0 18px">'+a.map(v=>'<span style="flex:1;max-width:23px;border-radius:4px;background:var(--c);height:'+(10+40*(v-min)/(max-min||1))+'px"></span>').join('')+'</div>'}).join('')+'<small>Do 14 wpisów, od najstarszego. Zmiana od pierwszego widocznego pomiaru.</small>')}
const commands={login7,logout7,push7,pull7,analyze7,updateApp,weekAt,showList,pauseFor,go,change,finish,undo,stock,backup,buy,qty,portion,removeSet:i=>{d.sets.splice(i,1);save();render()}}
document.addEventListener('click',e=>{let b=e.target.closest('[data-action]');if(!b||!fresh())return;let [,k,args]=b.dataset.action.match(/^(\w+)\(([-\d,]*)\)$/);commands[k](...(args?args.split(',').map(Number):[]))})
document.addEventListener('submit',e=>{e.preventDefault();if(!fresh())return;let f=e.target;let [,k,i]=f.dataset.send.match(/^(\w+)\(this,?(\d*)\)$/);({measure,targets,checkin,setEntry,eat,addfood})[k](f,+i)})
document.addEventListener('change',e=>{if(e.target.type==='file')restore(e.target)})
$('rest').onclick=()=>until=0
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fresh()})
function pauseFor(v){db.pause=v;save();render()}
function ask(title,val,yes='OK',no='Anuluj',cancel=false){
return new Promise(done=>{
let box=document.createElement('dialog');box.style.cssText='max-width:min(360px,92vw);border:1px solid #444;color:white;background:#202025;border-radius:20px;padding:22px';
box.innerHTML='<h2>'+esc(title)+'</h2>'+(val!==undefined?'<input value="'+esc(val)+'">':'')+'<button class=main>'+yes+'</button><button>'+no+'</button>'+(cancel?'<button>Anuluj</button>':'')
document.body.appendChild(box);let buttons=box.querySelectorAll('button')
function end(x){box.close();box.remove();done(x)}
buttons[0].onclick=()=>end(val===undefined?true:box.querySelector('input').value)
buttons[1].onclick=()=>end(val===undefined?false:null)
if(cancel)buttons[2].onclick=()=>end(null)
box.oncancel=e=>{e.preventDefault();end(val===undefined&&!cancel?false:null)};box.showModal()
})}
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue!==baseline)location.reload()})
async function updateApp(){try{let r=await navigator.serviceWorker.getRegistration();await r.update();$('mode').textContent=r.installing?'Pobieranie aktualizacji':'Sprawdzono aktualizacje';scrollTo(0,0)}catch{alert('Sprawdź połączenie z internetem.')}}
const cfgKey='grizzly-cloud07'
let cfg={},session=null,notice='',busy=false,auto7=false
try{cfg=JSON.parse(localStorage.getItem(cfgKey)||'{}')}catch{}
function report7(){
 const dates=Array.from({length:7},(_,i)=>new Date(Date.parse(day())-86400000*i).toISOString().slice(0,10))
 const sessions=db.log.filter(x=>dates.includes(x.date)), sets=sessions.flatMap(x=>x.sets)
 const sleep=dates.map(k=>db.days[k]?.sleep).filter(Number.isFinite)
 return {sessions:sessions.length,sets:sets.length,reps:sets.reduce((n,s)=>n+s[2],0),sleep:sleep.length?fmt(sleep.reduce((x,y)=>x+y,0)/sleep.length):null}
}
function coach7(){
 let r=report7(),l=db.log[0]
 return card('<small>GRIZZLY 0.7 · OSTATNIE 7 DNI</small><h2>'+r.sessions+' sesji · '+r.sets+' serii · '+r.reps+' powt.</h2><p>Średni sen · '+(r.sleep===null?'brak wpisów':r.sleep+' h')+'</p>'+
 (l?fold('Ostatnia sesja · '+esc(l.date),[...new Set(l.sets.map(s=>s[0]))].map(n=>'<p><b>'+esc(n)+'</b><br>'+hint(n)+'</p>').join('')):'<p>Po zakończeniu treningu zobaczysz tu podsumowanie.</p>')+
 '<hr><h2>Trener AI</h2><p>Wysyłasz pytanie, wyniki do 3 sesji, średni sen, energię i informację o bólu do OpenAI przez Supabase. Odpowiedź nie zmienia planu.</p>'+
 (session?'<label><input id="auto7" type="checkbox" style="width:auto" '+(auto7?'checked':'')+'> Analizuj automatycznie po zakończeniu treningu do wylogowania (płatne API)</label><textarea id="question7" maxlength="400" placeholder="Co zmieniło się od poprzedniej sesji?" style="width:100%;font:inherit;padding:12px;border-radius:12px"></textarea>'+btn('Analizuj z AI','analyze7()','main'):'<small>Wymaga połączenia z kontem i aktywnego API.</small>')+
 '<p id="reply7" style="white-space:pre-wrap" aria-live="polite"></p>')+
 card('<h2>'+ (session?'Konto połączone':'Dziennik lokalny')+'</h2><p id="status7" role="status">'+esc(notice)+'</p>'+
 (session?'<p>Pobierz przed edycją na drugim urządzeniu. Wyślij po zmianach. Każda kopia obejmuje cały dziennik.</p>'+row(btn('↓ Pobierz','pull7()'),btn('↑ Wyślij','push7()'))+btn('Wyloguj','logout7()'):'<p>Opcjonalna synchronizacja ręczna. Dane pozostają na urządzeniu po wylogowaniu.</p>'+fold('Zaloguj do GRIZZLY','<label>E-mail<input id="email7" type="email" autocomplete="username"></label><label>Hasło konta GRIZZLY<input id="pass7" type="password" autocomplete="current-password"></label>'+btn('Zaloguj','login7()','main'))))
}
async function task7(fn){
 if(busy)return
 busy=true
 let status=$('status7')
 if(status)status.textContent='Łączenie…'
 try{notice=await fn()||''}catch(e){notice=e.message||'Sprawdź połączenie.'}
 finally{busy=false;if($('status7'))$('status7').textContent=notice}
}
async function api7(path,data,method='POST',extra={}){
 let r=await fetch('https://'+cfg.ref+'.supabase.co/'+path,{method,headers:{apikey:cfg.pub,'Content-Type':'application/json',...(session?{Authorization:'Bearer '+session.access_token}:{}),...extra},body:data===undefined?undefined:JSON.stringify(data),signal:AbortSignal.timeout(30000)})
 if(!r.ok)throw Error(({401:'Zaloguj się ponownie.',409:'W chmurze jest już kopia. Pobierz ją lub wyeksportuj lokalną.',429:'Limit analiz osiągnięty.',503:'AI nieaktywne. Sprawdź konfigurację serwera.'})[r.status]||'Błąd '+r.status+' · sprawdź konto i konfigurację.')
 return r.status===204?null:r.json()
}
function login7(){return task7(async()=>{
 let ref='tddnxpmbekytzjzmwjax',pub='sb_publishable_r567UqEtkEgA6M0G4DWC6w_yLyvHfzo'
 if(!/^[a-z0-9]{20}$/.test(ref)||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(pub))throw Error('Podaj ID projektu i klucz publiczny.')
 cfg={ref,pub}
 let password=$('pass7').value;$('pass7').value=''
 session=await api7('auth/v1/token?grant_type=password',{email:$('email7').value.trim(),password})
 localStorage.setItem(cfgKey,JSON.stringify(cfg));render();return 'Zalogowano. Sesja działa do odświeżenia lub wygaśnięcia tokenu.'
})}
document.addEventListener('change',e=>{if(e.target.id==='auto7')auto7=e.target.checked})
function logout7(){if(!busy){auto7=false;session=null;notice='Wylogowano lokalnie.';render()}}
function versionKey(){return 'grizzly-rev-'+cfg.ref+session.user.id}
async function push7(){return task7(async()=>{
 if(!await ask('Wysłać pełny dziennik do swojego projektu Supabase?')||!fresh())return
 let v=Number(localStorage.getItem(versionKey())),payload=JSON.parse(JSON.stringify(db))
 let rows=await api7('rest/v1/grizzly07'+(v?'?revision=eq.'+v:''),{owner:session.user.id,revision:v+1,payload},v?'PATCH':'POST',{Prefer:'return=representation'})
 if(rows.length!==1)throw Error('Konflikt wersji. Wyeksportuj lokalną kopię przed pobraniem.')
 localStorage.setItem(versionKey(),String(v+1));return 'Wysłano kopię nr '+(v+1)
})}
function pull7(){return task7(async()=>{
 let before=baseline,rows=await api7('rest/v1/grizzly07?select=revision,payload',undefined,'GET')
 if(!rows.length)return 'Chmura jest pusta.'
 if(before!==baseline||!fresh())return 'Dane zmieniły się podczas pobierania. Ponów.'
 let raw=JSON.stringify(rows[0].payload)
 if(!await restore({files:[{text:()=>raw}]},before))return 'Nie zastąpiono danych.'
 localStorage.setItem(versionKey(),String(rows[0].revision));return 'Pobrano wersję '+rows[0].revision
})}
function analyze7(automatic=false){return task7(async()=>{
 let el=$('reply7'),question=automatic?'Porównaj zakończony trening z poprzednimi.':$('question7').value.trim()||'Podsumuj postęp i wskaż co obserwować.'
 el.textContent='Analizuję…'
 try{
 let res=await api7('functions/v1/grizzly-coach',{question,week:report7(),energy:d.feel,pain:!!d.pain,sessions:db.log.slice(0,3).map(l=>({date:l.date,sets:l.sets.slice(0,16),pain:!!l.pain}))})
 el.textContent=res.answer;if(automatic&&tab===3&&$('reply7'))$('reply7').textContent=res.answer;return 'Analiza gotowa.'
 }catch(e){el.textContent=e.message;throw e}
})}

prepare();render()
if(window.isSecureContext && 'serviceWorker' in navigator){
 let controlled=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(controlled)location.reload()});navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>$('mode').textContent='Gotowe offline').catch(()=>$('mode').textContent='Tryb online')
}
