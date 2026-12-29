window.addEventListener('error',()=>{document.getElementById('warning').textContent='Problem z działaniem aplikacji. Odśwież stronę w Safari. Nie usuwaj danych.'})

const $=id=>document.getElementById(id),day=()=>{let t=new Date();return [t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-')},guestKey='grizzly-v1',esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let focus16=null,tab=0,until=0,db={days:{},plan:[['Wiosłowanie siedząc','Uginanie nóg','Triceps z liną','Dead bug'],['Ściąganie neutralne','Prostowanie nóg','Biceps na wyciągu','Dead bug']],next:0,log:[],food:[['Twaróg chudy',99,20,0],['Majonez',680,1,0],['Cebula',40,1,0],['Ryż suchy',350,7,0],['Pierś kurczaka surowa',110,23,0],['Skyr naturalny',64,12,0],['Makaron suchy',355,12,0],['Oliwa',900,0,0]],goals:[2600,190,6000]}
let key=guestKey,profileEpoch=0
const initialDiary=JSON.stringify(db)
let dirty18=false,baseline=null,activeDay=day(),locked=false
try{baseline=localStorage.getItem(key);db=JSON.parse(baseline)||db}catch{locked=true;$('warning').textContent='Brak dostępu do pamięci. Eksportuj wpisy.'}
let d
function fresh(){
 if(locked)return false
 if(localStorage.getItem(key)!==baseline){if(dirty18){warn18();return false}location.reload();return false}
 if(day()!==activeDay){activeDay=day();focus16=null;prepare();render();$('warning').textContent='Nowy dzień. Sprawdź datę i ponów wpis.';return false}
 return true
}
function save(){try{if(!fresh())return;if(db.week&&db.weeks)db.weeks[db.week]=db.qty.slice();let raw=JSON.stringify(db);localStorage.setItem(key,raw);baseline=raw;dirty18=false;$('warning').textContent=''}catch{dirty18=true;warn18()}}
function go(n=tab){if(arguments.length===0)save();tab=n;render();scrollTo(0,0)}
const btn=(t,fn,c='')=>'<button class="'+c+'" data-action="'+fn+'">'+t+'</button>',field=(t,k,v='',step='any',required=true)=>'<label>'+t+'<input type=number min=0 step="'+step+'" name="'+k+'" value="'+esc(v??'')+'"'+(required?' required':'')+'></label>',form=(fn,html,t)=>'<form data-send="'+fn+'">'+html+'<button class=main>'+t+'</button></form>',row=(a,b)=>'<div class=row>'+a+b+'</div>',card=x=>'<section>'+x+'</section>',fold=(t,x)=>'<details><summary>'+t+'</summary>'+x+'</details>',txt=(t,k)=>'<input maxlength=60 required pattern=".*\\S.*" name="'+k+'" placeholder="'+t+'">',num=(f,k)=>Number(f.elements[k].value),sum=i=>Math.round(d.meals.reduce((a,m)=>a+m[i]*m[1]/100,0)),fmt=x=>Math.round(x*10)/10
function switchProfile(next){
 if(dirty18)throw Error('Najpierw zapisz zmiany lub pobierz kopię.')
 const id=next?.user?.id
 if(next&&(!next.access_token||typeof id!=='string'||!id))throw Error('Nie rozpoznano konta.')
 const target=next?'grizzly-profile-v1:'+cfg.ref+':'+id:guestKey
 const raw=localStorage.getItem(target)
 const data=JSON.parse(raw??initialDiary)
 if(!data?.days||!Array.isArray(data.log)||!Array.isArray(data.food)||!Array.isArray(data.plan))throw Error('Nie można otworzyć dziennika.')
 const previous=[db,key,baseline,session]
 try{
  db=data;key=target;baseline=raw;session=next
  prepare()
  profileEpoch++;focus16=null;auto7=false;until=0;activeDay=day()
  $('rest').hidden=true;$('warning').textContent=''
  $('app').innerHTML=''
  render()
 }catch(err){
  ;[db,key,baseline,session]=previous
  d=db.days[day()]
  throw err
 }
}
function render(){ document.documentElement?.classList.toggle('dark17',!!db.dark17);document.querySelector?.('meta[name=theme-color]')?.setAttribute?.('content',db.dark17?'#101c17':'#f6f3e9')
 $('profile11').textContent=session?'Konto · '+(session.user.email||session.user.id):'Dziennik urządzenia · wspólny'

d=db.days[day()]||(db.days[day()]={meals:[],sets:[]})
 until=d.sets.length&&Number.isFinite(d.restEnd)&&d.restEnd>Date.now()&&d.restEnd<=Date.now()+180000?d.restEnd:0
$('date').textContent=new Date().toLocaleDateString('pl',{weekday:'short',day:'numeric',month:'short'})
$('nav').innerHTML=['Dziś','Trening','Dieta','Postępy'].map((t,i)=>btn('<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><path d="'+['M3 11L12 3 21 11V21H15V14H9V21H3Z','M2 12H22M5 6V18M8 4V20M16 4V20M19 6V18','M4 3V9Q7 14 10 9V3M7 3V21M19 21V3Q13 7 15 13H19','M4 20V14H7V20ZM11 20V9H14V20ZM18 20V3H21V20Z'][i]+'"/></svg>'+t,'go('+i+')',tab===i?'lit':'')).join('')
$('app').innerHTML=[home,train,diet,stats][tab]()}
function home(){
 const g=db.goals,values=[sum(2),sum(3),d.steps||0],plan=session17()
 const rings=values.map((v,i)=>{
 const unit=[' kcal',' g',''][i],goal=db.goals[i],pct=Math.min(100,v/goal*100)
 return '<div><div class="dial" style="--pct:'+pct+'%"><b>'+v+'</b></div><b>'+['Energia','Białko','Kroki'][i]+'</b><small>z '+goal+unit+'</small></div>'
 }).join('')
 return pending14()+setup13()+'<div class="rings">'+rings+'</div>'+hero16(plan)+nudge17()+btn('＋ Dodaj posiłek','go(2)','outline')+
 today16()+'<p class="last">Ostatni trening · '+(db.log.length?esc(db.log[0].date):'brak wpisu')+'</p>'+
card('<h2>Jak się czujesz?</h2>'+fold('Wklej dane ze Skrótów iOS','<p>Data, czas snu i kroki z dzisiaj. Przykład formatu</p><label>'+day()+';07:30;6200<input id=health9 autocomplete=off></label>'+btn('Uzupełnij pola','health9()')+'<p role=status id=healthStatus9></p>')+form('checkin(this)',row(field('Sen · godz.','sleep',d.sleep,'any',false),field('Kroki','steps',d.steps,1,false))+'<label>Energia<select name=feel>'+['Dobra','Średnia','Niska'].map((t,i)=>'<option '+(d.feel===i?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label><input style="width:auto" type=checkbox name=pain '+(d.pain?'checked':'')+'> Ból lub niestabilność</label>','Zapisz dzień')+'<p>'+advice()+'</p>')+
card(fold('Cardio i spacer'+(d.cardio?' · '+d.cardio+' min':''),form('cardio16(this)',field('Łączny czas dziś · min','minutes',d.cardio??'',1),'Zapisz aktywność')))+btn(db.dark17?'☀ Jasny motyw':'☾ Ciemny motyw','toggle17(1)','outline')+card(fold('Cele dzienne',form('targets(this)',field('kcal','k',g[0])+field('Białko · g','p',g[1])+field('Kroki','s',g[2]),'Zmień cele')))}
function targets(f){let a=['k','p','s'].map(k=>num(f,k));if(a.every(x=>x>0))db.goals=a;else return alert('Wpisz dodatnie cele');go()}
function checkin(f){
 const read=k=>f.elements[k].value===''?null:num(f,k)
 const sleep=read('sleep'),steps=read('steps')
 if(sleep!==null&&(!Number.isFinite(sleep)||sleep<0||sleep>24))return alert('Sprawdź godziny snu')
 if(steps!==null&&(!Number.isSafeInteger(steps)||steps<0))return alert('Sprawdź liczbę kroków')
 Object.assign(d,{sleep,steps,feel:f.feel.selectedIndex,pain:f.pain.checked})
 render();save()
}
function advice(){
 let last=db.log[0],gap=last?(Date.parse(day())-Date.parse(last.date))/86400000:Infinity
 if(!d.pain&&gap<2&&!d.sets.length)return gap===0?'Trening zapisany na dziś. Odpoczynek lub spacer.':'Wczoraj był trening. Dziś spacer lub odpoczynek.'
 return d.pain?'Przerwij ruch wywołujący objawy. Bez progresji. Skonsultuj niestabilność ze specjalistą.':d.sleep==null?'Wpisz sen ręcznie na ekranie Dziś.':d.feel===2||d.sleep<6?'Rozważ spacer lub odpoczynek.':d.feel===1||d.sleep<7?'Lżejsza sesja bez zwiększania ciężarów.':'Jeśli czujesz się dobrze, kontynuuj rotację co drugi dzień.'}
const guides={'Wiosłowanie siedząc':['CsROhQ1onAg','Stabilny tułów, prowadź łokcie w tył bez szarpania.'],'Ściąganie neutralne':['kVB6SlEyjQM','Prowadź łokcie w dół. Pomiń przy niepewności barku.'],'Triceps z liną':['7OF77JMEXhM','Łokcie przy ciele, prostuj ramiona bez kołysania.'],'Biceps na wyciągu':['NFzTWp2qpiE','Utrzymaj łokcie przy tułowiu.'],'Dead bug':['UIL7VI5_EQg','Poruszaj kończynami powoli w komfortowym zakresie. Zapisuj powtórzenia na stronę.'],'Uginanie nóg':['_2Kd0d-JEUM','Ustaw oś maszyny na wysokości kolana.'],'Prostowanie nóg':['GMFFZnDz6wE','Unikaj gwałtownego prostowania kolan.']}
function train(){let plan=session17();if(!plan[focus16])focus16=null;return pending14()+'<div class="forest"><h1>Trening '+('AB'[db.next])+'</h1><small>Serie · '+d.sets.length+'　 Ćwiczenia · '+plan.length+'</small></div>'+row('<small>Przerwa</small>',[60,90,120].map(v=>btn(v+' s','pauseFor('+v+')',v===(db.pause||90)?'chip lit':'chip')).join(''))+'<p>'+advice()+'</p>'+check19()+tools17(plan)+entries19(d,true)+progress15(plan)+focusPanel16(plan)+fold('Rozgrzewka i technika','<p>5 min rozgrzewki · 2 serie po 5–9 w komfortowym zakresie · 10 min marszu lub roweru. Do oceny barku pomijamy ciężkie wyciskania. RIR oznacza powtórzenia w zapasie.</p>')+plan.map((n,i)=>{if(focus16!==null&&i!==focus16)return '';let g=Object.prototype.hasOwnProperty.call(guides,n)?guides[n]:null;return card(row('<h2>'+esc(n)+'</h2>',g?'<a target=_blank rel=noreferrer href="https://www.youtube.com/watch?v='+g[0]+'">▶ Film</a>':'')+(g?'<small>'+g[1]+'</small>':'')+options17(n,i)+swapPanel17(i,n)+coachPanel15(n,i)+d.sets.map((s,j)=>s[0]===n?row('<strong>'+s[1]+' kg × '+s[2]+' · RIR '+s[3]+'</strong>',btn('Cofnij','removeSet('+j+')','chip')):'').join('')+entry19(i,n)+(focus16===null?btn('Edytuj plan','change('+i+')','chip'):btn('Następne ćwiczenie','focusNext16()','outline')))}).join('')+
(focus16===null?btn('＋ Dodaj ćwiczenie','change(-1)'):'')+btn('Zakończ trening','finish()','main')}
async function change(i){if(d.order17)return alert('Najpierw przywróć pełny plan.');if(d.sets.length)return alert('Zakończ trening przed zmianą planu.');let p=db.plan[db.next],n=await ask('Nazwa w planie. Puste pole usuwa ćwiczenie z planu. Zapisane serie pozostają.',p[i]||'');if(n===null)return;n=n.trim();if(!fresh()||n===p[i])return
 if(n.length>80||p.some((name,j)=>j!==i&&name.toLowerCase()===n.toLowerCase()))return alert('Użyj unikalnej nazwy do 80 znaków.')
 if(!n&&i>=0&&p.length===1)return alert('Zostaw co najmniej jedno ćwiczenie.')
 if(n)i<0?p.push(n):p[i]=n;else if(i>=0)p.splice(i,1);save();render()}
function setEntry(f,i){return working19(f,i)}
setInterval(()=>{
 const t=Math.ceil((until-Date.now())/1000),rest=$('rest')
 if(t>0){rest.hidden=false;rest.textContent='Przerwa '+t+' s ×'}
 else if(!rest.hidden)rest.hidden=true
 const clock=$('duration16')
 if(clock&&d?.sets.length)clock.textContent=elapsed16()
},500)
async function finish(){if(!d.sets.length)return alert('Zapisz serię roboczą. Rozgrzewka pozostaje w dzienniku dnia.');if(!await ask('Zakończyć sesję i zmienić trening?'))return;const pain=d.pain||await ask('Czy wystąpił ból lub niestabilność?',undefined,'Tak','Nie')
 if(!fresh())return
 db.log.unshift({date:day(),type:d.workoutType||'AB'[db.next],sets:d.sets,legacy19:countLegacy19(d),expected19:d.expected19,pain,seconds:seconds16()});delete d.order17;delete d.easy17;db.next=1-db.next;d.sets=[];resetTimer16();focus16=null;save();go(3);if(auto7&&session)analyze7(true)}
function diet(){let left=db.goals[0]-sum(2);return '<h1>Dieta</h1><div class="forest"><small>'+(left<0?'Ponad cel':'Pozostało')+'</small><h2>'+Math.abs(left)+' kcal</h2></div>'+row('<b>Białko</b>','<b>'+sum(3)+' / '+db.goals[1]+' g</b>')+'<progress max="'+db.goals[1]+'" value="'+sum(3)+'"></progress>'+fold('▥　Skanuj produkt',scanner9())+'<div class="short16"><a href="#log16">Wpisy</a><a href="#calendar16">Plan</a><a href="#new16">Dodaj</a><a href="#shop16">Zakupy</a></div>'+meals16()+week16()+mealPanel15()+card('<h2 id="new16">Dodaj do dziennika</h2>'+form('eat(this)','<select name=item>'+db.food.map((a,i)=>'<option value="'+i+'">'+esc(a[0])+' · '+fmt(a[3])+' g w domu</option>').join('')+'</select>'+field('Porcja · g','grams',100)+'<label><input style="width:auto" name=stock type=checkbox> Odejmij z lodówki</label>','Dodaj posiłek')+'<small>Produkty startowe mają orientacyjne wartości. Dodaj własne z etykiety.</small>')+
card(fold('＋ Własny produkt lub danie',form('addfood(this)',txt('Nazwa','title1')+row(field('kcal / 100 g','k'),field('Białko / 100 g','p'))+field('Zapas · g','g',0),'Zapisz produkt')))+
fridge17()+
shop()}
function eat(f){let i=+f.item.value,a=db.food[i],g=num(f,'grams'),use=f.stock.checked;if(!Number.isFinite(g)||g<=0||use&&stock17(i,day())<g)return alert('Sprawdź porcję i zapas');if(use)a[3]-=g;d.meals.push([a[0],g,a[1],a[2],use?i:-1]);go()}
async function undo(i){
 let m=d.meals[i],group=m[5]
 if(!group&&!fresh())return
 if(group&&(!await ask('Cofnąć cały przepis i przywrócić zapasy?')||!fresh()))return
 if(group){const saved=slots16(day()).find(x=>x.batch===group);if(saved)delete saved.batch}
 d.meals=d.meals.filter(x=>{if(group?x[5]!==group:x!==m)return true;if(x[4]>=0)db.food[x[4]][3]+=x[1];return false})
 if(group&&m[8]){let q=m[6]===db.week?db.qty:db.weeks[m[6]];if(q)q[m[7]]=Math.min(15,q[m[7]]+1)}
 go()
}
function addfood(f){db.food.push([f.title1.value,...['k','p','g'].map(k=>num(f,k))]);go()}
async function stock(i){let v=await ask('Nowy łączny zapas w gramach',db.food[i][3]);if(v===null||!fresh())return;let n=Number(v.replace(',','.'));if(Number.isFinite(n)&&n>=0)db.food[i][3]=n;save();render()}
function stats(){return '<h1>Postępy</h1><div class="short16"><a href="#perf16">Siła</a><a href="#monthly16">Miesiąc</a><a href="#account16">Konto</a><a href="#files16">Pliki</a></div>'+notes17()+loads18()+activity16()+performance16()+panel10()+coach7()+card(fold('Ustawienia i diagnostyka', '<p>GRIZZLY 0.19 · '+(navigator.onLine?'Online':'Bez sieci')+'<br>Wpisy lokalne · '+Object.keys(db.days).length+' dni<br>Przerwa · '+(db.pause||90)+' s</p>'+btn('Sprawdź aktualizacje','updateApp()')+'<p><a href="./aktualizacja.html">Otwórz aktualizator</a></p><p>Cele zmienisz w zakładce Dziś, a czas przerwy w Treningu.</p>'))+trends()+card(form('measure(this)',row(field('Waga · kg','weight',d.weight,'any',false),field('Pas · cm','waist',d.waist,'any',false)),'Zapisz pomiar'))+card('<h2>Historia dni</h2>'+Object.entries(db.days).reverse().map(([k,a])=>'<p>'+esc(k)+' · '+(a.weight?a.weight+' kg · ':'')+(a.waist?a.waist+' cm · ':'')+(a.cardio?a.cardio+' min cardio · ':'')+(a.sleep!=null?a.sleep+' h snu · ':'')+(a.steps!=null?a.steps+' kroków · ':'')+groups16(a.meals).length+' wpisów diety</p>').join(''))+card('<h2>Sesje · '+db.log.length+'</h2>'+db.log.map(l=>fold(esc(l.date)+' · '+esc(l.type)+(Number.isFinite(l.seconds)?' · '+Math.floor(l.seconds/60)+' min':''),l.sets.map(s=>'<p>'+esc(s[0])+' · '+s[1]+' kg × '+s[2]+' · RIR '+s[3]+'</p>').join(''))).join(''))+card('<h2 id="files16">Pliki i przenoszenie danych</h2>'+fold('Eksport do Excela','<p>CSV z separatorem średnikowym. Dane są niezaszyfrowane. Pełną kopię do ponownego importu zapiszesz niżej w JSON.</p>'+btn('Pobierz serie CSV','export16(1)')+btn('Pobierz dni CSV','export16(2)'))+fold('Przenoszę dziennik na inny adres','<p>Na starym adresie wybierz właściwy profil i wyeksportuj JSON. Na nowym otwórz ten sam profil i przywróć plik poniżej. Przed potwierdzeniem porównaj liczbę sesji i posiłków. Zapisz kopię obu dzienników, bo import je zastępuje.</p>')+'<h2>Kopia lokalna</h2><p>Usunięcie danych przeglądarki może skasować dziennik. Zapisuj kopię w prywatnym miejscu. Plik jest niezaszyfrowany.</p>'+btn('Eksportuj JSON','backup()')+recoveryPanel14()+'<label>Przywróć własną kopię<input type=file accept=".json" ></label>')}
function measure(f){
 const get=k=>f.elements[k].value===''?null:num(f,k)
 const weight=get('weight'),waist=get('waist')
 if([weight,waist].some(v=>v!==null&&(!Number.isFinite(v)||v<=0)))return alert('Podaj dodatni pomiar lub zostaw puste pole.')
 Object.assign(d,{weight,waist});go()
}
function backup(){file16('GRIZZLY-'+day()+'.json','application/json',JSON.stringify(db))}
async function restore(f,before=baseline,source='Plik JSON',guard=()=>true){const epoch=profileEpoch;try{let raw=await f.files[0].text();if(epoch!==profileEpoch)return;let obj=JSON.parse(raw);let numOk=n=>Number.isFinite(n)&&n>=0,nums=a=>a.every(numOk),sets=a=>a.every(s=>typeof s[0]==='string'&&s.length===4&&nums(s.slice(1)));if(!obj||!validTags18(obj.tags18)||!validCalendar16(obj.calendar)||!Array.isArray(obj.log)||!Array.isArray(obj.food)||!Array.isArray(obj.plan)||!Array.isArray(obj.goals)||!obj.goals.every(x=>Number.isFinite(x)&&x>0)||!obj.days||Array.isArray(obj.days)||typeof obj.days!=='object'||!Object.keys(obj.days).every(x=>/^\d{4}-\d{2}-\d{2}$/.test(x))||(obj.pause!=null&&![60,90,120].includes(obj.pause))||![0,1].includes(obj.next)||obj.plan.length!==2||!obj.plan.every(p=>Array.isArray(p)&&p.length&&p.every(n=>typeof n==='string'&&n.trim()&&n.length<=80)&&new Set(p.map(n=>n.trim().toLowerCase())).size===p.length)||obj.food.length<8||!obj.food.every(a=>a.length===4&&typeof a[0]==='string'&&nums(a.slice(1)))||obj.goals.length!==3||!nums(obj.goals)||!obj.log.every(l=>validDay19(l)&&validDate14(l.date)&&typeof l.type==='string'&&sets(l.sets))||!Object.keys(obj.days).every(validDate14)||!Object.values(obj.days).every(a=>validDay19(a)&&(a.cardio==null||Number.isInteger(a.cardio)&&a.cardio>=0&&a.cardio<=1440)&&(a.workoutType==null||['A','B'].includes(a.workoutType))&&sets(a.sets)&&a.meals.every(m=>typeof m[0]==='string'&&(m.length===5||(m.length===9&&typeof m[5]==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(m[6])&&Number.isInteger(m[7])&&recipes[m[7]]&&typeof m[8]==="boolean"))&&nums(m.slice(1,4))&&Number.isInteger(m[4])&&m[4]>=-1&&m[4]<obj.food.length)&&['sleep','weight','waist','steps','feel'].every(k=>a[k]==null||numOk(a[k]))))throw Error();if(epoch!==profileEpoch||!fresh()||before!==baseline||!guard())return
 if(!await ask('Zastąpić dziennik? Obecnie: '+summary14(db)+'. '+source+': '+summary14(obj)+'. Poprzednią wersję odzyskasz w Postępach.',undefined,'Zastąp','Anuluj'))return
 if(epoch!==profileEpoch||!fresh()||before!==baseline||!guard())return
 if(dirty18)return warn18();localStorage.setItem(key+'-previous',baseline||JSON.stringify(db));localStorage.setItem(key,raw);baseline=raw;db=obj;prepare();until=0;focus16=null;go(3);$('mode').textContent='Przywrócono dziennik';scrollTo(0,0);return true}catch{alert('Nie udało się przywrócić kopii. Sprawdź plik i wolne miejsce.')}}
const recipes=[
['Twarożek z cebulą',[[0,200],[1,15],[2,35]],'Posiekaj cebulę, rozgnieć twaróg i wymieszaj z majonezem. Dopraw pieprzem.'],
['Penne z kurczakiem',[[6,90],[4,180],[7,8],[8,150],[9,40]],'Ugotuj makaron. Na oliwie podsmaż kurczaka do pełnego ścięcia. Dodaj passatę i oregano. Wymieszaj z penne i mozzarellą.'],
['Pikantny bowl',[[3,80],[4,180],[7,8],[10,100],[8,100]],'Ugotuj ryż. Podsmaż kurczaka z chili i wędzoną papryką do pełnego ścięcia. Dodaj fasolę i passatę, podaj z ryżem.'],
['Skyr z malinami',[[5,250],[11,100],[12,20]],'Wymieszaj skyr z malinami i posyp posiekaną czekoladą.'],

['Owsianka bananowa',[[13,85],[5,250],[14,120],[15,25]],'Płatki zalej wodą i ugotuj. Wymieszaj ze skyrem, bananem i masłem orzechowym.'],
['Tosty z twarożkiem',[[20,120],[0,200],[19,150],[7,10]],'Opiecz pieczywo. Rozgnieć twaróg z oliwą, dodaj pomidora i pieprz.'],
['Nocna owsianka z malinami',[[13,75],[11,130],[5,300],[12,25],[15,15]],'Połącz płatki ze skyrem i odrobiną wody. Wstaw na noc do lodówki. Dodaj maliny, czekoladę i masło orzechowe.'],
['Quesadilla z kurczakiem',[[16,120],[4,170],[21,40],[18,60],[8,60]],'Pokrój kurczaka i dokładnie usmaż. Rozłóż z serem, kukurydzą i passatą między tortillami. Opiecz z obu stron.'],
['Makaron z tuńczykiem',[[6,115],[17,150],[8,180],[7,12],[2,50],[9,40]],'Ugotuj makaron. Na oliwie podsmaż cebulę, dodaj passatę i odsączonego tuńczyka. Połącz z makaronem i mozzarellą.'],
['Bowl w stylu burrito',[[3,95],[10,120],[18,80],[4,180],[5,80],[19,120],[7,8]],'Ugotuj ryż. Dokładnie usmaż kurczaka z papryką. Dodaj fasolę, kukurydzę, pomidora i skyr.'],
['Panini caprese',[[20,140],[9,125],[19,180],[7,8]],'Ułóż mozzarellę i pomidora na pieczywie. Skrop oliwą, dopraw bazylią i zapiecz.'],
['Wrap z tuńczykiem',[[16,120],[17,150],[18,80],[5,100],[2,30],[19,100]],'Połącz odsączonego tuńczyka i kukurydzę ze skyrem oraz cebulą. Dodaj pomidora i zawiń w tortille.'],
['Ryż z fasolą i cheddarem',[[3,95],[10,180],[8,150],[21,55],[2,40]],'Ugotuj ryż. Podgrzej fasolę z passatą, cebulą i kuminem. Połącz i posyp cheddarem.'],
['Bananowy krem z twarogu',[[0,250],[14,150],[15,30],[13,60],[5,120]],'Zblenduj twaróg, skyr i banana. Dodaj namoczone płatki i masło orzechowe.']]
const catalog=[['Passata',30,1.4],['Mozzarella',250,18],['Fasola odsączona',100,7],['Maliny',52,1.2],['Czekolada gorzka',570,8],['Płatki owsiane',370,13],['Banan bez skórki',89,1.1],['Masło orzechowe',610,25],['Tortilla pszenna',315,8],['Tuńczyk odsączony',116,26],['Kukurydza odsączona',85,3],['Pomidor',18,0.9],['Pieczywo pełnoziarniste',245,9],['Cheddar',400,25]]
function monday(offset){
 let t=new Date(); t.setHours(12,0,0,0); t.setDate(t.getDate()-(t.getDay()+6)%7+7*offset)
 return [t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-')
}
function weekAt(i){
 db.weeks[db.week]=db.qty.slice()
 db.week=monday(i)
 let q=db.weeks[db.week]
 db.qty=counts16(q)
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
 db.qty=counts16(db.qty);normalize16()
 if(db.week!==monday(0)){db.weeks[db.week]=db.qty.slice();db.week=monday(0);let q=db.weeks[db.week];db.qty=counts16(q)}
}
const idx=i=>i<8?i:db.ids[i-8]
function needs(){return needs17()}
function shop(){
let list=needs()
return card('<h2 id="shop16">Zakupy · '+esc(db.week)+'</h2>'+fold('Dodatkowe porcje · '+recipes.length+' przepisów',''+'<small>Tu dodajesz dodatkowe porcje poza kalendarzem. Lista obejmuje oba źródła i odejmuje zapasy. Wartości są orientacyjne, ryż i makaron waż na sucho.</small>'+recipes.map(([n,arr,t],j)=>{
let a=arr.map(([i,g])=>[db.food[idx(i)],g]),total=k=>Math.round(a.reduce((s,[x,g])=>s+x[k]*g/100,0))
return '<hr>'+row('<b>'+n+'</b>','<div style="white-space:nowrap">'+btn('−','qty('+j+',-1)','chip')+' '+db.qty[j]+' '+btn('+','qty('+j+',1)','chip')+'</div>')+fold(total(1)+' kcal · '+total(2)+' g białka / porcję','<p>'+a.map(([x,g])=>esc(x[0])+' · '+g+' g').join('<br>')+'</p><p>'+t+'</p>'+btn('Zjedz jedną porcję','portion('+j+')','main'))}).join(''))+'<hr><h2>Do kupienia</h2>'+budget15(list)+(list.map(([i,g])=>row(esc(db.food[i][0]),btn('＋ '+fmt(g-db.food[i][3])+' g','buy('+i+','+g+')','chip'))).join('')||'<small>'+(db.qty.some(Boolean)||left16(db.week).some(Boolean)?'Masz wszystkie składniki.':'Ułóż tydzień lub dodaj porcje powyżej.')+'</small>')+(list.length?btn('Kopiuj listę','showList()','main')+'<small id="copyMsg">Możesz też zaznaczyć tekst ręcznie.</small><textarea hidden readonly id="listText" style="width:100%;height:160px;font-size:16px">'+esc('GRIZZLY · '+db.week+'\n'+list.map(([i,g])=>'□ '+db.food[i][0]+' — '+Math.ceil(g-db.food[i][3])+' g').join('\n'))+'</textarea>':'')+'<p>Dotknij ilości po zakupie, żeby uzupełnić zapas.</p>')}
function qty(j,n){db.qty[j]=Math.min(15,Math.max(0,db.qty[j]+n));save();render()}
async function buy(i,g){if(await ask('Dodać brakującą ilość do lodówki?')&&fresh()){if(expiry17(i)&&expiry17(i)<dates16(db.week)[6]){if(!await ask('Termin zapasu wypada przed końcem tygodnia. Zastąpić poprzedni zapas zakupioną ilością i wyczyścić termin?')||!fresh())return;g-=db.food[i][3];db.exp17[i]=''}db.food[i][3]=g;save();render()}}
async function portion(j,position){let arr=recipes[j][1];let use=await ask('Odjąć składniki z lodówki?',undefined,'Odejmij','Bez odejmowania',true);if(use===null||!fresh())return
if(use&&arr.some(([i,g])=>stock17(idx(i),day())<g))return alert('Za mało składników. Uzupełnij zapasy.')
let currentWeek=monday(0),queue=db.week===currentWeek?db.qty:db.weeks[currentWeek],slot=position==null?slots16(day()).find(x=>x.j===j&&!x.batch):slots16(day())[position],planned=!slot&&!!queue?.[j],batch=String(Date.now())+'-'+d.meals.length;if(slot&&(slot.j!==j||slot.batch))return;if(slot)slot.batch=batch;for(let [i,g] of arr){let a=db.food[idx(i)];if(use)a[3]-=g;d.meals.push([a[0],g,a[1],a[2],use?idx(i):-1,batch,currentWeek,j,planned])}
if(planned)queue[j]--;go()}
function trends(){
let days=Object.entries(db.days).sort(([a],[b])=>a.localeCompare(b))
return card('<h2>Ostatnie pomiary</h2>'+[['weight','Masa','kg'],['waist','Pas','cm'],['steps','Kroki',''],['sleep','Sen','h']].map(([k,name,u])=>{
let a=days.map(x=>x[1][k]).filter(Number.isFinite).slice(-14)
if(!a.length)return '<p>'+name+' · brak danych</p>'
let min=Math.min(...a),max=Math.max(...a),delta=fmt(a[a.length-1]-a[0])
return row('<b>'+name+' · '+a[a.length-1]+' '+u+'</b>','<small>'+(a.length>1?'Zmiana '+(delta>0?'+':'')+delta+' '+u:'Pierwszy pomiar')+'</small>')+'<div style="display:flex;align-items:end;gap:4px;height:53px;margin:6px 0 18px">'+a.map(v=>'<span style="flex:1;max-width:23px;border-radius:4px;background:var(--c);height:'+(10+40*(v-min)/(max-min||1))+'px"></span>').join('')+'</div>'}).join('')+'<small>Do 14 wpisów, od najstarszego. Zmiana od pierwszego widocznego pomiaru.</small>')}
const commands={clearTag18,retry18,toggle17,next17,adjust17,star17,mode17,dismiss17,replace17,ai17,export16,inspectDay16,pin16,copyWeek16,repeat16,focusGo16,focusNext16,generate16,swap16,clear16,fill15,other15,recover14,resume14,fromDevice14,draft10,copy10,health9,lookup9,draft8,copy8,login7,logout7,push7,pull7,analyze7,updateApp,weekAt,showList,pauseFor,go,change,finish,undo,stock,backup,buy,qty,portion,removeSet:removeWork19,removeWarm19}
document.addEventListener('click',e=>{let b=e.target.closest('[data-action]');if(!b)return;if(b.dataset.action==='backup()')return backup();if(dirty18&&b.dataset.action!=='retry18()')return warn18();if(!fresh())return;let [,k,args]=b.dataset.action.match(/^(\w+)\(([-\d,]*)\)$/);commands[k](...(args?args.split(',').map(Number):[]))})
document.addEventListener('submit',e=>{e.preventDefault();if(dirty18)return warn18();if(!fresh())return;let f=e.target;let [,k,i]=f.dataset.send.match(/^(\w+)\(this,?(\d*)\)$/);({classify18,remember17,review17,block17,expirySave17,pick16,cardio16,settings15,foodPrefs15,costs15,configure13,saveProduct9,measure,targets,checkin,setEntry,eat,addfood})[k](f,+i)})
document.addEventListener('change',e=>{if(e.target.name==='warm'&&e.target.form)return setMode19(e.target.form);if(['photo9','gallery9'].includes(e.target.id))photo9(e.target);else if(e.target.type==='file')restore(e.target)})
$('rest').onclick=()=>{if(!fresh())return;delete d.restEnd;until=0;$('rest').hidden=true;save()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fresh()})
function pauseFor(v){db.pause=v;save();render()}
function ask(title,val,yes='OK',no='Anuluj',cancel=false){
return new Promise(done=>{
let box=document.createElement('dialog');box.style.cssText='max-width:min(360px,92vw);border:1px solid var(--line);color:var(--ink);background:var(--paper);border-radius:20px;padding:22px';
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
 return card(durationReport19(l)+'<small>GRIZZLY 0.19 · OSTATNIE 7 DNI</small><h2>'+r.sessions+' sesji · '+r.sets+' serii · '+r.reps+' powt.</h2><p>Średni sen · '+(r.sleep===null?'brak wpisów':r.sleep+' h')+'</p>'+
 (l?fold('Ostatnia sesja · '+esc(l.date),[...new Set(l.sets.map(s=>s[0]))].map(n=>'<p><b>'+esc(n)+'</b><br>'+hint(n)+'</p>').join('')):'<p>Po zakończeniu treningu zobaczysz tu podsumowanie.</p>')+
 "<hr><h2>Zapytaj w ChatGPT</h2><p>Bez opłat API. Raport zawiera wyniki do 3 treningów, bez informacji o bólu i śnie. Wklej go w swoim czacie.</p><label>Twoje pytanie<textarea id=\"ask8\" maxlength=\"800\" rows=\"2\" style=\"width:100%;font:inherit\" placeholder=\"Co poprawić na następnym treningu?\"></textarea></label>"+btn('Przygotuj raport','draft8()','main')+'<div id="preview8" hidden><label>Raport do edycji<textarea id="out8" rows="8" style="width:100%;font:inherit"></textarea></label>'+btn('Kopiuj raport','copy8()','main')+'<p id="note8" role="status"></p></div><hr><h2>Trener AI · płatne API</h2><p>Wysyłasz pytanie, wyniki do 3 sesji, średni sen, energię i informację o bólu do OpenAI przez Supabase. Odpowiedź nie zmienia planu.</p>'+
 (session?'<label><input id="auto7" type="checkbox" style="width:auto" '+(auto7?'checked':'')+'> Analizuj automatycznie po zakończeniu treningu do wylogowania (płatne API)</label><textarea id="question7" maxlength="400" placeholder="Co zmieniło się od poprzedniej sesji?" style="width:100%;font:inherit;padding:12px;border-radius:12px"></textarea>'+btn('Analizuj przez płatne API','analyze7()','main'):'<small>Wymaga połączenia z kontem i aktywnego API.</small>')+
 '<p id="reply7" style="white-space:pre-wrap" aria-live="polite"></p>')+
 card('<h2 id="account16">'+ (session?'Konto połączone':'Dziennik lokalny')+'</h2><p id="status7" role="status">'+esc(notice)+'</p>'+
 (session?btn('Przenieś kopię z urządzenia','fromDevice14()')+'<p>Kopia lokalna konta pozostaje w przeglądarce bez szyfrowania. Pobierz przed edycją na drugim urządzeniu. Wyślij po zmianach. Każda kopia obejmuje cały dziennik.</p>'+row(btn('↓ Pobierz','pull7()'),btn('↑ Wyślij','push7()'))+btn('Wyloguj','logout7()'):'<p>Każdy, kto korzysta z tej przeglądarki, widzi wpisy urządzenia. Zaloguj się przed dodaniem prywatnych wpisów. Starsze dane pozostają tutaj. Aby je przenieść, wyeksportuj JSON i przywróć go po zalogowaniu na własne konto.</p>'+fold('Zaloguj do GRIZZLY','<label>E-mail<input id="email7" type="email" autocomplete="username"></label><label>Hasło konta GRIZZLY<input id="pass7" type="password" autocomplete="current-password"></label>'+btn('Zaloguj','login7()','main'))))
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
 if(session)return
 const signedIn=await api7('auth/v1/token?grant_type=password',{email:$('email7').value.trim(),password})
 localStorage.setItem(cfgKey,JSON.stringify(cfg));switchProfile(signedIn);return 'Otwarto osobny dziennik konta. Po odświeżeniu zaloguj się ponownie.'
})}
document.addEventListener('change',e=>{if(e.target.id==='auto7')auto7=e.target.checked})
function logout7(){
 if(dirty18)return warn18()
 if(busy)return
 notice='Wylogowano. Otwarto wspólny dziennik urządzenia.'
 try{switchProfile(null)}catch{session=null;auto7=false;$('app').innerHTML='';location.reload()}
}
function versionKey(){return 'grizzly-profile-rev-v1:'+cfg.ref+session.user.id}
async function push7(){if(!session)return;return task7(async()=>{
 if(!await ask('Wysłać pełny dziennik do swojego projektu Supabase?')||!fresh())return
 let v=Number(localStorage.getItem(versionKey())),payload=JSON.parse(JSON.stringify(db))
 let rows=await api7('rest/v1/grizzly07'+(v?'?owner=eq.'+encodeURIComponent(session.user.id)+'&revision=eq.'+v:''),{owner:session.user.id,revision:v+1,payload},v?'PATCH':'POST',{Prefer:'return=representation'})
 if(rows.length!==1||rows[0].owner!==session.user.id||rows[0].revision!==v+1)throw Error('Konflikt wersji. Wyeksportuj lokalną kopię przed pobraniem.')
 if(Number(localStorage.getItem(versionKey()))>v+1)return 'Nowsza wersja jest już dostępna.'
 localStorage.setItem(versionKey(),String(v+1))
 return 'Wysłano kopię nr '+(v+1)+(JSON.stringify(payload)===JSON.stringify(db)?'':'. Późniejsze zmiany są tylko na urządzeniu.')
})}
function pull7(){if(!session)return;return task7(async()=>{
 let before=baseline,rev=localStorage.getItem(versionKey()),rows=await api7('rest/v1/grizzly07?select=owner,revision,payload&owner=eq.'+encodeURIComponent(session.user.id),undefined,'GET')
 if(!rows.length)return 'Chmura jest pusta.'
 if(rows.length!==1||rows[0].owner!==session.user.id||!Number.isSafeInteger(rows[0].revision)||rows[0].revision<1)return 'Nie rozpoznano kopii konta.'
 if(before!==baseline||!fresh()||localStorage.getItem(versionKey())!==rev)return 'Dane zmieniły się podczas pobierania. Ponów.'
 let raw=JSON.stringify(rows[0].payload)
 if(!await restore({files:[{text:()=>raw}]},before,'Chmura nr '+rows[0].revision,()=>localStorage.getItem(versionKey())===rev))return 'Nie zastąpiono danych.'
 localStorage.setItem(versionKey(),String(rows[0].revision));return 'Pobrano wersję '+rows[0].revision
})}
function analyze7(automatic=false){return task7(async()=>{
 let el=$('reply7'),question=automatic?'Porównaj zakończony trening z poprzednimi.':$('question7').value.trim()||'Podsumuj postęp i wskaż co obserwować.'
 el.textContent='Analizuję…'
 try{
 let res=await api7('functions/v1/grizzly-coach',{...coachContext17(),question,week:report7(),energy:d.feel,pain:!!d.pain,sessions:db.log.slice(0,3).map(l=>({date:l.date,sets:l.sets.slice(0,16),pain:!!l.pain}))})
 el.textContent=res.answer;if(automatic&&tab===3&&$('reply7'))$('reply7').textContent=res.answer;return 'Analiza gotowa.'
 }catch(e){el.textContent=e.message;throw e}
})}

prepare();render()
if(window.isSecureContext && 'serviceWorker' in navigator){
 let controlled=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(controlled)$('mode').textContent='Nowa wersja · odśwież po zapisie'});navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>$('mode').textContent='Gotowe offline').catch(()=>$('mode').textContent='Tryb online')
}

function draft8(){
 const r=report7(), q=$('ask8').value.trim()||'Porównaj powtarzające się ćwiczenia i zaproponuj priorytet na kolejny trening. Zaznacz, jeśli brakuje danych.'
 const rows=['GRIZZLY · '+day(),q,'Ostatnie 7 dni: '+r.sessions+' sesji, '+r.sets+' serii, '+r.reps+' powtórzeń.','Ostatnie 3 zapisane sesje (mogą być starsze). Format: ćwiczenie | kg | powtórzenia | RIR.']
 for(const l of db.log.slice(0,3)){
  rows.push(l.date+' · '+l.type,...l.sets.map(a=>a.slice(0,4).map(v=>v??'–').join(' | ')))
 }
 if(!db.log.length)rows.push('Brak zakończonych treningów.')
 const out=$('out8')
 out.value=rows.join('\n')
 $('preview8').hidden=false
 $('note8').textContent='Sprawdź treść przed skopiowaniem.'
}
async function copy8(){
 const out=$('out8')
 try{await navigator.clipboard.writeText(out.value);$('note8').textContent='Skopiowano. Wklej w rozmowie w projekcie Trening.'}
 catch{out.focus();out.select();$('note8').textContent='Wybierz Kopiuj w menu zaznaczenia.'}
}
function validCode9(s){
 return /^(\d{8}|\d{12}|\d{13})$/.test(s)&&[...s].reverse().reduce((a,c,i)=>a+Number(c)*(i%2?3:1),0)%10===0
}
function line9(bits){
 const patterns=['3211','2221','2122','1411','1132','1231','1114','1312','1213','3112']
 const parity=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL']
 let runs=[],prev=0
 for(let b of bits){if(b!==prev){runs.push(1);prev=b}else if(runs.length)runs[runs.length-1]++}
 for(let i=0;i+42<runs.length;i+=2)for(let half of [6,4]){
  let end=i+10+8*half
  if(end>=runs.length)continue
  let m=(runs[i]+runs[i+1]+runs[i+2])/3
  if(m<1.1||i&&runs[i-1]<3*m||runs[end+1]<3*m)continue
  if([0,1,2,3+4*half,4+4*half,5+4*half,6+4*half,7+4*half,8+8*half,9+8*half,10+8*half].some(k=>Math.abs(runs[i+k]/m-1)>.72))continue
  let num='',p=''
  for(let j=0;j<2*half;j++){
   let k=i+3+4*j+(j>=half?5:0),a=runs.slice(k,k+4),w=a.reduce((s,v)=>s+v,0)/7
   if(Math.abs(w/m-1)>.42)break
   let ds=a.map(x=>Math.round(x/w)).join(''),v=patterns.indexOf(ds)
   if(v<0&&j<half&&half===6){v=patterns.indexOf([...ds].reverse().join(''));p+='G'}else if(j<half)p+='L'
   if(v<0)break
   num+=v
  }
  if(num.length!==2*half)continue
  if(half===6)num=String(parity.indexOf(p))+num
  if(validCode9(num))return num
 }
}
async function photo9(input){
 const f=input.files[0], msg=$('scanMsg'),code=$('ean9')
 if(!f)return
 const scan=++scanSerial;code.value='';$('product9').innerHTML='';input.value='';msg.textContent='Odczytuję zdjęcie…'
 const im=new Image(),url=URL.createObjectURL(f)
 try{
  im.src=url;await im.decode();if(scan!==scanSerial)return
  const canvas=document.createElement('canvas'),scale=Math.min(1,1800/Math.max(im.width,im.height))
  const w=canvas.width=Math.round(im.width*scale),h=canvas.height=Math.round(im.height*scale),ctx=canvas.getContext('2d',{willReadFrequently:true})
  ctx.drawImage(im,0,0,w,h)
  let votes={}
  for(let vertical of [false,true])for(let i=10;i<91;i+=2){
   let pixels=vertical?ctx.getImageData(Math.floor(w*i/100),0,1,h).data:ctx.getImageData(0,Math.floor(h*i/100),w,1).data
   let grey=Array.from({length:pixels.length/4},(_,j)=>pixels[j*4+1]),lo=Math.min(...grey),hi=Math.max(...grey)
   if(hi-lo<45)continue
   for(let t of [.5,.4,.6]){
    let bits=grey.map(x=>+(x<lo+(hi-lo)*t)),v=line9(bits)||line9(bits.reverse())
    if(!v)continue
    votes[v]=(votes[v]||0)+1
    if(votes[v]>=2){code.value=v;msg.textContent='Porównaj cyfry z opakowaniem i wybierz Szukaj.';return}
    break
   }
  }
  throw Error()
 }catch{if(scan!==scanSerial)return;msg.textContent='Nie odczytano kodu. Zrób zdjęcie z bliska, na wprost, lub wpisz cyfry.'}
 finally{URL.revokeObjectURL(url)}
}
function scanner9(){
 return card('<p>Zrób zdjęcie całego kodu EAN na wprost. Zdjęcie zostaje na urządzeniu.</p><label class="camera9">Zrób zdjęcie kodu<input type="file" id="photo9" accept="image/*" capture="environment"></label><label class="camera9">Wybierz z galerii<input type="file" id="gallery9" accept="image/*"></label><label>Kod z opakowania<input id="ean9" inputmode="numeric" maxlength="13" placeholder="8, 12 lub 13 cyfr"></label>'+btn('Szukaj w Open Food Facts','lookup9()','main')+'<p id="scanMsg" role="status">Do bazy trafi tylko numer produktu.</p><small>Dane · <a href="https://world.openfoodfacts.org/" target="_blank" rel="noreferrer">Open Food Facts</a> · ODbL</small><div id="product9"></div>')
}
let scanSerial=0
document.addEventListener('input',e=>{
 if(e.target.id!=='ean9')return
 scanSerial++
 $('product9').innerHTML=''
 $('scanMsg').textContent='Sprawdź numer i wyszukaj produkt.'
})
const labelData={
 '5900242004789':['Majonez Kielecki',631,1.9,'g','Frisco, sprawdź etykietę'],
 '5901939000770':['Piątnica Mleko wiejskie 2%',50,3.2,'ml','etykieta'],
 '5901753000628':['Sierpc Ser Królewski',352,26,'g','etykieta'],
 '5900084279260':['Kamis Musztarda Dijon',220,10,'g','etykieta']
}
async function lookup9(){
 const scan=++scanSerial
 const code=$('ean9').value.trim(),msg=$('scanMsg'),box=$('product9')
 box.innerHTML=''
 if(!validCode9(code)){msg.textContent='Sprawdź długość i cyfry kodu.';return}
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000)
 let product={},status=''
 msg.textContent='Szukam produktu…'
 try{
  let res=await fetch('https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields=product_name_pl,product_name,nutriments,nutrition_data_per',{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'})
  if(!res.ok&&res.status!==404)throw Error()
  product=(await res.json()).product||{}
  status=product.nutriments?'Sprawdź etykietę i uzupełnij braki. Dla napojów użyj ml, jeśli tak podano wartości.':'Brak danych. Przepisz wartości z etykiety.'
 }catch{status='Baza niedostępna. Możesz wpisać dane ręcznie.'}
 finally{clearTimeout(timer)}
 if(scan!==scanSerial||$('ean9')?.value.trim()!==code||box!==$('product9'))return
 msg.textContent=status
 const local=labelData[code]
 if(local){
  const [name,kcal,protein,unit,source]=local,n=product.nutriments
  const full=Number.isFinite(n?.['energy-kcal_100g'])&&Number.isFinite(n?.proteins_100g)
  const diff=full&&(n['energy-kcal_100g']!==kcal||n.proteins_100g!==protein)
  if(!full||diff){
   product={product_name:name,nutriments:{'energy-kcal_100g':kcal,proteins_100g:protein}}
   msg.textContent=(diff?'Wartości w bazie różnią się. ':status+' ')+'Dane lokalne ('+source+'). Porównaj z opakowaniem.'
  }else if(!product.product_name&&!product.product_name_pl)product.product_name=name
 }
 let n=product.nutriments||{},val=k=>typeof n[k]==='number'&&n[k]>=0?n[k]:''
 box.innerHTML=form('saveProduct9(this)','<label>Produkt<input required name="title9" maxlength="60"></label>'+row(field('kcal / 100','k',val('energy-kcal_100g')),field('Białko / 100','p',val('proteins_100g')))+'<label>Wartości na<select name=unit9><option value=g>100 g</option><option value=ml>100 ml</option></select></label>'+field('Porcja w wybranej jednostce','g',100),'Dodaj porcję')
 box.querySelector('select').value=local?.[3]||'g'
 box.querySelector('input').value=String(product.product_name_pl||product.product_name||'').slice(0,60)
}
function saveProduct9(f){
 const name=f.elements.title9.value.trim(),g=num(f,'g'),k=num(f,'k'),p=num(f,'p')
 if(!name||![g,k,p].every(Number.isFinite)||g<=0||g>10000||p<0||p>100||k<0||k>1000)return alert('Sprawdź nazwę, porcję i wartości na 100 g lub ml.')
 d.meals.push([f.elements.unit9?.value==='ml'?name.slice(0,55)+' [ml]':name,g,k,p,-1]);go()
}
function health9(){
 let match=$('health9').value.trim().match(/^(\d{4}-\d{2}-\d{2})\s*;\s*(\d{1,2})[:.](\d{2})\s*;\s*(\d{1,6})$/)
 if(!match||match[1]!==day()||+match[3]>=60||+match[2]*60+ +match[3]>1440){
  $('healthStatus9').textContent='Sprawdź dzisiejszą datę, godzinę snu w formacie godziny:minuty oraz liczbę kroków.';return
 }
 const form=document.querySelector('input[name=sleep]').form
 form.elements.sleep.value=Math.round((+match[2]+Number(match[3])/60)*100)/100
 form.elements.steps.value=Number(match[4])
 $('healthStatus9').textContent='Uzupełniono pola. Sprawdź wartości i wybierz Zapisz dzień.'
}

function prior10(m){
 const [y,n]=m.split('-').map(Number)
 return new Date(Date.UTC(y,n-2,1)).toISOString().slice(0,7)
}
function month10(m,limit=31){
 const [y,n]=m.split('-').map(Number),end=Math.min(limit,new Date(Date.UTC(y,n,0)).getUTCDate())
 const inside=k=>k.startsWith(m+'-')&&Number(k.slice(-2))<=end
 const days=Object.keys(db.days).filter(inside).sort().map(k=>db.days[k])
 const logs=db.log.filter(l=>inside(l.date)).sort((a,b)=>a.date.localeCompare(b.date))
 const sets=logs.flatMap(l=>l.sets)
 const avg=a=>a.length?fmt(a.reduce((x,v)=>x+v,0)/a.length)+' ('+a.length+(a.length===1?' dzień)':' dni)'):'—'
 const range=k=>{let a=days.map(x=>x[k]).filter(x=>x>0);return !a.length?'—':a.length===1?a[0]+' (1 pomiar)':a[0]+' → '+a.at(-1)+' ('+a.length+' pom.)'}
 const meals=days.filter(x=>x.meals?.length)
 const diet=i=>avg(meals.map(x=>x.meals.reduce((a,v)=>a+v[1]*v[i]/100,0)))
 return {period:m+' · 1–'+end,logs,rows:[
 ['Zapisane sesje',logs.length],['Serie',sets.length],['Powtórzenia',sets.reduce((a,v)=>a+v[2],0)],
 ['Śr. kcal',diet(2)],['Śr. białko (g)',diet(3)],['Śr. kroki',avg(days.map(x=>x.steps).filter(Number.isFinite))],
 ['Masa (kg)',range('weight')],['Pas (cm)',range('waist')]],
 sleep:avg(days.map(x=>x.sleep).filter(Number.isFinite))}
}
function periods10(m){
 const current=m===day().slice(0,7),n=current?+day().slice(-2):31
 return [month10(m,n),month10(prior10(m),n)]
}
function panel10(){
 const now=day().slice(0,7),months=new Set([now,prior10(now),...Object.keys(db.days).map(k=>k.slice(0,7)),...db.log.map(l=>l.date.slice(0,7))])
 return card('<small>GRIZZLY / MIESIĄC</small><h2 id="monthly16">Bilans miesiąca</h2><label>Okres<select id="month10">'+[...months].filter(m=>/^\d{4}-(0[1-9]|1[012])$/.test(m)&&m<=now).sort().reverse().map(m=>'<option value="'+m+'">'+new Date(m+'-01T12:00:00').toLocaleDateString('pl',{month:'long',year:'numeric'})+'</option>').join('')+'</select></label><div id="body10">'+table10(now)+'</div>')
}
function table10(m){
 const [a,b]=periods10(m)
 return '<div class="totals"><div>Sesje<b>'+a.logs.length+'</b></div><div>Serie<b>'+a.rows[1][1]+'</b></div></div>'+weightChart12(m)+'<table class="month10"><thead><tr><th>Wskaźnik</th><th>'+a.period+'</th><th>'+b.period+'</th></tr></thead><tbody>'+[...a.rows,['Śr. sen (h)',a.sleep]].map(([k,v],i)=>'<tr><th>'+k+'</th><td>'+v+'</td><td>'+(b.rows[i]?.[1]??b.sleep)+'</td></tr>').join('')+'</tbody></table><p>Średnie obejmują tylko dni z wpisami. Niepełne posiłki zaniżają wynik. Kreska oznacza brak pomiarów.</p><label><input type="checkbox" id="sleep10" style="width:auto"> Uwzględnij średni sen w raporcie</label>'+btn('Przygotuj analizę w ChatGPT','draft10()','main')+'<div hidden id="preview10"><label>Sprawdź raport przed wklejeniem<textarea id="out10" rows="9"></textarea></label>'+btn('Kopiuj do rozmowy','copy10()')+'<p role="status" id="note10"></p></div>'
}
function draft10(){
 const text=['Przeanalizuj dokładnie mój miesiąc w GRIZZLY na tle poprzedniego okresu. Sprawdź regularność, objętość, zmiany ciężaru i powtórzeń przy podobnym RIR w tych samych ćwiczeniach, dietę, kroki i pomiary. Oddziel obserwacje od hipotez. Uwzględnij długość okresów i braki wpisów. Nie traktuj braku wpisu jako braku aktywności. Podaj 3 konkretne priorytety na kolejny miesiąc. Format serii: ćwiczenie / kg / powtórzenia / RIR.']
 for(const x of periods10($('month10').value)){
  text.push(x.period,...x.rows.map(r=>r.join(': ')))
  if($('sleep10').checked)text.push('Średni sen (h): '+x.sleep)
  for(const l of x.logs)text.push(l.date+' '+(l.type||''),...l.sets.map(s=>s.slice(0,4).join(' / ')))
 }
 $('out10').value=text.join('\n');$('preview10').hidden=false
}
async function copy10(){
 const el=$('out10')
 try{await navigator.clipboard.writeText(el.value);$('note10').textContent='Wklej raport do rozmowy w projekcie Trening.'}
 catch{el.focus();el.select();$('note10').textContent='Wybierz Kopiuj w menu zaznaczenia.'}
}
document.addEventListener('change',e=>{
 if(e.target.id==='month10')$('body10').innerHTML=table10(e.target.value)
 if(e.target.id==='sleep10'){$('preview10').hidden=true;$('out10').value=''}
})

function weightChart12(m){
 const points=Object.entries(db.days).filter(([date,d])=>date.startsWith(m+'-')&&date<=day()&&Number.isFinite(d.weight)&&d.weight>0).sort(([a],[b])=>a.localeCompare(b))
 if(points.length<2)return '<p>Wykres masy pojawi się po dwóch pomiarach w tym miesiącu.</p>'
 const weights=points.map(p=>p[1].weight),lo=Math.min(...weights),hi=Math.max(...weights)
 const count=new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate()
 const xy=points.map(([date,d])=>[6+(+date.slice(-2)-1)*288/(count-1),hi===lo?44:78-68*(d.weight-lo)/(hi-lo)])
 const delta=fmt(weights.at(-1)-weights[0])
 return row('<b>Masa ciała</b>','<b>'+(delta>0?'+':'')+delta+' kg</b>')+'<svg viewBox="0 0 300 88" role="img" aria-label="Masa od '+weights[0]+' do '+weights.at(-1)+' kg"><path d="M6 10H294 M6 44H294 M6 78H294" stroke="#dedccc"/><polyline fill="none" stroke="#325844" stroke-width="2.5" points="'+xy.join(' ')+'"/>'+xy.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="#aa7145"/>').join('')+'</svg>'+row('<small>1.</small>','<small>'+count+'.</small>')
}


function setup13(){
 const first=!baseline&&!db.configured
 const planField=(k,i)=>'<label>Trening '+k+'<textarea name="plan'+k+'" rows="4" style="width:100%;font:inherit;padding:10px;border-radius:12px">'+esc(db.plan[i].join('\n'))+'</textarea></label>'
 const fields='<p>'+(session?'Masz już kopię? Najpierw pobierz ją w Postępach.':'To wspólny dziennik urządzenia. Własne konto znajdziesz w Postępach.')+'</p>'+
 '<p>Wpisz własne cele. Przykładowe wartości możesz zmienić w każdej chwili.</p>'+
 row(field('Energia · kcal','energy',db.goals[0]),field('Białko · g','protein',db.goals[1]))+
 field('Cel kroków','walking',db.goals[2],1)+
 '<p>Jedno ćwiczenie w każdym wierszu. Treningi A i B zmieniają się po zakończeniu sesji.</p>'+
 planField('A',0)+planField('B',1)+
 '<label>Przerwa między seriami<select name="pause">'+[60,90,120].map(v=>'<option value="'+v+'" '+(v===(db.pause||90)?'selected':'')+'>'+v+' s</option>').join('')+'</select></label>'
 return '<details style="margin:8px 0 16px"><summary>'+(first?'Na start · ustaw cele i treningi':'Mój plan i cele')+'</summary>'+card(form('configure13(this)',fields,'Zapisz plan i cele'))+'</details>'
}
function configure13(f){
 const goals=['energy','protein','walking'].map(k=>num(f,k))
 if(!goals.every(x=>Number.isFinite(x)&&x>0)||!Number.isSafeInteger(goals[2]))return alert('Podaj dodatnie cele i pełną liczbę kroków.')
 const plan=['planA','planB'].map(k=>f.elements[k].value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean))
 if(plan.some(p=>!p.length||p.some(x=>x.length>80)||new Set(p.map(x=>x.toLowerCase())).size!==p.length))return alert('Każdy trening wymaga przynajmniej jednego ćwiczenia. Usuń powtórzenia i ogranicz nazwy do 80 znaków.')
 if(d.sets.length&&JSON.stringify(plan)!==JSON.stringify(db.plan))return alert('Najpierw zakończ rozpoczęty trening. Zapisane serie pozostają w dzienniku.')
 const pause=num(f,'pause')
 if(![60,90,120].includes(pause))return
 if(JSON.stringify(plan)!==JSON.stringify(db.plan)){delete d.order17;delete d.easy17;focus16=null} Object.assign(db,{goals,plan,pause,configured:true})
 save();render();scrollTo(0,0)
 if(!$('warning').textContent)$('mode').textContent='Zapisano plan i cele'
}

function validDate14(s){
 if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false
 const t=new Date(s)
 return Number.isFinite(t.getTime())&&t.toISOString().slice(0,10)===s
}
function summary14(data){
 const days=Object.values(data.days)
 return 'sesje '+data.log.length+', posiłki '+days.reduce((a,x)=>a+groups16(x.meals).length,0)+', serie w toku '+days.reduce((a,x)=>a+x.sets.length,0)
}
function recoveryPanel14(){
 try{
  const raw=localStorage.getItem(key+'-previous')
  if(!raw)return ''
  return '<p>Przed ostatnim przywróceniem · '+esc(summary14(JSON.parse(raw)))+'</p>'+btn('Odzyskaj poprzedni dziennik','recover14()')
 }catch{return ''}
}
function recover14(){
 if(busy)return
 const k=key+'-previous',raw=localStorage.getItem(k)
 if(raw)return restore({files:[{text:()=>raw}]},baseline,'Poprzedni dziennik',()=>localStorage.getItem(k)===raw)
}
function fromDevice14(){
 if(!session||busy)return
 const raw=localStorage.getItem(guestKey)
 if(!raw)return alert('Brak zapisanych danych urządzenia pod tym adresem.')
 return restore({files:[{text:()=>raw}]},baseline,'Wspólny dziennik urządzenia (oryginał zostaje)',()=>localStorage.getItem(guestKey)===raw)
}
function unfinished14(){
 return Object.keys(db.days).filter(k=>validDate14(k)&&k<day()&&db.days[k].sets.length).sort().reverse()
}
function pending14(){
 const dates=unfinished14()
 if(!dates.length)return ''
 return card('<h2>Niedokończone treningi</h2>'+dates.map((k,i)=>{
  const a=db.days[k]
  return fold(k+' · serie '+a.sets.length,a.sets.map(s=>'<p>'+esc(s[0])+' · '+s[1]+' kg × '+s[2]+'</p>').join('')+btn('Zapisz w historii','resume14('+i+')'))
 }).join(''))
}
async function resume14(i){
 const k=unfinished14()[i],a=db.days[k],before=baseline,epoch=profileEpoch
 if(!a?.sets.length)return
 const type=a.workoutType||'AB'[db.next]
 const advance=!d.sets.length&&db.log.every(l=>l.date<k)&&type==='AB'[db.next]
 if(!await ask('Zapisać '+a.sets.length+' serii z '+k+'? '+(advance?'Następny trening zmieni się na '+('AB'[1-db.next])+'.':'Dzisiejszy plan pozostanie bez zmian.')))return
 if(epoch!==profileEpoch||before!==baseline||!fresh()||!a.sets.length)return
 db.log.push({date:k,type:a.workoutType||'Sesja',sets:a.sets,legacy19:countLegacy19(a),pain:!!a.pain})
 db.log.sort((x,y)=>y.date.localeCompare(x.date))
 a.sets=[];delete a.expected19;delete a.legacy19;delete a.workoutType;delete a.startedAt;delete a.restEnd
 if(advance){db.next=1-db.next;delete d.order17;delete d.easy17;focus16=null}
 save();render()
}

// The coach only proposes a target. A set is recorded by the normal form.
function step15(n){
 const pair=Array.isArray(db.increments)?db.increments.find(x=>Array.isArray(x)&&x[0]===n):null
 return Number.isFinite(pair?.[1])&&pair[1]>0&&pair[1]<=10?pair[1]:0
}
function settings15(f,i){
 const n=session17()[i],v=num(f,'increment')
 if(!n||!Number.isFinite(v)||v<0||v>10||!Number.isInteger(8*v))return alert('Podaj skok od 0 do 10 kg.')
 db.increments=(Array.isArray(db.increments)?db.increments:[]).filter(x=>Array.isArray(x)&&x[0]!==n)
 if(v)db.increments.push([n,v])
 save();render()
}
function coach15(n){
 const history=db.log.filter(l=>l.sets.some(s=>s[0]===n)).slice(0,3)
 const sets=l=>l?.sets.filter(s=>s[0]===n)||[]
 const last=history[0],a=sets(last),b=sets(history[1])
 const current=d.sets.filter(s=>s[0]===n),i=current.length,prev=current[i-1]
 const stop=reason=>({reason,history})
 if(d.pain||last?.pain||db.log[0]?.pain)return stop('Zgłoszony ból lub niestabilność · brak sugestii obciążenia.')
 if(d.easy17)return stop('Spokojny powrót · bez sugestii obciążenia.');if(i>=2)return stop('Obie serie zapisane. Możesz przejść dalej.')
 if(prev&&(prev[3]<2||prev[2]<5))return stop('Mały zapas w tej sesji · bez kolejnego celu.')
 if(!a.length)return stop('Pierwszy trening · zapisz własny ciężar, powtórzenia i RIR.')
 if(last.date===day()||db.log[0]?.date===day())return stop('Sesja już dziś zapisana · bez kolejnego celu.')
 if(d.sleep==null||d.feel==null)return stop('Uzupełnij sen i energię w zakładce Dziś.')
 if(d.sleep<7||d.feel!==0)return stop('Słabsza regeneracja · bez progresji.')
 if(db.log[0]&&(Date.parse(day())-Date.parse(db.log[0].date))/86400000<2)return stop('Przerwa między sesjami · bez progresji.')
 if(!validDate14(last.date)||Date.parse(day())-Date.parse(last.date)>14*86400000)return stop('Dłuższa przerwa · zapisz nowy punkt odniesienia.')
 if(a.length!==2||a[0][1]!==a[1][1]||a.some(s=>s[3]<2||s[2]<5))return stop('Potrzebne dwie porównywalne serie z zapasem co najmniej 2 powtórzeń.')
 if(!a[0][1]||n.toLowerCase()==='dead bug')return stop('Ćwiczenie bez progresji ciężaru.')
 const kg=a[0][1],step=step15(n),targets=a.map(s=>Math.min(9,s[2]))
 let load=kg,reason='Powtórz wynik i oceń zapas.'
 if(Math.min(...targets)<9){
  targets[targets[0]<=targets[1]?0:1]++
  reason='Jedno powtórzenie więcej w słabszej serii.'
 }else if(!step)reason='Osiągnięty zakres. Większy ciężar jest wyłączony.'
 else if(b.length===2&&Date.parse(last.date)-Date.parse(history[1].date)<=14*86400000&&!history[1].pain&&history[1].date<last.date&&b.every(s=>s[1]===kg&&s[2]>=9&&s[3]>=2)){
  if(step<=kg*0.05){
   load=Math.round((kg+step)*1000)/1000
   targets.fill(5)
   reason='Dwie sesje po 2 × 9 z zapasem. Opcjonalny skok o '+step+' kg.'
  }else reason='Ustawiony skok przekracza 5% · ciężar bez zmian.'
 }else reason='Powtórz wynik w drugiej sesji przed zmianą ciężaru.'
 if(prev&&prev[1]!==load)return stop('Ciężar zmieniony ręcznie · sam wybierz drugą serię.')
 return {history,kg:load,reps:prev?Math.min(targets[i],prev[2]):targets[i],i,reason}
}
function goal9(n){
 const c=coach15(n)
 return c.kg==null?c.reason:'Seria '+(c.i+1)+' · '+c.kg+' kg × '+c.reps+' · RIR ≥ 2'
}
function hint(n){
 const c=coach15(n),l=c.history[0]
 if(!l)return c.reason
 return 'Ostatnio '+l.sets.filter(s=>s[0]===n).map(s=>s[1]+' kg × '+s[2]+' (RIR '+s[3]+')').join(' · ')+'<br>'+goal9(n)
}
function coachPanel15(n,i){
 const c=coach15(n)
 const history=c.history.map(l=>'<p>'+esc(l.date)+' · '+l.sets.filter(s=>s[0]===n).map(s=>s[1]+' kg × '+s[2]+' (RIR '+s[3]+')').join(' / ')+'</p>').join('')
 const setting=n.toLowerCase()==='dead bug'?'':form('settings15(this,'+i+')',field('Skok sprzętu · kg (0 wyłącza)','increment',step15(n),0.125)+'<small>Opcjonalnie po dwóch sesjach 2 × 9 z RIR ≥ 2. Limit skoku to 5%. Użyj tylko przy stabilnej technice i bez dolegliwości.</small>','Zapisz skok')
 return '<p class=goal9>'+goal9(n)+'</p>'+(c.kg!=null?'<small>'+c.reason+'</small>'+btn('Wstaw cel do serii','fill15('+i+')','outline'):'')+fold('Historia i progresja',history+setting)
}
function fill15(i){
 const c=coach15(session17()[i])
 if(c.kg==null)return
 const f=document.querySelector('form[data-send="setEntry(this,'+i+')"]')
 if(!f)return
 if(f.elements.warm?.checked){f.elements.warm.checked=false;setMode19(f)}
 f.elements.kg.value=c.kg;f.elements.reps.value=c.reps;f.elements.rir.value=''
 f.elements.rir.focus()
}
function progress15(plan){
 const done=plan.reduce((sum,n)=>sum+Math.min(target17(),d.sets.filter(s=>s[0]===n).length),0)
 if(!plan.length)return ''
 return '<small>Serie w planie · '+done+' / '+plan.length*target17()+'</small><progress max="'+plan.length*target17()+'" value="'+done+'"></progress>'
}

function menu15(){const history=memory17(),left=db.food.map(x=>x[3])
 const excluded=Array.isArray(db.skipRecipes)?db.skipRecipes:[]
 const kcal=Math.max(0,db.goals[0]-sum(2)),protein=Math.max(0,db.goals[1]-sum(3))
 const slots=Math.max(1,3-new Set(d.meals.filter(m=>m[5]).map(m=>m[5])).size)
 return recipes.map(([name,arr,how],j)=>{
  const items=arr.map(([id,g])=>[[...db.food[idx(id)].slice(0,3),stock17(idx(id),day())],g])
  const total=k=>items.reduce((s,[x,g])=>s+x[k]*g/100,0)
  const energy=Math.round(total(1)),p=fmt(total(2))
  const missing=items.filter(([x,g])=>x[3]<g)
  const planned=slots16(day()).some(x=>x.j===j&&!x.batch)||(db.week===monday(0)?db.qty:db.weeks[monday(0)])?.[j]>0
  const score=bias17(history[j])-bonus17(j,day(),left)+Math.abs(energy-kcal/slots)/Math.max(1,kcal/slots)+Math.max(0,protein/slots-p)/Math.max(1,protein/slots)+0.12*missing.length-(planned?0.25:0)
  return {j,name,how,energy,p,missing,items,planned,score,remaining:kcal-energy}
 }).filter(x=>!excluded.includes(x.j)&&x.remaining>=0).sort((a,b)=>a.score-b.score)
}
function foodPrefs15(f){
 db.skipRecipes=recipes.map((_,j)=>j).filter(j=>!f.elements['recipe'+j].checked)
 save();render()
}
function suggestion15(i){
 const list=menu15()
 if(!list.length)return '<p>Żadna z wybranych porcji nie mieści się w pozostałym celu kcal. Możesz dodać własną porcję.</p>'
 const x=list[i%list.length]
 return '<h2>'+esc(x.name)+'</h2><b>'+x.energy+' kcal · '+x.p+' g białka</b><p>'+(x.planned?'W planie na ten tydzień · ':'')+(x.missing.length?'Brakuje składników · '+x.missing.length:'Wszystkie składniki w lodówce')+'</p>'+
 '<small>Po porcji do celu pozostanie '+x.remaining+' kcal i '+fmt(Math.max(0,db.goals[1]-sum(3)-x.p))+' g białka.</small>'+
 fold('Składniki i przepis',x.items.map(([f,g])=>'<p>'+esc(f[0])+' · '+g+' g'+(f[3]<g?' (brakuje '+fmt(g-f[3])+' g)':'')+'</p>').join('')+'<p>'+esc(x.how)+'</p>')+
 btn('Zapisz porcję','portion('+x.j+')','main')+btn('Nie dziś','dismiss17('+x.j+')','chip')+(list.length>1?btn('Inna propozycja · '+(i%list.length+1)+'/'+list.length,'other15('+((i+1)%list.length)+')','outline'):'')
}
function other15(i){$('meal15').innerHTML=suggestion15(i)}
function mealPanel15(){
 const choices=recipes.map(([name],j)=>'<label><input type=checkbox name=recipe'+j+' style="width:auto" '+(Array.isArray(db.skipRecipes)&&db.skipRecipes.includes(j)?'':'checked')+'> '+esc(name)+'</label>').join('')
 return card('<small>CO ZJEŚĆ TERAZ?</small><div id=meal15 aria-live=polite>'+suggestion15(0)+'</div>'+fold('Dopasuj propozycje','<p>Uwzględniam pozostałe kcal, białko, lodówkę i plan. Zakładam trzy główne posiłki. Tylko pełne przepisy liczę jako zjedzone posiłki. Produkty wpisane osobno też wliczam do kcal i białka.</p>'+form('foodPrefs15(this)',choices,'Zapisz wybór')))
}
function price15(i){
 const p=Array.isArray(db.prices)?db.prices[i]:null
 return Number.isFinite(p)&&p>0?p:null
}
function costs15(f){
 const cap=num(f,'budget')
 if(!Number.isFinite(cap)||cap<=0)return alert('Podaj dodatni budżet.')
 const prices=[]
 for(const i of ingredients15()){
  const p=num(f,'cost'+i)
  if(!Number.isFinite(p)||p<0)return alert('Sprawdź ceny.')
  prices[i]=p||null
 }
 db.prices=prices;db.budget=cap;save();render()
}
function ingredients15(){return [...new Set(recipes.flatMap(r=>r[1].map(([i])=>idx(i))))]}
function budget15(list){
 const cap=Number.isFinite(db.budget)&&db.budget>0?db.budget:400
 let total=0,unknown=0
 for(const [i,g] of list){
  const price=price15(+i)
  if(price)total+=price*(g-db.food[i][3])/1000
  else unknown++
 }
 const money=n=>n.toFixed(2).replace('.',',')+' zł'
 const info=!list.length?'Brak zakupów do wyceny.':unknown===list.length?'Uzupełnij ceny, żeby wycenić listę.':(unknown?'Znany koszt · ':'Do kupienia · ')+money(total)+(unknown?' · bez cen dla '+unknown+' produktów':'')+(total>cap?' · ponad budżet o '+money(total-cap):unknown?'':' · zostaje '+money(cap-total))
 return '<p>'+info+'</p>'+prep16()+fold('Budżet tygodniowy · '+money(cap),'<p>Szacuję koszt brakujących gramów. Pełne opakowania mogą kosztować więcej. Puste pole oznacza nieznaną cenę.</p>'+form('costs15(this)',field('Limit · zł','budget',cap,0.01)+ingredients15().map(i=>field(esc(db.food[i][0])+' · zł/kg','cost'+i,price15(i),0.01,false)).join(''),'Zapisz ceny'))
}

function counts16(q){
 return recipes.map((_,j)=>Number.isInteger(q?.[j])&&q[j]>=0&&q[j]<=15?q[j]:0)
}
function validCalendar16(cal){
 return cal==null||typeof cal==='object'&&!Array.isArray(cal)&&Object.entries(cal).every(([k,v])=>validDate14(k)&&Array.isArray(v)&&v.length<=3&&v.every(x=>x&&Number.isInteger(x.j)&&!!recipes[x.j]&&(x.batch==null||typeof x.batch==='string')&&(x.pin==null||typeof x.pin==='boolean')))
}
function normalize16(){
 if(!validCalendar16(db.calendar)||!db.calendar)db.calendar={}
 for(const k of Object.keys(db.weeks))db.weeks[k]=counts16(db.weeks[k])
}
function dates16(week){
 return Array.from({length:7},(_,i)=>new Date(Date.parse(week)+i*86400000).toISOString().slice(0,10))
}
function slots16(k){return db.calendar?.[k]||[]}
function left16(week){
 const counts=counts16([])
 for(const k of dates16(week))if(k>=day())for(const x of slots16(k))if(!x.batch)counts[x.j]++
 return counts
}
function macros16(j){
 const total=i=>recipes[j][1].reduce((sum,[id,g])=>sum+db.food[idx(id)][i]*g/100,0)
 return [total(1),total(2)]
}
function totals16(slots){
 const pairs=slots.map(x=>macros16(x.j))
 return [0,1].map(i=>Math.round(pairs.reduce((s,p)=>s+p[i],0)))
}
function choices16(){return recipes.map((_,j)=>j).filter(j=>!Array.isArray(db.skipRecipes)||!db.skipRecipes.includes(j))}
function workout16(k){
 if(k===day()&&d.sets.length)return 'W toku · '+'AB'[db.next]
 const done=db.log.find(l=>l.date===k)
 if(done)return '✓ '+esc(done.type)
 if(k<day())return '—'
 
 if(k===day()&&rest16())return 'Przerwa'
 const recent=db.log.filter(l=>l.date<=day()).map(l=>l.date).sort().at(-1)
 const start=d.sets.length?Date.parse(day())+172800000:Math.max(Date.parse(day())+(rest16()?86400000:0),recent?Date.parse(recent)+172800000:0)
 if(Date.parse(k)-Date.parse(day())>30*86400000)return '—'
 let next=start,num=0
 for(let t=start;t<=Date.parse(k);t+=86400000){
  if(t<next||busy17(new Date(t).toISOString().slice(0,10)))continue
  if(t===Date.parse(k))return 'Plan '+'AB'[(db.next+(d.sets.length?1:0)+num)%2]
  next=t+172800000;num++
 }
 return busy17(k)?'Zajęte':'Przerwa'
}
function build16(){
 const pool=choices16(),out={},uses=counts16([]),nutrition=recipes.map((_,j)=>macros16(j))
 if(!pool.length)return null
 let previous=[];const history=memory17(),left=db.food.map(x=>x[3])
 for(const k of dates16(db.week)){
  if(k<day())continue
  const saved=slots16(k),fixed=saved.filter(x=>x.batch||x.pin),pins=fixed.filter(x=>!x.batch)
  pins.forEach(x=>use17(left,x.j,k));const rank=recipes.map((_,j)=>bias17(history[j])-bonus17(j,k,left));const eaten=k===day()?new Set(d.meals.filter(m=>m[5]).map(m=>m[5])).size:0
  let count=Math.max(0,3-Math.max(fixed.length-pins.length,eaten)-pins.length)
  const kcal=Math.max(0,db.goals[0]-(k===day()?sum(2):0)-pins.reduce((n,x)=>n+nutrition[x.j][0],0))
  const protein=Math.max(0,db.goals[1]-(k===day()?sum(3):0)-pins.reduce((n,x)=>n+nutrition[x.j][1],0))
  let best=[],score=Infinity
  function visit(ids,energy,p){
   if(ids.length===count){
    const value=2*Math.abs(kcal-energy)/Math.max(1,db.goals[0])+Math.max(0,protein-p)/Math.max(1,db.goals[1])+
     ids.reduce((s,j)=>s+rank[j]+uses[j]*0.025+(previous.includes(j)?0.065:0),0)+
     (ids.length&&![0,3,4,5,6,13].includes(ids[0])?0.12:0)
    if(value<score){score=value;best=ids}
    return
   }
   for(const j of pool){
    if((ids.includes(j)||fixed.some(x=>x.j===j))&&pool.some(v=>!ids.includes(v)&&!fixed.some(x=>x.j===v)))continue
    const [e,b]=nutrition[j]
    if(energy+e>kcal)continue
    visit([...ids,j],energy+e,p+b)
   }
  }
  while(kcal>0&&count>0&&!best.length){visit([],0,0);count--}
  for(const j of best){uses[j]++;use17(left,j,k)}
  previous=best
  const freshSlots=best.map(j=>({j}))
  out[k]=Array.from({length:3},(_,i)=>saved[i]?.batch||saved[i]?.pin?saved[i]:freshSlots.shift()).filter(Boolean)
 }
 return out
}
async function generate16(){
 const plan=build16(),before=baseline,epoch=profileEpoch
 if(!plan)return alert('Wybierz przynajmniej jeden przepis w sekcji Dopasuj propozycje.')
 const n=Object.values(plan).flat().filter(x=>!x.batch).length
 if(!n)return alert('Brakuje miejsca na pełną porcję. Sprawdź cel i wybrane przepisy.')
 if(!await ask(sim17(plan)+' Zaplanować '+n+' porcji od '+Object.keys(plan)[0]+'? Zastąpię wolne pozycje. Zachowam przypięte dania, wpisy w dzienniku i dodatkowe porcje.',undefined,'Ułóż plan','Anuluj'))return
 if(epoch!==profileEpoch||before!==baseline||!fresh())return
 Object.assign(db.calendar,plan);save();render()
}
async function clear16(){
 const before=baseline,epoch=profileEpoch
 if(!await ask('Usunąć niezjedzone propozycje, również przypięte, z wybranego tygodnia? Wpisy w dzienniku i dodatkowe porcje pozostaną.'))return
 if(epoch!==profileEpoch||before!==baseline||!fresh())return
 for(const k of dates16(db.week))if(k>=day())db.calendar[k]=slots16(k).filter(x=>x.batch)
 save();render()
}
function swap16(i,t){
 const k=dates16(db.week)[i],slots=slots16(k),x=slots[t]
 if(k<day()||!x||x.batch||x.pin)return
 const pool=choices16().filter(j=>j!==x.j)
 if(!pool.length)return alert('Wybierz więcej przepisów w sekcji Dopasuj propozycje.')
 const options=pool.filter(j=>!slots.some(y=>y.j===j)),available=options.length?options:pool
 x.j=available.find(j=>j>x.j)??available[0]
 save();render()
 const el=$('day16-'+i)
 if(el)el.open=true
}
function dayCard16(k,i){
 const slots=slots16(k),[energy,p]=totals16(slots)
 const title=new Date(k+'T12:00:00').toLocaleDateString('pl',{weekday:'short',day:'numeric',month:'short'})
 const actual=k===day()?[sum(2),sum(3)]:[0,0]
 const pending=totals16(slots.filter(x=>!x.batch))
 const balance=db.goals[0]-pending[0]-actual[0],protein=db.goals[1]-pending[1]-actual[1]
 const gap=slots.length&&k>=day()?'<p>'+(balance<0?'Ponad cel · '+(-balance):'Do celu · '+balance)+' kcal · '+(protein<0?'nadwyżka '+fmt(-protein):'pozostało '+fmt(protein))+' g białka'+(k===day()?' (z wpisami z dziś)':'')+'</p>':''
 const body=slots.map((x,t)=>{
  const [e,b]=macros16(x.j)
  return '<div class="dish16"><div><b>'+(x.batch?'✓ ':'')+esc(recipes[x.j][0])+'</b><br><small>'+Math.round(e)+' kcal · '+fmt(b)+' g białka</small></div>'+
  (!x.batch&&!x.pin&&k>=day()?btn('Zamień','swap16('+i+','+t+')','chip'):'')+'</div>'+
  (k>=day()&&!x.batch?dishTools16(i,t,x):'')+
  fold('Przepis i składniki','<p>'+recipes[x.j][1].map(([id,g])=>esc(db.food[idx(id)][0])+' · '+g+' g').join('<br>')+'</p><p>'+esc(recipes[x.j][2])+'</p>')+
  (k===day()&&!x.batch?btn('Zapisz porcję z planu','portion('+x.j+','+t+')','outline'):'')
 }).join('')
 return '<details class="day16" id="day16-'+i+'" '+(k===day()?'open':'')+'><summary>'+esc(title)+' · '+workout16(k)+'<br><small>'+(slots.length?energy+' kcal · '+p+' g białka':'Bez planu posiłków')+'</small></summary>'+gap+body+'</details>'
}
function week16(){
 const dates=dates16(db.week),n=left16(db.week).reduce((a,b)=>a+b,0)
 return card('<small id="calendar16">PLAN TYGODNIA</small><h2>'+dates[0].slice(5).split('-').reverse().join('.')+' – '+dates[6].slice(5).split('-').reverse().join('.')+'</h2>'+
 '<div class="weekSwitch16">'+btn('Ten tydzień','weekAt(0)',db.week===monday(0)?'lit':'')+btn('Następny','weekAt(1)',db.week===monday(1)?'lit':'')+'</div>'+
 schedule17()+'<p>Trening A/B co drugi dzień. Dobieram do trzech dań na dzień według celów i wybranych przepisów. Sumy obejmują tylko plan i mogą odbiegać od celu.</p>'+
 '<small>Przed zatwierdzeniem zobaczysz szacunki. Liczę brakujące gramy, 10 lub 25 min na danie, 4 min na kolejną porcję i sesje według historii lub przerw.</small>'+btn(n?'Ułóż ponownie':'Ułóż tydzień','generate16()','main')+
 '<a href="#shop16">Przejdź do zakupów ↓</a><div class="calendar16">'+dates.map(dayCard16).join('')+'</div>'+
 fold('Treningi w kalendarzu','<p>Plik ICS obejmuje pozostałe dni treningowe zaznaczone w tym tygodniu jako Plan A lub Plan B. Wydarzenia są całodniowe. Zmiany w aplikacji nie aktualizują wcześniej zaimportowanego pliku.</p>'+btn('Pobierz treningi ICS','export16(3)'))+
 (n?btn('Kopiuj plan i zakupy','copyWeek16()','outline')+'<p role=status id=weekMsg16></p><textarea id=export16 hidden readonly rows=8 aria-label="Plan i zakupy"></textarea>':'')+
 (n?'<p>Pozostałe porcje · '+n+'. Składniki są już na liście zakupów.</p>'+btn('Wyczyść propozycje','clear16()','outline'):''))
}
function today16(){
 const next=slots16(day()).find(x=>!x.batch)
 return next?'<div class="today16"><small>W PLANIE NA DZIŚ</small><h2>'+esc(recipes[next.j][0])+'</h2>'+btn('Zobacz w diecie','go(2)','chip')+'</div>':''
}
function performance16(){
 const history=db.log.slice().sort((a,b)=>b.date.localeCompare(a.date))
 const names=[...new Set(history.flatMap(l=>l.sets.map(s=>s[0])))]
 if(!names.length)return card('<h2 id="perf16">Wyniki ćwiczeń</h2><p>Po pierwszym zakończonym treningu zobaczysz tu ciężary i powtórzenia.</p>')
 return card('<small>HISTORIA SIŁOWA</small><h2 id="perf16">Wyniki ćwiczeń</h2><p>Najcięższa seria i suma powtórzeń z ostatnich sześciu sesji. Rekord obejmuje całą historię.</p>'+names.map(n=>{
  const points=history.filter(l=>l.sets.some(s=>s[0]===n)).map(l=>{
   const a=l.sets.filter(s=>s[0]===n),top=a.slice().sort((x,y)=>y[1]-x[1]||y[2]-x[2])[0]
   return {date:l.date,kg:top[1],reps:top[2],sum:a.reduce((v,s)=>v+s[2],0)}
  })
  const record=points.reduce((best,p)=>p.kg>best.kg||p.kg===best.kg&&p.reps>best.reps?p:best)
  const label=p=>p.kg?p.kg+' kg × '+p.reps:p.reps+' powt.'
  const metric=p=>record.kg?p.kg:p.reps
  const rows=points.slice(0,6).map(p=>'<div class="result16"><small>'+esc(p.date)+'</small><b>'+label(p)+'</b><small>Razem '+p.sum+'</small></div><progress max="'+Math.max(1,metric(record))+'" value="'+metric(p)+'"></progress>').join('')
  return fold(esc(n)+' · '+points.length+(points.length===1?' sesja':points.length%10>=2&&points.length%10<=4&&![12,13,14].includes(points.length%100)?' sesje':' sesji'),'<p>Rekord · '+label(record)+' · '+esc(record.date)+'</p>'+rows)
 }).join(''))
}

function resetTimer16(){
 delete d.expected19;delete d.legacy19;delete d.startedAt;delete d.restEnd;delete d.workoutType
 until=0;$('rest').hidden=true
}
function seconds16(){
 const seconds=Math.floor((Date.now()-d.startedAt)/1000)
 return Number.isFinite(seconds)&&seconds>=0&&seconds<86400?seconds:null
}
function elapsed16(){
 const t=seconds16()
 return t===null?'':Math.floor(t/60)+' min '+String(t%60).padStart(2,'0')+' s'
}
function focusGo16(i){
 const plan=session17()
 if(i===-2)i=Math.max(0,plan.findIndex(n=>d.sets.filter(s=>s[0]===n).length<target17()))
 focus16=i>=0&&i<plan.length?i:null
 render()
 document.querySelector?.('#focus16')?.scrollIntoView?.({block:'start'})
}
function focusNext16(){
 const plan=session17()
 for(let offset=1;offset<plan.length;offset++){
  const i=(focus16+offset)%plan.length
  if(d.sets.filter(s=>s[0]===plan[i]).length<target17())return focusGo16(i)
 }
 focusGo16(-1)
}
function focusPanel16(plan){
 const elapsed=d.sets.length&&seconds16()!==null?'<p>Czas od pierwszej serii · <b id="duration16">'+elapsed16()+'</b></p>':''
 if(!plan.length)return elapsed
 if(focus16===null)return '<div id="focus16">'+elapsed+btn('Jedno ćwiczenie na ekranie','focusGo16(-2)','outline')+'</div>'
 return '<div id="focus16">'+elapsed+'<div class="picker16">'+plan.map((n,i)=>'<button aria-label="'+esc(n)+'" class="chip '+(i===focus16?'lit':'')+'" data-action="focusGo16('+i+')">'+(i+1)+(d.sets.filter(s=>s[0]===n).length>=target17()?' ✓':'')+'</button>').join('')+'</div>'+btn('Pokaż cały trening','focusGo16(-1)','chip')+'</div>'
}
function cardio16(f){
 const m=num(f,'minutes')
 if(!Number.isInteger(m)||m<0||m>1440)return alert('Podaj liczbę minut od 0 do 1440.')
 d.cardio=m;go()
}
function activity16(){
 const keys=Array.from({length:28},(_,i)=>new Date(Date.parse(day())-(27-i)*86400000).toISOString().slice(0,10))
 const sessions=db.log.filter(x=>keys.includes(x.date)),days=new Set(sessions.map(l=>l.date))
 const cardio=keys.reduce((s,k)=>s+(db.days[k]?.cardio||0),0)
 const cells=keys.map((k,i)=>{
  const c=db.days[k]?.cardio||0,t=days.has(k)
  const hasWarm=warm19(db.days[k]).length>0;const label=esc(k)+(hasWarm?' · rozgrzewka':'')+(t?' · trening':'')+(c?' · '+c+' min cardio':'')+(!t&&!c&&!hasWarm?' · brak aktywności w dzienniku':'')
  return '<button type=button data-action="inspectDay16('+i+')" class="'+(t&&c?'both':t?'strength':c?'walk':hasWarm?'warmDay19':'')+'" title="'+label+'" aria-label="'+label+'">'+Number(k.slice(-2))+'</button>'
 }).join('')
 const labels=keys.slice(0,7).map(k=>'<small>'+new Date(k+'T12:00:00').toLocaleDateString('pl',{weekday:'short'})+'</small>').join('')
 return card('<small>OSTATNIE 28 DNI</small><h2>Aktywność</h2>'+row('<b>Treningi · '+sessions.length+'</b>','<b>Cardio · '+cardio+' min</b>')+'<div class="grid16">'+labels+cells+'</div><small>Zielony · trening siłowy　 Brązowy · cardio lub spacer　 Dwa kolory · obie aktywności</small><p>Dotknij daty, aby zobaczyć wpisy z tego dnia.</p><div id=dayView16 aria-live=polite></div>'+comparison16())
}

function groups16(meals){
 const batches=new Map(),groups=[]
 meals.forEach((m,i)=>{
  if(m[5]&&batches.has(m[5])){batches.get(m[5]).items.push(m);return}
  const group={i,items:[m],recipe:m[5]?m[7]:null}
  if(m[5])batches.set(m[5],group)
  groups.push(group)
 })
 return groups
}
function foodLabel16(m){
 return esc(m[0].replace(/ \[ml\]$/,''))+' · '+m[1]+(m[0].endsWith(' [ml]')?' ml':' g')
}
function mealLabel16(group){
 const items=group.items
 const total=i=>items.reduce((a,m)=>a+m[1]*m[i]/100,0)
 const label=group.recipe===null?foodLabel16(items[0]):fold(esc(recipes[group.recipe][0]),'<p>'+items.map(foodLabel16).join('<br>')+'</p>')
 return '<div class="foodRow16">'+label+'<small>'+Math.round(total(2))+' kcal · '+fmt(total(3))+' g białka</small></div>'
}
function recent16(){
 const recent=[],seen=new Set()
 for(const k of Object.keys(db.days).filter(k=>k<=day()).sort().reverse()){
  for(const g of groups16(db.days[k].meals).reverse()){
   const id=g.recipe===null?JSON.stringify(g.items[0].slice(0,4)):'r'+g.recipe
   if(!seen.has(id)){recent.push(g);seen.add(id)}
   if(recent.length===8)return recent
  }
 }
 return recent
}
function meals16(){
 const recent=recent16()
 return card('<h2 id="log16">Dzisiaj</h2>'+(groups16(d.meals).map(g=>row(mealLabel16(g),btn('Cofnij','undo('+g.i+')','chip'))).join('<hr>')||'<small>Brak wpisów</small>')+
 (recent.length?fold('Powtórz ostatni posiłek','<small>Produkty dodaję w tej samej ilości, bez zmiany zapasów. Przy przepisach pytam o lodówkę.</small>'+recent.map((g,i)=>row(mealLabel16(g),btn('Powtórz','repeat16('+i+')','chip'))).join('<hr>')):''))
}
function repeat16(i){
 const g=recent16()[i]
 if(!g)return
 if(g.recipe!==null)return portion(g.recipe)
 d.meals.push([...g.items[0].slice(0,4),-1])
 save();render()
}
function prep16(){
 const counts=left16(db.week).map((n,i)=>n+db.qty[i])
 const orders=counts.map((n,j)=>{
  if(!n)return ''
  return '<hr><b>'+esc(recipes[j][0])+' × '+n+'</b><p>'+recipes[j][1].map(([id,g])=>esc(db.food[idx(id)][0])+' · '+fmt(n*g)+' g').join('<br>')+'</p>'
 }).join('')
 return orders?fold('Gotowanie na kilka dni','<p>Łączne ilości przed odjęciem zapasów. Obejmują niezjedzone porcje z planu i porcje dodatkowe.</p>'+orders):''
}

function dishTools16(i,t,x){
 const pin=btn(x.pin?'Przypięte · odepnij':'Przypnij','pin16('+i+','+t+')','chip')
 if(x.pin)return pin
 const options=choices16().filter(j=>j!==x.j).map(j=>{
  const [k,p]=macros16(j)
  return '<option value="'+j+'">'+esc(recipes[j][0])+' · '+Math.round(k)+' kcal · '+fmt(p)+' g białka</option>'
 })
 return pin+(options.length?fold('Wybierz zamiennik',form('pick16(this,'+(i*3+t)+')','<label>Przepis<select name=dish>'+options.join('')+'</select></label>','Zamień i przypnij')):'')
}
function pin16(i,t,j){
 const k=dates16(db.week)[i],x=slots16(k)[t]
 if(!x||x.batch||k<day())return
 if(j!==undefined){
  if(x.pin||!choices16().includes(j))return
  x.j=j;x.pin=true
 }else x.pin=!x.pin
 save();render()
 $('day16-'+i).open=true
}
function pick16(f,pos){pin16(Math.floor(pos/3),pos%3,num(f,'dish'))}
function planText16(){
 const text=['GRIZZLY · '+db.week]
 for(const k of dates16(db.week)){
  const list=slots16(k)
  text.push('',k+' · '+workout16(k).replace(/&amp;/g,'&'))
  for(const x of list)text.push((x.batch?'✓ ':'• ')+recipes[x.j][0])
  if(list.length){const [e,p]=totals16(list);text.push(e+' kcal · '+p+' g białka')}
 }
 text.push('','Zakupy po odjęciu zapasów')
 const list=needs()
 for(const [i,g] of list)text.push('□ '+db.food[i][0]+' · '+Math.ceil(g-db.food[i][3])+' g')
 if(!list.length)text.push('Brak brakujących składników.')
 return text.join('\n')
}
async function copyWeek16(){
 const field=$('export16'),status=$('weekMsg16')
 field.value=planText16()
 try{
  await navigator.clipboard.writeText(field.value)
  status.textContent='Skopiowano plan i zakupy.'
 }catch{
  field.hidden=false;field.focus();field.select()
  status.textContent='Zaznaczyłem tekst. Wybierz Kopiuj.'
 }
}

function daysAgo16(n){return new Date(Date.parse(day())-n*86400000).toISOString().slice(0,10)}
function inspectDay16(i){
 if(!Number.isInteger(i)||i<0||i>27)return
 const k=daysAgo16(27-i)
 document.querySelectorAll('.grid16 button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
 $('dayView16').innerHTML=dayReport16(k)
}
function dayReport16(k){
 const a=db.days[k],logs=db.log.filter(l=>l.date===k)
 const measures=[['steps','Kroki',''],['sleep','Sen',' h'],['weight','Masa',' kg'],['waist','Pas',' cm'],['cardio','Cardio',' min']].filter(([key])=>Number.isFinite(a?.[key])).map(([key,title,unit])=>row('<small>'+title+'</small>','<b>'+a[key]+unit+'</b>')).join('')
 const meals=a?.meals||[]
 const diet=meals.length?'<hr><b>'+Math.round(meals.reduce((s,m)=>s+m[1]*m[2]/100,0))+' kcal · '+fmt(meals.reduce((s,m)=>s+m[1]*m[3]/100,0))+' g białka</b>'+groups16(meals).map(g=>mealLabel16(g)).join(''):''
 const training=logs.map(l=>'<hr><b>Trening '+esc(l.type)+' · serie '+l.sets.length+'</b>'+durationReport19(l)+l.sets.map((s,i)=>'<p>'+esc(s[0])+(i<countLegacy19(l)?' · bez klasyfikacji':' · robocza')+' · '+s[1]+' kg × '+s[2]+' · RIR '+s[3]+'</p>').join('')).join('')
 const ongoing=a?.sets?.length?'<p>Serie w toku · '+a.sets.length+'</p>':''
 const feel=['Dobra','Średnia','Niska'][a?.feel]
 const body=measures+(feel?'<p>Energia · '+feel+'</p>':'')+(a?.pain?'<p>Zaznaczono ból lub niestabilność.</p>':'')+entries19(a)+training+ongoing+diet
 return '<div class="dayReport16"><h2>'+esc(k)+'</h2>'+(body||'<p>Brak zapisów.</p>')+'</div>'
}
function seven16(offset){
 const keys=Array.from({length:7},(_,i)=>daysAgo16(i+offset))
 const days=keys.map(k=>db.days[k]).filter(Boolean)
 const logs=db.log.filter(l=>keys.includes(l.date))
 const mean=values=>values.length?{v:fmt(values.reduce((a,b)=>a+b,0)/values.length),n:values.length}:null
 const avg=k=>mean(days.map(a=>a[k]).filter(Number.isFinite))
 const diet=k=>mean(days.filter(a=>a.meals.length).map(a=>a.meals.reduce((s,m)=>s+m[1]*m[k]/100,0)))
 return [{v:logs.length},{v:logs.reduce((s,l)=>s+l.sets.length,0)},{v:days.reduce((s,a)=>s+(a.cardio||0),0)},avg('steps'),avg('sleep'),avg('weight'),diet(2),diet(3)]
}
function comparison16(){
 const current=seven16(0),last=seven16(7)
 const cell=o=>'<div>'+(o?'<b>'+o.v+'</b>'+(o.n?'<small>'+o.n+' / 7 dni</small>':''):'—')+'</div>'
 return fold('Porównaj ostatnie 7 dni','<p>Okres do dziś i poprzednie siedem dni. Średnie pomijają brakujące pomiary. Częściowy zapis posiłków zaniża wynik.</p><div class="compare16"><b>Wskaźnik</b><div>Teraz</div><div>Wcześniej</div></div>'+
 ['Treningi','Serie','Cardio (min)','Śr. kroki','Śr. sen (h)','Śr. masa (kg)','Śr. kcal','Śr. białko (g)'].map((name,i)=>'<div class="compare16"><b>'+name+'</b>'+cell(current[i])+cell(last[i])+'</div>').join(''))
}

function file16(name,mime,contents){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([contents],{type:mime}))
 a.download=name;document.body.appendChild(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function csv16(rows){
 function cell(v){
  if(v==null)return ''
  if(typeof v==='number')return Number.isFinite(v)?String(v).replace('.',','):''
  let value=String(v).replace(/[\r\n\t]/g,' ')
  if(/^\s*[=+@-]/.test(value))value="'"+value
  return '"'+value.replace(/"/g,'""')+'"'
 }
 return '\uFEFF'+rows.map(row=>row.map(cell).join(';')).join('\r\n')+'\r\n'
}
function sessionRows16(){
 const rows=[['Data','Sesja','Plan','Ćwiczenie','Seria ćwiczenia','Ciężar (kg)','Powtórzenia','RIR','Rodzaj']]
 const logs=db.log.slice().reverse().sort((a,b)=>a.date.localeCompare(b.date))
 logs.forEach((l,i)=>{
  const seen=new Map()
  for(const [j,[name,kg,reps,rir]] of l.sets.entries()){
   seen.set(name,(seen.get(name)||0)+1)
   rows.push([l.date,i+1,l.type,name,seen.get(name),kg,reps,rir,j<countLegacy19(l)?'Bez klasyfikacji':'Robocza'])
  }
 })
 for(const [k,a] of Object.entries(db.days)){
  const seen=new Map()
  for(const [name,kg,reps] of warm19(a)){
   seen.set(name,(seen.get(name)||0)+1)
   rows.push([k,'','',name,seen.get(name),kg,reps,'','Rozgrzewka'])
  }
 }
 return [rows[0],...rows.slice(1).sort((a,b)=>a[0].localeCompare(b[0]))]
}
function dailyRows16(){
 const rows=[['Data','Treningi','Serie','Cardio (min)','Kroki','Sen (h)','Masa (kg)','Pas (cm)','Kcal','Białko (g)']]
 const keys=new Set([...Object.keys(db.days),...db.log.map(l=>l.date)])
 for(const k of [...keys].sort()){
  const a=db.days[k]||{},logs=db.log.filter(l=>l.date===k)
  const total=i=>a.meals?.length?fmt(a.meals.reduce((v,m)=>v+m[1]*m[i]/100,0)):null
  rows.push([k,logs.length,logs.reduce((s,l)=>s+l.sets.length,0),a.cardio,a.steps,a.sleep,a.weight,a.waist,total(2),total(3)])
 }
 return rows
}
function calendarFile16(){
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//GRIZZLY//Training plan//PL','CALSCALE:GREGORIAN']
 const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 for(const k of dates16(db.week)){
  const plan=workout16(k)
  if(!['Plan A','Plan B'].includes(plan))continue
  const date=k.replaceAll('-',''),end=dates16(k)[1].replaceAll('-','')
  lines.push('BEGIN:VEVENT','UID:grizzly-'+date+'@grizzly.local','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+date,'DTEND;VALUE=DATE:'+end,'SUMMARY:GRIZZLY - Trening '+plan.slice(-1),'CLASS:PRIVATE','TRANSP:TRANSPARENT','END:VEVENT')
 }
 if(lines.length===4)return ''
 return [...lines,'END:VCALENDAR',''].join('\r\n')
}
function export16(kind){
 if(kind===3){
  const contents=calendarFile16()
  if(!contents)return alert('W tym tygodniu nie ma już zaplanowanych treningów.')
  return file16('GRIZZLY-plan-'+db.week+'.ics','text/calendar;charset=utf-8',contents)
 }
 const rows=kind===1?sessionRows16():dailyRows16()
 if(rows.length===1)return alert('Brak wpisów do eksportu.')
 file16('GRIZZLY-'+(kind===1?'serie':'dni')+'-'+day()+'.csv','text/csv;charset=utf-8',csv16(rows))
}

function rest16(){return !!d.pain||d.feel===2||d.sleep!=null&&d.sleep<6}
function hero16(plan){
 const status=workout16(day()),next='Trening '+'AB'[db.next]
 const active=d.sets.length>0,finished=status.startsWith('✓')
 const rest=finished||status==='Przerwa'||status==='Zajęte'||d.pain||d.feel===2||d.sleep!=null&&d.sleep<6
 const heading=active?next:finished?'Trening zapisany':rest?'Dzień przerwy':next
 const detail=active?'W toku · '+d.sets.length+' serii':rest?'Następny · '+next:'Ćwiczenia · '+plan.length
 const action=active?'Wróć do treningu':rest?'Zobacz plan':'▶  Rozpocznij'
 return '<div class="wild"><h1>'+heading+'</h1><p>'+detail+'</p>'+btn(action,'go(1)')+'</div>'
}

function session17(){
 const base=db.plan[db.next],custom=d.order17
 return Array.isArray(custom)&&custom.length&&custom.every(x=>base.includes(x)||base.some(y=>group17(y)&&group17(y)===group17(x)))&&new Set(custom).size===custom.length&&d.sets.every(s=>custom.includes(s[0]))?custom:base
}
function target17(){return d.easy17===true?1:2}
function favorite17(n){return Array.isArray(db.fav17)&&db.fav17.includes(n)}
function star17(i){
 const n=session17()[i]
 db.fav17=[...new Set([...db.plan.flat(),...moves17().flat()])].filter(x=>x===n?!favorite17(x):favorite17(x))
 save();render()
}
function adjust17(i){
 const p=session17().slice(),n=p[i]
 if(!n)return
 p.splice(i,1);p.push(n)
 d.order17=p
 focus16=p.findIndex(x=>x!==n&&d.sets.filter(s=>s[0]===x).length<target17())
 if(focus16<0)focus16=null
 save();render();document.querySelector?.('#focus16')?.scrollIntoView?.()
}
function break17(){
 const latest=db.log.map(l=>l.date).filter(k=>k<=day()).sort().at(-1)
 return latest?(Date.parse(day())-Date.parse(latest))/86400000:0
}
function minutes17(plan,easy=false){
 const recent=timeSample19()
 const pace=recent.length?recent.reduce((a,l)=>a+l.seconds/l.sets.length,0)/recent.length/60:1.75+(db.pause||90)/60
 return Math.ceil(5+plan.length*(easy?1:2)*Math.max(2,Math.min(7,pace)))
}
function short17(limit){
 const all=db.plan[db.next],started=[...new Set(d.sets.map(s=>s[0]))]
 const order=[...session17(),...all.filter(x=>!session17().some(y=>y===x||group17(x)&&group17(x)===group17(y)))]
 const ranked=order.filter(x=>!started.includes(x)).sort((a,b)=>Number(favorite17(b))-Number(favorite17(a)))
 const keep=started.slice()
 for(const n of ranked)if(!keep.length||minutes17([...keep,n],d.easy17)<=limit)keep.push(n)
 return keep
}
function mode17(limit){
 if(limit<=0){
  const full=db.plan[db.next].slice()
  for(const [x] of d.sets)if(!full.includes(x)){
   const i=full.findIndex(n=>group17(n)&&group17(n)===group17(x)&&!d.sets.some(s=>s[0]===n))
   if(i>=0)full[i]=x;else full.push(x)
  }
  if(full.some((x,i)=>x!==db.plan[db.next][i]))d.order17=full;else delete d.order17
  d.easy17=limit===-1
 }
 else d.order17=short17(limit)
 focus16=null;save();render()
}
function tools17(plan){
 const left=db.plan[db.next].filter(n=>!plan.includes(n))
 return '<div class="tools17"><small>PLAN B · ok. '+minutes17(plan,d.easy17)+' min łącznie</small><p>W tym 5 min na rozgrzewkę. '+(timeSample19().length?'Szacunek na podstawie sesji: '+timeSample19().length+'.':'Szacunek według ustawionej przerwy.')+'</p>'+
 (break17()>=7&&!d.easy17&&!rest16()?'<p>Wracasz po '+break17()+' dniach. Dziś możesz zrobić po jednej serii bez sugestii ciężaru.</p>'+btn('Włącz spokojny powrót','mode17(-1)','outline'):'')+
 (d.easy17?'<p>Powrót · jedna seria na ćwiczenie. Ciężar wybierasz sam.</p>':'')+
 fold('Mam mniej czasu','<p>Szacuję czas całej sesji. Zostawiam rozpoczęte ćwiczenia i daję pierwszeństwo oznaczonym ★.</p>'+[25,45,60].map(m=>{const p=short17(m);return btn(m+' min · '+p.length+' ćw.','mode17('+m+')','chip')+'<small>'+p.map(esc).join(' · ')+'</small>'}).join(''))+
 (left.length?'<p>Poza sesją · '+left.map(esc).join(', ')+'</p>':'')+
 (d.order17||d.easy17?btn('Przywróć pełny plan','mode17(0)','outline'):'')+'</div>'
}
function options17(n,i){
 return '<div class="row">'+btn(favorite17(n)?'★ Ulubione':'☆ Polub','star17('+i+')','chip')+
 (session17().length>1?btn('Zajęte → na koniec','adjust17('+i+')','chip'):'')+'</div>'
}
function dismiss17(j){
 const arr=Array.isArray(db.pass17)?db.pass17:[]
 db.pass17=arr.filter(x=>x?.date>=daysAgo16(27)&&!(x.date===day()&&x.j===j)).concat({j,date:day()})
 save();render()
}
function memory17(){
 const counts=recipes.map(()=>({eat:0,pass:0}))
 for(const [k,v] of Object.entries(db.days))if(k>=daysAgo16(27)&&k<=day()){
  const seen=new Set()
  for(const m of v.meals)if(m[5]&&!seen.has(m[5])&&Number.isInteger(m[7])&&counts[m[7]]){counts[m[7]].eat++;seen.add(m[5])}
 }
 for(const x of Array.isArray(db.pass17)?db.pass17:[])if(x?.date>=daysAgo16(27)&&x.date<=day()&&Number.isInteger(x.j)&&counts[x.j])counts[x.j].pass++
 return counts
}
function bias17(x){return db.mute17?0:Math.min(3,x.pass)*.15-Math.min(4,x.eat)*.045}
function toggle17(i){
 if(i===1)db.dark17=!db.dark17
 if(i===2)db.mute17=!db.mute17
 if(i===3)db.pass17=[]
 save();render()
}
function prefs17(){
 const x=db.coach17
 return {note:typeof x?.note==='string'?x.note.slice(0,240):'',sync:x?.sync===true,style:['Kumpelsko i konkretnie','Spokojnie','Tylko liczby'].includes(x?.style)?x.style:'Kumpelsko i konkretnie'}
}
function remember17(f){
 db.coach17={note:f.elements.note.value.trim().slice(0,240),sync:f.elements.include.checked,style:f.elements.tone.value}
 save();render()
}
function memoryForm17(){
 const p=prefs17()
 return form('remember17(this)','<label>Styl trenera<select name=tone>'+['Kumpelsko i konkretnie','Spokojnie','Tylko liczby'].map(t=>'<option '+(p.style===t?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>Moje preferencje treningowe<textarea rows=3 maxlength=240 name=note placeholder="Np. wolę maszyny, zwykle mam 45 minut.">'+esc(p.note)+'</textarea></label><label><input type=checkbox name=include '+(p.sync?'checked':'')+'> Dołącz notatkę, styl i ulubione ćwiczenia do analiz AI, także automatycznych. Dane trafią do OpenAI przez Supabase.</label><small>Preferencje zostają w dzienniku i jego kopiach. Nie wpisuj danych wrażliwych. Osobna ocena zamiany zawsze uwzględnia gwiazdki.</small>','Zapisz preferencje')
}
function coachContext17(){
 const p=prefs17()
 if(!p.sync)return {}
 return {preferences:{note:p.note,style:p.style,favorites:[...new Set([...db.plan.flat(),...moves17().flat()])].filter(favorite17)}}
}
function notes17(){
 const rows=memory17().map((x,j)=>x.eat||x.pass?row(esc(recipes[j][0]),x.eat+' / '+x.pass):'').join('')
 const fav=[...new Set([...db.plan.flat(),...moves17().flat()])].filter(favorite17)
 return card(fold('Pamięć trenera · 28 dni',memoryForm17()+'<p>Porcje z dziennika / dni z „Nie dziś”. Pominięcie obniża pozycję dania. Brak wpisu niczego nie zmienia.</p>'+(rows||'Jeszcze nie mam danych o daniach.')+'<p>Priorytet w krótkiej sesji · '+(fav.map(esc).join(', ')||'oznacz ćwiczenia gwiazdką')+'</p>'+btn(db.mute17?'Włącz dopasowanie dań':'Wyłącz dopasowanie dań','toggle17(2)','outline')+btn('Wyczyść pominięcia','toggle17(3)','chip')))
}
function nudge17(){
 const dow=new Date().getDay(),gap=break17()
 const note=dow===6?'Sobota · przed zakupami sprawdź zapasy i koszt przyszłego tygodnia.':dow===0?'Niedziela · sprawdź porcje na kilka dni i zarezerwuj czas na trening.':''
 const msg=d.sets.length?'Masz otwartą sesję. Dokończ ją lub zapisz to, co już zrobione.':rest16()?'':gap>=7?'Minęło '+gap+' dni. Wracamy bez nadrabiania? W Treningu czeka spokojny powrót.':gap>=4&&workout16(day()).startsWith('Plan')?'Od treningu minęły '+gap+' dni. Wybierz dziś choćby wariant 25 min.':''
 const style=prefs17().style
 const line=msg&&!d.sets.length&&style!=='Kumpelsko i konkretnie'?(style==='Tylko liczby'?'Przerwa · '+gap+' dni':'Jeśli masz czas, zajrzyj do planu po '+gap+' dniach przerwy.'):msg
 return (line||note?'<div class="today16">'+[line,note].filter(Boolean).join('<br>')+(note?btn('Zaplanuj kolejny tydzień','next17()','outline'):'')+'</div>':'')
}
function next17(){tab=2;weekAt(1);document.querySelector?.('#calendar16')?.scrollIntoView?.()}

function expiry17(i){const v=db.exp17?.[i];return validDate14(v)?v:''}
function stock17(i,k){return expiry17(i)&&expiry17(i)<k?0:db.food[i][3]}
function fridge17(){
 const items=db.food.map((a,i)=>i).sort((a,b)=>(expiry17(a)||'z').localeCompare(expiry17(b)||'z'))
 return card(fold('Moja lodówka · '+items.length+' produktów','<p>Jeden termin na produkt. Po terminie zapas nie zmniejsza zakupów. Po uzupełnieniu sprawdź nową datę.</p>'+form('expirySave17(this)',items.map(i=>{
 const x=db.food[i],date=expiry17(i)
 return '<label>'+esc(x[0])+(date&&date<day()?' · po terminie':'')+'</label><div class="row">'+field('g','g'+i,x[3])+'<label>Termin<input type=date name="e'+i+'" value="'+date+'"></label></div>'
 }).join(''),'Zapisz lodówkę')))
}
function expirySave17(f){
 const rows=db.food.map((x,i)=>[num(f,'g'+i),f.elements['e'+i].value])
 if(rows.some(([g,k])=>!Number.isFinite(g)||g<0||k&&!validDate14(k)))return alert('Sprawdź ilości i terminy.')
 db.exp17=rows.map(([g,k],i)=>{db.food[i][3]=g;return g?k:''})
 save();render()
}
function use17(left,j,k,missing){
 for(const [id,g] of recipes[j][1]){
  const i=idx(id),used=Math.min(g,stock17(i,k)?left[i]:0)
  left[i]-=used
  if(missing&&used<g)missing[i]=(missing[i]||0)+g-used
 }
}
function needs17(plan=db.calendar){
 const left=db.food.map(x=>x[3]),missing={}
 for(const k of dates16(db.week))if(k>=day())for(const x of plan[k]||[])if(!x.batch)use17(left,x.j,k,missing)
 db.qty.forEach((v,j)=>{for(let n=0;n<v;n++)use17(left,j,db.week>day()?db.week:day(),missing)})
 return Object.entries(missing).map(([i,g])=>[i,db.food[i][3]+g])
}
function bonus17(j,k,left){
 return recipes[j][1].reduce((s,[id,g])=>{
 const i=idx(id),date=expiry17(i)
 return s+(stock17(i,k)?Math.min(1,left[i]/g)*(date&&Date.parse(date)-Date.parse(k)<=172800000?.29:.045):0)
 },0)
}
function busy17(k){return Array.isArray(db.busy17)&&db.busy17.includes(k)}
function schedule17(){
 const dates=dates16(db.week)
 return fold('Kiedy masz czas? · Kalendarz iOS','<p>Zaznacz dni bez czasu na trening. Przesunę sesje, zostawiając dzień przerwy. Zapisane treningi zostaną na miejscu.</p>'+form('block17(this)',dates.map((k,i)=>'<label><input type=checkbox name=b'+i+(busy17(k)?' checked':'')+'> '+['Pon','Wt','Śr','Czw','Pt','Sob','Niedz'][i]+' · '+k+'</label>').join('')+
 '<p>Opcjonalnie wklej daty zajętych dni ze Skrótów iOS. Wybierz wydarzenia kolidujące z treningiem, sformatuj daty początku jako yyyy-MM-dd i połącz nowymi wierszami. Dodam tylko daty z wybranego tygodnia.</p><textarea name=busy rows=2 placeholder="2027-01-05" aria-label="Zajęte dni"></textarea>','Zapisz dostępność'))
}
function block17(f){
 const dates=dates16(db.week),lines=f.elements.busy.value.split(/[\s,;]+/).filter(Boolean)
 if(lines.some(k=>!validDate14(k)||!dates.includes(k)))return alert('Wklej tylko daty z wybranego tygodnia w formacie RRRR-MM-DD.')
 db.busy17=[...(Array.isArray(db.busy17)?db.busy17:[]).filter(k=>validDate14(k)&&k>=day()&&!dates.includes(k)),...dates.filter((k,i)=>f.elements['b'+i].checked||lines.includes(k))]
 save();render()
}
function sim17(plan){
 const missing=needs17(plan)
 let money=0,unknown=0,gym=0,cook=0,sessions=0
 const made=new Set()
 for(const [i,g] of missing){const price=price15(+i);if(price)money+=price*(g-db.food[i][3])/1000;else unknown++}
 const dish=j=>{cook+=made.has(j)?4:([0,3,4,5,6,13].includes(j)?10:25);made.add(j)}
 for(const k of dates16(db.week))if(k>=day()){
  const w=workout16(k)
  if(/^Plan [AB]$/.test(w)){gym+=k===day()?minutes17(session17(),d.easy17):minutes17(db.plan[w.endsWith('B')?1:0]);sessions++}
  for(const x of plan[k]||[])if(!x.batch)dish(x.j)
 }
 db.qty.forEach((v,j)=>{for(let n=0;n<v;n++)dish(j)})
 return 'Zakupy '+(unknown===missing.length&&unknown?'brak wyceny':money.toFixed(2).replace('.',',')+' zł')+(unknown?' (brak cen: '+unknown+')':'')+' · gotowanie ~'+cook+' min · siłownia ~'+gym+' min ('+sessions+' sesji).'
}

function moves17(){
 return [
 ['Wiosłowanie siedząc','Wiosłowanie na maszynie z podparciem'],
 ['Ściąganie neutralne','Ściąganie na maszynie chwytem neutralnym'],
 ['Uginanie nóg','Uginanie nóg siedząc','Uginanie nóg leżąc'],
 ['Prostowanie nóg','Prostowanie nóg jednonóż na maszynie'],
 ['Triceps z liną','Prostowanie ramion na wyciągu z drążkiem'],
 ['Biceps na wyciągu','Uginanie ramion z hantlami'],
 ['Dead bug','Dead bug z dotykaniem piętą podłogi']
 ]
}
function group17(n){return moves17().find(a=>a.includes(n))?.[0]||null}
function candidates17(n){
 return [...new Set([...(moves17().find(a=>a.includes(n))||[]),...db.plan.flat()])].filter(x=>x!==n)
}
function compare17(i,to){
 const plan=session17(),from=plan[i],group=group17(from),other=group17(to)
 let next=Date.parse(day())+172800000,turn=1-db.next
 const future=dates16(day()).slice(1).map(k=>{
  if(busy17(k)||Date.parse(k)<next)return [k,'']
  next=Date.parse(k)+172800000
  const w='Plan '+'AB'[turn];turn=1-turn
  return [k,w]
 }).filter(a=>/^Plan [AB]$/.test(a[1])).map(([k,w])=>[k,db.plan[w.endsWith('A')?0:1]])
 const rest=plan.filter((_,j)=>i!==j),week=future.flatMap(x=>x[1])
 const matches=(names,g)=>names.filter(n=>g&&group17(n)===g).length
 const n=matches([...rest,...week],group),m=matches([...rest,...week],other)
 const block=!!(d.pain||db.log[0]?.pain||d.sets.some(s=>s[0]===from)||plan.includes(to))
 const preferred=favorite17(to)
 const decision=block?'Wstrzymaj zamianę. Sprawdź zgłoszenia bólu, rozpoczęte serie i duplikaty.':
 !group||!other?'Nie znam wzorca ruchu. Lepiej zmienić kolejność lub zapytać trenera.':
 group!==other?(n===0?'Stracisz jedyne wystąpienie tego ruchu.':'To inny ruch. Przesuń ćwiczenie na koniec.'):
 matches(rest,other)?'Ten ruch już jest w sesji. Sprawdź, czy potrzebujesz powtórki.':
 'Podobny ruch. Liczba wystąpień w planie się nie zmieni.'
 const detail=group&&other?' Dziś i kolejne 6 dni · '+group+' '+(n+1)+' → '+(n+Number(group===other))+(other!==group?' · '+other+' '+m+' → '+(m+1):'')+'.':''
 return {from,to,plan,future,ok:!block&&!!group&&group===other,info:decision+detail+(preferred?' ★ Lubisz ten zamiennik.':'')+(favorite17(from)?' Oryginał jest w ulubionych.':'')}
}
function swapPanel17(i,n){
 const options=candidates17(n)
 if(d.sets.some(s=>s[0]===n))return ''
 return fold('Oceń zamianę',form('review17(this,'+i+')','<select aria-label="Zamiennik" name=choice>'+options.map((t,j)=>'<option value="'+j+'">'+esc(t)+'</option>').join('')+'</select><label>Lub wpisz inny zamiennik<input name=custom maxlength=80 placeholder="Opcjonalnie"></label>','Porównaj z tygodniem')+'<div id="review17-'+i+'" aria-live=polite></div>')
}
function review17(f,i){
 const custom=f.elements.custom.value.trim(),j=custom?-1:num(f,'choice'),to=custom||candidates17(session17()[i])[j]
 if(!to||to===session17()[i])return alert('Wybierz inne ćwiczenie.')
 const r=compare17(i,to)
 $('review17-'+i).dataset.choice=to
 $('review17-'+i).innerHTML='<p>'+esc(r.from)+' → '+esc(to)+'</p><p>'+esc(r.info)+'</p><p class="goal9">'+esc(impact18(r).shown)+'</p><small>Zakładam dzisiejszy trening. Liczę ćwiczenia, bez przeliczania kg między maszynami.</small>'+
 (r.ok?reason19(i)+btn('Zamień tylko dziś','replace17('+i+','+j+')','outline'):'')+
 (session?'<p>Płatne API · wyślę do OpenAI przez Supabase obie opcje, ulubione ćwiczenia, bieżącą sesję, liczbę serii według partii z ostatnich 7 dni, prognozę na 7 dni oraz informację o bólu.</p>'+btn('Poproś AI o ocenę','ai17('+i+','+j+')','chip')+'<p id="answer17-'+i+'"></p>':'<small>Po zalogowaniu możesz też poprosić AI o ocenę.</small>')
}
function replace17(i,j){
 const p=session17().slice(),to=j===-1?$('review17-'+i).dataset.choice:candidates17(p[i])[j]
 if(!to||!compare17(i,to).ok)return
 logSwap19(i,p[i],to);p[i]=to;d.order17=p;save();render()
}
function context17(i,j){
 const to=j===-1?$('review17-'+i).dataset.choice:candidates17(session17()[i])[j],r=compare17(i,to)
 return {...coachContext17(),question:'Oceń, czy warto dziś zamienić ćwiczenie przy zajętym sprzęcie, czy tylko zmienić kolejność. Porównaj cały trening i tydzień, wzorce ruchu, powtórzenia i priorytety. Preferencja nie zastępuje dopasowania. Wyjaśnij kompromis zgodnie z preferencjami użytkownika, domyślnie po koleżeńsku. Nie zmieniaj planu.',volume:impact18(r).data,scenario:'session today, next 6 days projected',active:!!d.sets.length,setsPerExerciseToday:target17(),setsPerExerciseFuture:2,from:r.from,to,today:r.plan,sets:d.sets,nextSixDays:r.future,favorites:db.plan.flat().concat(r.plan,to).filter(favorite17),pain:!!(d.pain||db.log[0]?.pain)}
}
async function ai17(i,j){
 const el=$('answer17-'+i),data=context17(i,j)
 if(!session||!el||el.dataset.pending)return
 if(new Blob([JSON.stringify(data)]).size>5900){el.textContent='Plan jest za długi dla API. Powyżej jest porównanie lokalne.';return}
 el.dataset.pending='1';el.textContent='Porównuję…'
 try{const r=await api7('functions/v1/grizzly-coach',data);el.textContent=r.answer}
 catch(e){el.textContent=e.message}
 finally{delete el.dataset.pending}
}

// One primary tag per exercise keeps the totals additive. Assisting groups have their own columns.
function muscles18(){
 return ['Klatka','Plecy','Barki','Biceps','Triceps','Przód uda','Tył uda','Pośladki','Łydki','Brzuch','Przedramiona','Inne']
}
function nameKey18(name){
 return typeof name==='string'?name.normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('pl'):''
}
function tagMap18(){
 const groups=muscles18(),lookup=new Map()
 const defaults=[
  ['Wiosłowanie siedząc','Plecy','Biceps','Barki'],
  ['Ściąganie neutralne','Plecy','Biceps'],
  ['Uginanie nóg','Tył uda'],
  ['Prostowanie nóg','Przód uda'],
  ['Triceps z liną','Triceps'],
  ['Biceps na wyciągu','Biceps'],
  ['Dead bug','Brzuch'],
  ['Wyciskanie sztangi leżąc','Klatka','Triceps','Barki'],
  ['Wyciskanie hantli leżąc','Klatka','Triceps','Barki'],
  ['Pompki','Klatka','Triceps','Barki'],
  ['Rozpiętki','Klatka'],
  ['Wyciskanie nad głowę','Barki','Triceps'],
  ['Unoszenie hantli bokiem','Barki'],
  ['Podciąganie','Plecy','Biceps'],
  ['Przysiad','Przód uda','Pośladki'],
  ['Przysiad ze sztangą','Przód uda','Pośladki'],
  ['Wykroki','Przód uda','Pośladki'],
  ['Hip thrust','Pośladki','Tył uda'],
  ['Wspięcia na palce','Łydki'],
  ['Plank','Brzuch']
 ]
 const variants=moves17()
 for(const [name,primary,...secondary] of defaults){
  for(const alias of variants.find(names=>names[0]===name)||[name]){
   lookup.set(nameKey18(alias),{primary,secondary})
  }
 }
 // Only exact, normalized names. A manually tagged variant does not retag the entire family.
 for(const tag of Array.isArray(db.tags18)?db.tags18:[]){
  const key=nameKey18(tag?.name)
  if(!key||!groups.includes(tag.primary))continue
  const secondary=Array.isArray(tag.secondary)?groups.filter(m=>m!==tag.primary&&tag.secondary.includes(m)):[]
  lookup.set(key,{primary:tag.primary,secondary})
 }
 return lookup
}
function tag18(name){return tagMap18().get(nameKey18(name))||null}
function volume18(assumeTodayPlan=null){
 const today=day(),start=daysAgo16(6),prior=daysAgo16(13)
 const tags=tagMap18(),names=new Map(),unmapped=new Map(),days=[]
 const totals={now:0,prev:0,planned:0,unknownNow:0,unknownPrev:0,unknownPlanned:0}
 const rows=new Map(muscles18().map(muscle=>[muscle,{
  muscle,now:0,prev:0,planned:0,secondaryNow:0,secondaryPrev:0,secondaryPlanned:0
 }]))
 for(const name of db.plan.flat())if(nameKey18(name))names.set(nameKey18(name),name)
 function add18(name,period,count){
  if(count<=0)return
  const key=nameKey18(name),tag=tags.get(key)
  const label=period[0].toUpperCase()+period.slice(1)
  totals[period]+=count
  if(key&&!names.has(key))names.set(key,name)
  if(!tag){
   totals['unknown'+label]+=count
   if(key)unmapped.set(key,names.get(key))
   return
  }
  rows.get(tag.primary)[period]+=count
  for(const muscle of tag.secondary)rows.get(muscle)['secondary'+label]+=count
 }
 const completed=new Map()
 function count18(date,sets,active=false){
  if(date<prior||date>today||!validDate14(date)||!Array.isArray(sets))return
  for(const set of sets){
   if(!Array.isArray(set)||typeof set[0]!=='string'||!Number.isFinite(set[2])||set[2]<=0)continue
   add18(set[0],date>=start?'now':'prev',1)
   if(active)completed.set(set[0],(completed.get(set[0])||0)+1)
  }
 }
 for(const log of db.log)count18(log.date,log.sets)
 // Finishing a workout moves its sets from db.days to db.log. Include unfinished sessions too.
 for(const date of [...dates16(prior),...dates16(start)])count18(date,db.days[date]?.sets,date===today)
 const scenario=Array.isArray(assumeTodayPlan)
 let turn=db.next,next=Date.parse(today)
 for(const date of dates16(today)){
  const current=date===today,active=current&&d.sets.length>0
  let type
  if(scenario){
   if(!current&&(Date.parse(date)<next||busy17(date)))continue
   type='AB'[turn]
   turn=1-turn
   next=Date.parse(date)+172800000
  }else{
   const label=active?'Plan '+'AB'[db.next]:workout16(date)
   if(!/^Plan [AB]$/.test(label))continue
   type=label.slice(-1)
  }
  const plan=current?(scenario?assumeTodayPlan:session17()):db.plan[type==='A'?0:1]
  const target=current?target17():2
  let sets=0
  for(const name of plan){
   const count=Math.max(0,target-(current?completed.get(name)||0:0))
   add18(name,'planned',count)
   sets+=count
  }
  if(!sets)continue
  const full=minutes17(plan,target===1)
  const minutes=active?Math.ceil((full-5)*sets/(target*plan.length)):full
  days.push({date,type,sets,minutes})
 }
 return {
  rows:[...rows.values()].filter(r=>r.now||r.prev||r.planned||r.secondaryNow||r.secondaryPrev||r.secondaryPlanned),
  exercises:[...names.values()],unknown:[...unmapped.values()],days,totals
 }
}


// Seven-day training review
function impact18(r){
 const before=volume18(r.plan),after=volume18(r.plan.map(n=>n===r.from?r.to:n))
 const groups=[...new Set([tag18(r.from)?.primary,tag18(r.to)?.primary].filter(Boolean))]
 const counts=(report,m)=>report.rows.find(x=>x.muscle===m)?.planned||0
 const lines=groups.map(m=>m+' · '+counts(before,m)+' → '+counts(after,m)).join(' / ')
 const known=tag18(r.from)&&tag18(r.to)
 return {shown:known?'Serie główne w najbliższych 7 dniach · '+lines:'Brak przypisanej partii. Pełne porównanie serii jest niedostępne.',
  data:{completedLast7:before.rows.map(x=>[x.muscle,x.now]),remainingBeforeAfter:known?groups.map(m=>[m,counts(before,m),counts(after,m)]):null,unclassifiedLast7:before.totals.unknownNow}}
}
function muscleForm18(name,i){
 const tag=tag18(name)
 const opts=muscles18().map(m=>'<option '+(tag?.primary===m?'selected':'')+'>'+esc(m)+'</option>').join('')
 const secondary=muscles18().map((m,j)=>'<label><input type=checkbox name=aux'+j+(tag?.secondary.includes(m)?' checked':'')+'> '+esc(m)+'</label>').join('')
 return fold(esc(name)+' · '+esc(tag?.primary||'Przypisz'),form('classify18(this,'+i+')',
 '<label>Główna partia<select required name=primary><option value="">Wybierz partię</option>'+opts+'</select></label>'+
 fold('Partie pomocnicze',secondary),'Zapisz przypisanie')+btn('Przywróć domyślne','clearTag18('+i+')','chip'))
}
function classify18(f,i){
 const name=volume18().exercises[i],primary=f.elements.primary.value
 if(!name||!muscles18().includes(primary))return
 const secondary=muscles18().filter((m,j)=>m!==primary&&f.elements['aux'+j].checked)
 updateTag18(name,{name,primary,secondary})
}
function clearTag18(i){updateTag18(volume18().exercises[i])}
function updateTag18(name,tag){
 if(!name)return
 db.tags18=(Array.isArray(db.tags18)?db.tags18:[]).filter(x=>nameKey18(x?.name)!==nameKey18(name))
 if(tag)db.tags18.push(tag)
 save();render()
 document.querySelector?.('#loads18')?.scrollIntoView?.()
}
function loads18(){
 const {rows,totals:t,days,exercises,unknown}=volume18()
 const scale=Math.max(1,...rows.flatMap(r=>[r.prev,r.now,r.planned]))
 const metric=(label,n)=>'<div><b>'+n+'</b><small>'+label+'</small></div>'
 const table=rows.map(r=>{
  const bar=(n,c)=>'<i class="'+c+'" style="width:'+100*n/scale+'%"></i>'
  return '<div class="line18"><b>'+esc(r.muscle)+'</b><span>'+r.prev+'</span><strong>'+r.now+'</strong><span>'+r.planned+'</span></div><div class="bars18" aria-hidden=true>'+bar(r.prev,'old18')+bar(r.now,'now18')+bar(r.planned,'next18')+'</div>'
 }).join('')
 const aux=rows.filter(r=>r.secondaryNow||r.secondaryPrev||r.secondaryPlanned).map(r=>row(esc(r.muscle),r.secondaryPrev+' / '+r.secondaryNow+' / '+r.secondaryPlanned)).join('')
 return card('<div id="loads18"><small>OSTATNIE 7 DNI I PLAN</small><h2>Serie według partii</h2>'+
 '<div class="summary18">'+metric('Poprzednie 7 dni',t.prev)+metric('Ostatnie 7 dni',t.now)+metric('Do zrobienia',t.planned)+'</div>'+
 '<p>Liczę serie robocze i starsze wpisy bez klasyfikacji. Rozgrzewki są w dzienniku dnia. Plan obejmuje resztę dzisiejszego treningu i kolejne 6 dni.</p>'+
 (table?'<div class="line18"><small>Główna partia</small><small>Było</small><small>Teraz</small><small>Plan</small></div>'+table:'<p>Tu zobaczysz zestawienie po przypisaniu ćwiczeń do partii.</p>')+
 (unknown.length?'<p class="goal9">Bez przypisania · '+unknown.map(esc).join(', ')+'. Serie są w sumie ogólnej.</p>':'')+
 (aux?fold('Serie pomocnicze','<p>Poprzednie / ostatnie / plan. Nie dodaję ich ponownie do łącznej liczby serii.</p>'+aux):'')+
 fold('Plan na 7 dni',days.map(x=>row(esc(x.date)+' · '+esc(x.type),x.sets+' serii · ~'+x.minutes+' min')).join('')||'Brak pozostałych sesji w tym okresie.')+
 fold('Przypisz partie do ćwiczeń','<p>Zmiana dotyczy całej historii tej nazwy. Przypisanie partii nie oznacza, że dwa ćwiczenia są wymienne.</p>'+exercises.map(muscleForm18).join(''))+'</div>')
}

// Warm-ups stay in the day journal, separate from the sets used for progression.
function warm19(a){return Array.isArray(a?.warm19)?a.warm19:[]}
function reasons19(){return ['Zajęty sprzęt','Mało czasu','Wolę ten wariant','Brak sprzętu']}
function validDay19(a){
 const name=x=>typeof x==='string'&&!!x.trim()&&x.length<=80
 return (a.warm19==null||Array.isArray(a.warm19)&&a.warm19.every(s=>Array.isArray(s)&&s.length===3&&name(s[0])&&Number.isFinite(s[1])&&s[1]>=0&&Number.isSafeInteger(s[2])&&s[2]>0))&&
 (a.swaps19==null||Array.isArray(a.swaps19)&&a.swaps19.every(x=>name(x?.from)&&name(x?.to)&&reasons19().includes(x.reason)))&&
 (a.legacy19==null||Number.isSafeInteger(a.legacy19)&&a.legacy19>=0&&a.legacy19<=a.sets.length)&&
 (a.expected19==null||Number.isFinite(a.expected19)&&a.expected19>=0)
}
function entry19(i,n){
 const warm='<label class="warm19"><input type=checkbox name=warm> Seria rozgrzewkowa</label>'
 return form('setEntry(this,'+i+')',warm+row(field('kg','kg',n==='Dead bug'?0:undefined),field('Powt.','reps','',1)+field('RIR','rir','',1)),'＋ Zapisz serię')
}
function setMode19(f){
 const warm=f.elements.warm.checked,rir=f.elements.rir
 rir.required=!warm;rir.disabled=warm
 f.querySelector('button').textContent=warm?'＋ Zapisz rozgrzewkę':'＋ Zapisz serię'
}
function removeWarm19(i){
 if(!warm19(d)[i])return
 d.warm19.splice(i,1);save();render()
}
function entries19(a,editable=false){
 const rows=warm19(a).map(([name,kg,reps],i)=>row('<small>'+esc(name)+' · '+kg+' kg × '+reps+'</small>',editable?btn('Cofnij rozgrzewkę','removeWarm19('+i+')','chip'):'')).join('')
 const changes=(a?.swaps19||[]).map(x=>'<p>'+esc(x.from)+' → '+esc(x.to)+' · '+esc(x.reason)+'</p>').join('')
 return (rows?'<h3>Rozgrzewka · '+warm19(a).length+'</h3>'+rows:'')+(changes?'<h3>Powody zamian</h3>'+changes:'')
}
function reason19(i){
 return '<label>Powód zamiany (opcjonalnie)<select id="why19-'+i+'"><option value="">Bez zapisu powodu</option>'+reasons19().map(t=>'<option>'+t+'</option>').join('')+'</select></label>'
}
function logSwap19(i,from,to){
 const reason=$('why19-'+i)?.value
 if(!reasons19().includes(reason))return
 if(!Array.isArray(d.swaps19))d.swaps19=[]
 d.swaps19.push({from,to,reason})
}
function countLegacy19(a){return a.legacy19??a.sets.length}
function timeSample19(){
 return db.log.filter(l=>l.seconds>=300&&l.seconds<=10800&&l.sets.length).slice(0,6)
}
function durationReport19(l){
 if(!l||!Number.isFinite(l.expected19)||!Number.isFinite(l.seconds))return ''
 const actual=Math.round(l.seconds/60),delta=actual-l.expected19
 return '<p>Od pierwszej serii roboczej · plan '+l.expected19+' min, wykonanie '+actual+' min ('+(delta>0?'+':'')+delta+' min).</p>'
}
function check19(){
 const gap=break17()
 const days=Array.from({length:7},(_,i)=>db.days[daysAgo16(i)]).filter(Boolean)
 const sleep=days.map(x=>x.sleep).filter(Number.isFinite)
 const avg=sleep.length?fmt(sleep.reduce((a,b)=>a+b,0)/sleep.length)+' h · '+sleep.length+'/7 dni':'brak wpisów'
 const today=Number.isFinite(d.sleep)?d.sleep+' h':'brak wpisu'
 const energy=['dobra','średnia','niska'][d.feel]||'brak wpisu'
 return fold('Przed treningiem · '+(db.log.length?(gap?gap+' dni od sesji':'sesja już dziś'):'pierwsza sesja'),
 row('Sen dziś',today)+row('Średni sen',avg)+row('Energia',energy)+row('Ból lub niestabilność',d.pain===true?'zgłoszono':d.pain===false?'nie zgłoszono':'brak wpisu')+
 '<p>Wpisy uzupełnisz na ekranie Dziś. Brak danych pomijam w średniej.</p>'+btn('Przejdź do Dziś','go(0)','outline'))
}
function working19(f,i){
 const n=session17()[i],kg=num(f,'kg'),reps=num(f,'reps')
 if(!n||String(f.elements.kg.value).trim()===''||!Number.isFinite(kg)||kg<0||!Number.isSafeInteger(reps)||reps<1)return alert('Sprawdź ciężar i powtórzenia.')
 if(f.elements.warm?.checked){
  if(!Array.isArray(d.warm19))d.warm19=[]
  d.warm19.push([n,kg,reps])
 }else{
  const rir=num(f,'rir')
  if(String(f.elements.rir.value).trim()===''||!Number.isSafeInteger(rir)||rir<0||rir>10)return alert('Sprawdź RIR (0–10).')
  if(!d.sets.length){
   d.startedAt=Date.now()
   d.expected19=minutes17(session17(),d.easy17)-5
  }
  d.legacy19=countLegacy19(d)
  d.workoutType="AB"[db.next]
  d.sets.push([n,kg,reps,rir])
  d.restEnd=until=Date.now()+(db.pause||90)*1000
 }
 save();render()
}
function removeWork19(i){
 if(!d.sets[i])return
 const legacy=countLegacy19(d)
 d.legacy19=legacy-Number(i<legacy)
 d.sets.splice(i,1)
 if(!d.sets.length)resetTimer16()
 save();render()
}

function warn18(){
 $('warning').textContent='Nie zapisano zmian. Zachowaj kopię przed zamknięciem strony.'
 $('warning').insertAdjacentHTML?.('beforeend',btn('Ponów zapis','retry18()','chip')+btn('Pobierz JSON','backup()','chip'))
}
function retry18(){
 if(localStorage.getItem(key)!==baseline)return alert('Dziennik zmienił się w innej karcie. Pobierz JSON przed odświeżeniem.')
 save()
 if(!dirty18)render()
}

function validTags18(tags){
 if(tags==null)return true
 return Array.isArray(tags)&&tags.every(x=>nameKey18(x?.name)&&muscles18().includes(x.primary)&&Array.isArray(x.secondary)&&x.secondary.every(m=>muscles18().includes(m)&&m!==x.primary))
}
