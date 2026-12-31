window.addEventListener('error',()=>{document.getElementById('warning').textContent='Problem z działaniem aplikacji. Odśwież stronę w Safari. Nie usuwaj danych.'})

const $=id=>document.getElementById(id),day=()=>{let t=new Date();return [t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-')},guestKey='grizzly-v1',esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let focus16=null,tab=0,until=0,db={days:{},plan:[['Wiosłowanie siedząc','Uginanie nóg','Triceps z liną','Dead bug'],['Ściąganie neutralne','Prostowanie nóg','Biceps na wyciągu','Dead bug']],next:0,log:[],food:[['Twaróg chudy',99,20,0],['Majonez',680,1,0],['Cebula',40,1,0],['Ryż suchy',350,7,0],['Pierś kurczaka surowa',110,23,0],['Skyr naturalny',64,12,0],['Makaron suchy',355,12,0],['Oliwa',900,0,0]],goals:[2600,190,6000]}
let key=guestKey,profileEpoch=0
const initialDiary=JSON.stringify(db)
const drafts20=new Map()
let draftScope20='',toast20
let dirty18=false,baseline=null,activeDay=day(),locked=false
try{baseline=localStorage.getItem(key);db=JSON.parse(baseline)||db}catch{locked=true;$('warning').textContent='Brak dostępu do pamięci. Eksportuj wpisy.'}
let d
function fresh(){
 if(locked)return false
 if(localStorage.getItem(key)!==baseline){if(dirty18){warn18();return false}location.reload();return false}
 if(day()!==activeDay){activeDay=day();focus16=null;prepare();render();$('warning').textContent='Nowy dzień. Sprawdź datę i ponów wpis.';return false}
 return true
}
function save(){try{if(!fresh())return;if(db.week&&db.weeks)db.weeks[db.week]=db.qty.slice();let raw=JSON.stringify(db);let previous=baseline;localStorage.setItem(key,raw);baseline=raw;dirty18=false;$('warning').textContent='';if(previous!==raw){checkpoint24(previous);queue24()}}catch{dirty18=true;warn18()}}
function go(n=tab){if(n!==1)focus16=null;if(arguments.length===0)save();tab=n;render();scrollTo(0,0)}
const btn=(t,fn,c='')=>'<button class="'+c+'" data-action="'+fn+'">'+t+'</button>',field=(t,k,v='',step='any',required=true)=>'<label>'+t+'<input type=number inputmode="'+(step===1?'numeric':'decimal')+'" min=0 step="'+step+'" name="'+k+'" value="'+esc(v??'')+'"'+(required?' required':'')+'></label>',form=(fn,html,t)=>'<form data-send="'+fn+'">'+html+'<button class=main>'+t+'</button></form>',row=(a,b)=>'<div class=row>'+a+b+'</div>',card=x=>'<section>'+x+'</section>',fold=(t,x)=>'<details><summary>'+t+'</summary>'+x+'</details>',txt=(t,k)=>'<input maxlength=60 required pattern=".*\\S.*" name="'+k+'" placeholder="'+t+'">',num=(f,k)=>Number(f.elements[k].value),sum=i=>Math.round(d.meals.reduce((a,m)=>a+m[i]*m[1]/100,0)),fmt=x=>Math.round(x*10)/10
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
  close23();db=data;key=target;baseline=raw;session=next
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
function render(){top23();paintNight27()
 $('profile11').textContent=session?'Konto · '+(session.user.email||session.user.id):'Wspólny dziennik urządzenia'

d=db.days[day()]||(db.days[day()]={meals:[],sets:[]})
 until=d.sets.length&&Number.isFinite(d.restEnd)&&d.restEnd>Date.now()&&d.restEnd<=Date.now()+300000?d.restEnd:0
$('date').textContent=new Date().toLocaleDateString('pl',{weekday:'short',day:'numeric',month:'short'})
$('nav').innerHTML=['Dziś','Trening','Dieta','Postępy'].map((t,i)=>btn('<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><path d="'+['M3 11L12 3 21 11V21H15V14H9V21H3Z','M2 12H22M5 6V18M8 4V20M16 4V20M19 6V18','M4 3V9Q7 14 10 9V3M7 3V21M19 21V3Q13 7 15 13H19','M4 20V14H7V20ZM11 20V9H14V20ZM18 20V3H21V20Z'][i]+'"/></svg>'+t,'go('+i+')',tab===i?'lit':'')).join('')
$('nav').querySelectorAll?.('button')[1]?.insertAdjacentHTML('afterend','<button class="plus23" aria-label="Szybki wpis" data-action="sheet23(0)">'+icon23('M12 4V20M4 12H20')+'</button>');$('nav').querySelector?.('.lit')?.setAttribute('aria-current','page');$('app').innerHTML=[home,train,diet,stats][tab]();restoreDrafts20();updateQuick23();syncStatus32();clock34()}
function home(){
 const g=db.goals,values=[sum(2),sum(3),d.steps||0],plan=session17()
 const rings=values.map((v,i)=>{
 const unit=[' kcal',' g',''][i],goal=db.goals[i],pct=Math.min(100,v/goal*100)
 return '<div><div class="dial" style="--pct:'+pct+'%"><b>'+v+'</b></div><b>'+['Energia','Białko','Kroki'][i]+'</b><small>z '+goal+unit+'</small></div>'
 }).join('')
 return pending14()+intro23()+(new Date().getDay()===0?'<div class="sunday45">'+btn('Niedziela · pomiary i zakupy','pick23(13)','outline')+'</div>':'')+'<div class="dashboard23"><div class="rings">'+rings+'</div>'+timeline30(plan)+shortcuts20()+weekLink20()+'</div>'+advice21()+nudge17()+setup13()+
 action22()+'<div id="recipe22"></div><div id="dailyFood22">'+guidance20()+'</div>'+'<p class="last">Ostatni trening · '+(db.log.length?esc(db.log[0].date):'brak wpisu')+'</p>'+
card('<h2 id="check20">Jak się czujesz?</h2>'+fold('Wklej dane ze Skrótów iOS','<p>Data, czas snu i kroki z dzisiaj. Przykład formatu</p><label>'+day()+';07:30;6200<input id=health9 autocomplete=off></label>'+btn('Uzupełnij pola','health9()')+'<p role=status id=healthStatus9></p>')+form('checkin(this)',row(field('Sen · godz.','sleep',d.sleep,'any',false),field('Kroki','steps',d.steps,1,false))+preset20('sleep',[6,7,7.5,8],' h')+'<label>Energia<select name=feel>'+['Dobra','Średnia','Niska'].map((t,i)=>'<option '+(d.feel===i?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label><input style="width:auto" type=checkbox name=pain '+(d.pain?'checked':'')+'> Ból lub niestabilność</label>','Zapisz dzień')+'<p>'+advice()+'</p>')+
card(fold('Cardio i spacer'+(d.cardio?' · '+d.cardio+' min':''),form('cardio16(this)',field('Łączny czas dziś · min','minutes',d.cardio??'',1)+preset20('minutes',[10,20,30,45],' min'),'Zapisz aktywność')))+card(fold('Cele dzienne',form('targets(this)',field('kcal','k',g[0])+field('Białko · g','p',g[1])+field('Kroki','s',g[2]),'Zmień cele')))}
function targets(f){let a=['k','p','s'].map(k=>num(f,k));if(a.every(x=>x>0))db.goals=a;else return alert('Wpisz dodatnie cele');go()}
function checkin(f){
 const read=k=>f.elements[k].value===''?null:num(f,k)
 const sleep=read('sleep'),steps=read('steps')
 if(sleep!==null&&(!Number.isFinite(sleep)||sleep<0||sleep>24))return alert('Sprawdź godziny snu')
 if(steps!==null&&(!Number.isSafeInteger(steps)||steps<0))return alert('Sprawdź liczbę kroków')
 Object.assign(d,{sleep,steps,feel:f.feel.selectedIndex,pain:f.pain.checked});drafts20.delete('checkin(this)')
 render();save();flash20('Dzień zapisany')
}
function advice(){
 let last=db.log[0],gap=last?(Date.parse(day())-Date.parse(last.date))/86400000:Infinity
 if(!d.pain&&gap<2&&!d.sets.length)return gap===0?'Trening zapisany na dziś. Odpoczynek lub spacer.':'Wczoraj był trening. Dziś spacer lub odpoczynek.'
 return d.pain?'Przerwij ruch wywołujący objawy. Bez progresji. Skonsultuj niestabilność ze specjalistą.':d.sleep==null?'Wpisz sen ręcznie na ekranie Dziś.':d.feel===2||d.sleep<6?'Rozważ spacer lub odpoczynek.':d.feel===1||d.sleep<7?'Lżejsza sesja bez zwiększania ciężarów.':'Jeśli czujesz się dobrze, kontynuuj rotację co drugi dzień.'}
const guides={'Wiosłowanie siedząc':['CsROhQ1onAg','Stabilny tułów, prowadź łokcie w tył bez szarpania.'],'Ściąganie neutralne':['kVB6SlEyjQM','Prowadź łokcie w dół. Pomiń przy niepewności barku.'],'Triceps z liną':['7OF77JMEXhM','Łokcie przy ciele, prostuj ramiona bez kołysania.'],'Biceps na wyciągu':['NFzTWp2qpiE','Utrzymaj łokcie przy tułowiu.'],'Dead bug':['UIL7VI5_EQg','Poruszaj kończynami powoli w komfortowym zakresie. Zapisuj powtórzenia na stronę.'],'Uginanie nóg':['_2Kd0d-JEUM','Ustaw oś maszyny na wysokości kolana.'],'Prostowanie nóg':['GMFFZnDz6wE','Unikaj gwałtownego prostowania kolan.']}
function train(){let plan=session17();if(!plan[focus16])focus16=null;if(focus16!==null)return gym23(plan,focus16);return pending14()+'<div class="forest"><h1>'+esc(name30(plan))+'</h1><small>Serie · '+d.sets.length+'　 Ćwiczenia · '+plan.length+'</small></div>'+row('<small>Przerwa</small>',[60,90,120].map(v=>btn(v+' s','pauseFor('+v+')',v===(db.pause||90)?'chip lit':'chip')).join(''))+'<p>'+advice()+'</p>'+check19()+tools17(plan)+entries19(d,true)+progress15(plan)+focusPanel16(plan)+fold('Rozgrzewka i technika','<p>5 min rozgrzewki · 2 serie po 5–9 w komfortowym zakresie · 10 min marszu lub roweru. Do oceny barku pomijamy ciężkie wyciskania. RIR oznacza powtórzenia w zapasie.</p>')+plan.map((n,i)=>{if(focus16!==null&&i!==focus16)return '';let g=Object.prototype.hasOwnProperty.call(guides,n)?guides[n]:null;return card(row('<h2>'+esc(n)+'</h2>',g?'<a target=_blank rel=noreferrer href="https://www.youtube.com/watch?v='+g[0]+'">▶ Film</a>':'')+(g?'<small>'+g[1]+'</small>':'')+exercise26(n,i)+options17(n,i)+swapPanel17(i,n)+coachPanel15(n,i)+d.sets.map((s,j)=>s[0]===n?row('<strong>'+s[1]+' kg × '+s[2]+' · RIR '+s[3]+'</strong>','<div class="editRow20">'+btn('Popraw','editSet20('+j+')','chip')+btn('Cofnij','removeSet('+j+')','chip')+'</div>'):'').join('')+entry19(i,n)+(focus16===null?btn('Edytuj plan','change('+i+')','chip'):btn('Następne ćwiczenie','focusNext16()','outline')))}).join('')+
(focus16===null?btn('＋ Dodaj ćwiczenie','change(-1)'):'')+btn('Zakończ trening','finish()','main')}
async function change(i){if(d.order17)return alert('Najpierw przywróć pełny plan.');if(d.sets.length)return alert('Zakończ trening przed zmianą planu.');let p=db.plan[db.next],n=await ask('Nazwa w planie. Puste pole usuwa ćwiczenie z planu. Zapisane serie pozostają.',p[i]||'');if(n===null)return;n=n.trim();if(!fresh()||n===p[i])return
 if(n.length>80||p.some((name,j)=>j!==i&&name.toLowerCase()===n.toLowerCase()))return alert('Użyj unikalnej nazwy do 80 znaków.')
 if(!n&&i>=0&&p.length===1)return alert('Zostaw co najmniej jedno ćwiczenie.')
 if(n)i<0?p.push(n):p[i]=n;else if(i>=0)p.splice(i,1);save();render()}
function setEntry(f,i){return working19(f,i)}
setInterval(()=>{
 clock34()
 const clock=$('duration16')
 if(clock&&d?.sets.length)clock.textContent=elapsed16()
},500)
async function finish(){const epoch22=profileEpoch,before22=baseline;if(!d.sets.length)return alert('Zapisz serię roboczą. Rozgrzewka pozostaje w dzienniku dnia.');if(!await ask(finishText35()))return;const pain=d.pain||await ask('Czy wystąpił ból lub niestabilność?',undefined,'Tak','Nie')
 if(epoch22!==profileEpoch||before22!==baseline||!fresh())return
 db.log.unshift({date:day(),plan35:session17().slice(),target35:target17(),changes22:sessionSwaps22(),type:d.workoutType||'AB'[db.next],sets:d.sets,legacy19:countLegacy19(d),expected19:d.expected19,pain,seconds:seconds16()});clearSession20();delete d.skip30;delete d.active23;delete d.pending22;delete d.order17;delete d.easy17;db.next=1-db.next;d.sets=[];resetTimer16();focus16=null;save();go(3);if(auto7&&session)analyze7(true)}
function diet(){let left=db.goals[0]-sum(2);return '<h1>Dieta</h1><div class="forest"><small>'+(left<0?'Ponad cel':'Pozostało')+'</small><h2>'+Math.abs(left)+' kcal</h2></div>'+row('<b>Białko</b>','<b>'+sum(3)+' / '+db.goals[1]+' g</b>')+'<progress max="'+db.goals[1]+'" value="'+sum(3)+'"></progress>'+macrosPanel27()+water27()+fold('▥　Skanuj produkt',scanner9())+cooking33()+'<div class="short16"><a href="#log16">Wpisy</a><a href="#calendar16">Plan</a><a href="#fridge21">Lodówka</a><a href="#new16">Dodaj</a><a href="#shop16">Zakupy</a></div>'+quickFood20()+meals16()+mealPanel15()+week16()+
card(fold('＋ Własny produkt lub danie',form('addfood(this)',txt('Nazwa','title1')+row(field('kcal / 100 g','k'),field('Białko / 100 g','p'))+field('Zapas · g','g',0)+fields27(),'Zapisz produkt')))+
fridge21()+
shop()}
function eat(f){let i=+f.item.value,a=db.food[i],g=num(f,'grams'),use=f.stock.checked;if(!Number.isFinite(g)||g<=0||use&&stock17(i,day())<g)return alert('Sprawdź porcję i zapas');record21([a[0],g,a[1],a[2],use?i:-1],i);go()}
async function undo(i){
 let m=d.meals[i],group=m[5]
 if(!group&&!fresh())return
 if(group&&(!await ask('Cofnąć cały przepis i przywrócić zapasy?')||!fresh()))return
 if(group){const saved=slots16(day()).find(x=>x.batch===group);if(saved)delete saved.batch}
 d.meals=d.meals.filter(x=>{if(group?x[5]!==group:x!==m)return true;if(x[4]>=0)resize21(x,0);return false})
 if(group&&m[8]){let q=m[6]===db.week?db.qty:db.weeks[m[6]];if(q)q[m[7]]=Math.min(15,q[m[7]]+1)}
 go()
}
function addfood(f){const a=read27(f);if(!a)return;db.food.push([f.title1.value,...['k','p','g'].map(k=>num(f,k))]);if(!Array.isArray(db.labels27))db.labels27=[];db.labels27[db.food.length-1]=a;go()}
async function stock(i){let v=await ask('Nowy łączny zapas w gramach',db.food[i][3]);if(v===null||!fresh())return;let n=Number(v.replace(',','.'));if(Number.isFinite(n)&&n>=0)db.food[i][3]=n;save();render()}
function stats(){return '<h1>Postępy</h1>'+summary35()+'<div class="short16"><a href="#weekly21">Tydzień</a><a href="#perf16">Siła</a><a href="#monthly16">Miesiąc</a><a href="#account16">Konto</a><a href="#files16">Pliki</a></div>'+measure20()+trend44()+review45()+'<div id="weekly21">'+review21()+healthPanel21()+panel25()+'</div>'+notes17()+loads18()+activity16()+performance16()+panel10()+coach7()+card(fold('Ustawienia i diagnostyka', '<p>GRIZZLY 0.45 · '+(navigator.onLine?'Online':'Bez sieci')+'<br>Wpisy lokalne · '+Object.keys(db.days).length+' dni<br>Przerwa · '+(db.pause||90)+' s</p>'+(window.grizzlyIOS?'':btn('Sprawdź aktualizacje','updateApp()')+'<p><a href="./aktualizacja.html">Otwórz aktualizator</a></p>')+'<p>Cele zmienisz w zakładce Dziś, a czas przerwy w Treningu.</p>'))+trends()+card('<h2>Historia dni</h2>'+Object.entries(db.days).reverse().map(([k,a])=>'<p>'+esc(k)+' · '+(a.weight?a.weight+' kg · ':'')+(a.waist?a.waist+' cm · ':'')+(a.cardio?a.cardio+' min cardio · ':'')+(a.sleep!=null?a.sleep+' h snu · ':'')+(a.steps!=null?a.steps+' kroków · ':'')+groups16(a.meals).length+' wpisów diety</p>').join(''))+card('<h2>Sesje · '+db.log.length+'</h2>'+db.log.map(l=>fold(esc(l.date)+' · '+esc(l.type)+(Number.isFinite(l.seconds)?' · '+Math.floor(l.seconds/60)+' min':''),l.sets.map(s=>'<p>'+esc(s[0])+' · '+s[1]+' kg × '+s[2]+' · RIR '+s[3]+'</p>').join(''))).join(''))+card('<h2 id="files16">Pliki i przenoszenie danych</h2>'+fold('Eksport do Excela','<p>CSV z separatorem średnikowym. Dane są niezaszyfrowane. Pełną kopię do ponownego importu zapiszesz niżej w JSON.</p>'+btn('Pobierz serie CSV','export16(1)')+btn('Pobierz dni CSV','export16(2)'))+fold('Przenoszę dziennik na inny adres','<p>Na starym adresie wybierz właściwy profil i wyeksportuj JSON. Na nowym otwórz ten sam profil i przywróć plik poniżej. Przed potwierdzeniem porównaj liczbę sesji i posiłków. Zapisz kopię obu dzienników, bo import je zastępuje.</p>')+'<h2>Kopia lokalna</h2><p>Usunięcie danych przeglądarki może skasować dziennik. Zapisuj kopię w prywatnym miejscu. Plik jest niezaszyfrowany.</p>'+btn('Eksportuj JSON','backup()')+recoveryPanel14()+historyPanel24()+'<label>Sprawdź kopię bez przywracania<input id="verify38" type=file accept=".json"></label><output style="white-space:pre-line" id="result38" role="status"></output><label>Przywróć własną kopię<input type=file accept=".json" ></label>')}
function measure(f){
 const get=k=>f.elements[k].value===''?null:num(f,k)
 const weight=get('weight'),waist=get('waist')
 if([weight,waist].some(v=>v!==null&&(!Number.isFinite(v)||v<=0)))return alert('Podaj dodatni pomiar lub zostaw puste pole.')
 Object.assign(d,{weight,waist});drafts20.delete('measure(this)');go();flash20('Pomiary zapisane')
}
function backup(){file16('GRIZZLY-'+day()+'.json','application/json',JSON.stringify(db))}
async function restore(f,before=baseline,source='Plik JSON',guard=()=>true,dry=false){const epoch=profileEpoch;try{let raw=await f.files[0].text();if(epoch!==profileEpoch)return;let obj=JSON.parse(raw);let numOk=n=>Number.isFinite(n)&&n>=0,nums=a=>a.every(numOk),sets=a=>a.every(s=>typeof s[0]==='string'&&s.length===4&&nums(s.slice(1)));if(!obj||obj.cart37!=null&&(!Array.isArray(obj.cart37.checked)||!obj.cart37.checked.every(k=>typeof k==='string')||typeof obj.cart37.date!=='string')||obj.times36!=null&&!valid36(obj.times36)||obj.scans33!=null&&(!Array.isArray(obj.scans33)||!obj.scans33.every(validItem33)||new Set(obj.scans33.map(x=>x.code)).size!==obj.scans33.length)||obj.labels27!=null&&(!Array.isArray(obj.labels27)||!obj.labels27.every(a=>a==null||valid27(a)))||obj.targets27!=null&&!valid27(obj.targets27,true)||obj.menu27!=null&&![0,1,2,3].includes(obj.menu27)||obj.notes26!=null&&(!Array.isArray(obj.notes26)||!obj.notes26.every(x=>typeof x?.name==='string'&&typeof x.text==='string'&&x.text.length<=200))||!validMemory22(obj)||!validWindows20(obj.windows20)||!validTags18(obj.tags18)||!validCalendar16(obj.calendar)||!Array.isArray(obj.log)||!Array.isArray(obj.food)||!Array.isArray(obj.plan)||!Array.isArray(obj.goals)||!obj.goals.every(x=>Number.isFinite(x)&&x>0)||!obj.days||Array.isArray(obj.days)||typeof obj.days!=='object'||!Object.keys(obj.days).every(x=>/^\d{4}-\d{2}-\d{2}$/.test(x))||(obj.pause!=null&&![60,90,120].includes(obj.pause))||![0,1].includes(obj.next)||obj.plan.length!==2||!obj.plan.every(p=>Array.isArray(p)&&p.length&&p.every(n=>typeof n==='string'&&n.trim()&&n.length<=80)&&new Set(p.map(n=>n.trim().toLowerCase())).size===p.length)||obj.food.length<8||!obj.food.every(a=>a.length===4&&typeof a[0]==='string'&&nums(a.slice(1)))||obj.goals.length!==3||!nums(obj.goals)||!obj.log.every(l=>validDay19(l)&&validDate14(l.date)&&typeof l.type==='string'&&sets(l.sets))||!Object.keys(obj.days).every(validDate14)||!Object.values(obj.days).every(a=>validDay19(a)&&(a.cardio==null||Number.isInteger(a.cardio)&&a.cardio>=0&&a.cardio<=1440)&&(a.workoutType==null||['A','B'].includes(a.workoutType))&&sets(a.sets)&&a.meals.every(m=>typeof m[0]==='string'&&(m.length!==11||valid27(m[10]))&&(m.length===5||(validMeal21(m)||m.length===11&&m[4]===-1&&m[9]==null)&&!m[5]||((m.length===9||m.length===11&&m[4]===-1&&m[9]==null||validMeal21(m))&&typeof m[5]==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(m[6])&&Number.isInteger(m[7])&&recipes[m[7]]&&typeof m[8]==="boolean"))&&nums(m.slice(1,4))&&Number.isInteger(m[4])&&m[4]>=-1&&m[4]<obj.food.length)&&['sleep','weight','waist','steps','feel'].every(k=>a[k]==null||numOk(a[k]))))throw Error();if(epoch!==profileEpoch||!fresh()||before!==baseline||!guard())return
 if(dry){
  const diff=diff32(db,obj).replaceAll('w chmurze','w pliku').replaceAll('chmura','plik')
  $('result38').textContent='Kopia poprawna · '+summary14(obj)+'\n'+(diff||'Dane są zgodne z dziennikiem.')+'\nDziennik pozostał bez zmian.'
  return true
 }
 if(!await ask('Zastąpić dziennik? Obecnie: '+summary14(db)+'. '+source+': '+summary14(obj)+'. Poprzednią wersję odzyskasz w Postępach.',undefined,'Zastąp','Anuluj'))return
 if(epoch!==profileEpoch||!fresh()||before!==baseline||!guard())return
 if(dirty18)return warn18();if(flush24.running)return alert('Trwa wysyłanie kopii. Ponów po zakończeniu.');localStorage.setItem(key+'-previous',baseline||JSON.stringify(db));if(session&&(state24().on||state24().conflict))writeState24({on:false});localStorage.setItem(key,raw);baseline=raw;drafts20.clear();db=obj;prepare();until=0;focus16=null;go(3);$('mode').textContent='Przywrócono dziennik';scrollTo(0,0);return true}catch{if(dry){if(epoch===profileEpoch&&$('result38'))$('result38').textContent='Nie można odczytać kopii. Sprawdź format JSON. Dziennik pozostał bez zmian.';return}alert('Nie udało się przywrócić kopii. Sprawdź plik i wolne miejsce.')}}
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
return '<hr>'+row('<b>'+n+'</b>','<div style="white-space:nowrap">'+btn('−','qty('+j+',-1)','chip')+' '+db.qty[j]+' '+btn('+','qty('+j+',1)','chip')+'</div>')+fold(total(1)+' kcal · '+total(2)+' g białka / porcję','<p>'+a.map(([x,g])=>esc(x[0])+' · '+g+' g').join('<br>')+'</p><p>'+t+'</p>'+btn('Zjedz jedną porcję','portion('+j+')','main'))}).join(''))+'<hr><h2>Do kupienia</h2>'+budget15(list)+(list.map(([i,g])=>row(esc(db.food[i][0]),btn('＋ '+fmt(pack21(i,g))+' g','buy('+i+','+g+')','chip'))).join('')||'<small>'+(db.qty.some(Boolean)||left16(db.week).some(Boolean)?'Masz wszystkie składniki.':'Ułóż tydzień lub dodaj porcje powyżej.')+'</small>')+(list.length?btn('Kopiuj listę','showList()','main')+'<small id="copyMsg">Możesz też zaznaczyć tekst ręcznie.</small><textarea hidden readonly id="listText" style="width:100%;height:160px;font-size:16px">'+esc('GRIZZLY · '+db.week+'\n'+list.map(([i,g])=>'□ '+db.food[i][0]+' — '+Math.ceil(pack21(i,g))+' g').join('\n'))+'</textarea>':'')+'<p>Dotknij ilości po zakupie, żeby uzupełnić zapas.</p>')}
function qty(j,n){db.qty[j]=Math.min(15,Math.max(0,db.qty[j]+n));save();render()}
function buy(i,g){return purchase21(i,g)}
async function portion(j,position,ratio,repeat){const epoch=profileEpoch,before=baseline;let arr=recipes[j][1];if(repeat)arr=arr.map(([id],i)=>[id,repeat[i][1]]);else if(ratio)arr=arr.map(([id,g])=>[id,g*ratio/100]);let use=ratio?false:await ask('Odjąć składniki z lodówki?',undefined,'Odejmij','Bez odejmowania',true);if(use===null||epoch!==profileEpoch||before!==baseline||!fresh())return
if(use&&arr.some(([i,g])=>stock17(idx(i),day())<g))return alert('Za mało składników. Uzupełnij zapasy.')
let currentWeek=monday(0),queue=db.week===currentWeek?db.qty:db.weeks[currentWeek],slot=position==null?slots16(day()).find(x=>x.j===j&&!x.batch):slots16(day())[position],planned=!slot&&!!queue?.[j],batch=String(Date.now())+'-'+d.meals.length;if(slot&&(slot.j!==j||slot.batch))return;if(slot)slot.batch=batch;for(let [i,g] of arr){let a=db.food[idx(i)];record21([a[0],g,a[1],a[2],use?idx(i):-1,batch,currentWeek,j,planned],idx(i))}
if(planned)queue[j]--;go()}
function trends(){
let days=Object.entries(db.days).sort(([a],[b])=>a.localeCompare(b))
return card('<h2>Ostatnie pomiary</h2>'+[['weight','Masa','kg'],['waist','Pas','cm'],['steps','Kroki',''],['sleep','Sen','h']].map(([k,name,u])=>{
let a=days.map(x=>x[1][k]).filter(Number.isFinite).slice(-14)
if(!a.length)return '<p>'+name+' · brak danych</p>'
let min=Math.min(...a),max=Math.max(...a),delta=fmt(a[a.length-1]-a[0])
return row('<b>'+name+' · '+a[a.length-1]+' '+u+'</b>','<small>'+(a.length>1?'Zmiana '+(delta>0?'+':'')+delta+' '+u:'Pierwszy pomiar')+'</small>')+'<div style="display:flex;align-items:end;gap:4px;height:53px;margin:6px 0 18px">'+a.map(v=>'<span style="flex:1;max-width:23px;border-radius:4px;background:var(--c);height:'+(10+40*(v-min)/(max-min||1))+'px"></span>').join('')+'</div>'}).join('')+'<small>Do 14 wpisów, od najstarszego. Zmiana od pierwszego widocznego pomiaru.</small>')}
const commands={weekly45,groceries45,calendar45,defer42,log41,toggle40,check39,cart37,default36,change34,open33,forget33,copy33,target31,swap31,fridge31,skip30,confirm30,weights30,meal30,recipe30,adjust30,apply28,back28,addWater27,chooseNight27,mode27,apply25,template25,preview25,restore24,compare24,retry24,toggle24,sheet23,look23,close23,pick23,start23,quickSet23,renderFood22,ruleAction22,decide22,openTaste22,recipe22,skip22,snapshot21,reuse21,previewAI21,editMeal20,upcoming20,quick20,editSet20,pickFood20,amountFood20,starFood20,clearTag18,retry18,toggle17,next17,adjust17,star17,mode17,dismiss17,replace17,ai17,export16,inspectDay16,pin16,copyWeek16,repeat16,focusGo16,focusNext16,generate16,swap16,clear16,fill15,other15,recover14,resume14,fromDevice14,draft10,copy10,health9,lookup9,draft8,copy8,login7,logout7,push7,pull7,analyze7,updateApp,weekAt,showList,pauseFor,go,change,finish,undo,stock,backup,buy,qty,portion,removeSet:removeWork19,removeWarm19}
document.addEventListener('input',e=>{inputFood20(e.target);remember20(e.target.form);paint20(e.target.form)})
document.addEventListener('click',e=>{const ctrl=e.target.closest('[data-input20],[data-copy20]');if(ctrl){if(fresh()&&!dirty18)useInput20(ctrl);return}let b=e.target.closest('[data-action]');if(!b)return;if(b.dataset.action==='backup()')return backup();if(dirty18&&b.dataset.action!=='retry18()')return warn18();if(!fresh())return;let [,k,args]=b.dataset.action.match(/^(\w+)\(([-\d,]*)\)$/);commands[k](...(args?args.split(',').map(Number):[]))})
document.addEventListener('submit',e=>{e.preventDefault();if(dirty18)return warn18();if(!fresh())return;let f=e.target;let [,k,i]=f.dataset.send.match(/^(\w+)\(this,?(\d*)\)$/);({save36,saveStart30,preview28,setWater27,editLabel27,targets27,saveNote26,editRule22,health21,saveLots21,remember21,answer21,saveMeal20,correct20,submitFood20,preview20,classify18,remember17,review17,block17,expirySave17,pick16,cardio16,settings15,foodPrefs15,costs15,configure13,saveProduct9,measure,targets,checkin,setEntry,eat,addfood})[k](f,+i)})
document.addEventListener('change',e=>{remember20(e.target.form);if(e.target.name==='warm'&&e.target.form)return setMode19(e.target.form);if(['photo9','gallery9'].includes(e.target.id))photo9(e.target);else if(e.target.id==='file25')file25(e.target);else if(e.target.id==='verify38'){const f=e.target;if(f.files.length)restore(f,baseline,'Plik',()=>f===$('verify38'),true).finally(()=>{f.value=''})}else if(e.target.type==='file')restore(e.target)})
$('rest').onclick=()=>{if(fresh()&&!dirty18)change34(0)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&fresh())clock34()})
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
function status29(text){
 $('mode').textContent=text
 const state=document.querySelector?.('#state29')
 if(state)state.textContent=text
}
async function updateApp(){
 const button=document.querySelector?.('#check29')
 if(button)button.disabled=true
 try{
  status29('Sprawdzam aktualizacje…')
  const reg=await navigator.serviceWorker.getRegistration()
  if(!reg)throw Error('offline unavailable')
  const before=reg.active
  await reg.update()
  const pending=reg.installing||reg.waiting
  if(pending){
   status29('Pobieram aktualizację…')
   await new Promise((ok,fail)=>{
    const timer=setTimeout(()=>finish(fail),45000)
    function finish(done){clearTimeout(timer);pending.removeEventListener('statechange',check);done()}
    function check(){
     if(pending.state==='activated')finish(ok)
     if(pending.state==='redundant')finish(fail)
    }
    pending.addEventListener('statechange',check);check()
   })
  }
  if(pending||before!==reg.active)ready29=true
  status29(ready29?'Nowa wersja · zapisz wpisy i odśwież':'Masz aktualną wersję')
 }catch{status29('Nie udało się sprawdzić wersji. Sprawdź połączenie i spróbuj ponownie.')}
 finally{if(button)button.disabled=false}
}
var ready29=false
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
 return card(durationReport19(l)+'<small>GRIZZLY 0.45 · OSTATNIE 7 DNI</small><h2>'+r.sessions+' sesji · '+r.sets+' serii · '+r.reps+' powt.</h2><p>Średni sen · '+(r.sleep===null?'brak wpisów':r.sleep+' h')+'</p>'+
 (l?fold('Ostatnia sesja · '+esc(l.date),[...new Set(l.sets.map(s=>s[0]))].map(n=>'<p><b>'+esc(n)+'</b><br>'+hint(n)+'</p>').join('')):'<p>Po zakończeniu treningu zobaczysz tu podsumowanie.</p>')+
 "<hr><h2>Zapytaj w ChatGPT</h2><p>Bez opłat API. Raport zawiera wyniki do 3 treningów, bez informacji o bólu i śnie. Wklej go w swoim czacie.</p><label>Twoje pytanie<textarea id=\"ask8\" maxlength=\"800\" rows=\"2\" style=\"width:100%;font:inherit\" placeholder=\"Co poprawić na następnym treningu?\"></textarea></label>"+btn('Przygotuj raport','draft8()','main')+'<div id="preview8" hidden><label>Raport do edycji<textarea id="out8" rows="8" style="width:100%;font:inherit"></textarea></label>'+btn('Kopiuj raport','copy8()','main')+'<p id="note8" role="status"></p></div><hr><h2>Trener AI · płatne API</h2><p>Wysyłasz pytanie, wyniki do 3 sesji, średni sen, energię i informację o bólu do OpenAI przez Supabase. Odpowiedź nie zmienia planu.</p>'+
 (session?'<label><input id="auto7" type="checkbox" style="width:auto" '+(auto7?'checked':'')+'> Analizuj automatycznie po zakończeniu treningu do wylogowania (płatne API)</label><textarea id="question7" maxlength="400" placeholder="Co zmieniło się od poprzedniej sesji?" style="width:100%;font:inherit;padding:12px;border-radius:12px"></textarea>'+btn('Podgląd danych do AI','previewAI21()','outline')+btn('Analizuj przez płatne API','analyze7()','main'):'<small>Wymaga połączenia z kontem i aktywnego API.</small>')+
 '<p id="reply7" style="white-space:pre-wrap" aria-live="polite"></p>')+
 card('<h2 id="account16">'+ (session?'Konto połączone':'Dziennik lokalny')+'</h2><p id="status7" role="status">'+esc(notice)+'</p>'+
 (session?cloudPanel24()+btn('Przenieś kopię z urządzenia','fromDevice14()')+'<p>Kopia lokalna konta pozostaje w przeglądarce bez szyfrowania. Pobierz przed edycją na drugim urządzeniu. Wyślij po zmianach. Każda kopia obejmuje cały dziennik.</p>'+row(btn('↓ Pobierz','pull7()'),btn('↑ Wyślij','push7()'))+btn('Wyloguj','logout7()'):'<p>Każdy, kto korzysta z tej przeglądarki, widzi wpisy urządzenia. Zaloguj się przed dodaniem prywatnych wpisów. Starsze dane pozostają tutaj. Aby je przenieść, wyeksportuj JSON i przywróć go po zalogowaniu na własne konto.</p>'+fold('Zaloguj do GRIZZLY','<label>E-mail<input id="email7" type="email" autocomplete="username"></label><label>Hasło konta GRIZZLY<input id="pass7" type="password" autocomplete="current-password"></label>'+btn('Zaloguj','login7()','main'))))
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
 if(!r.ok)throw Object.assign(Error(({401:'Zaloguj się ponownie.',409:'W chmurze jest już kopia. Pobierz ją lub wyeksportuj lokalną.',429:'Limit analiz osiągnięty.',503:'AI nieaktywne. Sprawdź konfigurację serwera.'})[r.status]||'Błąd '+r.status+' · sprawdź konto i konfigurację.'),{status:r.status})
 return r.status===204?null:r.json()
}
function login7(){return task7(async()=>{
 let ref='tddnxpmbekytzjzmwjax',pub='sb_publishable_r567UqEtkEgA6M0G4DWC6w_yLyvHfzo'
 if(!/^[a-z0-9]{20}$/.test(ref)||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(pub))throw Error('Podaj ID projektu i klucz publiczny.')
 cfg={ref,pub}
 let password=$('pass7').value;$('pass7').value=''
 if(session)return
 const signedIn=await api7('auth/v1/token?grant_type=password',{email:$('email7').value.trim(),password})
 localStorage.setItem(cfgKey,JSON.stringify(cfg));switchProfile(signedIn);if(state24().auth)writeState24({...state24(),auth:false,attempt:0});schedule24();return 'Otwarto osobny dziennik konta. Po odświeżeniu zaloguj się ponownie.'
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
 if(state24().conflict)return 'Konflikt wersji. Porównaj kopie przed wysłaniem.'
 if(!await ask('Wysłać pełny dziennik do swojego projektu Supabase?')||!fresh())return
 let v=Number(localStorage.getItem(versionKey())),payload=JSON.parse(JSON.stringify(db))
 if(!Number.isSafeInteger(v)||v<0){writeState24({...state24(),conflict:true});return 'Nieprawidłowa wersja. Porównaj kopie.'}
 let rows
 try{rows=await api7('rest/v1/grizzly07'+(v?'?owner=eq.'+encodeURIComponent(session.user.id)+'&revision=eq.'+v:''),{owner:session.user.id,revision:v+1,payload},v?'PATCH':'POST',{Prefer:'return=representation'})}catch(e){if(e.status===409)writeState24({...state24(),conflict:true});throw e}
 if(rows.length!==1||rows[0].owner!==session.user.id||rows[0].revision!==v+1){writeState24({...state24(),conflict:true});throw Error('Konflikt wersji. Wyeksportuj lokalną kopię przed pobraniem.')}
 if(Number(localStorage.getItem(versionKey()))!==v)return 'Nowsza wersja jest już dostępna.'
 localStorage.setItem(versionKey(),String(v+1));if(state24().on)writeState24({on:true,time:Date.now(),pending:JSON.stringify(payload)!==JSON.stringify(db)})
 return 'Wysłano kopię nr '+(v+1)+(JSON.stringify(payload)===JSON.stringify(db)?'':'. Późniejsze zmiany są tylko na urządzeniu.')
})}
function pull7(){if(!session)return;return task7(async()=>{
 let before=baseline,rev=localStorage.getItem(versionKey()),rows=await api7('rest/v1/grizzly07?select=owner,revision,payload&owner=eq.'+encodeURIComponent(session.user.id),undefined,'GET')
 if(!rows.length)return 'Chmura jest pusta.'
 if(rows.length!==1||rows[0].owner!==session.user.id||!Number.isSafeInteger(rows[0].revision)||rows[0].revision<1)return 'Nie rozpoznano kopii konta.'
 if(before!==baseline||!fresh()||localStorage.getItem(versionKey())!==rev)return 'Dane zmieniły się podczas pobierania. Ponów.'
 let raw=JSON.stringify(rows[0].payload)
 if(!await restore({files:[{text:()=>raw}]},before,'Chmura nr '+rows[0].revision+(state24().on?' · przywrócenie wyłączy automatyczne kopie':''),()=>localStorage.getItem(versionKey())===rev))return 'Nie zastąpiono danych.'
 localStorage.setItem(versionKey(),String(rows[0].revision));return 'Pobrano wersję '+rows[0].revision
})}
function analyze7(automatic=false){return task7(async()=>{
 let el=$('reply7'),question=automatic?'Porównaj zakończony trening z poprzednimi.':$('question7').value.trim()||'Podsumuj postęp i wskaż co obserwować.'
 el.textContent='Analizuję…'
 try{
 let res=await api7('functions/v1/grizzly-coach',payload21(question))
 el.textContent=res.answer;if(automatic&&tab===3&&$('reply7'))$('reply7').textContent=res.answer;return 'Analiza gotowa.'
 }catch(e){el.textContent=e.message;throw e}
})}

prepare();render()
if(window.grizzlyIOS)status29('iOS · dostęp lokalny')
else if(typeof location!=='undefined'&&location.protocol==='file:')$('mode').textContent='Podgląd lokalny'
else if(window.isSecureContext && 'serviceWorker' in navigator){
 let controlled=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(controlled){ready29=true;status29('Nowa wersja · zapisz wpisy i odśwież')}controlled=true});navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(check39).catch(()=>$('mode').textContent='Tryb online')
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
 return card(scanList33()+'<p>Zrób zdjęcie całego kodu EAN na wprost. Zdjęcie zostaje na urządzeniu.</p><label class="camera9">Zrób zdjęcie kodu<input type="file" id="photo9" accept="image/*" capture="environment"></label><label class="camera9">Wybierz z galerii<input type="file" id="gallery9" accept="image/*"></label><label>Kod z opakowania<input id="ean9" inputmode="numeric" maxlength="13" placeholder="8, 12 lub 13 cyfr"></label>'+btn('Szukaj w Open Food Facts','lookup9()','main')+'<p id="scanMsg" role="status">Zapisane etykiety działają offline. Do bazy wysyłam tylko nowe kody.</p><small>Dane · <a href="https://world.openfoodfacts.org/" target="_blank" rel="noreferrer">Open Food Facts</a> · ODbL</small><div id="product9"></div>')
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
 const saved=library33().find(x=>x.code===code)
 if(saved){msg.textContent='Twoja etykieta · sprawdź porcję i wartości.';productForm33(saved);return}
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000)
 let product={},status=''
 msg.textContent='Szukam produktu…'
 try{
  if(navigator.onLine===false)throw Error()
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
 productForm33({code,unit:local?.[3]||'g',name:String(product.product_name_pl||product.product_name||'').slice(0,60),k:val('energy-kcal_100g'),p:val('proteins_100g'),g:100,macros:['carbohydrates','fat','fiber','sugars','salt'].map(k=>val(k+'_100g'))})
}
function saveProduct9(f){
 const name=f.elements.title9.value.trim(),g=num(f,'g'),k=num(f,'k'),p=num(f,'p')
 if(!name||![g,k,p].every(Number.isFinite)||g<=0||g>10000||p<0||p>100||k<0||k>1000)return alert('Sprawdź nazwę, porcję i wartości na 100 g lub ml.')
 const a=read27(f);if(!a)return
 if(f.elements.remember33?.checked){
  const item={code:f.code33,name,k,p,g,unit:f.elements.unit9.value,macros:a}
  if(!validItem33(item)||$('ean9').value.trim()!==item.code)return alert('Sprawdź kod i etykietę.')
  db.scans33=[item,...library33().filter(x=>x.code!==item.code)]
 }
 d.meals.push(storeMacro27([f.elements.unit9?.value==='ml'?name.slice(0,55)+' [ml]':name,g,k,p,-1],a));go()
}
function health9(){
 let match=$('health9').value.trim().match(/^(\d{4}-\d{2}-\d{2})\s*;\s*(\d{1,2})[:.](\d{2})\s*;\s*(\d{1,6})$/)
 if(!match||match[1]!==day()||+match[3]>=60||+match[2]*60+ +match[3]>1440){
  $('healthStatus9').textContent='Sprawdź dzisiejszą datę, godzinę snu w formacie godziny:minuty oraz liczbę kroków.';return
 }
 const form=document.querySelector('input[name=sleep]').form
 form.elements.sleep.value=Math.round((+match[2]+Number(match[3])/60)*100)/100
 form.elements.steps.value=Number(match[4]);remember20(form);paint20(form)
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
 const planField=(k,i)=>'<label>'+esc(name30(db.plan[i]))+'<textarea name="plan'+k+'" rows="4" style="width:100%;font:inherit;padding:10px;border-radius:12px">'+esc(db.plan[i].join('\n'))+'</textarea></label>'
 const fields='<p>'+(session?'Masz już kopię? Najpierw pobierz ją w Postępach.':'To wspólny dziennik urządzenia. Własne konto znajdziesz w Postępach.')+'</p>'+
 '<p>Wpisz własne cele. Przykładowe wartości możesz zmienić w każdej chwili.</p>'+
 row(field('Energia · kcal','energy',db.goals[0]),field('Białko · g','protein',db.goals[1]))+
 field('Cel kroków','walking',db.goals[2],1)+
 '<p>Jedno ćwiczenie w każdym wierszu. Zestawy zmieniają się po zakończeniu sesji.</p>'+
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
function ordered31(){
 return db.log.every((l,i)=>validDate14(l.date)&&l.date<=day()&&(!i||db.log[i-1].date>=l.date))
}
function coach15(n){
 const history=db.log.filter(l=>l.sets.some(s=>s[0]===n)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3)
 const sets=l=>l?.sets.filter(s=>s[0]===n)||[]
 const last=history[0],a=sets(last),b=sets(history[1])
 const current=d.sets.filter(s=>s[0]===n),i=current.length,prev=current[i-1]
 const stop=reason=>({reason,history})
 if(!ordered31())return stop('Sprawdź kolejność i daty sesji. Wpisz wynik ręcznie.')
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
 remember20(f);paint20(f);f.elements.rir.focus()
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
  const score=taste21(j,history[j])-bonus17(j,day(),left)+Math.abs(energy-kcal/slots)/Math.max(1,kcal/slots)+Math.max(0,protein/slots-p)/Math.max(1,protein/slots)+0.12*missing.length-(planned?0.25:0)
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
 db.pack21=db.food.map((_,i)=>{const x=Number(f.elements['pack'+i]?.value);return Number.isSafeInteger(x)&&x>0?x:null});db.prices=prices;db.budget=cap;save();render();jump20('#shop16')
}
function ingredients15(){return [...new Set(recipes.flatMap(r=>r[1].map(([i])=>idx(i))))]}
function budget15(list){
 const cap=Number.isFinite(db.budget)&&db.budget>0?db.budget:400
 let total=0,unknown=0
 for(const [i,g] of list){
  const price=price15(+i)
  if(price)total+=price*pack21(i,g)/1000
  else unknown++
 }
 const money=n=>n.toFixed(2).replace('.',',')+' zł'
 const info=!list.length?'Brak zakupów do wyceny.':unknown===list.length?'Uzupełnij ceny, żeby wycenić listę.':(unknown?'Znany koszt · ':'Do kupienia · ')+money(total)+(unknown?' · bez cen dla '+unknown+' produktów':'')+(total>cap?' · ponad budżet o '+money(total-cap):unknown?'':' · zostaje '+money(cap-total))
 return '<p>'+info+'</p>'+list.map(([i,g])=>db.pack21?.[i]?'<p>'+esc(db.food[i][0])+' · '+Math.round(pack21(i,g)/db.pack21[i])+' × '+esc(db.pack21[i])+' g · zostanie '+fmt(pack21(i,g)-g+db.food[i][3])+' g</p>':'').join('')+prep16()+fold('Budżet tygodniowy · '+money(cap),'<p>Podaj masę paczki, aby liczyć pełne opakowania. Bez niej liczę brakujące gramy. Puste pole oznacza nieznaną cenę.</p>'+form('costs15(this)',field('Limit · zł','budget',cap,0.01)+ingredients15().map(i=>'<p>'+esc(db.food[i][0])+'</p>'+row(field('zł/kg','cost'+i,price15(i),0.01,false),field('Paczka · g','pack'+i,db.pack21?.[i],1,false))).join(''),'Zapisz ceny'))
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

 if(k===day()&&(rest16()||d.defer42))return 'Przerwa'
 const recent=db.log.filter(l=>l.date<=day()).map(l=>l.date).sort().at(-1)
 const start=d.sets.length?Date.parse(day())+172800000:Math.max(Date.parse(day())+(rest16()||d.defer42?86400000:0),recent?Date.parse(recent)+172800000:0)
 if(Date.parse(k)-Date.parse(day())>30*86400000)return '—'
 let next=start,num=0
 for(let t=start;t<=Date.parse(k);t+=86400000){
  if(t<next||busy17(new Date(t).toISOString().slice(0,10)))continue
  if(t===Date.parse(k))return 'Plan '+'AB'[(db.next+(d.sets.length?1:0)+num)%2]
  next=t+172800000;num++
 }
 return busy17(k)?'Zajęte':'Przerwa'
}
function build16(onlyToday=false){
 const pool=choices16(),out={},uses=counts16([]),nutrition=recipes.map((_,j)=>macros16(j)),stats27=recipes.map((_,j)=>recipe27(j))
 if(!pool.length)return null
 let previous=[];const history=memory17(),left=db.food.map(x=>x[3])
 for(const k of onlyToday?[day()]:dates16(db.week)){
  if(k<day())continue
  const saved=slots16(k),fixed=saved.filter(x=>x.batch||x.pin),pins=fixed.filter(x=>!x.batch)
  pins.forEach(x=>use17(left,x.j,k));const rank=recipes.map((_,j)=>taste21(j,history[j])-bonus17(j,k,left)+mealScore27(j,uses,previous,k,left));const eaten=k===day()?new Set(d.meals.filter(m=>m[5]).map(m=>m[5])).size:0
  let count=Math.max(0,3-Math.max(fixed.length-pins.length,eaten)-pins.length)
  const kcal=Math.max(0,db.goals[0]-(k===day()?sum(2):0)-pins.reduce((n,x)=>n+nutrition[x.j][0],0))
  const protein=Math.max(0,db.goals[1]-(k===day()?sum(3):0)-pins.reduce((n,x)=>n+nutrition[x.j][1],0))
  const match27=balance27(k===day()?d.meals:[],pins,stats27)
  let best=[],score=Infinity
  function visit(ids,energy,p){
   if(ids.length===count){
    const value=2*Math.abs(kcal-energy)/Math.max(1,db.goals[0])+Math.max(0,protein-p)/Math.max(1,db.goals[1])+
     match27(ids)+ids.reduce((s,j)=>s+rank[j],0)+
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
  return '<div class="dish16"><div><b>'+(x.batch?'✓ ':'')+esc(recipes[x.j][0])+'</b><br><small>'+Math.round(e)+' kcal · '+fmt(b)+' g białka</small>'+line27(recipe27(x.j))+'</div>'+
  (!x.batch&&!x.pin&&k>=day()?btn('Zamień','swap16('+i+','+t+')','chip'):'')+'</div>'+
  (k>=day()&&!x.batch?dishTools16(i,t,x):'')+
  fold('Przepis i składniki','<p>'+recipes[x.j][1].map(([id,g])=>esc(db.food[idx(id)][0])+' · '+g+' g').join('<br>')+'</p><p>'+esc(recipes[x.j][2])+'</p>')+
  (k===day()&&!x.batch?btn('Zapisz porcję z planu','portion('+x.j+','+t+')','outline'):'')
 }).join('')
 return '<details class="day16" id="day16-'+i+'" '+(k===day()?'open':'')+'><summary>'+esc(title)+' · '+esc(label30(workout16(k)))+slotLabel20(k)+'<br><small>'+(slots.length?energy+' kcal · '+p+' g białka':'Bez planu posiłków')+'</small>'+dayMacros27(slots)+'</summary>'+gap+body+'</details>'
}
function week16(){
 const dates=dates16(db.week),n=left16(db.week).reduce((a,b)=>a+b,0)
 return card('<small id="calendar16">PLAN TYGODNIA</small><h2>'+dates[0].slice(5).split('-').reverse().join('.')+' – '+dates[6].slice(5).split('-').reverse().join('.')+'</h2>'+
 '<div class="weekSwitch16">'+btn('Ten tydzień','weekAt(0)',db.week===monday(0)?'lit':'')+btn('Następny','weekAt(1)',db.week===monday(1)?'lit':'')+'</div>'+
 planner28()+menuMode27()+schedule17()+schedule20()+compareWeek21()+priorMenu21()+'<p>Naprzemienne sesje co drugi dzień. Dobieram do trzech dań na dzień według celów i wybranych przepisów. Sumy obejmują tylko plan i mogą odbiegać od celu.</p>'+
 '<small>Przed zatwierdzeniem zobaczysz szacunki. Liczę brakujące gramy, 10 lub 25 min na danie, 4 min na kolejną porcję i sesje według historii lub przerw.</small>'+btn(n?'Ułóż ponownie':'Ułóż tydzień','generate16()','main')+
 '<a href="#shop16">Przejdź do zakupów ↓</a><div class="calendar16">'+dates.map(dayCard16).join('')+'</div>'+
 fold('Treningi w kalendarzu','<p>Plik ICS obejmuje pozostałe dni treningowe zaznaczone w tym tygodniu jako Plan A lub Plan B. Daty bez godzin są całodniowe. Przy konflikcie popraw czas przed eksportem. Zmiany w aplikacji nie aktualizują wcześniej zaimportowanego pliku.</p>'+btn('Pobierz treningi ICS','export16(3)'))+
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
 if(i===-2)i=Math.max(0,next30(plan))
 focus16=i>=0&&i<plan.length?i:null
 if(focus16!==null&&d.sets.length){d.active23=plan[focus16];save()}
 render()
 if(focus16===null)document.querySelector?.('#focus16')?.scrollIntoView?.({block:'start'});else scrollTo(0,0)
}
function focusNext16(){
 const plan=session17()
 for(let offset=1;offset<plan.length;offset++){
  const i=(focus16+offset)%plan.length
  if(!skipped30(plan[i])&&d.sets.filter(s=>s[0]===plan[i]).length<target17())return focusGo16(i)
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
 d.cardio=m;drafts20.delete('cardio16(this)');go();flash20('Aktywność · '+m+' min')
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
 return '<div class="foodRow16">'+label+'<small>'+Math.round(total(2))+' kcal · '+fmt(total(3))+' g białka</small>'+line27(logged27(items))+'</div>'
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
 return card('<h2 id="log16">Dzisiaj</h2>'+(groups16(d.meals).map(g=>row(mealLabel16(g),'<div class="editRow20">'+(g.recipe===null?btn('Porcja','editMeal20('+g.i+')','chip'):'')+btn('Cofnij','undo('+g.i+')','chip')+'</div>')).join('<hr>')||'<small>Brak wpisów</small>')+
 (recent.length?fold('Powtórz ostatni posiłek','<small>Produkty dodaję w tej samej ilości, bez zmiany zapasów. Przy przepisach pytam o lodówkę.</small>'+recent.map((g,i)=>row(mealLabel16(g),btn('Powtórz','repeat16('+i+')','chip'))).join('<hr>')):''))
}
function repeat16(i){
 const g=recent16()[i]
 if(!g)return
 if(g.recipe!==null){
  if(g.items.length!==recipes[g.recipe][1].length)return alert('Skład przepisu zmienił się. Sprawdź składniki.')
  return portion(g.recipe,undefined,undefined,g.items)
 }
 d.meals.push(storeMacro27([...g.items[0].slice(0,4),-1],g.items[0][10]))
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
 for(const [i,g] of list)text.push('□ '+db.food[i][0]+' · '+Math.ceil(pack21(i,g))+' g')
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
 const training=logs.map(l=>'<hr><b>Trening '+esc(l.type)+' · serie '+l.sets.length+'</b>'+durationReport19(l)+entries19(l)+l.sets.map((s,i)=>'<p>'+esc(s[0])+(i<countLegacy19(l)?' · bez klasyfikacji':' · robocza')+' · '+s[1]+' kg × '+s[2]+' · RIR '+s[3]+'</p>').join('')).join('')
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
 if(window.grizzlyIOS)return window.grizzlyIOS.share(name,contents).catch(()=>alert('Nie udostępniono pliku. Spróbuj ponownie.'))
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
 const rows=[['Data','Treningi','Serie','Cardio (min)','Kroki','Sen (h)','Masa (kg)','Pas (cm)','Kcal','Białko (g)',...names27().map(n=>n+' (g)'),'Szacunki','Woda (ml)']]
 const keys=new Set([...Object.keys(db.days),...db.log.map(l=>l.date)])
 for(const k of [...keys].sort()){
  const a=db.days[k]||{},logs=db.log.filter(l=>l.date===k)
  const total=i=>a.meals?.length?fmt(a.meals.reduce((v,m)=>v+m[1]*m[i]/100,0)):null
  const macro=logged27(a.meals||[]);rows.push([k,logs.length,logs.reduce((s,l)=>s+l.sets.length,0),a.cardio,a.steps,a.sleep,a.weight,a.waist,total(2),total(3),...macro.values.map((v,i)=>macro.partial[i]||!a.meals?.length?null:v),macro.estimate?'tak':'',a.water27])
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
  const contents=timedCalendar20();if(contents===null)return
  if(!contents)return alert('W tym tygodniu nie ma już zaplanowanych treningów.')
  return calendar25(contents)
 }
 const rows=kind===1?sessionRows16():dailyRows16()
 if(rows.length===1)return alert('Brak wpisów do eksportu.')
 file16('GRIZZLY-'+(kind===1?'serie':'dni')+'-'+day()+'.csv','text/csv;charset=utf-8',csv16(rows))
}

function rest16(){return !!d.pain||d.feel===2||d.sleep!=null&&d.sleep<6}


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
 if(d.pending22)d.pending22=sessionSwaps22()
 focus16=null;save();render()
}
function tools17(plan){
 const left=db.plan[db.next].filter(n=>!plan.includes(n))
 return '<div class="tools17"><small>CZAS SESJI · ok. '+minutes17(plan,d.easy17)+' min łącznie</small><p>W tym 5 min na rozgrzewkę. '+(timeSample19().length?'Szacunek na podstawie sesji: '+timeSample19().length+'.':'Szacunek według ustawionej przerwy.')+'</p>'+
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
 if(i===1){db.dark17=!night27();db.system27=false;save();paintNight27();return}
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
 return card(fold('Pamięć trenera · 28 dni','<div id="memory21">'+preferences21()+manage22()+memoryForm17()+'</div><p>Porcje z dziennika / dni z „Nie dziś”. Pominięcie obniża pozycję dania. Brak wpisu niczego nie zmienia.</p>'+(rows||'Jeszcze nie mam danych o daniach.')+'<p>Priorytet w krótkiej sesji · '+(fav.map(esc).join(', ')||'oznacz ćwiczenia gwiazdką')+'</p>'+btn(db.mute17?'Włącz dopasowanie dań':'Wyłącz dopasowanie dań','toggle17(2)','outline')+btn('Wyczyść pominięcia','toggle17(3)','chip')))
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
function stock17(i,k){return lots21(i).reduce((s,x)=>s+(!x.date||x.date>=k?x.g:0),0)}
function expirySave17(f){
 const rows=db.food.map((x,i)=>[num(f,'g'+i),f.elements['e'+i].value])
 if(rows.some(([g,k])=>!Number.isFinite(g)||g<0||k&&!validDate14(k)))return alert('Sprawdź ilości i terminy.')
 db.exp17=rows.map(([g,k],i)=>{db.food[i][3]=g;return g?k:''})
 save();render()
}
function use17(left,j,k,missing){
 for(const [id,g] of recipes[j][1]){
  const i=idx(id)
 if(!left.packs21)left.packs21=db.food.map((_,j)=>lots21(j))
 const request=Math.min(g,left[i]),used=request-take21(left.packs21[i],request,k).missing
  left[i]-=used
  if(missing&&used<g)missing[i]=(missing[i]||0)+g-used
 }
}
function needs17(plan=db.calendar){
 return reserve21(plan)
}
function bonus17(j,k,left){
 return recipes[j][1].reduce((s,[id,g])=>{
 const i=idx(id),lots=left.packs21?.[i]||lots21(i),date=lots.find(x=>x.g&&x.date>=k)?.date
 const available=lots.reduce((sum,x)=>sum+(!x.date||x.date>=k?x.g:0),0)
 return s+(available?Math.min(1,left[i]/g,available/g)*(date&&Date.parse(date)-Date.parse(k)<=172800000?.29:.045):0)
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
 db.snapshot21={...db.snapshot21,[db.week]:dates.map(workout16)}
 db.autoSkip28=(Array.isArray(db.autoSkip28)?db.autoSkip28:[]).filter(k=>!dates.includes(k))
 db.busy17=[...(Array.isArray(db.busy17)?db.busy17:[]).filter(k=>validDate14(k)&&k>=day()&&!dates.includes(k)),...dates.filter((k,i)=>f.elements['b'+i].checked||lines.includes(k))]
 save();render()
}
function sim17(plan){
 const missing=needs17(plan)
 let money=0,unknown=0,gym=0,cook=0,sessions=0
 const made=new Set()
 for(const [i,g] of missing){const price=price15(+i);if(price)money+=price*pack21(i,g)/1000;else unknown++}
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
 const r=rule22(n),first=r?.enabled&&group17(n)&&group17(r.to)===group17(n)?[r.to]:[]
 return [...new Set([...first,...(moves17().find(a=>a.includes(n))||[]),...db.plan.flat()])].filter(x=>x!==n)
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
 return fold('Oceń zamianę',(rule22(n)?.enabled&&rule22(n)?.to===options[0]?'<p>Najpierw pokazuję zapamiętany wariant. Nadal możesz wybrać inny.</p>':'')+form('review17(this,'+i+')','<select aria-label="Zamiennik" name=choice>'+options.map((t,j)=>'<option value="'+j+'">'+esc(t)+'</option>').join('')+'</select><label>Lub wpisz inny zamiennik<input name=custom maxlength=80 placeholder="Opcjonalnie"></label>','Porównaj z tygodniem')+'<div id="review17-'+i+'" aria-live=polite></div>')
}
function review17(f,i){
 const custom=f.elements.custom.value.trim(),j=custom?-1:num(f,'choice'),to=custom||candidates17(session17()[i])[j]
 if(!to||to===session17()[i])return alert('Wybierz inne ćwiczenie.')
 const r=compare17(i,to)
 $('review17-'+i).dataset.choice=to
 $('review17-'+i).innerHTML='<p>'+esc(r.from)+' → '+esc(to)+'</p><p>'+esc(r.info)+'</p><p class="goal9">'+esc(impact18(r).shown)+'</p><small>Zakładam dzisiejszy trening. Liczę ćwiczenia, bez przeliczania kg między maszynami.</small>'+
 (!db.log.some(l=>l.sets.some(s=>s[0]===to))?'<p>Brak historii tego ćwiczenia. Nie szacuję ciężaru.</p>':'')+(r.ok?reason19(i)+btn('Zamień tylko dziś','replace17('+i+','+j+')','outline'):'')+
 (session?fold('Podgląd danych do AI','<pre>'+esc(JSON.stringify(context17(i,j),null,2))+'</pre>')+'<p>Płatne API · wyślę do OpenAI przez Supabase obie opcje, ulubione ćwiczenia, bieżącą sesję, liczbę serii według partii z ostatnich 7 dni, prognozę na 7 dni oraz informację o bólu.</p>'+btn('Poproś AI o ocenę','ai17('+i+','+j+')','chip')+'<p id="answer17-'+i+'"></p>':'<small>Po zalogowaniu możesz też poprosić AI o ocenę.</small>')
}
function replace17(i,j){
 const p=session17().slice(),to=j===-1?$('review17-'+i).dataset.choice:candidates17(p[i])[j]
 if(!to||!compare17(i,to).ok)return
 track22(i,p[i],to);p[i]=to;d.order17=p;save();render()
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
 return (a.defer42==null||typeof a.defer42==='boolean')&&(a.water27==null||Number.isSafeInteger(a.water27)&&a.water27>=0&&a.water27<=99999)&&[a.pulse25,a.km25].every(x=>x==null||Number.isFinite(x)&&x>=0)&&validSwaps22(a.changes22)&&validSwaps22(a.pending22)&&(a.warm19==null||Array.isArray(a.warm19)&&a.warm19.every(s=>Array.isArray(s)&&s.length===3&&name(s[0])&&Number.isFinite(s[1])&&s[1]>=0&&Number.isSafeInteger(s[2])&&s[2]>0))&&
 (a.swaps19==null||Array.isArray(a.swaps19)&&a.swaps19.every(x=>name(x?.from)&&name(x?.to)&&reasons19().includes(x.reason)))&&
 (a.legacy19==null||Number.isSafeInteger(a.legacy19)&&a.legacy19>=0&&a.legacy19<=a.sets.length)&&
 (a.expected19==null||Number.isFinite(a.expected19)&&a.expected19>=0)
}
function entry19(i,n){
 const warm='<label class="warm19"><input type=checkbox name=warm> Seria rozgrzewkowa</label>'
 return form('setEntry(this,'+i+')',warm+controls20(i,n),'＋ Zapisz serię')
}
function setMode19(f){
 const warm=f.elements.warm.checked,rir=f.elements.rir
 rir.required=!warm;rir.disabled=warm
 f.querySelector('button.main').textContent=warm?'＋ Zapisz rozgrzewkę':'＋ Zapisz serię'
}
function removeWarm19(i){
 if(!warm19(d)[i])return
 d.warm19.splice(i,1);save();render()
}
function entries19(a,editable=false){
 const rows=warm19(a).map(([name,kg,reps],i)=>row('<small>'+esc(name)+' · '+kg+' kg × '+reps+'</small>',editable?btn('Cofnij rozgrzewkę','removeWarm19('+i+')','chip'):'')).join('')
 const changes=[...(a?.swaps19||[]),...(a?.changes22||[]),...(a?.pending22||[])].map(x=>'<p>'+esc(x.from)+' → '+esc(x.to)+(x.reason?' · '+esc(x.reason):'')+'</p>').join('')
 return (rows?'<h3>Rozgrzewka · '+warm19(a).length+'</h3>'+rows:'')+(changes?'<h3>Powody zamian</h3>'+changes:'')
}
function reason19(i){
 return '<label>Powód zamiany (opcjonalnie)<select id="why19-'+i+'"><option value="">Bez zapisu powodu</option>'+reasons19().map(t=>'<option>'+t+'</option>').join('')+'</select></label>'
}
function logSwap19(i,from,to){
 const reason=$('why19-'+i)?.value
 if(!reasons19().includes(reason))return
 if(!Array.isArray(d.swaps19))d.swaps19=[]
 d.swaps19.push({from,to,reason,target:target17()})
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
  delete d.defer42;d.workoutType="AB"[db.next]
  if(Array.isArray(d.skip30))d.skip30=d.skip30.filter(x=>x!==n)
  d.active23=n;d.sets.push([n,kg,reps,rir])
  d.restEnd=until=Date.now()+(db.pause||90)*1000
 }
 drafts20.delete('set:'+n);save();render();if(dirty18)return;window.grizzlyIOS?.impact();if(focus16!==null)scrollTo(0,0);flash20((f.elements.warm?.checked?'Rozgrzewka':'Seria')+' · '+kg+' kg × '+reps)
}

// Keep unfinished input in memory for this journal and this day only.
function draftKey20(f){
 const id=f.dataset.send||''
 if(id.startsWith('setEntry('))return 'set:'+session17()[Number(id.match(/,(\d+)/)?.[1])]
 if(['measure(this)','cardio16(this)','checkin(this)'].includes(id))return id
 return null
}
function remember20(f){
 if(!f?.dataset)return
 const id=draftKey20(f)
 if(!id)return
 const data={}
 for(const el of f.elements)if(el.name)data[el.name]=el.type==='checkbox'?el.checked:el.value
 drafts20.set(id,data);updateQuick23()
}
function restoreDrafts20(){
 if(draftScope20!==key+'|'+profileEpoch+'|'+day()){
  draftScope20=key+'|'+profileEpoch+'|'+day();drafts20.clear()
 }
 resumeFood20()
 for(const f of document.querySelectorAll?.('form[data-send]')||[]){
  const id=draftKey20(f),values=drafts20.get(id)
  if(!values)continue
  for(const el of f.elements)if(el.name&&Object.hasOwn(values,el.name)){
   if(el.type==='checkbox')el.checked=values[el.name]
   else el.value=values[el.name]
  }
  if(f.elements.warm)setMode19(f);paint20(f)
 }
}
function flash20(text){
 if(dirty18)return
 const el=$('flash20')
 if(!el)return
 el.hidden=false;el.textContent=text
 if(typeof window.setTimeout==='function'){
  window.clearTimeout(toast20)
  toast20=window.setTimeout(()=>{el.hidden=true;el.textContent=''},2600)
 }
}
function jump20(id){
 const el=document.querySelector?.(id)
 if(!el)return
 const details=el.closest('details')
 if(details)details.open=true
 el.scrollIntoView?.({block:'start'})
}
function quick20(i){
 const dest=['#new16','#measure20','#check20','form[data-send="cardio16(this)"]','#calendar16','#shop16']
 go([2,3,0,0,2,2][i]);jump20(dest[i])
}
function shortcuts20(){
 const tiles=[
 ['Posiłek','Dodaj produkt','M4 12h16M12 4v16'],
 ['Pomiary',d.weight?d.weight+' kg':'Waga i pas','M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M7 9q5-4 10 0M12 12l2-4'],
 ['Dzień',d.steps!=null?d.steps+' kroków':'Sen i kroki','M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11'],
 ['Cardio',d.cardio?d.cardio+' min':'Dodaj minuty','M2 12h5l3-7 4 14 3-7h5']
 ]
 return '<div class="quick20">'+tiles.map(([label,info,path],i)=>'<button data-action="quick20('+i+')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg><span>'+label+'<small>'+esc(info)+'</small></span></button>').join('')+'</div>'
}
function preset20(name,values,unit=''){
 return '<div class="preset20">'+values.map(x=>'<button type=button data-input20="'+name+'" data-value20="'+x+'">'+String(x).replace('.',',')+unit+'</button>').join('')+'</div>'
}
function last20(n){
 const today=d.sets.filter(s=>s[0]===n).at(-1)
 if(today)return {set:today,label:'Z tej sesji'}
 const l=db.log.find(x=>x.sets.some(s=>s[0]===n))
 if(!l)return null
 return {set:l.sets.filter(s=>s[0]===n).at(-1),label:'Z '+l.date}
}
function number20(label,name,value,step){
 return '<div class="number20"><label>'+label+'<input name="'+name+'" type=number min="'+(name==='reps'?1:0)+'" step="'+(name==='reps'?1:'any')+'" inputmode="'+(name==='reps'?'numeric':'decimal')+'" required value="'+esc(value??'')+'"></label>'+
 [-1,1].map(n=>'<button type=button aria-label="'+(n<0?'Zmniejsz':'Zwiększ')+' '+label+' o '+step+'" data-input20="'+name+'" data-delta20="'+n*step+'">'+(n<0?'−':'+')+'</button>').join('')+'</div>'
}
function controls20(i,n){
 const last=last20(n),step=step15(n)||2.5
 const copy=last?'<button type=button class="copy20" data-copy20="'+i+'">'+esc(last.label)+' · '+last.set[1]+' kg × '+last.set[2]+' ↗</button>':''
 return '<div class="controls20">'+copy+
 number20('Ciężar · kg','kg',n==='Dead bug'?0:'',step)+
 number20('Powtórzenia','reps','',1)+
 '<div class="effort20"><label>RIR<input name=rir type=number placeholder="–" required min=0 max=10 step=1 inputmode=numeric></label><div><small>Powtórzenia w zapasie</small>'+preset20('rir',[0,1,2,3,4])+'</div></div></div>'
}
function useInput20(b){
 const f=b.form
 if(!f)return
 if(b.dataset.copy20!=null){
  const last=last20(session17()[Number(b.dataset.copy20)])
  if(!last)return
  f.elements.kg.value=last.set[1];f.elements.reps.value=last.set[2]
  f.elements.rir.value=''
 }else{
  const k=b.dataset.input20,el=f.elements[k]
  if(!el||el.disabled)return
  if(b.dataset.delta20!=null){
   const value=Number(el.value||0)+Number(b.dataset.delta20)
   el.value=Math.max(Number(el.min||0),Math.round(value*1000)/1000)
  }else el.value=b.dataset.value20
 }
 remember20(f);paint20(f)
}
function paint20(f){
 if(!f?.querySelectorAll)return
 for(const b of f.querySelectorAll('[data-value20]')){
  const val=f.elements[b.dataset.input20].value
  b.setAttribute('aria-pressed',String(val!==''&&Number(val)===Number(b.dataset.value20)))
 }
}
function clearSession20(){
 for(const id of drafts20.keys())if(id.startsWith('set:'))drafts20.delete(id)
}
function previousMeasure20(){
 const keys=Object.keys(db.days).filter(k=>k<day()).sort().reverse()
 return [['weight','kg'],['waist','cm']].map(([key,u])=>{
  const k=keys.find(k=>db.days[k][key]>0)
  return k?'<small>'+esc(k)+' · '+esc(db.days[k][key])+' '+u+'</small>':''
 }).filter(Boolean).join('　')
}
function measure20(){
 return card('<h2 id="measure20">Pomiary dzisiaj</h2>'+previousMeasure20()+
 form('measure(this)',row(field('Waga · kg','weight',d.weight,'any',false),field('Pas · cm','waist',d.waist,'any',false)),'Zapisz pomiar'))
}
function editSet20(j){
 const s=d.sets[j]
 if(!s||!document.createElement)return
 const box=document.createElement('dialog')
 box.className='edit20'
 box.innerHTML='<small>POPRAW SERIĘ</small><h2>'+esc(s[0])+'</h2>'+form('correct20(this,'+j+')',field('Ciężar · kg','kg',s[1])+row(field('Powtórzenia','reps',s[2],1),field('RIR','rir',s[3],1)),'Zapisz poprawkę')+'<button type=button class=outline>Anuluj</button>'
 box.querySelector('.outline').onclick=()=>box.close()
 box.onclose=()=>box.remove()
 document.body.appendChild(box);box.showModal()
}
function correct20(f,j){
 const s=d.sets[j],kg=num(f,'kg'),reps=num(f,'reps'),rir=num(f,'rir')
 if(!s||!Number.isFinite(kg)||kg<0||!Number.isSafeInteger(reps)||reps<1||!Number.isInteger(rir)||rir<0||rir>10)return alert('Sprawdź ciężar, powtórzenia i RIR (0–10).')
 d.sets[j]=[s[0],kg,reps,rir]
 closeEditor20(f)
 save();render();flash20('Seria poprawiona')
}

function choices20(){
 const pending=slots16(day()).filter(x=>!x.batch).map(x=>x.j)
 const eaten=new Set(d.meals.filter(m=>m[5]).map(m=>m[7]))
 const list=menu15().map(x=>({...x,today:pending.includes(x.j)}))
 const priority=x=>x.today?pending.indexOf(x.j):pending.length+(eaten.has(x.j)?2:0)+(x.missing.length?1:0)
 return list.sort((a,b)=>priority(a)-priority(b))
}
function guidance20(){
 const slot=slot20(day()),[first,...rest]=choices20()
 const protein=Math.max(0,db.goals[1]-sum(3))
 const option=x=>mealTip20(x.j,x.today,protein)
 const alternatives=rest.length?fold('Inne propozycje ('+Math.min(rest.length,3)+')','<p>Podgląd nie zmienia planu. Zapis dodaje jedną porcję do dziennika.</p>'+rest.slice(0,3).map(x=>fold(esc(x.name)+' · '+x.energy+' kcal',option(x))).join('')):''
 const timing=slot?'<p>'+esc(slot.error||('Trening dziś · '+slot.display))+'</p>'+btn('Sprawdź godziny treningu','upcoming20()','chip'):''
 const meal=first?option(first)+alternatives:'<p>Żadna pełna porcja z wybranych przepisów nie mieści się w pozostałym limicie.</p>'+btn('Wpisz własną porcję','quick20(0)','outline')
 return '<div class="today16"><small>NA DZIŚ</small>'+timing+meal+'</div>'
}
function mealTip20(j,planned,protein){
 const [k,p]=macros16(j),missing=recipes[j][1].filter(([i,g])=>stock17(idx(i),day())<g)
 return '<h2>'+esc(recipes[j][0])+'</h2><p>'+(planned?'Z Twojego planu':'Propozycja')+' · '+Math.round(k)+' kcal · '+fmt(p)+' g białka</p>'+
 '<small>'+(missing.length?'Brakuje składników · '+missing.length:'Masz składniki')+' · '+(protein>0?'Do celu białka po porcji: '+fmt(Math.max(0,protein-p))+' g':'Cel białka osiągnięty')+'</small>'+
 fold('Przepis i składniki',recipes[j][1].map(([i,g])=>{
  const id=idx(i),lack=fmt(Math.max(0,g-stock17(id,day())))
  return row('<span>'+esc(db.food[id][0])+(lack?'<small> · brakuje '+lack+' g</small>':'')+'</span>',g+' g')
 }).join('')+'<p>'+esc(recipes[j][2])+'</p>')+
 line27(recipe27(j))+why22(j,planned)+btn('Zapisz tę porcję','portion('+j+')','outline')
}

// Use catalogue ids, never the offset in a filtered list, when deducting stock.
function keyFood20(value){
 return String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l').trim()
}
function starsFood20(){
 return Array.isArray(db.starsFood20)?[...new Set(db.starsFood20.filter(i=>Number.isInteger(i)&&i>=0&&i<db.food.length))]:[]
}
function recentFood20(){
 const recent=new Map()
 for(const group of recent16()){
  if(group.recipe!==null)continue
  const [name,g,k,p]=group.items[0]
  const i=db.food.findIndex(a=>a[0]===name&&a[1]===k&&a[2]===p)
  if(i>=0&&!recent.has(i)&&g>0&&g<=10000)recent.set(i,g)
 }
 return recent
}
function matchesFood20(query){
 const terms=keyFood20(query).split(/\s+/)
 return db.food.map((a,i)=>i).filter(i=>{
  const title=keyFood20(db.food[i][0])
  return terms.every(t=>title.includes(t))
 })
}
function optionsFood20(ids,selected){
 return ids.map(i=>'<option value="'+i+'"'+(i===selected?' selected':'')+'>'+esc(db.food[i][0])+' · '+fmt(stock17(i,day()))+' g w domu</option>').join('')
}
function buttonFood20(title,action,label=''){
 return '<button type="button" class="chip" data-action="'+action+'"'+(label?' aria-label="'+esc(label)+'"':'')+'>'+title+'</button>'
}
function shortcutsFood20(recent=recentFood20()){
 const stars=starsFood20()
 const ids=[...new Set([...stars,...recent.keys()])].slice(0,5)
 return ids.map(i=>buttonFood20((stars.includes(i)?'★ ':'')+esc(db.food[i][0])+(recent.has(i)?' · '+recent.get(i)+' g':''),'pickFood20('+i+')')).join(' ')
}
function previewFood20(i,g,use){
 const a=db.food[i]
 if(!a)return {error:'Brak wyników. Zmień nazwę lub dodaj własny produkt poniżej.'}
 if(!Number.isFinite(g)||g<=0||g>10000)return {error:'Wpisz porcję powyżej 0 g, maksymalnie 10 000 g.'}
 const stock=stock17(i,day())
 if(use&&stock<g)return {error:expiry17(i)&&expiry17(i)<day()?'Termin zapasu minął. Sprawdź lodówkę.':'W lodówce jest '+fmt(stock)+' g. Zmniejsz porcję lub wyłącz odejmowanie.'}
 const kcal=a[1]*g/100,protein=a[2]*g/100
 if(!Number.isFinite(kcal)||!Number.isFinite(protein))return {error:'Sprawdź dane produktu.'}
 const left=db.goals[0]-Math.round(kcal+d.meals.reduce((n,m)=>n+m[1]*m[2]/100,0))
 return {html:'<b>'+Math.round(kcal)+' kcal · '+fmt(protein)+' g białka</b>'+line27(totals27([[g,product27(i)]]))+'<small>'+(left<0?'Ponad cel o ':'Po dodaniu zostanie ')+Math.abs(left)+' kcal'+(use?' · w lodówce '+fmt(stock-g)+' g':'')+'</small>'}
}
function quickFood20(){
 const stars=starsFood20(),recent=recentFood20()
 const i=recent.keys().next().value??stars[0]??0,g=recent.get(i)??100
 return card('<h2 id="new16">Dodaj do dziennika</h2>'+
  '<div id="shortcutsFood20">'+shortcutsFood20(recent)+'</div>'+
  '<input type=search id="queryFood20" aria-label="Szukaj produktu" placeholder="Szukaj produktu, np. ryż" autocomplete=off>'+
  '<form id="quickFood20" data-send="submitFood20(this)">'+
  row('<select name=item required aria-label="Produkt do wpisu">'+optionsFood20(matchesFood20(''),i)+'</select>',
  '<button type=button id="starFood20" class="chip" aria-label="Ulubiony produkt" aria-pressed="'+stars.includes(i)+'" data-action="starFood20()">'+(stars.includes(i)?'★':'☆')+'</button>')+
  '<div class="row">'+buttonFood20('−10','amountFood20(-10,1)','Odejmij 10 g')+
  '<input name=grams type=number min=0 max=10000 step=any required inputmode=decimal aria-label="Porcja w gramach" style="text-align:center;flex:1" value="'+g+'"><b>g</b>'+
  buttonFood20('+10','amountFood20(10,1)','Dodaj 10 g')+'</div>'+
  '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">'+[50,100,150,200].map(n=>buttonFood20(n+' g','amountFood20('+n+',0)')).join('')+'</div>'+
  '<label><input name=stock type=checkbox> Odejmij z lodówki</label>'+
  '<div id="previewFood20" class="goal9" aria-live=polite>'+previewFood20(i,g,false).html+'</div>'+
  '<button class=main type=submit>Dodaj posiłek</button></form><small>Produkty startowe mają orientacyjne wartości. Dodaj własne z etykiety.</small>')
}
function refreshFood20(f){
 const e=f.elements,i=foodSelect20(e).value===''?-1:Number(foodSelect20(e).value)
 const state=previewFood20(i,num(f,'grams'),e.stock.checked)
 const star=$('starFood20'),marked=starsFood20().includes(i)
 star.textContent=marked?'★':'☆'
 star.setAttribute('aria-pressed',String(marked))
 star.disabled=!db.food[i]
 $('previewFood20').innerHTML=state.error?esc(state.error):state.html
 f.querySelector('[type=submit]').disabled=!!state.error
 return !state.error
}
function inputFood20(target){
 if(target.id!=='queryFood20'&&target.form?.id!=='quickFood20')return
 const f=$('quickFood20'),e=f.elements
 if(target.id==='queryFood20'){
  const matches=matchesFood20(target.value)
  const current=foodSelect20(e).value===''?-1:Number(foodSelect20(e).value)
  foodSelect20(e).innerHTML=optionsFood20(matches,matches.includes(current)?current:matches[0])
  if(foodSelect20(e).value!==String(current))e.stock.checked=false
 }else if(target===foodSelect20(e))e.stock.checked=false
 refreshFood20(f);foodDraft20()
}
function pickFood20(i){
 if(!db.food[i])return
 const f=$('quickFood20'),e=f.elements
 $('queryFood20').value=''
 foodSelect20(e).innerHTML=optionsFood20(matchesFood20(''),i)
 e.stock.checked=false
 e.grams.value=recentFood20().get(i)??100
 refreshFood20(f);foodDraft20()
}
function amountFood20(value,relative){
 const f=$('quickFood20')
 f.elements.grams.value=relative?Math.min(10000,Math.max(1,fmt((num(f,'grams')||0)+value))):value
 refreshFood20(f);foodDraft20()
}
function starFood20(){
 const f=$('quickFood20'),v=foodSelect20(f.elements).value
 if(!v||!db.food[Number(v)])return
 const i=Number(v),stars=starsFood20()
 db.starsFood20=stars.includes(i)?stars.filter(id=>id!==i):[i,...stars]
 save()
 $('shortcutsFood20').innerHTML=shortcutsFood20()
 refreshFood20(f);foodDraft20()
}
function submitFood20(f){
 if(!refreshFood20(f))return
 drafts20.delete("food")
 eat({item:foodSelect20(f.elements),stock:f.elements.stock,elements:f.elements})
 $('log16')?.scrollIntoView?.({block:'start'})
}

function foodSelect20(e){return e.namedItem?e.namedItem('item'):e.item}

// One local availability window per date. Keep the A/B rotation independent of calendar export.
function time20(s){
 return typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s)?Number(s.slice(0,2))*60+Number(s.slice(3)):-1
}
function validWindows20(data){
 if(data==null)return true
 return typeof data==='object'&&!Array.isArray(data)&&Object.entries(data).every(([k,p])=>
  validDate14(k)&&Array.isArray(p)&&p.length===2&&time20(p[0])>=0&&time20(p[0])<time20(p[1]))
}
function slot20(k,windows=db.windows20){
 const type=workout16(k),pair=windows?.[k]
 if(!pair||!/^Plan [AB]$/.test(type))return null
 const [from,to]=pair
 const start=new Date(k+'T'+from+':00'),limit=new Date(k+'T'+to+':00')
 const length=time20(to)-time20(from)
 const minutes=k===day()?minutes17(session17(),d.easy17):minutes17(db.plan[type==='Plan A'?0:1])
 // Avoid normalizing a nonexistent clock time or picking an ambiguous hour on a DST transition.
 const ambiguous=date=>{
  const second=new Date(date.getTime()+3600000)
  return second.getHours()===date.getHours()&&second.getMinutes()===date.getMinutes()
 }
 if(start.getHours()*60+start.getMinutes()!==time20(from)||limit.getHours()*60+limit.getMinutes()!==time20(to)||
    limit-start!==length*60000||ambiguous(start)||ambiguous(limit))return {error:'Zmiana czasu. Wybierz inną godzinę.'}
 if(length<minutes)return {error:'Masz '+length+' min, plan wymaga ok. '+minutes+' min.'}
 if(start<new Date())return {error:'Początek już minął. Wybierz późniejszą godzinę.'}
 const end=new Date(start.getTime()+minutes*60000)
 const display=from+'–'+String(end.getHours()).padStart(2,'0')+':'+String(end.getMinutes()).padStart(2,'0')
 return {start,end,display,minutes}
}
function slotLabel20(k){
 const slot=slot20(k)
 return !slot?'':slot.error?' · ⚠ '+slot.error:' · '+slot.display
}
function schedule20(){
 const times=dates16(db.week).map((k,i)=>{
  if(k<day()||!/^Plan [AB]$/.test(workout16(k)))return ''
  const pair=db.windows20?.[k]||['','']
  const label=new Date(k+'T12:00:00').toLocaleDateString('pl',{weekday:'short',day:'numeric',month:'short'})
  return '<p><b>'+esc(label)+' · '+esc(label30(workout16(k)))+'</b>'+slotLabel20(k)+'</p>'+
   row(...['Od','Do'].map((name,j)=>'<label style="flex:1">'+name+'<input type="time" aria-label="'+name+' '+k+'" name="win'+i+j+'" value="'+esc(pair[j])+'"></label>'))
 }).join('')
 if(!times)return ''
 return fold('Godziny treningów · '+db.week,'<p>Podaj wolny czas. Trening zacznie się o pierwszej godzinie i potrwa tyle, ile wynika z planu. Wyczyść oba pola, aby wrócić do wpisu całodniowego.</p>'+
 form('preview20(this)',times+
 fold('Wklej wolne godziny ze Skrótów iOS','<p>W Skrótach połącz datę, początek i koniec wolnego czasu spacjami. Wklej po jednym wierszu dla dni z planem. Wiersz zastąpi pola danej daty.</p><textarea name="windowsText" aria-label="Wolne godziny" placeholder="2027-01-05 17:30 18:30" rows="2"></textarea>')+
 '<small>Godziny lokalne urządzenia. Plik ICS nie sprawdza zajętości w Apple Calendar. Po zmianie planu usuń poprzednie wpisy przed ponownym importem.</small><p id="slotStatus20" role="status"></p>','Sprawdź godziny'))
}
function windowDraft20(f){
 const dates=dates16(db.week),draft=Object.fromEntries(Object.entries(db.windows20||{}).filter(([k])=>k>=day()))
 const imported=new Map()
 for(const line of f.elements.windowsText.value.trim().split(/\r?\n/)){
  if(!line.trim())continue
  const parts=line.trim().split(/\s+/),k=parts[0]
  if(parts.length!==3||!dates.includes(k)||!/^Plan [AB]$/.test(workout16(k)))return {error:'Wklej datę treningu w tym tygodniu i dwie godziny, np. 2027-01-05 17:30 18:30.'}
  if(imported.has(k))return {error:'Powtórzona data '+k+'. Wybierz jeden przedział.'}
  imported.set(k,parts.slice(1))
 }
 const summary=[]
 for(const [i,k] of dates.entries()){
  if(!/^Plan [AB]$/.test(workout16(k)))continue
  const pair=imported.get(k)||[0,1].map(j=>f.elements['win'+i+j]?.value??'')
  if(!pair[0]&&!pair[1])delete draft[k]
  else if(!validWindows20({[k]:pair}))return {error:k+' · podaj początek i późniejszy koniec w tym samym dniu.'}
  else draft[k]=pair
  const slot=slot20(k,draft)
  if(slot?.error)return {error:k+' · '+slot.error+' Zmień przedział lub zapisz dzień jako zajęty.'}
  summary.push(k.slice(5).split('-').reverse().join('.')+' '+workout16(k).slice(-1)+' · '+(slot?slot.display:'cały dzień'))
 }
 return {draft,summary}
}
async function preview20(f){
 const epoch=profileEpoch,original=baseline,week=db.week
 const result=windowDraft20(f),status=$('slotStatus20')
 if(result.error){status.textContent=result.error;return}
 if(!result.summary.length){status.textContent='Brak planowanych sesji.';return}
 status.textContent=''
 if(!await ask(result.summary.join(' / ')+' — zapisać?',undefined,'Zapisz godziny','Wróć'))return
 if(epoch!==profileEpoch||original!==baseline||db.week!==week||!fresh()||dirty18)return
 db.windows20=result.draft
 save();render()
 document.querySelector?.('#calendar16')?.scrollIntoView?.({block:'start'})
}

function foodDraft20(){
 const f=$('quickFood20')
 if(!f?.elements)return
 const e=f.elements
 drafts20.set('food',{query:$('queryFood20').value,item:foodSelect20(e).value,grams:e.grams.value,stock:e.stock.checked})
}
function resumeFood20(){
 const f=$('quickFood20'),data=drafts20.get('food')
 if(!data||!f?.elements)return
 const e=f.elements
 $('queryFood20').value=data.query
 foodSelect20(e).innerHTML=optionsFood20(matchesFood20(data.query),Number(data.item))
 e.grams.value=data.grams
 e.stock.checked=data.item!==''&&data.item===foodSelect20(e).value&&data.stock
 refreshFood20(f)
}
function editMeal20(i){
 const m=d.meals[i]
 if(!m||m[5])return
 const box=document.createElement('dialog')
 box.className='edit20'
 const ml=m[0].endsWith(' [ml]')
 box.innerHTML='<small>ZMIEŃ PORCJĘ</small><h2>'+esc(ml?m[0].slice(0,-5):m[0])+'</h2>'+
 form('saveMeal20(this,'+i+')',field(ml?'Porcja · ml':'Porcja · g','portion',m[1])+
 '<div class="goal9" id="portionPreview20" aria-live="polite"></div>','Zapisz porcję po zmianie')+
 '<button type=button class=outline>Anuluj</button>'
 const f=box.querySelector('form')
 function preview(){
  const result=portionChange20(i,num(f,'portion'))
  box.querySelector('#portionPreview20').textContent=result.error||result.info
  f.querySelector('.main').disabled=!!result.error
 }
 box.querySelector('.outline').onclick=()=>box.close()
 box.onclose=()=>box.remove()
 f.addEventListener('input',preview)
 document.body.appendChild(box);preview();box.showModal()
}
function portionChange20(i,g){
 const m=d.meals[i]
 if(!m||m[5]||!Number.isFinite(g)||g<0.01||g>10000)return {error:'Wpisz ilość od 0,01 do 10 000.'}
 const delta=g-m[1],id=m[4]
 if(id>=0&&delta>stock17(id,day()))return {error:'Brakuje dostępnego zapasu. Zmniejsz porcję lub uzupełnij lodówkę.'}
 const stock=id>=0?Math.max(0,Math.round((db.food[id][3]-delta)*1000000)/1000000):null
 return {stock,info:Math.round(g*m[2]/100)+' kcal · '+fmt(g*m[3]/100)+' g białka'+(id>=0?' · w lodówce '+fmt(stock)+' g':'')}
}
function saveMeal20(f,i){
 const g=num(f,'portion'),result=portionChange20(i,g)
 if(result.error)return alert(result.error)
 const m=d.meals[i]
 resize21(m,g)
 m[1]=g
 closeEditor20(f)
 save();render();jump20('#log16');flash20('Porcja zmieniona')
}
function weekLink20(){
 const dates=dates16(day()),next=dates.find(k=>/^Plan [AB]$/.test(workout16(k)))
 const label=next?new Date(next+'T12:00:00').toLocaleDateString('pl',{weekday:'short',day:'numeric',month:'short'})+' · '+label30(workout16(next))+(slot20(next)?.display?' · '+slot20(next).display:''):'Sprawdź dostępność'
 return '<button class="outline week20" data-action="upcoming20()"><span>Plan tygodnia<small>'+esc(label)+'</small></span><span aria-hidden=true>→</span></button>'
}
function upcoming20(){
 const next=dates16(day()).find(k=>/^Plan [AB]$/.test(workout16(k)))
 tab=2;weekAt(next&&next>=monday(1)?1:0);jump20('#calendar16')
}

function closeEditor20(f){const box=f.closest?.('dialog');box?.close();box?.remove()}
function timedCalendar20(){
 let data=calendarFile16()
 if(!data)return ''
 const stamp=date=>date.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 for(const k of dates16(db.week)){
  const slot=slot20(k)
  if(!slot)continue
  if(slot.error){alert(k+' · '+slot.error+' Popraw godziny przed eksportem.');return null}
  const key=k.replaceAll('-',''),uid='UID:grizzly-'+key+'@grizzly.local'
  data=data.replace(/BEGIN:VEVENT[\s\S]*?END:VEVENT/g,event=>{
   if(!event.includes(uid))return event
   return event.replace(/DTSTART;VALUE=DATE:\d{8}\r\nDTEND;VALUE=DATE:\d{8}/,'DTSTART:'+stamp(slot.start)+'\r\nDTEND:'+stamp(slot.end))
    .replace('TRANSP:TRANSPARENT','TRANSP:OPAQUE')
  })
 }
 return data
}

function removeWork19(i){
 if(!d.sets[i])return
 const legacy=countLegacy19(d)
 d.legacy19=legacy-Number(i<legacy)
 d.sets.splice(i,1)
 if(i===d.sets.length){delete d.restEnd;delete d.repeatAt23;until=0;$('rest').hidden=true}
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

// Each meal keeps its own allocation, including the original expiry dates.
function lots21(i){
 const list=db.lots21?.[i],total=db.food[i][3]
 if(Array.isArray(list)&&list.every(x=>x&&Number.isFinite(x.g)&&x.g>=0&&(!x.date||validDate14(x.date)))&&Math.abs(list.reduce((s,x)=>s+x.g,0)-total)<1e-6)return list.map(x=>({...x}))
 return total?[{g:total,date:expiry17(i)}]:[]
}
function sort21(list){return list.sort((a,b)=>(a.date||'z').localeCompare(b.date||'z'))}
function put21(i,list){
 if(!Array.isArray(db.lots21))db.lots21=[]
 if(!Array.isArray(db.exp17))db.exp17=db.food.map((_,j)=>expiry17(j))
 const a=db.lots21[i]=sort21(list.filter(x=>x.g>1e-8))
 db.food[i][3]=Math.round(a.reduce((s,x)=>s+x.g,0)*1e6)/1e6
 db.exp17[i]=a[0]?.date||''
}
function take21(list,g,k){
 const used=[]
 for(const x of sort21(list)){
  if(g<=0)break
  if(x.date&&x.date<k)continue
  const n=Math.min(g,x.g)
  if(n)used.push({...x,g:n})
  x.g-=n;g-=n
 }
 return {used,missing:Math.max(0,g)}
}
function resize21(m,g){
 const i=m[4]
 if(i<0)return
 const list=lots21(i),used=m[9]||[{g:m[1],date:expiry17(i)}]
 if(!m[5]){m[5]=null;m[6]=null;m[7]=null;m[8]=null}
 if(g>m[1])used.push(...take21(list,g-m[1],day()).used)
 let diff=m[1]-g
 while(diff>1e-8&&used.length){
  const x=used.at(-1),n=Math.min(diff,x.g)
  const prior=list.find(y=>y.id&&y.id===x.id&&y.date===x.date)
  if(prior)prior.g+=n
  else list.push({...x,g:n})
  x.g-=n;diff-=n
  if(!x.g)used.pop()
 }
 m[9]=used
 put21(i,list)
}
function record21(m,i){
 if(i!=null)storeMacro27(m,product27(i))
 if(m[4]>=0){const g=m[1];m[1]=0;m[9]=[];resize21(m,g);m[1]=g}
 d.meals.push(m)
}
function validMeal21(m){
 return (m.length===10||m.length===11)&&m[4]>=0&&Array.isArray(m[9])&&m[9].every(x=>x&&Number.isFinite(x.g)&&x.g>=0&&(!x.date||validDate14(x.date)))&&Math.abs(m[9].reduce((s,x)=>s+x.g,0)-m[1])<1e-5
}
function reserve21(plan){
 const stock=db.food.map((_,i)=>lots21(i)),missing={}
 function use(j,k,count){
  for(const [id,g] of recipes[j][1]){
   const i=idx(id),lack=take21(stock[i],count*g,k).missing
   if(lack>1e-6&&k>=db.week)missing[i]=(missing[i]||0)+lack
  }
 }
 for(const week of [...new Set([monday(0),db.week])]){
  if(week>db.week)continue
  const selected=week===db.week
  const first=week>day()?week:day()
  counts16(selected?db.qty:db.weeks?.[week]).forEach((n,j)=>{if(n)use(j,first,n)})
  for(const k of dates16(week))if(k>=day())for(const x of (selected?plan:db.calendar)[k]||[])if(!x.batch)use(x.j,k,1)
 }
 return Object.entries(missing).map(([i,g])=>[i,db.food[i][3]+g])
}
function fridge21(){
 const items=db.food.map((_,i)=>i).sort((a,b)=>Number(!!db.food[b][3])-Number(!!db.food[a][3])||(expiry17(a)||'z').localeCompare(expiry17(b)||'z'))
 return card('<h2 id="fridge21">Lodówka</h2><p>Najpierw zużywasz zapasy z najkrótszym terminem. Wpisz 0 g, aby usunąć opakowanie.</p>'+items.map(i=>{
 const a=lots21(i),total=stock17(i,day())
 return fold(esc(db.food[i][0])+' · '+fmt(total)+' g'+(total<db.food[i][3]?' · sprawdź termin':''),form('saveLots21(this,'+i+')',[...a,{g:0,date:''}].map((x,n)=>'<small>'+(n===a.length?'Dodaj opakowanie':'Opakowanie '+(n+1)+(x.date&&x.date<day()?' · po terminie':''))+'</small>'+row(field('Gramy','g'+n,x.g),' <label>Termin<input type=date name="e'+n+'" value="'+esc(x.date)+'"></label>')).join(''),'Zapisz zapas'))
 }).join(''))
}
function saveLots21(f,i){
 const list=lots21(i)
 const next=[...list,{}].map((x,n)=>({id:x.id||Date.now()+'-'+n,g:num(f,'g'+n),date:f.elements['e'+n].value}))
 if(next.some(x=>!Number.isFinite(x.g)||x.g<0||x.g>1e7||x.date&&!validDate14(x.date)))return alert('Sprawdź ilość i datę.')
 put21(i,next);save();render();jump20('#fridge21');if(!dirty18)flash20('Zapisano zapas')
}
function pack21(i,g){
 const size=db.pack21?.[i],need=Math.max(0,Math.round((g-db.food[i][3])*1e6)/1e6)
 return Number.isFinite(size)&&size>0?Math.ceil(need/size)*size:need
}
async function purchase21(i,g){
 const epoch=profileEpoch,before=baseline,n=pack21(i,g)
 if(!await ask('Dodać '+fmt(n)+' g do lodówki bez terminu ważności?')||epoch!==profileEpoch||before!==baseline||!fresh())return
 const size=Number(db.pack21?.[i])||n,count=Math.round(n/size),stamp=Date.now();put21(i,[...lots21(i),...Array.from({length:count>0&&count<=100?count:1},(_,j)=>({id:stamp+'-'+j,g:count>0&&count<=100?size:n,date:''}))]);save();render();jump20('#shop16')
}
function preference21(j){
 const v=db.taste21?.[j]
 return ['auto','more','less','ignore'].includes(v)?v:'auto'
}
function taste21(j,x){
 if(db.mute17)return 0
 return {auto:bias17(x),more:-.22,less:.4,ignore:0}[preference21(j)]
}
function remember21(f){
 db.taste21=recipes.map((_,j)=>f.elements['pref'+j].value)
 save();render();jump20('#memory21');if(!dirty18)flash20('Zapisano preferencje')
}
function preferences21(){
 const history=memory17()
 return fold('Zmień preferencje dań','<p>Automatycznie uwzględniam wpisy z 28 dni. „Bez wpływu” ignoruje historię. Powrót do „Automatycznie” usuwa ręczny wybór.</p>'+form('remember21(this)',recipes.map(([name],j)=>'<label>'+esc(name)+' · '+history[j].eat+' porcji, '+history[j].pass+' pominięć<select name=pref'+j+'>'+['auto','more','less','ignore'].map((v,n)=>'<option value="'+v+'" '+(preference21(j)===v?'selected':'')+'>'+['Automatycznie','Częściej','Rzadziej','Bez wpływu'][n]+'</option>').join('')+'</select></label>').join(''),'Zapisz wybór dań'))
}
function review21(){
 const days=dates16(daysAgo16(6)),r=report7(),past=days.map(k=>db.days[k]).filter(Boolean)
 const nights=past.filter(x=>Number.isFinite(x.sleep)).length
 const food=past.filter(x=>x.meals.length)
 const planned=days.flatMap(slots16),done=planned.filter(x=>x.batch).length
 const next=dates16(day()).find(k=>/^Plan /.test(workout16(k)))
 const swaps=swapSummary22(days)
 const question=food.length<4?'Co utrudniało wpisywanie posiłków?':done<planned.length?'Które posiłki chcesz zamienić?':'Co warto powtórzyć w kolejnym tygodniu?'
 return card('<small>PRZEGLĄD · OSTATNIE 7 DNI</small><h2>'+r.sessions+' sesji · '+r.sets+' serii</h2><p>Sen wpisany przez '+nights+' z 7 nocy. Dni z posiłkami · '+food.length+'/7.'+(planned.length?' Z planu zapisano '+done+' z '+planned.length+' porcji.':'')+'</p>'+
 (next?'<p>'+workout16(next)+' · '+next+' '+slotLabel20(next)+'</p>':'<p>Brak wolnej sesji w ciągu 7 dni.</p>')+
 (swaps?fold('Zamiany i wykonane serie',swaps):'')+
 propose22()+weeklyAction21()+fold('Rozmowa tygodniowa',form('answer21(this)','<label>Co było największą przeszkodą?<select name=intent>'+['time','food','log'].map((v,i)=>'<option value="'+v+'" '+(db.intent21?.[monday(0)]===v?'selected':'')+'>'+['Brak czasu na siłownię','Zakupy i gotowanie','Regularne wpisy'][i]+'</option>').join('')+'</select></label><label>'+question+'<textarea name=answer maxlength=300 rows=3>'+esc(db.answers21?.[monday(0)]||'')+'</textarea></label><small>Odpowiedź trafia do dziennika i jego kopii. Nie wysyłam jej do AI.</small>','Zapisz odpowiedź')+

 (db.answers21?.[daysAgo16((new Date(day()+'T12:00').getDay()+6)%7+7)]?'<p>W poprzednim tygodniu · '+esc(db.answers21[daysAgo16((new Date(day()+'T12:00').getDay()+6)%7+7)])+'</p>':'')))
}
function answer21(f){
 delete d.skip22;db.intent21={...db.intent21,[monday(0)]:f.elements.intent.value}
 db.answers21={...db.answers21,[monday(0)]:f.elements.answer.value.trim().slice(0,300)}
 save();render();jump20('#weekly21');if(!dirty18)flash20('Zapisano odpowiedź')
}
function payload21(question){
 return {...coachContext17(),question,week:report7(),energy:d.feel,pain:!!d.pain,sessions:db.log.slice(0,3).map(l=>({date:l.date,sets:l.sets.slice(0,16),pain:!!l.pain}))}
}
function previewAI21(){
 const data=payload21($('question7').value.trim()||'Podsumuj postęp i wskaż co obserwować.')
 $('reply7').textContent=JSON.stringify(data,null,2)
}
function priorMenu21(){
 const prev=new Date(Date.parse(db.week)-604800000).toISOString().slice(0,10)
 const days=dates16(prev),planned=days.flatMap(slots16)
 if(!planned.length)return ''
 const logged=days.flatMap(k=>groups16(db.days[k]?.meals||[])).filter(x=>x.recipe!=null)
 return fold('Powtórz poprzedni tydzień','<p>Zaplanowano '+planned.length+' porcji. Zapisano z planu '+planned.filter(x=>x.batch).length+'. Wszystkie wpisy przepisów · '+logged.length+'.</p>'+recipes.map(([n],j)=>{
 const a=planned.filter(x=>x.j===j).length,b=logged.filter(x=>x.recipe===j).length
 return a||b?row(esc(n),a+' / '+b):''
 }).join('')+'<small>Plan / dziennik. Uzupełnię wyłącznie puste dni, pomijając wykluczone przepisy.</small>'+btn('Skopiuj do pustych dni','reuse21()','outline'))
}
async function reuse21(){
 const before=baseline,epoch=profileEpoch,week=db.week,plan={},pool=choices16()
 for(const k of dates16(week))if(k>=day()&&!slots16(k).length&&!(k===day()&&d.meals.length)){
  const prev=new Date(Date.parse(k)-604800000).toISOString().slice(0,10)
  const rows=slots16(prev).filter(x=>pool.includes(x.j)).map(x=>({j:x.j}))
  if(rows.length)plan[k]=rows
 }
 if(!Object.keys(plan).length)return alert('Brak pustych dni lub pasujących przepisów.')
 if(await ask('Skopiować '+Object.values(plan).flat().length+' porcji? '+sim17({...db.calendar,...plan}))&&before===baseline&&week===db.week&&epoch===profileEpoch&&fresh()){
 Object.assign(db.calendar,plan);save();render();jump20('#calendar16')
 }
}
function compareWeek21(){
 const before=db.snapshot21?.[db.week]
 if(!Array.isArray(before))return btn('Zapamiętaj rozkład treningów','snapshot21()','outline')
 return fold('Porównaj rozkład treningów','<div class="compare21"><b>Dzień</b><b>Poprzednio</b><b>Teraz</b>'+dates16(db.week).map((k,i)=>{
 const now=workout16(k),slot=slot20(k)
 return '<span>'+k.slice(5).split('-').reverse().join('.')+'</span><span>'+esc(before[i])+'</span><strong>'+now+(slot?.error?' · konflikt':'')+'</strong>'
 }).join('')+'</div><p>Po opuszczeniu treningu plan przesuwa się automatycznie. Godziny pozostają przypisane do dat.</p>'+btn('Zapamiętaj obecny rozkład','snapshot21()','outline'))
}
function snapshot21(){
 db.snapshot21={...db.snapshot21,[db.week]:dates16(db.week).map(workout16)}
 save();render();jump20('#calendar16')
}

function healthPanel21(){
 return fold('Historia ze Skrótów iOS','<p>Wklej maksymalnie 7 dni, po jednym wierszu w formacie data;sen;kroki. Pomijam już wpisane wartości. Dane zostają w dzienniku i jego kopiach.</p>'+form('health21(this)','<textarea name=history rows=4 aria-label="Historia snu i kroków" placeholder="'+day()+';07:30;6200"></textarea><p role=status id=healthResult21></p>','Sprawdź dane'))
}
function parseHealth21(text){
 const result=[],dates=dates16(daysAgo16(6))
 for(const line of text.trim().split(/\r?\n/)){
  const m=line.trim().match(/^(\d{4}-\d{2}-\d{2})\s*;\s*(\d{1,2}):(\d{2})\s*;\s*(\d{1,6})$/)
  if(!m||!dates.includes(m[1])||+m[3]>59||+m[2]*60+ +m[3]>1440||result.some(x=>x.k===m[1]))throw Error('Sprawdź format, powtórzone daty i zakres ostatnich 7 dni.')
  const k=m[1],old=db.days[k],item={k}
  if(old?.sleep==null)item.sleep=Math.round((+m[2]+Number(m[3])/60)*100)/100
  if(old?.steps==null)item.steps=Number(m[4])
  result.push(item)
 }
 return result.filter(x=>x.sleep!=null||x.steps!=null)
}
async function health21(f){
 const before=baseline,epoch=profileEpoch
 let rows
 try{rows=parseHealth21(f.elements.history.value)}catch(e){$('healthResult21').textContent=e.message;return}
 if(!rows.length){$('healthResult21').textContent='Wszystkie wartości są już w dzienniku.';return}
 if(!await ask(rows.map(x=>x.k+(x.sleep!=null?' · '+x.sleep+' h':'')+(x.steps!=null?' · '+x.steps+' kroków':'')).join(' / '),undefined,'Uzupełnij','Anuluj')||before!==baseline||epoch!==profileEpoch||!fresh())return
 for(const {k,...values} of rows)Object.assign(db.days[k]??={meals:[],sets:[]},values)
 save();render();if(!dirty18)flash20('Uzupełniono dni · '+rows.length)
}
function advice21(){
 const status=workout16(day()),pair=db.windows20?.[day()],slot=slot20(day())
 if(d.sets.length||!status.startsWith('Plan ')||d.pain||rest16())return ''
 if(slot?.error){
  const limit=time20(pair[1])-time20(pair[0]),short=short17(limit)
  const canFit=new Date(day()+'T'+pair[0])>new Date()&&minutes17(short,d.easy17)<=limit&&short.length<session17().length
  return card('<b>'+esc(slot.error)+'</b><p>'+(canFit?'W oknie zmieścisz '+short.length+' ćw. · '+short.map(esc).join(', '):'Zmień godziny albo zaznacz dziś jako zajęte.')+'</p>'+(canFit?btn('Skróć tylko dziś','mode17('+limit+')','main'):'')+btn('Zmień dostępność','upcoming20()','outline'))
 }
 if(break17()>=7&&!d.easy17)return card('<b>'+break17()+' dni od treningu</b><p>Możesz wrócić z jedną serią na ćwiczenie. W każdej chwili przywrócisz pełny plan w Treningu.</p>'+btn('Wybierz spokojny powrót','mode17(-1)','outline'))
 return ''
}
function weeklyAction21(){
 const key=monday(0),mode=db.intent21?.[key]
 if(!mode)return ''
 if(mode==='time')return '<p>Masz mniej czasu? Zaznacz zajęte dni. Przesunę treningi i pokażę zmiany.</p>'+btn('Dostosuj tydzień','upcoming20()','outline')
 if(mode==='food')return '<p>Zacznij od brakujących produktów. Sprawdź najpierw to, co masz w domu.</p>'+btn('Sprawdź zakupy','quick20(5)','outline')
 return '<p>Najbliższy krok to wpis do dziennika. Na tej podstawie dopasuję kolejną propozycję.</p>'+btn('Dodaj posiłek','quick20(0)','outline')
}

// Substitutions live with the session. A ranking rule requires explicit consent.
function track22(i,from,to){
 const reason=$('why19-'+i)?.value
 const list=d.pending22??=[]
 const previous=list.find(x=>x.to===from)
 if(previous)list.splice(list.indexOf(previous),1)
 const origin=previous?.from||from
 if(origin!==to)list.push({from:origin,to,target:target17(),reason:reasons19().includes(reason)?reason:''})
}
function sessionSwaps22(){
 return (d.pending22||[]).filter(x=>session17().includes(x.to)).map(x=>({...x,target:target17()}))
}
function swaps22(days){
 const rows=[]
 function add(date,items,sets,open){
  for(const x of items||[])rows.push({...x,date,open,count:sets.filter(s=>s[0]===x.to).length})
 }
 for(const l of db.log)if(days.includes(l.date))add(l.date,l.changes22,l.sets,false)
 if(days.includes(day()))add(day(),sessionSwaps22(),d.sets,true)
 return rows
}
function swapSummary22(days){
 const rows=swaps22(days).map(x=>'<p><small>'+esc(x.date)+(x.open?' · w toku':'')+'</small><br>'+esc(x.from)+' → '+esc(x.to)+'<br><b>Serie · '+x.count+' / '+x.target+'</b>'+(x.reason?' · '+esc(x.reason):'')+'</p>')
 for(const k of days)for(const x of db.days[k]?.swaps19||[]){
  rows.push('<p>'+esc(k)+' · '+esc(x.from)+' → '+esc(x.to)+'<br><small>'+esc(x.reason)+' · starszy wpis bez przypisania do sesji</small></p>')
 }
 return rows.join('')
}
function rules22(){return db.rules22||[]}
function rule22(n){return rules22().find(x=>x.from===n)}
function evidence22(){
 const days=Array.from({length:28},(_,i)=>daysAgo16(i))
 const pairs=[]
 for(const x of swaps22(days)){
  if(x.open||!x.count||x.reason!=='Wolę ten wariant')continue
  let pair=pairs.find(p=>p.from===x.from&&p.to===x.to)
  if(!pair)pairs.push(pair={from:x.from,to:x.to,dates:[]})
  if(!pair.dates.includes(x.date))pair.dates.push(x.date)
 }
 return pairs.filter(x=>x.dates.length>=2&&db.plan.flat().includes(x.from)&&group17(x.from)&&group17(x.from)===group17(x.to)).sort((a,b)=>b.dates.length-a.dates.length)
}
function proposals22(){
 return evidence22().filter(x=>!rule22(x.from)&&!db.hidden22?.some(h=>h.from===x.from&&h.to===x.to&&h.until>=day()))
}
function propose22(){
 const x=proposals22()[0]
 if(!x)return ''
 return '<div class="coach22"><small>PAMIĘĆ TRENERA</small><h2>'+esc(x.to)+' jako pierwszy wybór?</h2><p>Przy ćwiczeniu „'+esc(x.from)+'” wybierasz ten zamiennik. Liczę dni z wykonaną serią i powodem „Wolę ten wariant”.</p><p><b>'+x.dates.length+' dni</b> · '+x.dates.join(', ')+'</p><small>Przesunę go na początek listy zamienników. Stały plan pozostanie bez zmian.</small>'+btn('Zapamiętaj wybór','decide22(1)','main')+btn('Pomiń na 28 dni','decide22(0)','outline')+'</div>'
}
function decide22(yes){
 const x=proposals22()[0]
 if(!x)return
 if(yes)db.rules22=[...rules22(),{from:x.from,to:x.to,date:day(),enabled:true}]
 else db.hidden22=[...(db.hidden22||[]).filter(h=>h.until>=day()),{from:x.from,to:x.to,until:new Date(Date.parse(day())+27*86400000).toISOString().slice(0,10)}]
 save();render();if(!dirty18)flash20(yes?'Zapisano w pamięci trenera':'Pominięto na 28 dni')
}
function variants22(n){
 return candidates17(n).filter(t=>group17(n)&&group17(t)===group17(n))
}
function manage22(){
 const evidence=evidence22()
 const list=rules22().map((r,i)=>{
  const dates=evidence.find(x=>x.from===r.from&&x.to===r.to)?.dates||[]
  const variants=variants22(r.from)
  return '<hr><b>'+esc(r.from)+' → '+esc(r.to)+'</b><p>'+(r.enabled?'Aktywne':'Wstrzymane')+' · zapisano '+esc(r.date)+'</p><small>'+(dates.length?'Potwierdzone wybory · '+dates.join(', '):'Własna decyzja. Brak powtarzalnych wyborów z 28 dni.')+'</small>'+
   (variants.length?form('editRule22(this,'+i+')','<label>Pierwszy zamiennik<select name=variant>'+variants.map((v,j)=>'<option value="'+j+'" '+(r.to===v?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>','Zapisz zamiennik'):'')+
   row(btn(r.enabled?'Wstrzymaj':'Wznów','ruleAction22('+i+',0)','chip'),btn('Usuń wybór','ruleAction22('+i+',1)','chip'))
 }).join('')
 const hidden=(db.hidden22||[]).filter(h=>h.until>=day())
 return '<div id="rules22"><h2>Zapamiętane zamienniki</h2>'+ (list||'<p>Po dwóch dniach z tym samym wyborem i powodem „Wolę ten wariant” zapytam, czy go zapamiętać. Zajęty sprzęt nie wpływa na kolejność.</p>')+
 (hidden.length?btn('Przywróć pominięte propozycje ('+hidden.length+')','ruleAction22(0,2)','outline'):'')+'</div>'
}
function redraw22(){
 save();render();jump20('#rules22')
}
function editRule22(f,i){
 const r=rules22()[i],v=r&&variants22(r.from)[num(f,'variant')]
 if(!v)return
 r.to=v;r.date=day();r.enabled=true;redraw22()
}
function ruleAction22(i,mode){
 const r=rules22()[i]
 if(mode===2)db.hidden22=[]
 else if(!r)return
 else if(mode===1){
  db.rules22=rules22().filter(x=>x!==r)
  db.hidden22=[...(db.hidden22||[]),{from:r.from,to:r.to,until:new Date(Date.parse(day())+27*86400000).toISOString().slice(0,10)}]
 }else r.enabled=!r.enabled
 redraw22()
}
function validMemory22(obj){
 const name=x=>typeof x==='string'&&x.trim()&&x.length<=80
 const pairs=(a,check)=>a==null||Array.isArray(a)&&a.every(x=>name(x?.from)&&name(x?.to)&&check(x))
 return pairs(obj.rules22,x=>validDate14(x.date)&&typeof x.enabled==='boolean')&&pairs(obj.hidden22,x=>validDate14(x.until))
}
function validSwaps22(a){
 return a==null||Array.isArray(a)&&a.every(x=>[x?.from,x?.to].every(n=>typeof n==='string'&&n.trim()&&n.length<=80)&&[1,2].includes(x.target)&&(x.reason===''||reasons19().includes(x.reason)))
}

function why22(j,planned){
 const h=memory17()[j],v=taste21(j,h)
 const bias=db.mute17?'Dopasowanie wyłączone':({ignore:'Historia bez wpływu',more:'Twój wybór · częściej',less:'Twój wybór · rzadziej'})[preference21(j)]||(v<0?'Historia podnosi pozycję':v>0?'Historia obniża pozycję':'Historia bez wpływu')
 return fold('Dlaczego to danie?','<p>'+(planned?'Masz je w planie na dziś. ':'')+'Porównuję dostępne składniki, pozostałą energię i białko z innymi daniami.</p><p>'+bias+'. W ciągu 28 dni zapisano '+h.eat+' porcji i '+h.pass+' pominięć.</p>'+btn('Zmień preferencje dań','openTaste22()','outline'))
}
function openTaste22(){
 go(3);jump20('#memory21')
 const panel=document.querySelector?.('#memory21 details')
 if(panel)panel.open=true
}
function action22(){
 const week=monday(0),mode=db.intent21?.[week]
 if(!['time','food','log'].includes(mode)||d.sets.length||d.skip22===mode)return ''
 let message,label,action
 if(mode==='time'){
  if(rest16()||workout16(day()).startsWith('✓')||slot20(day())?.error||d.order17||d.easy17||break17()>=7)return ''
  const short=short17(25),minutes=minutes17(short)
  if(workout16(day()).startsWith('Plan ')&&minutes<=25&&short.length<session17().length){
   message='W tym tygodniu brakuje Ci czasu. Dziś możesz skrócić trening z '+minutes17(session17())+' do ok. '+minutes+' min. W planie zostaną '+short.map(esc).join(', ')+'.'
   label='Skróć tylko dziś';action='mode17(25)'
  }else{
   message='W przeglądzie wskazujesz brak czasu. Sprawdź najbliższą sesję i wolne godziny.'
   label='Dostosuj tydzień';action='upcoming20()'
  }
 }else if(mode==='food'){
  const ready=choices20().find(x=>!x.missing.length)
  if(ready){
   message='Chcesz uprościć gotowanie. Masz składniki na danie „'+esc(ready.name)+'” · '+ready.energy+' kcal.'
   label='Pokaż przepis';action='recipe22('+ready.j+')'
  }else{
   message='W przeglądzie wskazujesz zakupy i gotowanie. Sprawdź listę po odjęciu zapasów.'
   label='Sprawdź zakupy';action='quick20(5)'
  }
 }else{
  if(d.meals.length)return ''
  const n=dates16(daysAgo16(6)).filter(k=>db.days[k]?.meals?.length).length
  message='Chcesz regularniej zapisywać posiłki. Dni z wpisami w ostatnim tygodniu · '+n+'/7. Dziś jeszcze nic nie wpisano.'
  label='Dodaj pierwszy posiłek';action='quick20(0)'
 }
 return '<section class="coach22"><small>Z ROZMOWY TYGODNIOWEJ</small><p>'+message+'</p>'+btn(label,action,'main')+btn('Pomiń dziś','skip22()','outline')+'</section>'
}
function skip22(){
 d.skip22=db.intent21?.[monday(0)];save();render()
}
function recipe22(j){
 const el=$('recipe22')
 if(!el||!choices20().some(x=>x.j===j))return
 $('dailyFood22').hidden=true
 el.innerHTML=btn('Wróć do propozycji','renderFood22()','chip')+mealTip20(j,slots16(day()).some(x=>x.j===j&&!x.batch),Math.max(0,db.goals[1]-sum(3)))
 const details=el.querySelector('details')
 if(details)details.open=true
 jump20('#recipe22')
}

function renderFood22(){ $('recipe22').innerHTML='';$('dailyFood22').hidden=false;jump20('#dailyFood22') }

// Mobile navigation and quick entry
function icon23(path){
 return '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
}
function appearance23(){
 return ['forest','simple','sport'][db.look23]||'sport'
}
function moon29(){
 return '<button type="button" aria-label="Tryb nocny" data-action="toggle17(1)">'+icon23('M20.9 13.5A9 9 0 0 1 10.5 3.1A9 9 0 1 0 20.9 13.5Z')+'</button>'
}
function top23(){
 document.documentElement?.setAttribute?.('data-look',appearance23())
 $('tools23').innerHTML='<button aria-label="Kalendarz" data-action="upcoming20()">'+icon23('M4 5H20V21H4ZM4 10H20M8 3V7M16 3V7M8 14H10M14 14H16M8 17H10')+'</button>'+moon29()+'<button aria-label="Profil i wygląd" data-action="sheet23(1)">'+icon23('M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8M4 21V19Q4 14 12 14T20 19V21')+'</button>'
}
function close23(){if($('sheet23')?.open)$('sheet23').close()}
function sheet23(mode){
 const el=$('sheet23')
 const names=['Posiłek','Pomiary','Sen i kroki','Cardio','Skanuj produkt','Lodówka','Trening','Zakupy']
 const marks=['M4 3V9Q7 14 10 9V3M7 3V21M19 21V3Q13 7 15 13H19','M4 4H20V20H4ZM8 10Q12 6 16 10M12 12L15 9','M20 15A9 9 0 1 1 9 4A9 9 0 0 0 20 15Z','M2 12H6L9 4L14 20L17 12H22','M3 8V4H7M17 4H21V8M3 16V20H7M17 20H21V16M7 8V16M11 8V16M14 8V16M17 8V16','M5 3H19V21H5ZM5 11H19M8 7V8M8 14V16','M2 12H22M5 6V18M8 4V20M16 4V20M19 6V18','M3 5H5L8 16H19L21 8H6M9 20H10M17 20H18']
 el.innerHTML=row('<h2 id="sheetTitle23">'+(mode?'Twój profil':'Szybki wpis')+'</h2>','<button class="chip" aria-label="Zamknij" data-action="close23()">×</button>')+
 (mode?'<p>'+esc($('profile11').textContent)+'</p><p id="profile32" role="status">'+esc(session?syncLabel24():'Dziennik lokalny · bez wysyłania')+'</p><small>Wygląd aplikacji</small><div class="themes23">'+['Las','Prosty','Sport'].map((n,i)=>'<button aria-pressed="'+(appearance23()===['forest','simple','sport'][i])+'" data-action="look23('+i+')"><i></i>'+n+'</button>').join('')+'</div>'+
 nightPanel27()+btn('Niedzielny przegląd','pick23(13)','outline')+native40()+offline39()+btn('Plan i cele','pick23(8)','outline')+btn('Konto i kopie','pick23(9)','outline')+btn('Import ze Skrótów iOS','pick23(12)','outline')+btn('Pamięć trenera','pick23(10)','outline')+btn('Pliki i odzyskiwanie','pick23(11)','outline')+(window.grizzlyIOS?'':'<button class="outline" id="check29" data-action="updateApp()">Sprawdź aktualizacje</button>')+'<small>GRIZZLY 0.45 · <span role="status" id="state29">'+esc($('mode').textContent)+'</span></small>':
 '<div class="launch23">'+names.map((n,i)=>btn(icon23(marks[i])+n,'pick23('+i+')')).join('')+'</div>')
 if(!el.open)el.showModal()
}
function look23(i){
 db.look23=i
 save();render();sheet23(1)
 $('sheet23').querySelector('[data-action="look23('+i+')"]')?.focus()
}
function pick23(i){
 close23()
 if(i<=3)return quick20(i)
 if(i===6)return start23()
 if(i===7)return quick20(5)
 go(i===8?0:i<6?2:3)
 jump20(({4:'#ean9',5:'#fridge21',8:'form[data-send="configure13(this)"]',9:'#account16',10:'#memory21',11:'#files16',12:'#apple25',13:'#review45'})[i])
}
function start23(){
 if(!d.sets.length&&(rest16()||!workout16(day()).startsWith('Plan'))){focus16=null;return go(1)}
 const plan=session17(),last=next30(plan)
 focus16=last>=0?last:null
 go(1)
}
function intro23(){
 const hour=new Date().getHours()
 const label=d.sets.length?'Trening w toku':hour>=18?'Dobry wieczór':'Dzień dobry'
 return '<div class="intro23"><h2>'+label+'</h2><small>'+esc($('date').textContent)+'</small></div>'
}
function quickSet23(i){
 const n=session17()[i],prev=last20(n)?.set
 if(focus16!==i||!prev||prev[0]!==n||!d.sets.some(s=>s[0]===n)||drafts20.has('set:'+n))return
 if(d.repeatAt23&&Math.abs(Date.now()-d.repeatAt23)<1800)return
 d.repeatAt23=Date.now()
 working19({elements:{kg:{value:prev[1]},reps:{value:prev[2]},rir:{value:prev[3]}}},i)
}
function gym23(plan,i){
 const n=plan[i],sets=d.sets.filter(x=>x[0]===n),prev=sets.at(-1),guide=Object.hasOwn(guides,n)?guides[n]:null
 const done=plan.reduce((sum,x)=>sum+Math.min(target17(),d.sets.filter(s=>s[0]===x).length),0)
 const goal=plan.length*target17(),ready=sets.length>=target17()
 const record=d.sets.map((s,j)=>s[0]===n?row('<b>'+s[1]+' kg × '+s[2]+' · RIR '+s[3]+'</b>','<div class="editRow20">'+btn('Popraw','editSet20('+j+')','chip')+btn('Cofnij','removeSet('+j+')','chip')+'</div>'):'').join('')
 const lead=ready&&done<goal?btn('Następne ćwiczenie','focusNext16()','main'):''
 const duplicate=prev&&!ready?'<button id="same23" class="outline" data-action="quickSet23('+i+')">Powtórz · '+prev[1]+' kg × '+prev[2]+' · RIR '+prev[3]+'</button>':''
 return pending14()+'<div class="gym23">'+row('<small>'+esc(name30(plan))+'　·　'+done+' / '+goal+' serii</small>',btn('Cały plan','focusGo16(-1)','chip'))+
 '<progress max="'+goal+'" value="'+done+'"></progress>'+focusPanel16(plan)+
 row('<h1>'+esc(n)+'</h1>',guide?'<a target=_blank rel=noreferrer href="https://www.youtube.com/watch?v='+guide[0]+'">▶ Film</a>':'')+
 '<small>'+(ready?'Cel wykonany · '+sets.length+' serii':'Seria '+(sets.length+1)+' z '+target17())+'</small>'+
 (d.pain||db.log[0]?.pain||rest16()?'<p class="goal9">'+esc(advice())+'</p>':'')+
 lead+duplicate+entry19(i,n)+record+exercise26(n,i)+
 (!lead&&done<goal?btn('Następne ćwiczenie','focusNext16()','outline'):'')+
 row('<small>Przerwa</small>',[60,90,120].map(v=>btn(v+' s','pauseFor('+v+')',v===(db.pause||90)?'chip lit':'chip')).join(''))+
 btn('Zakończ trening','finish()',done===goal?'main':'outline')+
 swapPanel17(i,n)+options17(n,i)+coachPanel15(n,i)+entries19(d,true)+check19()+tools17(plan)+'</div>'
}
function updateQuick23(){
 const el=$('same23')
 if(el&&focus16!==null)el.hidden=drafts20.has('set:'+session17()[focus16])
}

// Local restore points are profile-specific and independent of cloud credentials.
function history24(){
 try{
  const a=JSON.parse(localStorage.getItem(key+'-history24')||'[]')
  return Array.isArray(a)?a.filter(x=>x&&validDate14(x.date)&&typeof x.raw==='string').slice(0,3):[]
 }catch{return []}
}
function checkpoint24(previous){
 if(!previous)return
 try{
  const history=history24()
  if(history[0]?.date===day())return
  const next=[{date:day(),raw:previous},...history]
  localStorage.setItem(key+'-history24',JSON.stringify(next.slice(0,3)))
 }catch{$('warning').textContent='Wpis zapisany. Brak miejsca na kolejny punkt przywracania. Pobierz JSON.'}
}
function historyPanel24(){
 const list=history24().map((x,i)=>{
  try{return '<p>'+esc(x.date)+' · '+esc(summary14(JSON.parse(x.raw)))+'</p>'+btn('Sprawdź kopię','restore24('+i+')','outline')}catch{return ''}
 }).join('')
 return fold('Lokalne punkty przywracania','<p>Do trzech ostatnich dni zmian. Kopia zawiera stan sprzed pierwszej zmiany tego dnia w tej przeglądarce. Wyczyszczenie danych strony usuwa również kopie.</p>'+(list||'<small>Brak wcześniejszych zapisów.</small>'))
}
function restore24(i){
 if(busy)return
 const x=history24()[i]
 if(x)return restore({files:[{text:()=>x.raw}]},baseline,'Kopia lokalna · '+x.date,()=>history24()[i]?.raw===x.raw)
}
function state24(){
 try{
  if(session){
   const s=JSON.parse(localStorage.getItem(key+'-auto24')||'null')
   if(s&&typeof s==='object'&&!Array.isArray(s))return {...s,on:s.on===true}
  }
 }catch{}
 return {}
}
function syncLabel24(){
 const s=state24()
 if(s.conflict)return 'Różne wersje · wysyłanie wstrzymane'
 if(!s.on)return 'Kopia automatyczna wyłączona'
 if(s.auth)return 'Sprawdź logowanie · zmiany lokalne'
 if(s.retry&&navigator.onLine!==false)return 'Zapisano lokalnie · ponowię wysyłanie'
 if(!s.pending&&s.checked)return 'Kopie zgodne · '+new Date(s.checked).toLocaleString('pl')
 if(s.pending)return navigator.onLine===false?'Offline · zmiany czekają na wysłanie':s.error?'Nie wysłano · ponów próbę':'Oczekuje na wysłanie'
 return s.time?'Wysłano · '+new Date(s.time).toLocaleString('pl'):'Włączono · oczekiwanie na zapis'
}
function cloudPanel24(){
 const s=state24()
 return '<div id="auto24"><p role="status" id="label24">'+esc(syncLabel24())+'</p><small>Po włączeniu wysyłam cały zapisany dziennik do Supabase. Tylko po zalogowaniu i przy otwartej aplikacji. Pobieranie pozostaje ręczne.</small>'+
 (s.on||!s.conflict?btn(s.on?'Wyłącz automatyczne kopie':'Włącz automatyczne kopie','toggle24()','outline'):'')+
 (s.on?'<button id="retry32" class="chip" data-action="retry24()" '+(s.conflict||s.auth?'hidden':'')+'>Ponów wysyłanie</button>':'')+btn('Porównaj z chmurą','compare24()','chip')+btn('Eksportuj lokalny JSON','backup()','outline')+'<small>Plik zawiera cały dziennik bez szyfrowania.</small><p id="diff24" role="status"></p></div>'
}
function writeState24(s){
 localStorage.setItem(key+'-auto24',JSON.stringify(s))
 syncStatus32()
}
function queue24(){
 if(!session)return
 try{
  const s=state24()
  if(!s.on)return
  writeState24({...s,pending:true,error:false,attempt:0,retry:false})
  schedule24()
 }catch{$('warning').textContent='Zapisano lokalnie. Sprawdź kopię w chmurze.'}
}
function schedule24(delay=3500){
 if(!session||!state24().on||state24().conflict||state24().auth||typeof setTimeout!=='function')return
 const epoch=profileEpoch
 clearTimeout(schedule24.timer)
 schedule24.timer=setTimeout(()=>{if(epoch===profileEpoch)flush24()},delay)
}
async function toggle24(){
 if(!session||busy)return
 const epoch=profileEpoch,was=state24().on
 if(!was&&state24().conflict)return compare24()
 if(!was&&!await ask('Wysyłać cały dziennik tego konta, w tym notatki, do Supabase po każdym zapisie? Pierwsza kopia obejmie obecne dane. Przerwij, jeśli chcesz najpierw pobrać dane z innego urządzenia.',undefined,'Włącz','Anuluj'))return
 if(epoch!==profileEpoch||busy||!fresh())return
 writeState24({on:!was,pending:!was,conflict:!!state24().conflict})
 render();jump20('#account16')
 if(!was)schedule24(250)
}
function retry24(){
 if(session&&state24().on&&!busy&&!state24().conflict&&!state24().auth){writeState24({...state24(),attempt:0,pending:true,error:false,retry:false});return flush24()}
}
async function flush24(){
 const s=state24()
 if(!session||!s.on||!s.pending||s.conflict||s.auth||navigator.onLine===false||dirty18||locked)return
 if(busy){schedule24();return}
 if(!fresh())return
 const epoch=profileEpoch,owner=session.user.id,vkey=versionKey(),v=Number(localStorage.getItem(vkey)),before=baseline
 if(!Number.isSafeInteger(v)||v<0){writeState24({...s,conflict:true});return}
 busy=true;flush24.running=true
 try{
  const path='rest/v1/grizzly07'+(v?'?owner=eq.'+encodeURIComponent(owner)+'&revision=eq.'+v:'')
  const rows=await api7(path,{owner,revision:v+1,payload:JSON.parse(before||JSON.stringify(db))},v?'PATCH':'POST',{Prefer:'return=representation'})
  if(epoch!==profileEpoch)return
  if(rows?.length!==1||rows[0].owner!==owner||rows[0].revision!==v+1||Number(localStorage.getItem(vkey))!==v){
   writeState24({...state24(),conflict:true,retry:false});return
  }
  localStorage.setItem(vkey,String(v+1))
  const pending=localStorage.getItem(key)!==before
  if(!state24().on)return
  writeState24({on:true,pending,time:Date.now()})
  if(pending)schedule24()
 }catch(e){
  if(epoch===profileEpoch){
   try{fail32(e)}catch{ $('warning').textContent='Brak potwierdzenia kopii. Zapisz JSON.' }
  }
 }finally{busy=false;flush24.running=false}
}

// JSON objects may come back from the database with reordered keys.
function equal32(a,b){
 if(a===b)return true
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false
 const keys=Object.keys(a)
 return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&equal32(a[k],b[k]))
}
function diff32(local,remote){
 const grouped=data=>{
  const map=new Map()
  for(const entry of data.log){
   if(!map.has(entry.date))map.set(entry.date,[])
   map.get(entry.date).push(entry)
  }
  return map
 }
 const a=grouped(local),b=grouped(remote)
 const dates=[...new Set([...Object.keys(local.days),...Object.keys(remote.days),...a.keys(),...b.keys()])].sort().reverse()
 const onlyLocal=[],onlyCloud=[],both=[]
 for(const k of dates){
  if(equal32(local.days[k],remote.days[k])&&equal32(a.get(k),b.get(k)))continue
  if(!Object.hasOwn(remote.days,k)&&!b.has(k))onlyLocal.push(k)
  else if(!Object.hasOwn(local.days,k)&&!a.has(k))onlyCloud.push(k)
  else both.push(k)
 }
 const detail=both.slice(0,3).map(k=>{
  const x=local.days[k]||{},y=remote.days[k]||{}
  const fields=[]
  const val=v=>Number.isFinite(v)?String(v):'–'
  for(const [id,title] of [['steps','kroki'],['sleep','sen (h)'],['weight','waga (kg)'],['waist','pas (cm)'],['cardio','cardio (min)'],['water27','woda (ml)']]){
   if(x[id]!==y[id])fields.push(title+' '+val(x[id])+' / '+val(y[id]))
  }
  if(!equal32(x.meals,y.meals))fields.push('posiłki')
  if(!equal32(x.sets,y.sets))fields.push('serie w toku')
  if(!equal32(a.get(k),b.get(k)))fields.push('zakończone treningi')
  return k+' · '+(fields.join(', ')||'inne dane dnia')
 })
 const show=(label,list)=>list.length?label+' ('+list.length+') · '+list.slice(0,5).join(', ')+(list.length>5?'…':''):''
 const keys=new Set([...Object.keys(local),...Object.keys(remote)])
 const names=[]
 for(const [name,fields] of [
  ['plan treningów',['plan','next','start30','increments','pause','notes26','busy17','windows20','times36']],
  ['jadłospis',['calendar','weeks','week','qty','skipRecipes','taste21','menu27']],
  ['produkty i zapasy',['food','lots21','exp17','labels27','prices','scans33','pack21','cart37']],
  ['cele',['goals','targets27']]]){
  if(fields.some(k=>!equal32(local[k],remote[k])))names.push(name)
  fields.forEach(k=>keys.delete(k))
 }
 keys.delete('days')
 if(onlyLocal.length||onlyCloud.length||both.length)keys.delete('log')
 if([...keys].some(k=>!equal32(local[k],remote[k])))names.push('pozostałe dane lub kolejność wpisów')
 return [show('Tylko tutaj',onlyLocal),show('Tylko w chmurze',onlyCloud),both.length?'Różne wpisy ('+both.length+') · tutaj / chmura\n'+detail.join('\n')+(both.length>3?'\nPozostałe dni · '+(both.length-3):''):'',names.length?'Inne różnice · '+names.join(', '):''].filter(Boolean).join('\n')
}
function syncStatus32(){
 const s=state24(),el=$('sync32')
 const text=session?syncLabel24():'Dziennik lokalny · bez wysyłania'
 for(const id of ['label24','profile32']){
  const label=$(id)
  if(label)label.textContent=text
 }
 if(el){
  el.hidden=!session||!(s.conflict||s.on&&(s.pending||s.error))
  el.textContent=el.hidden?'':text+' ›'
 }
 const push=document.querySelector?.('[data-action="push7()"]')
 if(push)push.disabled=!!s.conflict
 const retry=$('retry32')
 if(retry)retry.hidden=!!(s.conflict||s.auth)
}
function resume32(){
 syncStatus32()
 if(session&&state24().pending)schedule24(500)
}
function fail32(e){
 const s=state24()
 const auth=e.status===401||e.status===403
 const conflict=e.status===409||s.conflict
 const attempt=Math.min(4,(Number(s.attempt)||0)+1)
 const retry=s.on&&!conflict&&!auth&&attempt<=3&&(!e.status||e.status>=500||e.status===408)
 writeState24({...s,pending:!!s.on,error:true,auth,conflict:!!conflict,attempt,retry})
 if(retry)schedule24([0,5000,15000,60000][attempt])
}
function compare24(){
 if(!session||busy)return
 const epoch=profileEpoch,owner=session.user.id,before=baseline,rev=localStorage.getItem(versionKey())
 if($('diff24'))$('diff24').textContent=''
 return task7(async()=>{
  const rows=await api7('rest/v1/grizzly07?select=owner,revision,payload&owner=eq.'+encodeURIComponent(owner),undefined,'GET')
  if(epoch!==profileEpoch||!fresh()||baseline!==before||localStorage.getItem(versionKey())!==rev)return 'Dane zmieniły się podczas porównania. Spróbuj ponownie.'
  if(!Array.isArray(rows))return 'Nie rozpoznano kopii konta.'
  if(!rows.length)return 'Chmura jest pusta.'
  const row=rows[0],remote=row?.payload
  if(rows.length!==1||row.owner!==owner||!Number.isSafeInteger(row.revision)||row.revision<1||!remote?.days||!Array.isArray(remote.log)||!Array.isArray(remote.plan)||typeof remote.days!=='object'||Array.isArray(remote.days)||!Object.entries(remote.days).every(([k,v])=>validDate14(k)&&Array.isArray(v?.sets)&&Array.isArray(v?.meals))||!remote.log.every(l=>validDate14(l?.date)&&Array.isArray(l.sets)))return 'Nie rozpoznano kopii konta.'
  const local=JSON.parse(before||JSON.stringify(db))
  const diff=diff32(local,remote)
  const info='Urządzenie · '+summary14(local)+'\nChmura nr '+row.revision+' · '+summary14(remote)+'\n'+(diff||'Zapisane dane są identyczne.')
  if(!diff&&(!Number.isSafeInteger(Number(rev))||row.revision>=Number(rev))){
   localStorage.setItem(versionKey(),String(row.revision))
   writeState24({on:!!state24().on,pending:false,checked:Date.now()})
  }else if(row.revision!==Number(rev)&&diff){
   writeState24({...state24(),conflict:true,retry:false})
  }
  if($('diff24'))$('diff24').textContent=info+(diff?'\nPobranie zastąpi cały dziennik. Najpierw wyeksportuj lokalny JSON.':'')
  return 'Porównano kopie. Nie zmieniono wpisów.'
 })
}
window.addEventListener('online',resume32)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)resume32()})
window.addEventListener('offline',syncStatus32)

// Shortcuts exchange. No direct access to Apple Health or the calendar.
function panel25(){
 const rows=dates16(daysAgo16(6)).reverse().map(k=>{
  const a=db.days[k]
  if(!a||![a.pulse25,a.km25].some(Number.isFinite))return ''
  return '<p>'+esc(k)+' · '+[Number.isFinite(a.pulse25)?a.pulse25+' ud./min':'',Number.isFinite(a.km25)?a.km25+' km':''].filter(Boolean).join(' · ')+'</p>'
 }).join('')
 return card('<h2 id="apple25">Dane ze Skrótów iOS</h2><p>Wczytaj tekst lub plik z maksymalnie 31 ostatnich dni. Przy imporcie uzupełnię wyłącznie puste pola.</p>'+
 fold('Format danych i przykład','<p>Jeden wiersz na dzień. Kolejno data, sen w godzinach i minutach, kroki, masa w kg, tętno spoczynkowe w ud./min, dystans w km. Oddzielaj pola średnikiem. Brakującą wartość zostaw pustą.</p><code>'+day()+';07:30;6200;105,2;62;4,6</code><p>Zadziała też dotychczasowy format trzech kolumn. To plik przygotowany przez Skróty, bez importu całego archiwum Zdrowia.</p>'+btn('Pobierz szablon CSV','template25()','outline'))+
 '<label>Wybierz CSV lub TXT<input id="file25" type=file accept=".txt,.csv,text/plain,text/csv"></label>'+
 '<label>Lub wklej dane<textarea id="text25" rows="3" placeholder="'+day()+';07:30;6200"></textarea></label>'+btn('Sprawdź przed importem','preview25()','outline')+'<div role="status" id="review25"></div>'+
 (rows?fold('Tętno i dystans · ostatnie 7 dni',rows):''))
}
function template25(){
 file16('GRIZZLY-skroty.csv','text/csv;charset=utf-8','data;sen;kroki;kg;tetno;km\r\n'+dates16(daysAgo16(6)).map(k=>k+';;;;;').join('\r\n'))
}
function parse25(text){
 if(text.length>24000)throw Error('Zbyt duży plik.')
 const seen=new Set(),rows=[]
 const number=(s,min,max,integer)=>{const n=Number(s.replace(',','.'));if(!/^\d+([.,]\d+)?$/.test(s)||n<min||n>max||integer&&!Number.isSafeInteger(n))throw Error();return n}
 const lines=text.trim().split(/\r?\n/)
 for(const [i,line] of lines.entries()){
  if(!line.trim()||i===0&&line.trim()==='data;sen;kroki;kg;tetno;km')continue
  const cells=line.split(';').map(s=>s.trim()),[k,sleep,steps,kg,pulse,km]=cells
  if(!validDate14(k)||k<daysAgo16(30)||k>day()||cells.length<3||cells.length>6)throw Error('Wiersz '+(i+1)+' · sprawdź datę i liczbę kolumn.')
  if(seen.has(k))throw Error('Powtórzona data · '+k)
  seen.add(k)
  const values={},kept=[]
  try{
   if(sleep){
    const m=sleep.match(/^(\d{1,2}):(\d{2})$/)
    if(!m||+m[2]>59||+m[1]*60+ +m[2]>1440)throw Error()
    values.sleep=Math.round((+m[1]+Number(m[2])/60)*100)/100
   }
   if(steps)values.steps=number(steps,0,999999,true)
   if(kg)values.weight=number(kg,.01,999)
   if(pulse)values.pulse25=number(pulse,1,400,true)
   if(km)values.km25=number(km,0,2000)
  }catch{throw Error('Wiersz '+(i+1)+' · sprawdź liczby i format snu HH:mm.')}
  for(const name of Object.keys(values))if(db.days[k]?.[name]!=null){kept.push(name);delete values[name]}
  if(Object.keys(values).length||kept.length)rows.push({k,values,kept})
 }
 return rows
}
async function file25(input){
 const f=input.files[0],epoch=profileEpoch
 if(!f)return
 if(f.size>24000){$('review25').textContent='Wybierz mniejszy plik do 24 kB.';return}
 try{
  const text=await f.text()
  if(epoch!==profileEpoch||!input.isConnected)return
  $('text25').value=text;preview25()
 }catch{if(input.isConnected)$('review25').textContent='Nie mogę odczytać pliku.'}
}
function preview25(){
 const el=$('review25'),text=$('text25').value
 delete el.dataset.approved
 try{
  const rows=parse25(text),labels={steps:'kroki',sleep:'sen (h)',weight:'masa (kg)',pulse25:'tętno (ud./min)',km25:'dystans (km)'}
  const count=rows.reduce((n,r)=>n+Object.keys(r.values).length,0)
  if(!count){el.textContent='Brak nowych wartości do zapisania.';return}
  el.innerHTML=rows.map(({k,values,kept})=>'<p><b>'+esc(k)+'</b><br>'+Object.entries(values).map(([name,v])=>labels[name]+' · '+v).join('<br>')+(kept.length?'<br><small>Pozostawiam obecne dane · '+kept.map(n=>labels[n]).join(', ')+'</small>':'')+'</p>').join('')+btn('Zapisz nowe wartości ('+count+')','apply25()','main')
  el.dataset.approved=JSON.stringify(rows)
 }catch(e){el.textContent=e.message}
}
function apply25(){
 let rows
 try{rows=parse25($('text25').value)}catch{return preview25()}
 if($('review25').dataset.approved!==JSON.stringify(rows))return preview25()
 for(const {k,values} of rows)Object.assign(db.days[k]??={meals:[],sets:[]},values)
 save();render();jump20('#apple25');if(!dirty18)flash20('Zaimportowano nowe wartości')
}
async function calendar25(contents){
 const epoch=profileEpoch,week=db.week,raw=baseline
 const fingerprint=contents.replace(/^DTSTAMP:.*$/gm,'')
 const prior=db.calendar25?.[week]
 if(prior&&!await ask((prior===fingerprint?'Ten sam plan był już eksportowany.':'Plan zmienił się od ostatniego eksportu.')+' Kolejny import może utworzyć duplikaty. Sprawdź wcześniejsze wpisy w Kalendarzu.',undefined,'Pobierz ponownie','Anuluj'))return
 if(epoch!==profileEpoch||raw!==baseline||week!==db.week||!fresh())return
 file16('GRIZZLY-plan-'+week+'.ics','text/calendar;charset=utf-8',contents)
 db.calendar25={[monday(0)]:db.calendar25?.[monday(0)],[monday(1)]:db.calendar25?.[monday(1)],[week]:fingerprint}
 save()
}

// In-session exercise history. Only compare matching loads for one named exercise.
function note26(n){
 return (Array.isArray(db.notes26)?db.notes26:[]).find(x=>x?.name===n&&typeof x.text==='string')?.text||''
}
function saveNote26(f,i){
 const n=session17()[i],value=f.elements.equipment.value.trim().slice(0,200)
 if(!n||f.dataset.exercise!==n)return
 db.notes26=(Array.isArray(db.notes26)?db.notes26:[]).filter(x=>x?.name!==n)
 if(value)db.notes26.push({name:n,text:value})
 save();render()
 if(!dirty18)flash20(value?'Zapisano ustawienia sprzętu':'Usunięto notatkę')
}
function history26(n){
 const points=[]
 for(const l of db.log.slice().sort((a,b)=>b.date.localeCompare(a.date))){
  const sets=l.sets.filter(s=>s[0]===n)
  if(!sets.length)continue
  points.push({date:l.date,sets,pain:l.pain})
  if(points.length===6)break
 }
 return points
}
function compare26(points){
 if(points.length<2)return 'Do porównania potrzebuję dwóch zakończonych sesji tego ćwiczenia.'
 const [a,b]=points
 const common=a.sets.filter(s=>b.sets.some(t=>t[1]===s[1])).map(s=>s[1])
 if(!common.length)return 'Inne ciężary w ostatnich dwóch sesjach. Sprawdź zapisane serie poniżej.'
 const kg=Math.max(...common)
 const best=p=>Math.max(...p.sets.filter(s=>s[1]===kg).map(s=>s[2]))
 return 'Najwięcej powtórzeń przy '+kg+' kg · '+best(b)+' → '+best(a)+'. Porównuję dwie ostatnie sesje, bez oceny techniki i wysiłku.'
}
function exercise26(n,i){
 const tag=tag18(n),points=history26(n),note=note26(n)
 const rows=points.map(p=>'<p><b>'+esc(p.date)+'</b>'+p.sets.map(s=>'<br>'+s[1]+' kg × '+s[2]+' · RIR '+s[3]).join('')+'</p>').join('')
 const setting='<form data-send="saveNote26(this,'+i+')" data-exercise="'+esc(n)+'"><label>Ustawienia sprzętu<textarea name="equipment" maxlength="200" rows="2" placeholder="Np. siedzisko 4, uchwyt neutralny">'+esc(note)+'</textarea></label><small>Zapisuję w dzienniku i jego kopiach. Nie dołączam do pytań do AI. Wyczyść pole i zapisz, aby usunąć.</small><button class="main">Zapisz notatkę</button></form>'
 return '<div class="exercise26">'+(note?'<p>'+esc(note)+'</p>':'')+fold('Karta ćwiczenia'+(tag?' · '+esc(tag.primary):''),(tag?.secondary.length?'<p>Partie pomocnicze · '+tag.secondary.map(esc).join(', ')+'</p>':'')+setting+'<h3>Ostatnie sesje</h3><p>'+compare26(points)+'</p>'+rows)+'</div>'
}

// Appearance is independent of the selected visual theme.
function night27(){
 return db.system27?!!window.matchMedia?.('(prefers-color-scheme: dark)').matches:!!db.dark17
}
function paintNight27(){
 const dark=night27()
 const moon=document.querySelector?.('#tools23 [data-action="toggle17(1)"]')
 moon?.setAttribute?.("aria-pressed",String(dark))
 moon?.setAttribute?.("title",dark?"Wyłącz tryb nocny":"Włącz tryb nocny")
 document.documentElement?.classList.toggle('dark17',dark)
 document.querySelector?.('meta[name=theme-color]')?.setAttribute?.('content',dark?'#101c17':'#f6f3e9')
}
function chooseNight27(i){
 db.system27=i===2
 if(!db.system27)db.dark17=i===1
 save();paintNight27();sheet23(1)
 $('sheet23').querySelector('[data-action="chooseNight27('+i+')"]')?.focus()
}
function nightPanel27(){
 const mode=db.system27?2:db.dark17?1:0
 return '<small>Tryb wyświetlania</small><div class="modes27">'+['Jasny','Nocny','System'].map((x,i)=>'<button aria-pressed="'+(mode===i)+'" data-action="chooseNight27('+i+')">'+x+'</button>').join('')+'</div>'
}
window.matchMedia?.('(prefers-color-scheme: dark)')?.addEventListener?.('change',()=>{if(db.system27)paintNight27()})

// All nutrient entries are per 100 g or 100 ml. Missing label values stay null.
function names27(){return ['Węglowodany','Tłuszcz','Błonnik','Cukry','Sól']}
function valid27(a,goals=false){
 return Array.isArray(a)&&a.length===6&&typeof a[5]==='boolean'&&a.slice(0,5).every(n=>n===null||Number.isFinite(n)&&n>=0&&n<=(goals?10000:100))
}
function product27(i){
 if(valid27(db.labels27?.[i]))return db.labels27[i]
 const defaults=product27.defaults??=[...JSON.parse(initialDiary).food,...catalog]
 const j=defaults.findIndex(a=>a.slice(0,3).every((x,k)=>x===db.food[i]?.[k]))
 // Approximate values for generic foods. Manufacturer labels take priority.
 const a=[[3.5,.5,0],[2,74,0],[7.6,.1,1.7],[78,.8,1.4],[0,2,0],[4,.2,0],[71,1.5,3],[0,100,0],[5,.3,1.5],[2,19,0],[14,.6,6],[5,.7,6.5],[38,41,10],[60,7,10],[20,.3,2.6],[13,50,7],[52,8,3],[0,1,0],[14,1.5,3],[2.7,.2,1.2],[42,3.5,7],[1,33,0]][j]
 return a?[...a,null,null,true]:[null,null,null,null,null,false]
}
function fields27(values=[]){
 return '<div class="fields27">'+names27().map((name,i)=>field(name+' · g','macro'+i,values[i]??'','any',false)).join('')+'</div>'
}
function read27(f,goals=false){
 const a=names27().map((_,i)=>{const s=f.elements['macro'+i]?.value?.trim();return s?Number(s.replace(',','.')):null})
 if(a.some(x=>x!=null&&(!Number.isFinite(x)||x<0||x>(goals?10000:100)))||!goals&&a[3]!=null&&a[0]!=null&&a[3]>a[0]){alert('Sprawdź wartości. Cukry są częścią węglowodanów.');return null}
 return [...a,false]
}
function storeMacro27(m,a){
 if(a&&valid27(a)&&a.slice(0,5).some(x=>x!==null)){
  while(m.length<10)m.push(null)
  m[10]=a.slice()
 }
 return m
}
function totals27(items){
 const sums=[0,0,0,0,0],known=[0,0,0,0,0]
 let estimate=false
 for(const [g,a] of items){
  if(!valid27(a))continue
  for(let i=0;i<5;i++)if(a[i]!=null){sums[i]+=a[i]*g/100;known[i]++}
  if(a[5])estimate=true
 }
 return {values:sums.map((s,i)=>known[i]||!items.length?Math.round(s*100)/100:null),partial:known.map(n=>n<items.length),estimate}
}
function logged27(meals){return totals27(meals.map(m=>[m[1],m[10]]))}
function recipe27(j){return totals27(recipes[j][1].map(([id,g])=>[g,product27(idx(id))]))}
function line27(r){
 const show=i=>r.values[i]==null?'—':(r.partial[i]?'≥ ':'')+r.values[i]+' g'
 return '<small class="line27">'+(r.estimate?'≈ ':'')+'W '+show(0)+' · T '+show(1)+' · Błonnik '+show(2)+'</small>'
}
function targets27(f){
 const a=read27(f,true);if(!a)return
 db.targets27=a;save();render();jump20('#macro27')
}
function editLabel27(f){
 const i=num(f,'labelIndex'),a=read27(f)
 if(!a||!db.food[i])return
 if(!Array.isArray(db.labels27))db.labels27=[]
 const prior=product27(i)
 if(prior[5]&&a.slice(0,3).some((v,j)=>v!=null&&v===prior[j])&&!f.elements.confirmLabel.checked)a[5]=true
 db.labels27[i]=a;save();render();jump20('#macro27');if(!dirty18)flash20('Zapisano wartości dla kolejnych wpisów')
}
function labelFields27(i){
 const a=product27(i)
 return '<p>'+(a[5]?'Wartości orientacyjne. Sprawdź etykietę.':'Wpisz wartości na 100 g. Puste pole oznacza brak danych.')+'</p>'+fields27(a)+'<label><input type=checkbox name=confirmLabel> Sprawdzono z etykietą</label>'
}
document.addEventListener('change',e=>{
 if(e.target.id==='labelIndex27')$('labelFields27').innerHTML=labelFields27(Number(e.target.value))
})
function macrosPanel27(){
 const r=logged27(d.meals),targets=valid27(db.targets27,true)?db.targets27:[]
 const tile=i=>'<div><small>'+names27()[i]+'</small><strong>'+(r.values[i]==null?'—':(r.partial[i]?'≥ ':r.estimate&&i<3?'≈ ':'')+r.values[i]+' g')+'</strong>'+(targets[i]!=null?'<small>cel '+targets[i]+' g</small>':'')+'</div>'
 return '<div id="macro27"><div class="nutrients27">'+[0,1,2].map(tile).join('')+'</div>'+
 fold('Szczegóły makro i etykiety','<div class="nutrients27">'+tile(3)+tile(4)+'</div><p>≈ wartości orientacyjne · ≥ suma częściowa · — brak danych. Starsze wpisy zachowują dane z dnia dodania.</p>'+
 fold('Własne cele dzienne',form('targets27(this)',fields27(targets),'Zapisz cele makro'))+
 fold('Uzupełnij etykietę produktu',form('editLabel27(this)','<label>Produkt<select id=labelIndex27 name=labelIndex>'+db.food.map((a,i)=>'<option value="'+i+'">'+esc(a[0])+'</option>').join('')+'</select></label><div id=labelFields27>'+labelFields27(0)+'</div>','Zapisz etykietę')))+
 '</div>'
}
function menuMode27(){
 return fold('Tryb jadłospisu · '+['Zróżnicowany','Szybkie dania','Gotowanie na kilka dni','Z lodówki'][db.menu27||0],'<p>Tryb zmienia priorytety przy układaniu tygodnia. Uwzględniam też wpisane cele węglowodanów, tłuszczu i błonnika. Cukry i sól pokazuję informacyjnie. Przypięte dania i wykluczenia zostają.</p>'+['Zróżnicowany','Szybkie dania','Gotowanie na kilka dni','Z lodówki'].map((t,i)=>btn(t,'mode27('+i+')',(db.menu27||0)===i?'main':'outline')).join(''))
}
function mode27(i){db.menu27=i;save();render();jump20('#calendar16');if(!dirty18)flash20('Tryb wybrany. Ułóż tydzień, aby zastosować.')}
function mealScore27(j,uses,previous,k,left){
 const mode=db.menu27
 const repetition=mode===2?(uses[j]?-.20:0):uses[j]*.025+(previous.includes(j)?.065:0)
 const time=mode===1&&![0,3,4,5,6,13].includes(j)?.26:0
 const stock=mode===3?recipes[j][1].reduce((s,[id,g])=>s+.18*(1-Math.min(g,stock17(idx(id),k),left[idx(id)])/g),0):0
 return repetition+time+stock
}

function water27(){
 const ml=Number.isSafeInteger(d.water27)?d.water27:0
 return fold('Woda · '+ml+' ml','<div id="water27">'+row(btn('+ 250 ml','addWater27(250)','chip'),btn('+ 500 ml','addWater27(500)','chip'))+form('setWater27(this)',field('Łącznie dziś · ml','water',ml,1),'Zmień sumę')+'</div>')
}
function setWater27(f){addWater27(num(f,'water')-(d.water27||0))}
function addWater27(delta){
 const n=(d.water27||0)+delta
 if(!Number.isSafeInteger(n)||n<0||n>99999)return alert('Sprawdź liczbę mililitrów.')
 d.water27=n;save();render();jump20('#water27');if(!dirty18)flash20('Woda · '+n+' ml')
}
function balance27(items,pins,stats){
 if(!db.targets27)return ()=>0
 const actual=logged27(items)
 const goals=db.targets27.slice(0,3).map((g,i)=>{
  if(!g||actual.partial[i]||pins.some(x=>stats[x.j].partial[i]))return null
  return {i,g,left:Math.max(0,g-actual.values[i]-pins.reduce((s,x)=>s+stats[x.j].values[i],0))}
 }).filter(Boolean)
 return ids=>{
  let score=0
  for(const {i,g,left} of goals){
   if(ids.some(j=>stats[j].partial[i])){score+=.16;continue}
   const diff=left-ids.reduce((s,j)=>s+stats[j].values[i],0)
   score+=.28*(i===2?Math.max(0,diff):Math.abs(diff))/g
  }
  return score
 }
}
function dayMacros27(slots){
 if(!slots.length)return ''
 return line27(totals27(slots.flatMap(x=>recipes[x.j][1].map(([id,g])=>[g,product27(idx(id))]))))
}

// Proposals are computed synchronously on a detached journal and never saved by preview.
function planner28(){
 const rows=dates16(db.week).map((k,i)=>{
  if(k<day()||db.log.some(l=>l.date===k)||k===day()&&d.sets.length)return ''
  const pair=db.windows20?.[k]||['','']
  const label=new Date(k+'T12:00:00').toLocaleDateString('pl',{weekday:'short',day:'numeric',month:'short'})
  const skipped=Array.isArray(db.autoSkip28)&&db.autoSkip28.includes(k)
  return '<div class="avail28"><label><input type=checkbox name=off'+i+(busy17(k)&&!skipped?' checked':'')+'> '+esc(label)+' · zajęte</label>'+row(...['Od','Do'].map((n,t)=>'<label>'+n+'<input type=time name=t'+i+t+' value="'+esc(pair[t])+'" aria-label="'+n+' · '+k+'"></label>'))+'</div>'
 }).join('')
 if(!rows)return '<p>Brak wolnych dni w tym tygodniu.</p>'
 const menu=['Zachowaj posiłki','Zróżnicowany','Szybkie dania','Gotowanie na kilka dni','Z lodówki']
 return '<div id="planner28">'+fold('Zaplanuj treningi i posiłki','<p>Zaznacz dni bez siłowni. W pozostałe wpisz wolne godziny lub zostaw oba pola puste dla treningu bez godziny. Za krótkie okna pominę, zachowując dzień przerwy.</p>'+
 form('preview28(this)',rows+'<label>Jadłospis<select name=menu28>'+menu.map((t,i)=>'<option value="'+(i-1)+'">'+t+'</option>').join('')+'</select></label><small>Nowe menu zastąpi nieprzypięte propozycje. Zapisane porcje i dodatkowe zakupy pozostaną.</small>','Porównaj warianty')+'<div role=status id=result28></div>')+'</div>'
}
function proposal28(f){
 const days=dates16(db.week),old=db,dates=days.filter(k=>k>=day())
 const before=days.map(workout16),prior=sim17(db.calendar),windows={...db.windows20}
 const busy=(Array.isArray(db.busy17)?db.busy17:[]).filter(k=>!dates.includes(k))
 const skipped=[],notes=[]
 const mode=num(f,'menu28')
 if(![-1,0,1,2,3].includes(mode))throw Error('Wybierz tryb jadłospisu.')
 days.forEach((k,i)=>{
  if(k<day())return
  const off=f.elements['off'+i]
  if(!off){if(busy17(k))busy.push(k);return}
  const a=f.elements['t'+i+'0'].value,b=f.elements['t'+i+'1'].value
  if(off.checked){busy.push(k);return}
  if(!a&&!b){delete windows[k];return}
  if(!a||!b||!validWindows20({[k]:[a,b]}))throw Error(k+' · wpisz poprawny początek i koniec okna.')
  windows[k]=[a,b]
 })
 try{
  db={...old,busy17:busy,windows20:windows,calendar:{...old.calendar}}
  for(const k of dates){
   const slot=slot20(k)
   if(slot?.error){busy.push(k);skipped.push(k);notes.push(k+' · '+slot.error)}
  }
  if(mode>=0){
   db.menu27=mode
   const plan=build16()
   if(!plan||!Object.values(plan).some(x=>x.length))throw Error('Nie udało się dobrać posiłków. Sprawdź wykluczenia i cele albo zachowaj obecne posiłki.')
   Object.assign(db.calendar,plan)
  }
  const after=days.map(workout16)
  const rows=days.map((k,i)=>{
   const meals=slots16(k),slot=slot20(k)
   const label=new Date(k+'T12:00:00').toLocaleDateString('pl',{weekday:'short',day:'numeric'})
   return '<div class="day28"><b>'+label+'</b><span>'+before[i]+'</span><strong>'+after[i]+(slot?.display?'<br>'+slot.display:'')+'</strong></div>'+
    (mode>=0&&k>=day()&&meals.length?fold(meals.length+' porcji · '+totals16(meals)[0]+' kcal',meals.map(x=>'<p>'+esc(recipes[x.j][0])+(x.pin?' · przypięte':x.batch?' · zapisane':'')+'</p>').join('')):'')
  }).join('')
  const next=sim17(db.calendar)
  const available=after.some(t=>/^Plan /.test(t))
  const changes={busy17:busy,windows20:windows,autoSkip28:[...(Array.isArray(old.autoSkip28)?old.autoSkip28:[]).filter(k=>!dates.includes(k)),...skipped],calendar:db.calendar,snapshot21:{...db.snapshot21,[db.week]:before}}
  if(mode>=0)changes.menu27=mode
  const html='<h3>Obecny tydzień</h3><p>'+esc(prior)+'</p><h3>Propozycja</h3><p>'+esc(next)+'</p>'+
   '<div class="day28"><b>Dzień</b><b>Teraz</b><b>Po zmianie</b></div>'+rows+
   (notes.length?'<p>Pomijam okna</p>'+notes.map(n=>'<p>'+esc(n)+'</p>').join(''):'')+
   (!available?'<p><b>Brak kolejnych treningów w tym tygodniu.</b></p>':'')+
   '<small>Szacunki obejmują pozostałe dni. Brakujące ceny nie wchodzą do kosztu. Daty w zewnętrznym kalendarzu nie zmienią się automatycznie.</small>'
  return {changes,html}
 }finally{db=old}
}
function preview28(f){
 const el=$('result28')
 try{
  const result=proposal28(f)
  el.innerHTML=result.html+btn('Zastosuj propozycję','apply28()','main')+btn('Wróć do edycji','back28()','outline')
  el.approved28={f,epoch:profileEpoch,raw:baseline,week:db.week,stamp:JSON.stringify(result)}
  el.scrollIntoView?.({block:'start'})
 }catch(e){el.textContent=e.message;delete el.approved28}
}
function back28(){
 const el=$('result28')
 el.textContent='';delete el.approved28
 jump20('#planner28')
}
function apply28(){
 const el=$('result28'),preview=el.approved28
 if(!preview||preview.epoch!==profileEpoch||preview.week!==db.week||preview.raw!==baseline||!fresh())return
 let result
 try{result=proposal28(preview.f)}catch{return preview28(preview.f)}
 if(preview.stamp!==JSON.stringify(result)){preview28(preview.f);return}
 Object.assign(db,result.changes);save();render();jump20('#calendar16')
 if(!dirty18)flash20('Zapisano plan tygodnia')
}
document.addEventListener('input',e=>{
 if(e.target.form?.dataset?.send==='preview28(this)'){
  const el=$('result28')
  el.textContent='';delete el.approved28
 }
})

// Daily timeline. A/B remain stable identifiers for existing journals and scheduling.
function name30(plan){
 const keys=plan.map(n=>group17(n)||n)
 if(keys.length===4&&keys.includes('Dead bug')){
  if(['Wiosłowanie siedząc','Uginanie nóg','Triceps z liną'].every(n=>keys.includes(n)))return 'Plecy, tył nóg i triceps'
  if(['Ściąganie neutralne','Prostowanie nóg','Biceps na wyciągu'].every(n=>keys.includes(n)))return 'Plecy, przód nóg i biceps'
 }
 if(plan.length===1)return 'Sesja · '+plan[0]
 return plan.slice(0,2).join(' · ')+(plan.length>2?' +'+(plan.length-2):'')||'Sesja siłowa'
}
function label30(s){
 return /^Plan [AB]$/.test(s)?name30(db.plan[s.endsWith('B')?1:0]):s
}
function count30(n){return d.sets.filter(x=>x[0]===n).length}
function skipped30(n){return Array.isArray(d.skip30)&&d.skip30.includes(n)}
function skip30(i){
 const plan=session17(),n=plan[i]
 if(!n||count30(n)>=target17())return
 if(skipped30(n))d.skip30=d.skip30.filter(x=>x!==n)
 else if(next30(plan)===i)d.skip30=plan.filter(x=>x===n||skipped30(x))
 else return
 save();render()
}
function next30(plan){
 const a=plan.indexOf(d.active23)
 return a>=0&&!skipped30(plan[a])&&count30(plan[a])<target17()?a:plan.findIndex(n=>!skipped30(n)&&count30(n)<target17())
}
function base30(n){
 if(!n||!ordered31()||rest16()||d.easy17||db.log[0]?.pain||drafts20.has('set:'+n))return null
 const today=d.sets.filter(x=>x[0]===n)
 if(today.length>=target17())return null
 const recent=history26(n)[0]
 const old=recent?.sets.filter(x=>x[0]===n)
 const preset=Array.isArray(db.start30)&&db.start30.find(x=>Array.isArray(x)&&x[0]===n)
 const last=today.at(-1)
 if(!last&&recent&&(recent.pain||recent.date>=day()||!validDate14(recent.date)||Date.parse(day())-Date.parse(recent.date)>14*86400000))return null
 if(last&&(last[3]<2||last[2]<5))return null
 const value=last||old?.[0]||preset
 if(!value||!Number.isFinite(value[1])||value[1]<0||!Number.isSafeInteger(value[2])||value[2]<1||!Number.isInteger(value[3])||value[3]<0||value[3]>10)return null
 return value
}
function confirm30(i){
 const plan=session17(),n=plan[i],v=base30(n)
 if(!v||i!==next30(plan)||(!d.sets.length&&!workout16(day()).startsWith('Plan'))||Math.abs(Date.now()-(d.repeatAt23||0))<1800)return
 d.repeatAt23=Date.now()
 working19({elements:{kg:{value:v[1]},reps:{value:v[2]},rir:{value:v[3]}}},i)
}
function weights30(){
 const plan=session17()
 const box=document.createElement('dialog')
 box.className='edit20'
 box.innerHTML='<h2>Ciężary startowe</h2><p>Wpisz znane wyniki lub zostaw puste pola. Zapas to liczba powtórzeń, które zostałyby Ci po serii. Zapisany trening ma pierwszeństwo.</p>'+form('saveStart30(this)',plan.map((n,i)=>{
 const v=Array.isArray(db.start30)&&db.start30.find(x=>Array.isArray(x)&&x[0]===n)
 return '<h3>'+esc(n)+'</h3><div class="fields30">'+['kg','Powt.','Zapas'].map((l,k)=>field(l,'v'+i+'_'+k,v?v[k+1]:'',k?1:'any',false)).join('')+'</div>'
 }).join(''),'Zapisz ustawienia')+'<button type="button" class="outline">Anuluj</button>'
 box.querySelector('.outline').onclick=()=>box.close()
 box.onclose=()=>box.remove()
 document.body.appendChild(box);box.showModal()
}
function saveStart30(f){
 const plan=session17(),values=[]
 for(const [i,n] of plan.entries()){
  const a=[0,1,2].map(k=>f.elements['v'+i+'_'+k].value)
  if(a.every(x=>x===''))continue
  const [kg,r,z]=a.map(Number)
  if(a.includes('')||!Number.isFinite(kg)||kg<0||!Number.isSafeInteger(r)||r<1||!Number.isInteger(z)||z<0||z>10)return alert(n+' · uzupełnij wszystkie trzy pola, w tym zapas 0–10, albo zostaw je puste.')
  values.push([n,kg,r,z])
 }
 db.start30=[...(Array.isArray(db.start30)?db.start30:[]).filter(x=>Array.isArray(x)&&db.plan.flat().includes(x[0])&&!plan.includes(x[0])),...values]
 closeEditor20(f);save();render();flash20('Zapisano ciężary startowe')
}
function workout30(plan){
 const status=workout16(day()),active=d.sets.length>0,finished=status.startsWith('✓')
 const rest=!active&&!status.startsWith('Plan')
 const i=next30(plan),n=plan[i],v=base30(n)
 const done=plan.reduce((a,m)=>a+Math.min(count30(m),target17()),0)
 const heading=finished?'Trening zapisany':d.defer42&&!active?'Trening przełożony':rest?'Dzień przerwy':esc(name30(plan))
 const detail=rest?'Następny · '+esc(name30(db.plan[db.next])):done+' / '+(plan.length*target17())+' serii'
 const quick=!rest&&i>=0
 const skipped=plan.map((m,j)=>skipped30(m)&&count30(m)<target17()?btn('Przywróć · '+esc(m),'skip30('+j+')','alt30'):'').join('')
 const value=v?v[1]+' kg × '+v[2]+' · zapas '+v[3]:''
 const c=quick?coach15(n):null
 const changed=!!v&&c?.kg!=null&&(c.kg!==v[1]||c.reps!==v[2])
 const tools=(!active&&!rest?btn('Ustaw ciężary','weights30()','alt30'):'')+schedule42(status)
 return '<div class="wild session30"><small>'+detail+'</small><h1>'+heading+'</h1>'+
 (quick?'<p>'+esc(n)+' · seria '+(count30(n)+1)+' z '+target17()+'</p>':'')+
 (quick?insight31(n,i,changed):'')+
 (quick&&v&&c?.kg!=null?reserve41(i,c):'')+
 (changed?btn('Wpisz cel · '+c.kg+' kg × '+c.reps,'target31('+i+')','alt30'):'')+
 (quick&&v?btn((changed?'Powtórz · ':'✓ Zapisz ')+value,'confirm30('+i+')',c?.kg!=null?'alt30':''):'')+
 (!rest&&active&&i<0?btn('Zakończ trening','finish()'):'')+
 btn(rest||i<0?'Zobacz plan':quick&&v?'Zmień wynik':active?'Wróć do treningu':'▶ Rozpocznij',quick&&v?'adjust30('+i+')':'start23()',quick&&v||active&&i<0?'alt30':'')+
 (quick?btn(count30(n)?'Pomiń resztę ćwiczenia':'Pomiń ćwiczenie','skip30('+i+')','alt30'):'')+
 (!rest&&skipped?'<small>Pominięte · bez dopisywania serii</small>'+skipped:'')+
 (active?'<div class="last30"><div>Ostatnia seria · '+esc(d.sets.at(-1)[0])+' · '+d.sets.at(-1)[1]+' kg × '+d.sets.at(-1)[2]+'</div>'+btn('Popraw','editSet20('+(d.sets.length-1)+')','alt30')+btn('Cofnij','removeSet('+(d.sets.length-1)+')','alt30')+'</div>':'')+
 (tools&&v&&quick?'<details class="tools45"><summary>Ciężary i termin</summary>'+tools+'</details>':tools)+'</div>'
}
function meal30(j,pos,ratio=100){
 const suggestions=!slots16(day()).length?build16(true)?.[day()]:null
 const slot=(suggestions||slots16(day()))[pos]
 if(![50,75,100,125,150].includes(ratio)||!recipes[j]||!slot||slot.j!==j||slot.batch)return
 if(suggestions)db.calendar[day()]=suggestions
 portion(j,pos,ratio)
}
function mealRow30(x,i,suggested,rows,gaps){
 const j=x.j,[k,p]=macros16(j),batch=x.batch
 const index=batch?d.meals.findIndex(m=>m[5]===batch):-1
 const actual=batch?d.meals.filter(m=>m[5]===batch):[]
 const total=t=>actual.reduce((s,m)=>s+m[1]*m[t]/100,0)
 const label=esc(recipes[j][0])
 return '<div class="food30"><div class="row"><details><summary>'+label+'</summary><p>'+recipes[j][1].map(([id,g])=>esc(db.food[idx(id)][0])+' · '+g+' g').join('<br>')+'</p><p>'+esc(recipes[j][2])+'</p>'+
 (gaps.length?'<p>Brakuje do tej porcji<br>'+amounts31(gaps)+'</p>':'')+alternatives31(rows,i)+
 (!batch?portions43(rows,i)+(suggested?'':btn('Zapisz z opcją odjęcia zapasów','portion('+j+','+i+')','outline')):'')+'</details>'+
 (index>=0?'<button class="ate30" aria-label="Cofnij posiłek · '+label+'" data-action="undo('+index+')">✓</button>':batch?'✓':'<button aria-label="Zjedzone · '+label+'" data-action="meal30('+j+','+i+')">＋</button>')+
 '</div><small>'+(batch?'Zjedzone · ':'')+Math.round(actual.length?total(2):k)+' kcal · '+fmt(actual.length?total(3):p)+' g białka</small></div>'
}
function timeline30(plan){
 const slots=slots16(day()),win=db.windows20?.[day()]?.[0],items=[]
 const times=times36(),personal=valid36(db.times36)
 const fallback=!slots.length
 const add=(time,body,approx=true)=>items.push({time,body,approx})
 const rows=rows31(),stock=pantry31(rows)
 rows.forEach((x,i)=>add(times[i],mealRow30(x,i,fallback,rows,stock.meals[i]),!personal))
 if(!rows.length){
  const first=choices20()[0]
  add('', '<div class="food30"><small>Brak planu posiłków</small>'+(first?'<b>'+esc(first.name)+'</b><small>Propozycja · '+first.energy+' kcal</small>'+btn('Zobacz przepis','recipe30()','chip'):'')+btn('Zaplanuj posiłki','upcoming20()','chip')+'</div>')
 }
 const fixed=typeof win==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(win)
 const off=!d.sets.length&&!workout16(day()).startsWith('Plan')
 add(off?'':fixed?win:times[3],workout30(plan),!fixed&&!personal)
 items.sort((a,b)=>a.time.localeCompare(b.time))
 return '<div class="timeline30">'+row('<h2>Oś dnia</h2>',personal?'<small>Własne godziny</small>':'<small>~ orientacyjnie</small>')+
 forecast43(rows)+prep31(rows,stock)+(fallback&&rows.length?'<small>Propozycje · pierwszy zapis doda ten zestaw do planu dnia.</small>':'')+items.map(x=>'<div class="event30"><div class="time30">'+(x.time?(x.approx?'~':'')+x.time:'Dziś')+'</div>'+x.body+'</div>').join('')+
 (rows.length?'<small>＋ zapisuje porcję bez zmiany zapasów. Dotknij nazwy, aby wybrać inną porcję.</small>':'')+settings36()+'</div>'
}
function recipe30(){$('dailyFood22')?.scrollIntoView?.({block:'start'})}

function adjust30(i){
 const n=session17()[i],v=base30(n)
 if(!v||next30(session17())!==i)return
 drafts20.set('set:'+n,{kg:v[1],reps:v[2],rir:v[3],warm:false})
 focus16=i;go(1)
}

// Keep proposed targets separate from records of completed sets.
function insight31(n,i,changed){
 const c=coach15(n),points=history26(n),draft=drafts20.has('set:'+n)
 const summary=changed?'Dlaczego ten cel?':c.kg!=null?'Cel · '+c.kg+' kg × '+c.reps:points.length?'Historia i cel':'Pierwsza sesja'
 const note=note26(n)
 return '<details class="insight31"><summary>'+summary+'</summary>'+
 '<p>'+esc(c.reason)+'</p>'+
 (points.length?'<p>'+esc(compare26(points))+'</p>':'')+
 (note?'<p>Sprzęt · '+esc(note)+'</p>':'')+
 (draft?'<small>Masz niezapisany wpis. Wróć do treningu, aby go dokończyć.</small>':
 !changed&&c.kg!=null?btn('Wstaw cel do formularza','target31('+i+')','alt30')+'<small>Po serii podaj faktyczny zapas.</small>':'')+
 '</details>'
}
function target31(i){
 const plan=session17(),n=plan[i]
 if(!n||next30(plan)!==i||drafts20.has('set:'+n)||rest16()||(!d.sets.length&&!workout16(day()).startsWith('Plan')))return
 const c=coach15(n)
 if(c.kg==null)return
 drafts20.set('set:'+n,{kg:c.kg,reps:c.reps,rir:'',warm:false})
 focus16=i;go(1)
}
function rows31(){
 const rows=slots16(day())
 return rows.length?rows:build16(true)?.[day()]||[]
}
// Allocate each package once, in meal order. Preview never spends real stock.
function pantry31(rows){
 const packs=new Map(),missing=new Map(),soon=new Map()
 const add=(m,i,g)=>m.set(i,(m.get(i)||0)+g)
 const meals=rows.map(x=>{
  const gaps=[]
  if(!x.batch)for(const [id,g] of recipes[x.j][1]){
   const i=idx(id)
   if(!packs.has(i))packs.set(i,lots21(i))
   const a=take21(packs.get(i),g,day())
   if(a.missing>1e-6){add(missing,i,a.missing);gaps.push([i,a.missing])}
   for(const lot of a.used)if(lot.date&&lot.date<=dates16(day())[1])add(soon,i,lot.g)
  }
  return gaps
 })
 return {meals,missing,soon}
}
function amounts31(items){
 return Array.from(items,([i,g])=>esc(db.food[i][0])+' · '+Math.ceil(g-1e-7)+' g').join('<br>')
}
function prep31(rows,stock){
 if(!rows.some(x=>!x.batch))return ''
 const {missing,soon}=stock
 return '<details class="prep31"><summary>'+(missing.size?'Do uzupełnienia dziś · '+missing.size:'Masz składniki na dziś')+'</summary>'+
 (missing.size?'<p>'+amounts31(missing)+'</p>':'')+
 (soon.size?'<p><b>Termin dziś lub jutro</b><br>'+amounts31(soon)+'</p>':'')+
 '<small>Uwzględniam niezjedzone porcje z osi dnia i wpisane zapasy. Każde opakowanie liczę tylko raz.</small>'+
 btn('Sprawdź lodówkę','fridge31()','outline')+'</details>'
}
function fridge31(){go(2);jump20('#fridge21')}
function options31(rows,pos){
 const x=rows[pos]
 if(!x||x.pin||x.batch)return []
 const others=rows.filter((_,k)=>k!==pos)
 const used=sum(2)+others.reduce((a,y)=>a+(y.batch?0:macros16(y.j)[0]),0)
 const protein=sum(3)+others.reduce((a,y)=>a+(y.batch?0:macros16(y.j)[1]),0)
 const history=memory17()
 return choices16().filter(j=>j!==x.j&&!others.some(y=>y.j===j)).map(j=>{
  const [k,p]=macros16(j)
  if(used+k>db.goals[0])return null
  const stock=pantry31([...others,{j}])
  if(stock.meals.at(-1).length)return null
  const taste=taste21(j,history[j])
  const score=taste+Math.max(0,db.goals[1]-protein-p)/Math.max(db.goals[1],1)+Math.abs(k-macros16(x.j)[0])/Math.max(db.goals[0],1)
  return {j,k,p,score}
 }).filter(Boolean).sort((a,b)=>a.score-b.score).slice(0,2)
}
function swap31(pos,old,j){
 const rows=rows31()
 if(rows[pos]?.j!==old||!options31(rows,pos).some(x=>x.j===j))return
 db.calendar[day()]=rows.map((x,k)=>k===pos?{j}:x)
 save();render();flash20('Zmieniono posiłek · '+recipes[j][0])
}
function alternatives31(rows,pos){
 const x=rows[pos]
 if(x.batch||x.pin)return ''
 const options=options31(rows,pos)
 if(!options.length)return ''
 return '<div class="options31"><small>Z lodówki · po odłożeniu składników na pozostałe dania</small>'+
 options.map(({j,k,p})=>btn('Zamień na '+esc(recipes[j][0])+'<small>'+Math.round(k)+' kcal · '+fmt(p)+' g białka</small>','swap31('+pos+','+x.j+','+j+')','outline')).join('')+
 (!slots16(day()).length?'<small>Zamiana zapisze ten zestaw w planie dnia.</small>':'')+'</div>'
}

// Scanner history is part of the current journal. Do not mix it with recipe ingredient IDs.
function validItem33(x){
 return x&&typeof x.code==='string'&&validCode9(x.code)&&typeof x.name==='string'&&x.name.trim().length>0&&x.name.length<=60&&
 ['g','ml'].includes(x.unit)&&Number.isFinite(x.k)&&x.k>=0&&x.k<=1000&&Number.isFinite(x.p)&&x.p>=0&&x.p<=100&&
 Number.isFinite(x.g)&&x.g>0&&x.g<=10000&&valid27(x.macros)&&!(x.macros[3]!=null&&x.macros[0]!=null&&x.macros[3]>x.macros[0])
}
function library33(){return Array.isArray(db.scans33)?db.scans33.filter(validItem33):[]}
function scanList33(){
 const saved=library33()
 if(!saved.length)return ''
 return '<div id="saved33"><small>Twoje etykiety · '+saved.length+'</small><label>Znajdź po nazwie lub kodzie<input type="search" id="filter33" autocomplete="off"></label><div class="items33">'+saved.map((x,i)=>'<div class="row">'+btn(esc(x.name)+'<small>'+x.g+' '+x.unit+' · '+Math.round(x.k*x.g/100)+' kcal · '+x.code+'</small>','open33('+i+')','outline')+'<button class="chip" aria-label="Usuń etykietę · '+esc(x.name)+'" data-action="forget33('+i+')">×</button></div>').join('')+'</div><small hidden id="none33">Brak zapisanej etykiety. Wpisz kod poniżej.</small></div>'
}
document.addEventListener('input',e=>{
 if(e.target.id!=='filter33')return
 const q=keyFood20(e.target.value.trim())
 let count=0
 for(const el of document.querySelectorAll('#saved33 .items33 .row')){
  el.hidden=!keyFood20(el.textContent).includes(q)
  if(!el.hidden)count++
 }
 $('none33').hidden=count>0
})
function open33(i){
 const item=library33()[i]
 if(!item)return
 $('ean9').value=item.code;lookup9();jump20('#product9')
}
async function forget33(i){
 const item=library33()[i],before=baseline,epoch=profileEpoch
 if(!item||!await ask('Usunąć etykietę „'+item.name+'”? Wpisane posiłki pozostaną w dzienniku.')||epoch!==profileEpoch||before!==baseline||!fresh())return
 db.scans33=library33().filter(x=>x.code!==item.code)
 save();render();jump20('#ean9')
}
function productForm33(x){
 const box=$('product9')
 box.innerHTML=form('saveProduct9(this)','<label>Produkt<input required name="title9" maxlength="60"></label>'+row(field('kcal / 100','k',x.k),field('Białko / 100','p',x.p))+fields27(x.macros)+'<label>Wartości na<select name=unit9><option value=g>100 g</option><option value=ml>100 ml</option></select></label>'+field('Porcja w wybranej jednostce','g',x.g)+'<label class="remember33"><input type=checkbox name=remember33 checked> Zapamiętaj etykietę i porcję w tym dzienniku</label><small>Jeśli masz włączone kopie, etykieta trafi też do kopii konta.</small>','Dodaj porcję')
 box.querySelector('select').value=x.unit
 box.querySelector('input').value=x.name
 const f=box.querySelector('form')
 if(f)f.code33=x.code
}
// Calendar quantities only. Allocate stock chronologically across week boundaries.
function batch33(){
 const days=dates16(day()).slice(0,3),groups=new Map(),packs=new Map(),gaps=new Map()
 for(const k of days)for(const x of slots16(k)){
  if(x.batch)continue
  if(!groups.has(x.j))groups.set(x.j,[])
  groups.get(x.j).push(k)
  for(const [id,g] of recipes[x.j][1]){
   const i=idx(id)
   if(!packs.has(i))packs.set(i,lots21(i))
   const lack=take21(packs.get(i),g,k).missing
   if(lack>1e-6)gaps.set(i,(gaps.get(i)||0)+lack)
  }
 }
 const list=[...gaps].map(([i,g])=>{
  const grams=pack21(i,db.food[i][3]+g),price=price15(i),size=db.pack21?.[i]
  const amount=Number.isFinite(size)&&size>0?Math.round(grams/size)+' × '+size+' g':Math.ceil(grams)+' g'
  return {i,amount,grams,missing:g,cost:price?price*grams/1000:null}
 })
 return {days,groups,list}
}
function cooking33(){
 const {days,groups,list}=batch33()
 const date=k=>k.slice(5).split('-').reverse().join('.')
 const title='Gotowanie · '+date(days[0])+' – '+date(days[2])
 if(!groups.size)return '<div id="cook33">'+fold(title,'<p>Brak niezjedzonych dań w kalendarzu na najbliższe trzy dni.</p>'+btn('Otwórz plan tygodnia','upcoming20()','outline'))+'</div>'
 const money=v=>v.toFixed(2).replace('.',',')+' zł'
 const orders=[...groups].map(([j,dates])=>fold(esc(recipes[j][0])+' × '+dates.length,'<small>'+[...new Set(dates)].map(k=>date(k)+(dates.filter(x=>x===k).length>1?' × '+dates.filter(x=>x===k).length:'')).join(' · ')+'</small><p>'+recipes[j][1].map(([id,g])=>esc(db.food[idx(id)][0])+' · '+fmt(g*dates.length)+' g').join('<br>')+'</p><p>'+esc(recipes[j][2])+'</p>')).join('')
 const known=list.filter(x=>x.cost!=null),unknown=list.length-known.length
 const price=known.length?(unknown?'Znany koszt · ':'Razem · ')+money(known.reduce((n,x)=>n+x.cost,0))+(unknown?' · bez ceny dla '+unknown+' poz.':''):'Brak cen · uzupełnij je w zakładce Zakupy.'
 const lines=list.map(x=>db.food[x.i][0]+' — '+x.amount+(x.cost!=null?' · '+money(x.cost):''))
 return '<div id="cook33">'+fold(title,'<p>Tylko niezjedzone porcje z kalendarza na trzy dni od dziś. Dodatkowe porcje i propozycje poza planem znajdziesz osobno.</p>'+orders+'<h3>Zakupy na trzy dni</h3>'+(list.length?'<p>'+esc(price)+'</p>'+'<p role="status">Pozostało w sklepie · '+list.filter(x=>!checked37(x)).length+' z '+list.length+'</p><small>Odhaczanie nie zmienia zapasów w lodówce.</small>'+list.map((x,i)=>'<button class="outline cart37" aria-pressed="'+checked37(x)+'" data-action="cart37('+i+')">'+(checked37(x)?'✓ ':'○ ')+esc(lines[i])+'<small>Brakuje '+fmt(x.missing)+' g</small></button>').join('')+btn('Kopiuj zakupy na trzy dni','copy33()','outline')+'<textarea id="text33" readonly hidden>'+esc([title,...lines.map((x,i)=>(checked37(list[i])?'✓ ':'□ ')+x),price].join('\n'))+'</textarea><small role="status" id="copy33"></small>':'<p>Masz składniki na te dania.</p>')+'<small>Podgląd nie zmienia lodówki. Uwzględnia terminy i rozmiary opakowań.</small>')+'</div>'
}
async function copy33(){
 const text=$('text33'),status=$('copy33')
 try{await navigator.clipboard.writeText(text.value);status.textContent='Skopiowano zakupy.'}
 catch{text.hidden=false;text.focus();text.select();status.textContent='Skopiuj zaznaczoną listę.'}
}

function clock34(){
 if(window.grizzlyIOS)sync40()
 const sec=Math.max(0,Math.ceil((until-Date.now())/1000))
 const panel=$('timer34'),rest=$('rest')
 if(panel)panel.hidden=!sec
 rest.hidden=!sec
 if(sec)rest.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+' · Pomiń'
 else if(until){until=0;flash20('Koniec przerwy')}
}
function change34(delta){
 if(!d.sets.length||until<=Date.now()||![-15,0,15].includes(delta))return
 const end=delta?Math.min(Date.now()+300000,until+delta*1000):0
 if(end>Date.now())d.restEnd=until=end
 else{delete d.restEnd;until=0}
 save();clock34()
}

function result35(sets,plan,goal){
 const counts=plan.map(n=>sets.filter(s=>s[0]===n).length)
 return {reps:sets.reduce((s,x)=>s+x[2],0),volume:fmt(sets.reduce((s,x)=>s+x[1]*x[2],0)),done:counts.reduce((s,n)=>s+Math.min(n,goal),0),target:goal*plan.length,missing:plan.filter((n,i)=>counts[i]<goal)}
}
function finishText35(){
 const x=result35(d.sets,session17(),target17())
 return 'Zakończyć sesję i zmienić trening? '+x.done+' z '+x.target+' zaplanowanych serii · '+x.reps+' powtórzeń.'+(x.missing.length?' Niepełne ćwiczenia · '+x.missing.slice(0,3).join(', ')+(x.missing.length>3?'…':'')+'.':'')
}
function summary35(){
 const l=db.log[0]
 if(!l||l.date!==day())return ''
 const actual=[...new Set(l.sets.map(s=>s[0]))]
 const plan=Array.isArray(l.plan35)&&l.plan35.length&&l.plan35.every(n=>typeof n==='string')?l.plan35:actual
 const r=result35(l.sets,plan,l.target35===1?1:2)
 return '<section class="summary35"><small>Sesja zakończona · '+esc(l.date)+'</small><h2>'+esc(name30(plan))+'</h2>'+
 '<div class="stats35">'+[['Serie',l.sets.length],['Powtórzenia',r.reps],['Łącznie',r.volume+' kg']].map(([label,v])=>'<div><small>'+label+'</small><b>'+v+'</b></div>').join('')+'</div>'+
 (l.plan35?'<progress value="'+r.done+'" max="'+r.target+'"></progress><small>Wykonano '+r.done+' z '+r.target+' planowanych serii</small>':'')+
 fold('Sprawdź wyniki',actual.map(n=>'<p><b>'+esc(n)+'</b><br>'+l.sets.filter(s=>s[0]===n).map(s=>s[1]+' kg × '+s[2]).join(' · ')+'</p>').join('')+
 '<small>Łącznie to suma wpisanych ciężarów pomnożonych przez powtórzenia. Nie uwzględnia masy ciała.</small>')+
 btn('Wróć do osi dnia','go(0)','outline')+'</section>'
}

function valid36(a){
 return Array.isArray(a)&&a.length===4&&a.every(v=>typeof v==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(v))&&a[0]<a[1]&&a[1]<a[2]
}
function times36(){return valid36(db.times36)?db.times36:['08:00','13:00','20:00','18:00']}
function settings36(){
 return '<div id="times36">'+fold('Moje godziny',form('save36(this)','<div class="fields27">'+times36().map((v,i)=>'<label>'+(i===3?'Trening':'Posiłek '+(i+1))+'<input type="time" required name="t'+i+'" value="'+v+'"></label>').join('')+'</div><small>Godziny obowiązują każdego dnia. Termin z kalendarza ma pierwszeństwo. Nie zmieniam liczby posiłków ani treningów.</small>','Zapisz godziny')+(valid36(db.times36)?btn('Przywróć domyślne','default36()','outline'):'')
 )+'</div>'
}
function save36(f){
 const a=times36().map((_,i)=>f.elements['t'+i].value)
 if(!valid36(a))return alert('Wpisz godziny posiłków od najwcześniejszej do najpóźniejszej.')
 db.times36=a;save();render();flash20('Zapisano godziny')
}
function default36(){delete db.times36;save();render();flash20('Przywrócono domyślne godziny')}

function item37(x){return JSON.stringify([x.i,x.amount,x.missing])}
function checked37(x){return db.cart37?.date===day()&&Array.isArray(db.cart37.checked)&&db.cart37.checked.includes(item37(x))}
function cart37(i){
 const {list}=batch33()
 if(!list[i])return
 db.cart37={date:day(),checked:list.filter((x,j)=>checked37(x)!==(i===j)).map(item37)}
 save();render()
 const panel=document.querySelector?.('#cook33 details')
 if(panel){panel.open=true;panel.querySelectorAll('.cart37')[i]?.focus()}
}

function offline39(){
 if(window.grizzlyIOS)return ''
 return fold('Instalacja i dostęp offline','<p>Na iPhonie otwórz stronę w Safari, wybierz Udostępnij i Dodaj do ekranu początkowego. Uruchom ikonę z dostępem do sieci i sprawdź status. Przed przeniesieniem danych wyeksportuj JSON.</p><small>Bez sieci działają dziennik i zapisane produkty. Synchronizacja i wyszukiwanie nowych kodów wymagają połączenia.</small>'+btn('Sprawdź pliki offline','check39()','outline'))
}
async function check39(){
 try{
  if(ready29)return status29('Nowa wersja · zapisz wpisy i odśwież')
  const name='grizzly-045-v1'
  if(!('caches' in window)||!await caches.has(name))throw Error()
  const cache=await caches.open(name)
  const files=await Promise.all(['./','./index.html','./app.js','./manifest.webmanifest','./icon.png','./wood.png'].map(p=>cache.match(p)))
  if(!files.every(r=>r?.ok)||!navigator.serviceWorker.controller)throw Error()
  if(!ready29)status29('Gotowe offline')
 }catch{if(!ready29)status29('Nie potwierdzono dostępu offline · sprawdź połączenie i odśwież')}
}

function enabled40(){try{return localStorage.getItem('rest-alert40')==='1'}catch{return false}}
function native40(){return window.grizzlyIOS?btn((enabled40()?'Wyłącz':'Włącz')+' powiadomienia o końcu przerwy','toggle40()','outline'):''}
async function toggle40(){
 if(!window.grizzlyIOS||toggle40.busy)return
 toggle40.busy=true
 try{
  const on=!enabled40()
  if(on&&!await window.grizzlyIOS.permission())return alert('Zezwól na powiadomienia GRIZZLY w ustawieniach iOS.')
  localStorage.setItem('rest-alert40',on?'1':'0')
  sync40()
  if($('sheet23').open)sheet23(1)
 }catch{alert('Nie udało się zmienić powiadomień.')}
 finally{toggle40.busy=false}
}
function sync40(){
 const end=enabled40()&&until>Date.now()&&!dirty18?until:0
 if(sync40.last===end)return
 sync40.last=end
 window.grizzlyIOS.rest(end).catch(()=>{if(sync40.last===end)flash20('Nie udało się zmienić powiadomienia')})
}

function reserve41(i,c){
 const goal=c.kg+' kg × '+c.reps
 return '<details class="reserve41"><summary>Zapisz · '+goal+'</summary><small>Ile powtórzeń zostało w zapasie? Dotknij liczby, aby zapisać serię.</small><div>'+[0,1,2,3,4].map(r=>btn(r,'log41('+i+','+r+')','alt30')).join('')+'</div><small>Inny wynik? Wybierz „Zmień wynik” poniżej.</small></details>'
}
function log41(i,rir){
 const plan=session17(),n=plan[i]
 if(!n||next30(plan)!==i||!base30(n)||(!d.sets.length&&!workout16(day()).startsWith('Plan'))||!Number.isInteger(rir)||rir<0||rir>4||Math.abs(Date.now()-(d.repeatAt23||0))<1800)return
 const c=coach15(n)
 if(c.kg==null)return
 d.repeatAt23=Date.now()
 working19({elements:{kg:{value:c.kg},reps:{value:c.reps},rir:{value:rir}}},i)
}

function next42(){
 for(let n=1;n<=30;n++){
  const k=daysAgo16(-n)
  if(workout16(k).startsWith('Plan'))return k
 }
 return ''
}
function schedule42(status){
 if(d.sets.length||status.startsWith('✓'))return ''
 if(!status.startsWith('Plan')){
  const k=next42(),time=k&&db.windows20?.[k]?.[0]
  return '<small>'+(k?'Termin · '+new Date(k+'T12:00:00').toLocaleDateString('pl',{weekday:'long',day:'numeric',month:'long'})+' · '+esc(time||times36()[3]):'Brak terminu w ciągu 30 dni')+'</small>'+(d.defer42?btn('Cofnij przełożenie','defer42(0)','alt30'):'')
 }
 if(d.warm19?.length||[...drafts20.keys()].some(k=>k.startsWith('set:')))return ''
 return btn('Przełóż na najbliższy wolny dzień','defer42(1)','alt30')
}
function defer42(on){
 if(d.sets.length||db.log.some(l=>l.date===day()))return
 if(on){
  if(!workout16(day()).startsWith('Plan')||d.warm19?.length||[...drafts20.keys()].some(k=>k.startsWith('set:')))return
  d.defer42=true
  if(!next42()){delete d.defer42;return alert('Brak wolnego dnia w ciągu 30 dni. Sprawdź kalendarz.')}
 }else delete d.defer42
 save();render();jump20('.session30')
}

function total43(rows,position=-1,percent=100){
 const values=[2,3].map(t=>d.meals.reduce((s,m)=>s+m[1]*m[t]/100,0))
 rows.forEach((x,i)=>{
  if(x.batch)return
  const pair=macros16(x.j)
  for(let t=0;t<2;t++)values[t]+=pair[t]*(i===position?percent/100:1)
 })
 return values.map(Math.round)
}
function forecast43(rows){
 if(!rows.some(x=>!x.batch))return ''
 const [k,p]=total43(rows),left=db.goals[0]-k,protein=db.goals[1]-p
 return '<details class="forecast43"><summary>Po całym planie · '+k+' kcal · '+p+' g białka</summary><small>Wliczam dzisiejsze wpisy i pozostałe pełne porcje. '+(left<0?-left+' kcal ponad cel':'Do celu '+left+' kcal')+' · '+(protein<0?-protein+' g białka ponad cel':'do celu '+protein+' g białka')+'.</small></details>'
}
function portions43(rows,i){
 const j=rows[i].j,[k,p]=macros16(j)
 return '<details class="portions43"><summary>Porcja i bilans dnia</summary><small>Dotknij wybranej porcji, aby ją zapisać bez odejmowania zapasów.</small>'+[50,75,100,125,150].map(a=>{
  const [total,protein]=total43(rows,i,a)
  return btn('<b>'+a+'% · '+Math.round(k*a/100)+' kcal · '+fmt(p*a/100)+' g białka</b><small>Cały dzień · '+total+' kcal · '+protein+' g białka</small>','meal30('+j+','+i+','+a+')','outline')
 }).join('')+'</details>'
}

function points44(key,from,to){
 return Object.entries(db.days).filter(([date,a])=>date>=from&&date<=to&&validDate14(date)&&Number.isFinite(a[key])&&a[key]>0).sort(([a],[b])=>a.localeCompare(b)).map(([date,a])=>[date,a[key]])
}
function metrics44(){
 const weight=points44('weight',daysAgo16(13),day())
 const now=weight.filter(x=>x[0]>=daysAgo16(6)),old=weight.slice(0,weight.length-now.length)
 const mean=a=>a.length?a.reduce((s,x)=>s+x[1],0)/a.length:null
 const waist=points44('waist',daysAgo16(29),day())
 return {now,old,waist,average:mean(now),previous:mean(old),delta:now.length>=2&&old.length>=2?fmt(mean(now)-mean(old)):null}
}
function trend44(){
 const {now,old,waist,average,previous,delta}=metrics44()
 const show=v=>v==null?'—':fmt(v).toLocaleString('pl')+' kg'
 const sign=v=>(v>0?'+':'')+v.toLocaleString('pl')
 const bar=(title,list,value)=>'<div><small>'+title+'</small><strong>'+show(value)+'</strong><small>Dni z pomiarem · '+list.length+'/7</small></div>'
 const last=waist.at(-1),prior=waist.at(-2),short=x=>x[0].slice(5).split('-').reverse().join('.')
 return card('<h2>Trend sylwetki</h2><small>Średnia masa ciała</small><div class="trend44">'+bar('Ostatnie 7 dni',now,average)+bar('Poprzednie 7 dni',old,previous)+'</div><p>'+(delta==null?'Do porównania potrzeba pomiarów z co najmniej dwóch dni w każdym tygodniu.':'Zmiana średniej · <b>'+sign(delta)+' kg</b>')+'</p>'+
 '<b>Obwód pasa · 30 dni</b><p>'+(last?short(last)+' · '+last[1].toLocaleString('pl')+' cm'+(prior?' · '+sign(fmt(last[1]-prior[1]))+' cm od '+short(prior):' · pierwszy pomiar'):'Brak pomiaru pasa w tym okresie.')+'</p><small>Średnia uwzględnia wyłącznie dni z wpisem. Pas porównuję z poprzednim pomiarem.</small>')
}

function review45(){
 const {list}=batch33(),left=list.filter(x=>!checked37(x)).length
 const tasks=[['Masa ciała',d.weight],['Obwód pasa',d.waist]].map(([label,v])=>(v?'✓ ':'○ ')+label).join(' · ')
 return card('<h2 id="review45">Niedzielny przegląd</h2><small>Dzisiaj · '+tasks+'</small>'+btn('Uzupełnij pomiary','quick20(1)','outline')+
 btn('Sprawdź lodówkę','pick23(5)','outline')+btn('Zakupy na 3 dni'+(list.length?' · pozostało '+left:''),'groceries45()','outline')+
 fold('Przypomnienie w niedzielę','<p>Raz w tygodniu o wybranej godzinie. Wybierz jeden sposób przypomnienia.</p><label>Godzina lokalna<input type="time" id="hour45" value="10:00"></label>'+
 (window.grizzlyIOS?btn('Ustaw na tym iPhonie','weekly45(1)')+btn('Wyłącz na tym iPhonie','weekly45(0)','outline')+'<small>Ustawienie dotyczy całego urządzenia.</small>':'')+
 btn('Pobierz wpis do kalendarza (.ics)','calendar45()','outline')+'<small>Zaimportuj plik raz. Zmiany i usunięcie wpisu wykonasz w swoim kalendarzu. Plik nie zawiera pomiarów.</small><output id="weeklyStatus45" role="status"></output>'))
}
function groceries45(){go(2);const el=document.querySelector?.('#cook33>details');if(el)el.open=true;jump20('#cook33')}
function time45(){
 const v=$('hour45').value
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(v)){alert('Wybierz godzinę przypomnienia.');return null}
 return v
}
function sunday45(time){
 const now=new Date(),date=new Date(now)
 const [hour,minute]=time.split(':').map(Number)
 date.setDate(now.getDate()+(7-now.getDay())%7)
 date.setHours(hour,minute,0,0)
 if(date<=now)date.setDate(date.getDate()+7)
 const start=[date.getFullYear(),date.getMonth()+1,date.getDate()].map(x=>String(x).padStart(2,'0')).join('')+'T'+time.replace(':','')+'00'
 const stamp=now.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//GRIZZLY//Weekly//PL','BEGIN:VEVENT','UID:weekly-review@grizzly.local','DTSTAMP:'+stamp,'DTSTART:'+start,'DURATION:PT15M','RRULE:FREQ=WEEKLY;BYDAY=SU','SUMMARY:GRIZZLY - niedzielny przegląd','CLASS:PRIVATE','TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:GRIZZLY','TRIGGER:PT0S','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')
}
function calendar45(){
 const time=time45()
 if(time)file16('GRIZZLY-niedziela.ics','text/calendar;charset=utf-8',sunday45(time))
}
async function weekly45(on){
 if(!window.grizzlyIOS||weekly45.busy)return
 const status=$('weeklyStatus45'),time=on?time45():null
 if(on&&!time)return
 weekly45.busy=true
 try{
  if(on&&!await window.grizzlyIOS.permission()){status.textContent='Zezwól na powiadomienia w ustawieniach iOS.';return}
  await window.grizzlyIOS.weekly(time)
  status.textContent=on?'Ustawiono · niedziela '+time:'Wyłączono przypomnienie.'
 }catch{status.textContent='Nie udało się zmienić przypomnienia.'}
 finally{weekly45.busy=false}
}
