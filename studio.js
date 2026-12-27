// Этап 4: запись голоса учителя, звуки ответов, знакомство, аватары, отчёт родителям.
// Подключается до app.js: здесь только объявления, всё остальное берётся из app.js в момент вызова.
const S4=(tk,ru,en)=>({tk,ru,en});
const W4={
 rec:S4('Ýazmak','Записать','Record'),stop:S4('Duruz','Стоп','Stop'),del:S4('Poz','Удалить','Delete'),delSure:S4('Pozmalymy?','Точно удалить?','Delete it?'),
 fromFile:S4('Faýldan','Из файла','From a file'),search:S4('Gözleg','Поиск','Search'),recorded:S4('Ýazylan','Записано','Recorded'),
 save:S4('Ähli ýazgylary bir faýla ýygna','Сохранить все записи одним файлом','Save all recordings as one file'),
 load:S4('Ýazgy faýlyny ýükle','Загрузить файл с записями','Load a recordings file'),
 loaded:S4('Ýüklenen ýazgylar','Загружено записей','Recordings loaded'),bad:S4('Bu ýazgy faýly däl','Это не файл с записями','This is not a recordings file'),
 none:S4('Heniz ýazgy ýok','Записей пока нет','No recordings yet'),
 noMic:S4('Mikrofon açylmady. Telefonyň sazlamalarynda rugsat beriň ýa-da ýazgyny faýldan goýuň.','Микрофон не открылся. Разрешите его в настройках телефона или добавьте запись из файла.','The microphone did not open. Allow it in the phone settings or add the recording from a file.'),
 common:S4('Umumy sözler','Общие фразы','Common phrases'),board:S4('Tagta','Доска','Board'),
 more:S4('Sanly ýene birnäçe görnüşi bar, olara ýazgy gerek däl','Есть ещё варианты с числами, для них запись не нужна','There are more number variants; they need no recording'),
 notFound:S4('Tapylmady','Ничего не найдено','Nothing found'),
 sndOn:S4('Sesler: açyk','Звуки: включены','Sounds: on'),sndOff:S4('Sesler: ýapyk','Звуки: выключены','Sounds: off'),
 hi:S4('Salam! Biz seniň mugallymlaryň.','Привет! Мы твои учителя.','Hello! We are your teachers.'),
 how:S4('Gör, diňle we jogap ber.','Смотри, слушай и отвечай.','Watch, listen and answer.'),
 daily:S4('Her gün oka we ýyldyz ýygna.','Занимайся каждый день и собирай звёзды.','Learn every day and collect stars.'),
 avatar:S4('Nyşanyňy saýla','Выбери свой значок','Choose your picture'),
 week:S4('Şu hepdede','За эту неделю','This week'),days:S4('Okalan günler','Дней занятий','Days studied'),mins:S4('Minut','Минут','Minutes'),
 right:S4('Dogry jogaplar','Верных ответов','Correct answers'),done:S4('Geçilen temalar','Что проходили','What was done'),
 quiet:S4('Şu hepdede heniz sapak geçilmedi.','На этой неделе занятий ещё не было.','No lessons yet this week.'),
 work:S4('Nämäniň üstünde işlemeli','Над чем поработать','What to work on'),
 together:S4('Bile gaýtalaň','Позаниматься вместе','Practise together'),next:S4('Nobatdaky tema','Следующая тема','Next topic'),
};
const w4=k=>t(W4[k]);

/* ---------- звуки: мягкие, рисуются самим телефоном, файлов нет ---------- */
let actx=null;
const NOTES={ok:[[523,0],[784,.11]],no:[[294,0]],win:[[523,0],[659,.1],[784,.2],[1047,.3]]};
function sound(kind){if(st.sound===false)return;
 try{const A=window.AudioContext||window.webkitAudioContext;actx=actx||new A();actx.resume?.();
  for(const[f,d]of NOTES[kind]){const o=actx.createOscillator(),g=actx.createGain(),t0=actx.currentTime+d;
   o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(kind==='no'?.07:.11,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+.35);
   o.connect(g).connect(actx.destination);o.start(t0);o.stop(t0+.4)}}catch(e){}}
const soundToggle=()=>{const b=btn(w4(st.sound===false?'sndOff':'sndOn'),()=>{st.sound=st.sound===false;save();b.textContent=w4(st.sound===false?'sndOff':'sndOn');sound('ok')},'',{'data-sound':'1'});return b};
/* голосовая похвала и подсказка для младших — после короткого звука */
let voiceTimer=null;
function praiseVoice(text){clearTimeout(voiceTimer);voiceTimer=setTimeout(()=>{if(canSay(text,lang))say(text,lang)},450)}

/* ---------- знакомство при первом запуске ---------- */
function welcome(i=0){const done=()=>{st.intro=true;save();newProfile()},text=w4(['hi','how','daily'][i]);
 const pic=i===0?el('div',{class:'duo'},teacher(null,'happy','mid','w'),teacher(null,'happy','mid','m'))
  :i===1?teacher(null,'explain','mid','w'):stage(null,'happy');
 screen(el('div',{class:'card welcome','data-welcome':i},pic,el('h1',{},text),sayBtn(text,lang)),
  dock(btn(u(i<2?'next':'start'),()=>i<2?welcome(i+1):done(),'primary huge',{'data-next':'1'}),btn(u('pass'),done,'small',{'data-skip':'1'})))}

/* ---------- значок ученика ---------- */
const AVATARS=['🐎','🐪','🐈','🦉','🚀','⚽','🌷','⭐'];
const ava=p=>el('span',{class:'ava'},AVATARS.includes(p.avatar)?p.avatar:'⭐');
function avatarPick(current,pick){const box=el('div',{class:'grid g4 avatars'},AVATARS.map(a=>btn(a,ev=>{pick(a);for(const b of box.children){b.classList.remove('sel');b.setAttribute('aria-pressed','false')}ev.currentTarget.classList.add('sel');ev.currentTarget.setAttribute('aria-pressed','true')},a===current?'sel':'',{'data-ava':a,'aria-pressed':a===current?'true':'false'})));
 return[el('h2',{},w4('avatar')),box]}

/* ---------- голос: хранение ---------- */
const voiceBlobs={};
const voiceStore=mode=>db.transaction('v',mode).objectStore('v');
function saveVoice(key,blob){if(voices[key])URL.revokeObjectURL(voices[key]);voices[key]=URL.createObjectURL(blob);voiceBlobs[key]=blob;try{voiceStore('readwrite').put(blob,key)}catch(e){}}
function dropVoice(key){if(voices[key])URL.revokeObjectURL(voices[key]);delete voices[key];delete voiceBlobs[key];try{voiceStore('readwrite').delete(key)}catch(e){}}

/* ---------- голос: запись с микрофона, одна за раз ---------- */
let mic=null,micBusy=false;
function micStop(discard){if(!mic)return;if(discard)mic.discard=true;clearTimeout(mic.timer);try{if(mic.r.state!=='inactive')mic.r.stop()}catch(e){}}
async function micStart(key,onStart,onEnd,onFail){
 if(mic||micBusy)return;micBusy=true;let stream;
 try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){micBusy=false;return onFail()}
 micBusy=false;
 try{const type=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg'].find(m=>MediaRecorder.isTypeSupported(m));
  const r=new MediaRecorder(stream,type?{mimeType:type,audioBitsPerSecond:32000}:{}),chunks=[],me_={r,key};
  r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  r.onstop=()=>{stream.getTracks().forEach(x=>x.stop());mic=null;if(!me_.discard&&chunks.length)saveVoice(key,new Blob(chunks,{type:r.mimeType||type||'audio/webm'}));onEnd()};
  r.start();me_.timer=setTimeout(()=>micStop(),30000);mic=me_;onStart()}
 catch(e){stream.getTracks().forEach(x=>x.stop());mic=null;onFail()}}

/* ---------- что приложение читает вслух по-туркменски ---------- */
const tkOf=x=>x==null?'':typeof x==='string'?x:x.tk;
const phraseCache={};
function phrases(g){if(phraseCache[g])return phraseCache[g];
 const groups=[],add=(list,key,title,extra)=>{if(key&&!list.some(x=>x.key===key))list.push({key,title:title||key,extra})};
 const common=[];[U.right,`${U.close.tk} ${U.again.tk}`,U.praise,U.passed,U.almost,W4.hi,W4.how,W4.daily].forEach(x=>add(common,tkOf(x)));
 groups.push({id:'common',title:w4('common'),items:common});
 for(const s of SUBJ)for(const un of UNITS[g+s]||[])for(const l of un.ids.map(byId)){
  const items=[],qs=new Set(),other=new Set();add(items,tkOf(l.title));
  for(const x of l.show)add(items,x.say?(!x.lang||x.lang==='tk'?x.say:''):tkOf(x.t));
  for(const x of l.hints)add(items,tkOf(x));
  /* задания с числами дают много вариантов: берём образцы, всегда одни и те же */
  const sample=l.bank||seeded([...l.id].reduce((n,c)=>n*31+c.charCodeAt(0)|0,7),()=>[...l.build(),...Array.from({length:90},(_,i)=>l.make(i%6))]);
  for(const k of sample){if(k.type==='listen'&&k.lang==='tk')other.add(k.word);
   qs.add(k.sayword||tkOf(k.q));(k.hints||[]).forEach(x=>other.add(tkOf(x)))}
  other.forEach(x=>add(items,x));
  const list=[...qs];list.slice(0,25).forEach(x=>add(items,x));
  if(boardExample(l))add(items,boardKey(l),`${w4('board')}: ${l.title.tk}`,boardScript(l).join('\n'));
  groups.push({id:l.id,title:`${t(U[s])}: ${t(l.title)}`,items,more:list.length>25})}
 return phraseCache[g]=groups}
const keysOf=groups=>[...new Set(groups.flatMap(x=>x.items.map(i=>i.key)))];

/* ---------- экран озвучки ---------- */
let voiceGrade=1;
function voiceCard(it,changed){
 let armed=false;const key=it.key,err=el('p',{class:'err',hidden:true,'aria-live':'polite'},w4('noMic'));
 const state=el('span',{class:'rec-state','aria-hidden':'true'}),play=btn('🔊 '+u('listen'),()=>say(key,'tk'),'small',{'data-play':'1'});
 const del=btn(w4('del'),()=>{if(!armed){armed=true;del.textContent=w4('delSure');return}dropVoice(key);paint();changed()},'small',{'data-delrec':'1'});
 const label=on=>rb.replaceChildren(ART.show(on?'⏹ ':'🎙 '),w4(on?'stop':'rec'));
 const rb=btn('',()=>{if(mic){if(mic.key===key)micStop();return}err.hidden=true;micStart(key,()=>{label(true);card.classList.add('recording')},()=>{card.classList.remove('recording');label(false);paint();changed()},()=>{err.hidden=false})},'small mic',{'data-mic':'1'});
 const f=el('input',{type:'file',accept:'audio/*',hidden:true,'aria-label':it.title,onchange:()=>{const file=f.files[0];if(!file)return;saveVoice(key,file);f.value='';paint();changed()}});
 const card=el('div',{class:'card rec','data-rec':key},el('div',{class:'row between'},el('b',{},it.title),state),it.extra?el('p',{class:'mute line'},it.extra):null,
  el('div',{class:'tools'},rb,play,btn('📄 '+w4('fromFile'),()=>f.click(),'small'),del),f,err);
 function paint(){const has=!!clip(key);state.textContent=has?'✓':'';card.classList.toggle('has',has);play.hidden=!has;del.hidden=!voices[key];del.textContent=w4('del');armed=false}
 label(false);paint();return card}
function voiceScreen(){const total=el('p',{class:'msg','data-count':'1'}),area=el('div',{class:'vlist'}),note=el('p',{class:'mute','aria-live':'polite'});
 const search=el('input',{type:'search',id:'vsearch',autocomplete:'off',placeholder:w4('search'),'aria-label':w4('search'),oninput:()=>draw()});
 const chips=el('div',{class:'grid g5'},[1,2,3,4,5].map(n=>btn(String(n),()=>{voiceGrade=n;draw()},'',{'data-vg':n})));
 let sums=[];
 const count=items=>{const keys=[...new Set(items.map(i=>i.key))];return`${keys.filter(k=>clip(k)).length}/${keys.length}`};
 const recount=()=>{total.textContent=`${gradeName(voiceGrade)} · ${w4('recorded')}: ${count(phrases(voiceGrade).flatMap(x=>x.items))}`;sums.forEach(f=>f())};
 function draw(){micStop(true);sums=[];area.replaceChildren();[...chips.children].forEach((b,i)=>{b.classList.toggle('sel',i+1===voiceGrade);b.setAttribute('aria-pressed',i+1===voiceGrade?'true':'false')});
  const q=search.value.trim().toLocaleLowerCase('tk'),groups=phrases(voiceGrade);
  if(q){const seen=new Set(),found=groups.flatMap(x=>x.items).filter(i=>!seen.has(i.key)&&seen.add(i.key)&&(i.title+' '+(i.extra||'')).toLocaleLowerCase('tk').includes(q)).slice(0,40);
   area.append(...found.length?found.map(i=>voiceCard(i,recount)):[el('p',{class:'mute'},w4('notFound'))])}
  else for(const g of groups){const n=el('span',{class:'mute'}),body=el('div',{class:'vlist'}),d=el('details',{class:'group','data-group':g.id},el('summary',{},el('span',{class:'grow'},g.title),n),body);
   d.addEventListener('toggle',()=>{if(d.open&&!body.firstChild)body.append(...g.items.map(i=>voiceCard(i,recount)),...g.more?[el('p',{class:'mute'},w4('more'))]:[])});
   sums.push(()=>{n.textContent=count(g.items)});area.append(d)}
  recount()}
 const file=el('input',{type:'file',accept:'.json,application/json',hidden:true,id:'vfile',onchange:()=>{const x=file.files[0];if(x)x.text().then(text=>{const n=importVoices(text);note.textContent=n?`${w4('loaded')}: ${n}`:w4('bad');file.value='';draw()},()=>{note.textContent=w4('bad')})}});
 screen(head(u('voice')),el('h1',{},u('voice')),chips,total,search,area,
  btn(w4('save'),()=>shareVoices(note),'primary',{'data-vsave':'1'}),btn(w4('load'),()=>file.click(),'',{'data-vload':'1'}),file,note,btn(u('back'),parent))
 stopSound=()=>micStop(true);
 draw()}

/* ---------- все записи одним файлом ---------- */
const b64=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.slice(r.result.indexOf(',')+1));r.onerror=no;r.readAsDataURL(blob)});
async function exportVoices(){const items={};for(const[key,blob]of Object.entries(voiceBlobs))items[key]={type:blob.type||'audio/mpeg',data:await b64(blob)};
 return JSON.stringify({app:'nur-mugallym',kind:'voices',v:1,items})}
function importVoices(text){let d;try{d=JSON.parse(text)}catch(e){return 0}
 if(!d||d.app!=='nur-mugallym'||d.kind!=='voices'||!d.items||typeof d.items!=='object')return 0;let n=0;
 for(const[key,v]of Object.entries(d.items).slice(0,5000)){if(!key||key.length>600||!v||typeof v.data!=='string'||!/^(audio|video\/mp4|video\/webm)[\w\/.+;=, -]*$/.test(v.type))continue;
  try{const bin=atob(v.data),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);saveVoice(key,new Blob([a],{type:v.type}));n++}catch(e){}}
 return n}
async function shareVoices(note){if(!Object.keys(voiceBlobs).length){note.textContent=w4('none');return}
 const name='nur-mugallym-sesler.json',text=await exportVoices();
 try{const C=window.Capacitor;
  if(C?.isNativePlatform?.()){const{Filesystem,Share}=C.Plugins,{uri}=await Filesystem.writeFile({path:name,data:text,directory:'CACHE',encoding:'utf8'});await Share.share({title:name,files:[uri]});return}
  const file=new File([text],name,{type:'application/json'});
  if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});return}
  const a=el('a',{href:URL.createObjectURL(file),download:name});document.body.append(a);a.click();a.remove()}
 catch(e){if(e?.name!=='AbortError'&&!/cancel/i.test(e?.message||''))note.textContent=String(e?.message||e)}}

/* ---------- родителям: неделя и над чем поработать ---------- */
function logRun(r,sec){const p=me();(p.log=p.log||[]).push({d:today(),l:r.prep?r.prep.id:r.l?.id||null,ok:r.score,n:r.total,sec});if(p.log.length>300)p.log.splice(0,p.log.length-300)}
function weekCard(p){const from=today()-6,log=(p.log||[]).filter(x=>x.d>=from),days=Array.from({length:7},(_,i)=>!!(p.days||{})[from+i]),n=days.filter(Boolean).length;
 const ok=log.reduce((a,x)=>a+x.ok,0),all=log.reduce((a,x)=>a+x.n,0),best=new Map();
 for(const x of log)if(x.l&&byId(x.l)){const share=x.n?x.ok/x.n:0;if(!best.has(x.l)||share>best.get(x.l).share)best.set(x.l,{share,x})}
 const line=(a,b)=>el('div',{class:'kv'},el('span',{},a),el('b',{},b));
 return el('div',{class:'card','data-week-report':n},el('h2',{},w4('week')),
  el('div',{class:'week7','aria-hidden':'true'},days.map(d=>el('span',{class:d?'on':''},d?'✓':''))),
  line(w4('days'),`${n}/7`),line(w4('mins'),String(Math.round(log.reduce((a,x)=>a+x.sec,0)/60))),all?line(w4('right'),`${ok}/${all}`):null,
  best.size?[el('h3',{},w4('done')),[...best].slice(-8).reverse().map(([id,v])=>line(`${u(byId(id).s)}: ${t(byId(id).title)}`,`${v.x.ok}/${v.x.n}`))]:el('p',{class:'mute'},w4('quiet')))}
function workCard(p){const from=today()-6,ls=LESSONS.filter(l=>l.g===p.grade),weak=new Set((p.log||[]).filter(x=>x.d>=from&&x.n&&x.ok/x.n<.7).map(x=>x.l));
 const hard=ls.filter(l=>{const r=p.done[l.id],v=lvl(l.id,p);return r?v<2||(r.errors>=3&&v<4):weak.has(l.id)}).sort((a,b)=>(weak.has(b.id)-weak.has(a.id))||(p.done[b.id]?.errors||0)-(p.done[a.id]?.errors||0)).slice(0,4);
 const nextOne=ls.find(l=>!p.done[l.id]);
 const item=(l,label)=>el('div',{class:'work','data-work':l.id},el('b',{},`${u(l.s)}: ${t(l.title)}`),el('p',{class:'mute'},`${u('hint')}: ${t(l.hints[0])}`),btn(label,()=>startLesson(l),'small',{'data-practise':l.id}));
 return el('div',{class:'card','data-work-card':hard.length},el('h2',{},w4('work')),
  hard.length?[hard.map(l=>item(l,w4('together'))),el('p',{class:'mute'},u('advice'))]:[el('p',{},u('nohard')),nextOne?[el('h3',{},w4('next')),item(nextOne,w4('together'))]:null])}
