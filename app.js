// Нур Мугаллым, первая версия: логика для 1–5 классов. Всё хранится только в телефоне.
const $app=document.getElementById('app'), lang='ru';
const PASS=4, TIMED_SEC=90, KEY='nmproba';
const U={back:'Назад',board:'Показать на доске',boardT:'Доска',cont:'Дальше',explain:'Объяснение',pause:'Пауза',replay:'Сначала',scratch:'Черновик',script:'Текст',speed:'Скорость',wipe:'Стереть'};
const t=x=>typeof x==='string'?x:(x.ru??x.tk), u=k=>U[k];

/* ---- данные ---- */
let st={profiles:[],cur:null,pin:null},saveOK=true;
try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){saveOK=false}
const prefs=()=>window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins?.Preferences:null;
let prefsReady=false;
const save=()=>{st.at=Date.now();const v=JSON.stringify(st);try{localStorage.setItem(KEY,v)}catch(e){saveOK=false}
 if(prefsReady)prefs()?.set({key:KEY,value:v}).catch(()=>{})};
const me=()=>st.profiles.find(p=>p.id===st.cur);
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);

/* ---- мелкие помощники ---- */
function el(tag,attrs={},...kids){const n=document.createElement(tag);for(const[k,v]of Object.entries(attrs)){if(k.startsWith('on'))n[k]=v;else if(k==='class')n.className=v;else if(v!==false&&v!=null)n.setAttribute(k,v===true?'':v)}
 for(const c of kids.flat(Infinity))if(c!=null&&c!==false)n.append(typeof c==='string'?ART.show(c):c);return n}
const btn=(label,fn,cls='',attrs={})=>el('button',{type:'button',class:cls,onclick:fn,...attrs},label);
const dock=(...kids)=>el('div',{class:'dock'},...kids);
function picture(code){const d=el('div',{class:'pic'});d.innerHTML=code;return d}
let voiceTimer=null,playing=null,run=null,back=null;
const synth=window.speechSynthesis;
const native=()=>window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins?.TextToSpeech:null;
const clip=text=>AUDIO[text];
const canSay=()=>!!(native()||synth);
function quiet(){playing?.pause();playing=null;hush()}
const LATIN=/[A-Za-zÄäÖöÜüÝýŇňŞşŽžÇç]{2,}/;   // русским голосом такие слова читать нельзя
function say(text,ln='ru'){if(st.sound===false||ln==='tk')return;const ids=Voice.find(text,ln);quiet();if(ids){Voice.play(ids).then(ok=>{if(!ok)phoneSay(text,ln)});return}phoneSay(text,ln)}
function phoneSay(text,ln){if(st.sound===false||(ln==='ru'&&LATIN.test(text)))return;const code=ln==='en'?'en-US':'ru-RU';try{const n=native();if(n){n.speak({text,lang:code,rate:.85}).catch(()=>{});return}if(!synth)return;synth.cancel();const m=new SpeechSynthesisUtterance(text);m.lang=code;m.rate=.85;synth.speak(m)}catch(e){}}
const sayNow=(text,ln)=>{const s=st.sound;st.sound=true;say(text,ln);st.sound=s};
const sayBtn=(text,ln='ru',label='🔊 Слушать')=>ln!=='tk'&&(Voice.find(text,ln)||canSay()&&!(ln==='ru'&&LATIN.test(text)))?btn(label,()=>sayNow(text,ln),'small listen'):null;
const speakSoon=(text,ln)=>{clearTimeout(voiceTimer);voiceTimer=setTimeout(()=>say(text,ln),450)};
let actx=null;
const NOTES={ok:[[523,0],[784,.11]],no:[[294,0]],win:[[523,0],[659,.1],[784,.2],[1047,.3]]};
function sound(kind){if(st.sound===false)return;
 try{const A=window.AudioContext||window.webkitAudioContext;actx=actx||new A();actx.resume?.();
  for(const[f,d]of NOTES[kind]){const o=actx.createOscillator(),g=actx.createGain(),t0=actx.currentTime+d;
   o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(kind==='no'?.07:.11,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+.35);
   o.connect(g).connect(actx.destination);o.start(t0);o.stop(t0+.4)}}catch(e){}}
function screen(...kids){adult=false;stopSound?.();stopSound=null;stopTimer();clearTimeout(voiceTimer);quiet();back=null;
 $app.replaceChildren(el('div',{class:'band'}),...kids.flat().filter(Boolean));window.scrollTo(0,0)}
const logo=()=>el('img',{class:'logo',src:'logo.png',alt:'Нур Мугаллым',width:'64',height:'64'});
/* два учителя: по два уровня каждый */
const tutor=l=>l?['w','m'][Math.floor(levels(l.g,l.s).indexOf(l)/2)%2]:(today()%2?'m':'w');
function teacher(l,mood='happy',cls='',who=tutor(l)){return el('img',{class:('teacher '+cls).trim(),src:`teachers/${who}-${mood}.webp`,alt:who==='w'?'Учительница':'Учитель','data-teacher':who,'data-mood':mood,width:'96',height:'96'})}
const stage=(l,mood)=>el('div',{class:'stage'},picture(ART.scene),teacher(l,mood,'big'));
const AVATARS=['🐎','🐪','🐈','🦉','🚀','⚽','🌷','⭐'];
const ava=p=>el('span',{class:'ava'},AVATARS.includes(p.avatar)?p.avatar:'⭐');
const plural=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>20)?b:c;

/* ---- уровни и успехи ---- */
const SUBJ={l:'Логика',m:'Математика',t:'Туркменский',e:'Английский'}, SUBJ_ICON={l:'🧩',m:'🔢',t:'📗',e:'🔤'};
const subjects=g=>Object.keys(SUBJ).filter(s=>LESSONS.some(l=>l.g===g&&l.s===s));
const subjOf=(p=me())=>p?.subj&&subjects(p.grade).includes(p.subj)?p.subj:'l';
const levels=(g,s=subjOf())=>LESSONS.filter(l=>l.g===g&&l.s===s);
const rec=(l,p=me())=>p.done[l.id];
const passed=(l,p=me())=>!!p.done[l.id]?.passed;
const unlocked=(l,p=me())=>!l.prev||passed(l,p)||!!p.done[l.prev]?.passed;
const count=(g,p=me(),s=subjOf(p))=>levels(g,s).filter(l=>passed(l,p)).length;
const complete=(g,p=me(),s=subjOf(p))=>count(g,p,s)===levels(g,s).length;
const record=(l,p=me())=>p.done[l.id]=p.done[l.id]||{tries:0,errors:0};
function stat(type,ok,errors){const p=me();p.stats=p.stats||{};const s=p.stats[type]=p.stats[type]||{n:0,ok:0,err:0};s.n++;if(ok)s.ok++;s.err+=errors;
 const d=dayRec(p);d.n++;if(ok)d.ok++}
const secsToday=(p=me())=>{const d=p.log?.[today()];return d?.app??d?.sec??0};
const limitHit=(p=me())=>p.limit>0&&secsToday(p)>=p.limit*60;

/* ---- первые экраны ---- */
function welcome(){screen(el('div',{class:'card welcome','data-welcome':'1'},el('div',{class:'duo'},teacher(null,'happy','mid','w'),teacher(null,'happy','mid','m')),el('h1',{},'Привет! Мы твои учителя.'),el('p',{},'Здесь логика, математика и языки. Смотри, слушай и думай.'),sayBtn('Привет! Мы твои учителя. Здесь логика, математика и языки.')),
 dock(btn('Начать',()=>{st.intro=true;save();newProfile()},'primary huge',{'data-next':'1'})))}
const gradePick=(cur,fn)=>{const box=el('div',{class:'grid g5'},[1,2,3,4,5].map(n=>btn(String(n),ev=>{fn(n);for(const b of box.children){b.classList.remove('sel');b.setAttribute('aria-pressed','false')}ev.currentTarget.classList.add('sel');ev.currentTarget.setAttribute('aria-pressed','true')},n===cur?'sel':'',{'data-grade':n,'aria-label':n+' класс','aria-pressed':String(n===cur)})));return box};
const avatarPick=(cur,fn)=>{const box=el('div',{class:'grid g4 avatars'},AVATARS.map(a=>btn(a,ev=>{fn(a);for(const b of box.children)b.classList.remove('sel');ev.currentTarget.classList.add('sel')},a===cur?'sel':'',{'data-ava':a})));return box};
function newProfile(){if(st.profiles.length>=License.maxProfiles())return License.paywall('profiles');let g=1,face=AVATARS[0];const name=el('input',{id:'name',maxlength:20,autocomplete:'off',enterkeyhint:'done','aria-label':'Имя или прозвище',onkeydown:e=>{if(e.key==='Enter')name.blur()}}),err=el('p',{class:'err'});
 screen(el('div',{class:'row'},logo(),el('h1',{},'Как тебя зовут?')),name,el('h2',{},'Выбери значок'),avatarPick(face,a=>face=a),el('h2',{},'В каком ты классе?'),gradePick(g,n=>g=n),err,
  dock(btn('Начать',()=>{const v=name.value.trim();if(!v){err.textContent='Напиши своё имя';return}const p={id:'p'+Date.now(),name:v,grade:g,avatar:face,done:{},secs:0};st.profiles.push(p);st.cur=p.id;save();map()},'primary huge',{'data-create':'1'}),
   st.profiles.length?btn('Назад',whoScreen,'small'):null));adult=true;if(st.profiles.length)back=whoScreen}
function whoScreen(){run=null;act=task=null;visit=null;screen(el('div',{class:'row'},logo(),el('h1',{},'Кто занимается?')),
 st.profiles.map(p=>btn([ava(p),`${p.name} · ${p.grade} класс`],()=>{st.cur=p.id;save();map()},'primary',{'data-pupil':p.id})),
 btn('➕ Новый ученик',newProfile));adult=true}

/* ---- карта уровней ---- */
function map(){afterGate=null;run=null;act=task=null;const p=me(),g=p.grade,list=levels(g),cur=list.find(l=>unlocked(l)&&!passed(l)),done=count(g);Voice.warm(["common",subjOf(p)+g,...(subjOf(p)==="e"?["en"]:[])]);
 const node=(l,i)=>{const open=unlocked(l),ok=passed(l),here=l===cur,r=rec(l);
  return el('div',{class:'skill'},el('button',{type:'button',class:'lesson'+(ok?' passed':'')+(here?' here':''),'data-id':l.id,disabled:!open,onclick:()=>openLevel(l),'aria-label':open?false:`${l.title}. Сначала пройди предыдущий уровень`},
   el('span',{class:'node','aria-hidden':'true'},ok?'✓':open?String(i+1):'🔒'),
   el('span',{class:'grow'},here?el('span',{class:'flag'},'Ты здесь'):null,el('span',{},l.title),!License.allows(l)?el('span',{class:'mute'},'💎 по подписке'):null,ok&&r?.stars?el('span',{class:'mute'},'★'.repeat(r.stars)):r?.ready?el('span',{class:'mute'},'Осталась зачётная задача'):null)))};
 screen(el('div',{class:'row between','data-home':'1'},el('div',{style:'flex:1;min-width:0'},el('h1',{},ava(p),p.name),el('p',{class:'mute'},`${g} класс · пройдено ${done} из ${list.length}`)),teacher(null,'explain')),
  subjects(g).length>1?el('div',{class:'grid g2'},subjects(g).map(s=>btn(`${SUBJ_ICON[s]} ${SUBJ[s]}`,()=>{p.subj=s;save();map()},s===subjOf()?'small sel':'small',{'data-subj':s,'aria-pressed':String(s===subjOf())}))):null,
  el('div',{class:'bar'},el('i',{style:`width:${done/list.length*100}%`})),
  !saveOK&&el('p',{class:'mute'},'Телефон не даёт сохранять: после закрытия прогресс пропадёт.'),
  License.banner(),
  limitHit()?el('p',{class:'msg','data-limit':'1'},'На сегодня хватит. Отдохни и приходи завтра.'):null,
  el('div',{class:'card'},el('div',{class:'path'},list.map(node))),
  el('div',{class:'grid g2'},btn('👥 Ученик',whoScreen,'small',{'data-who':'1'}),btn('👪 Родителям',parentGate,'small',{'data-par':'1'})),
  dock(complete(g)?btn('🎓 Мой диплом',()=>diploma(g,subjOf()),'primary huge',{'data-diploma':'1'}):cur?btn(`${done?'Продолжить':'Начать'}: ${cur.title}`,()=>openLevel(cur),'primary huge',{'data-continue':cur.id}):null,
   btn('👩‍🏫 Живой учитель онлайн',()=>{afterGate=liveScreen;parentGate()},'small',{'data-livemap':'1'})));
 document.querySelector('.lesson.here')?.scrollIntoView?.({block:'nearest'})}

/* ---- уровень: объяснение, пример вместе, пять задач, зачётная ---- */
function openLevel(l){if(limitHit())return map();if(!License.allows(l))return License.paywall();const r=rec(l);if(r?.ready&&!r.passed)return zachetIntro(l);startLevel(l)}
const figure=code=>{const d=el('div',{class:'figure'});d.innerHTML=code;return d};
const key=k=>JSON.stringify([k.q,k.pic,k.svg,k.text,k.a,k.word,k.o&&k.o.slice().sort(),k.p&&k.p.map(String).sort()]);
const answerOf=k=>k.type==='input'?k.a:k.type==='match'?k.p.map(p=>p.join(' — ')).join(', '):t(k.o[0]);
function startLevel(l){const tasks=l.build();run={l,together:tasks[0],queue:tasks.slice(1).map(task=>({task,scored:true})),pos:0,score:0,errors:0,seen:tasks.map(key)};actStart('lvl',l);intro()}
function topBar(label){const x=btn('✕',askLeave,'small',{'aria-label':'Выйти','data-exit':'1'});back=askLeave;
 return el('div',{class:'top'},x,el('div',{class:'grow'},el('span',{class:'mute'},label)))}
function askLeave(){if(!run||run.over)return map();const kept=[...$app.childNodes],y=window.scrollY,prev=back,timed=run.timed;
 if(timed){stopTimer();actEnd('left');return zachetIntro(run.l,'Задача заменится на новую.')}
 const close=()=>{overlays.pop();$app.replaceChildren(...kept);window.scrollTo(0,y);back=prev};
 quiet();overlays.push(close);$app.replaceChildren(el('div',{class:'band'}),el('div',{class:'card',style:'align-items:center;text-align:center','data-leave':'1'},teacher(run.l,'think','mid'),el('h1',{},'Выйти из уровня?'),el('p',{},'Задачи этого уровня начнутся заново.')),
  dock(btn('Остаться',close,'primary huge',{'data-stay':'1'}),btn('Выйти',()=>{overlays.pop();actEnd('exit');map()},'',{'data-quit':'1'})))}
function intro(){const l=run.l,s=l.show[0];screen(topBar('Смотри и слушай'),el('h1',{},l.title),l.show.map((x,i)=>el('div',{class:'card'},el('div',{class:'row'},i?null:teacher(l,'explain'),el('p',{style:'flex:1;min-width:150px'},x.t)),bigNode(x.big),sayBtn(x.t),x.say&&x.lang==='en'?sayBtn(x.say,'en','🔊 По-английски'):null)),boardBtn(l),
 dock(btn('Дальше',together,'primary huge',{'data-next':'1'})));back=askLeave;speakSoon(s.t)}
function together(){taskScreen({task:run.together,scored:false},{together:true,done:step})}
function step(){if(run.pos>=run.queue.length)return finish();taskScreen(run.queue[run.pos],{done:()=>{run.pos++;step()}})}

/* волшебный квадрат показываем ровной сеткой */
const picNode=(type,pic)=>type==='square'?el('div',{class:'magic'},pic.split('\n').flatMap(r=>r.trim().split(/ {3}/)).map(v=>el('span',{},v.trim()))):bigNode(pic,pic.length>24);

function taskScreen(item,{together=false,timed=false,done}){const task=item.task,l=run.l,type=task.kind||l.type;
 let wrong=0,locked=false,peeked=false,chosen=null,checkBtn=null,pad=null;
 const twoStep=l.g>=3&&!timed,young=l.g<3;
 const msg=el('div',{'aria-live':'polite'}),foot=el('div',{class:'grid'}),body=el('div',{class:'grid'}),help=el('div',{class:'grid'}),tools=el('div',{class:'tools'}),dots=el('div',{class:'dots','aria-hidden':'true'});
 const marks=()=>dots.replaceChildren(...run.queue.map(q=>el('span',{class:'dot '+(q.res||'')+(q===item?' cur':'')},q.res==='ok'?'✓':'')));
 const sol=solve(l,task);
 taskStart(task,together);
 const card=(title,k,steps,attr)=>el('div',{class:'card example',[attr]:'1'},el('h2',{},title),k?el('div',{class:'grid'},k.text?el('p',{class:'text'},t(k.text)):null,el('p',{},el('b',{},k.q)),k.pic?picNode(k.kind||l.type,k.pic):null,k.svg?figure(k.svg):null,k.word?el('div',{class:'big'},k.word):null):null,steps.map(stepNode));
 /* похожий пример с другим ответом, чтобы не выдать ответ на текущую задачу */
 const similar=()=>{const pool=Array.from({length:40},()=>l.make(R(0,5))).filter(k=>(k.kind||l.type)===type&&key(k)!==key(task));
  return pool.find(k=>answerOf(k)!==answerOf(task))||pool[0]};
 let exampleShown=false;const showExample=()=>{if(exampleShown)return;const k=similar();if(!k)return;const w=solve(l,k)||(l.s==='t'||l.s==='e'?{s:[{t:'Верный ответ в этом примере',m:answerOf(k)}]}:null);if(!w)return;exampleShown=true;if(wrong>1)helpUsed('example');help.replaceChildren(card('Похожий пример',k,w.s,'data-example'))};
 if(!together&&!timed){
  /* шаги решения без последнего: как думать, но не сам ответ */
  const steps=sol?.s.slice(0,-1)||[];if(steps.length){let n=0,box=null;const b=btn('👣 Подсказать шаг',()=>{if(locked||n>=steps.length)return;peeked=true;if(!box){box=card('Решение по шагам',null,[],'data-steps');box.append(el('p',{class:'mute'},'Это задание не засчитается.'));help.append(box)}box.append(stepNode(steps[n++]));if(n===steps.length)b.remove()},'small',{'data-step':'1'});tools.append(b)}}
 if(!timed)tools.append(btn('✏️ Черновик',()=>{if(pad){pad.remove();pad=null}else{pad=scratchPad();tools.after(pad);pad.scrollIntoView?.({block:'nearest'})}},'small',{'data-scratch':'1'}));
 const react=(sign,text)=>msg.replaceChildren(teacher(l,sign==='✓'?'happy':'think','mini'),el('span',{class:'sign','aria-hidden':'true'},sign),el('span',{},text));
 const next=()=>{foot.replaceChildren(btn('Дальше',done,'primary huge',{'data-next':'1'}));msg.scrollIntoView?.({block:'nearest'})};
 const end=ok=>{locked=true;tools.replaceChildren();taskResult(together||timed?(ok?'ok':'no'):ok?(wrong===0&&!peeked?'self':'help'):'no');if(!together&&!timed){const own=ok&&wrong===0&&!peeked;if(item.scored){if(own)run.score++;stat(type,own,wrong)}item.res=own?'ok':ok?'half':'no';marks();save()}};
 const good=()=>{end(true);if(timed)return done(true);msg.className='msg ok pop';react('✓','Верно!');sound('ok');if(young)speakSoon('Верно!');
  help.replaceChildren();if(sol&&!peeked)tools.append(btn('📘 Как это решить',ev=>{ev.currentTarget.remove();help.replaceChildren(card('Как это решить',null,sol.s,'data-how'))},'small',{'data-how-btn':'1'}));next()};
 const bad=()=>{wrong++;sound('no');if(timed){end(false);return done(false)}run.errors++;msg.className='msg';
  if(wrong<2){const tip=(task.hints||l.hints)[0];react('↻',`Почти! Подсказка: ${tip}`);if(young)speakSoon(tip);
   tools.append(btn('📘 Похожий пример',ev=>{ev.currentTarget.remove();showExample()},'small',{'data-similar':'1'}),btn('📖 Объяснение',()=>explainScreen(l),'small',{'data-explainbtn':'1'}));return false}
  end(false);const again=!together&&item.scored;if(again)run.queue.push({task:l.make(run.pos),scored:false});
  react('💡',again?'Разберём похожий пример. Потом будет новое задание.':'Разберём похожий пример.');exampleShown=false;showExample();marks();next();return true};
 if(task.type==='choice'||task.type==='listen'){const right=task.o[0];
  if(task.type==='listen'){const word=el('div',{class:'big'},task.word);
   if(task.lang==='en'&&(canSay()||Voice.find(task.word,'en'))){body.append(sayBtn(task.word,'en','🔊 Послушать слово'),btn('👀 Показать слово',ev=>{ev.currentTarget.replaceWith(word)},'small',{'data-peek':'1'}));speakSoon(task.word,'en')}
   else body.append(word)}
  const judge=(o,b)=>{if(locked)return;taskAnswer(t(o),o===right);if(o===right){b.classList.remove('sel');b.classList.add('ok');good()}else{b.classList.remove('sel');b.classList.add('no');b.disabled=true;bad()}};
  body.append(el('div',{class:'grid'+(task.o.every(o=>t(o).length<6)?' g2':'')},sh(task.o).map((o,n)=>el('button',{type:'button',class:'opt','data-ok':o===right?'1':'0',onclick:ev=>{if(locked)return;const b=ev.currentTarget;
    if(!twoStep)return judge(o,b);body.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');chosen={o,b};checkBtn.disabled=false}},
   twoStep?el('span',{class:'letter','aria-hidden':'true'},'АБВГДЕ'[n]):null,t(o)))));
  if(twoStep){checkBtn=btn('Проверить',()=>{if(locked||!chosen)return;const{o,b}=chosen;chosen=null;checkBtn.disabled=true;judge(o,b)},'primary',{'data-check':'1'});checkBtn.disabled=true;foot.append(checkBtn)}}
 else if(task.type==='match'){let sel=null,left=task.p.length;
  const col=side=>el('div',{class:'grid'},sh(task.p).map(p=>el('button',{type:'button',class:'opt','data-side':side,'data-k':p[0],onclick:ev=>{if(locked)return;const b=ev.currentTarget;
    if(side===0){body.querySelectorAll('[data-side="0"]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=b;return}
    if(!sel)return;const a=sel;sel=null;a.classList.remove('sel');
    if(a.dataset.k===b.dataset.k){a.classList.add('ok');b.classList.add('ok');a.disabled=b.disabled=true;if(--left===0){taskAnswer('все пары',true);good()}}
    else{taskAnswer(`${a.textContent} — ${p[1]}`,false);bad()}}},p[side])));
  body.append(el('div',{class:'grid g2'},col(0),col(1)))}
 else{const f=el('input',{id:'ans',inputmode:'numeric',autocomplete:'off','aria-label':'Твой ответ',placeholder:'Твой ответ','data-a':task.a});
  const go=()=>{if(locked)return;const v=f.value.replace(/\s/g,'');if(!v)return;taskAnswer(v,v===task.a);if(v===task.a)good();else if(!bad())f.select()};
  f.onkeydown=e=>{if(e.key==='Enter')go()};body.append(f);foot.append(btn('Проверить',go,'primary',{'data-check':'1'}))}
 const heard=task.text?`${t(task.text)} ${t(task.q)}`:t(task.q);
 const head=topBar(timed?'Зачётная задача':together?'Сначала вместе':`Задача ${Math.min(run.pos+1,run.queue.length)} из ${run.queue.length}`);
 if(!together&&!timed){marks();head.querySelector('.grow').append(dots)}
 screen(head,timed?el('div',{class:'bar big-bar','data-timer':'1'},el('i',{style:'width:100%'})):null,
  el('div',{class:'card'+(young?' young':'')},task.text?el('p',{class:'text'},t(task.text)):null,el('h2',{},t(task.q)),sayBtn(heard),
   task.pic?picNode(type,task.pic):null,task.svg?figure(task.svg):null,together?el('p',{class:'msg'},`Подсказка: ${(task.hints||l.hints)[0]}`):null,body),tools,help,dock(msg,foot));
 back=askLeave;if(young)speakSoon(heard)}

/* ---- итог тренировки и зачётная задача на время ---- */
function finish(){const l=run.l,r=record(l),score=run.score,ok=score>=PASS;run.over=true;r.tries++;r.errors+=run.errors;r.last=score;
 if(ok){r.stars=Math.max(r.stars||0,score===5?3:2);if(!r.passed)r.ready=true}actEnd(score,{wait:ok&&!r.passed?1:0});save();
 if(ok&&!r.passed)return zachetIntro(l,`Самостоятельно решено ${score} из 5. Осталась зачётная задача.`);
 if(ok)return levelDone(l,score);
 screen(el('div',{class:'card',style:'align-items:center;text-align:center','data-finish':`${score}/5`},stage(l,'cheer'),el('h1',{},'Чуть-чуть не хватило'),el('p',{},`Самостоятельно решено ${score} из 5. Нужно ${PASS}.`),el('p',{class:'mute'},'Новые задачи уже ждут.')),
  btn('К уровням',map),dock(btn('Ещё раз',()=>openLevel(l),'primary huge',{'data-again':'1'})));back=map}
let timer=null;
function stopTimer(){clearInterval(timer);timer=null;if(run)run.timed=false}
function zachetIntro(l,note){act=task=null;run={l,over:true,queue:[],pos:0,score:0,errors:0};
 const text=`Одна задача, ${TIMED_SEC} секунд, без подсказок. Если выйти из приложения, задача заменится.`;
 screen(el('div',{class:'card',style:'align-items:center;text-align:center','data-zachet':l.id},stage(l,'cheer'),el('h1',{},'Зачётная задача'),note?el('p',{class:'msg'},note):null,el('p',{},text),sayBtn(text)),
  btn('Сначала потренироваться ещё',()=>startLevel(l),'',{'data-practice':'1'}),btn('К уровням',map,'small'),
  dock(btn('Начать',()=>zachet(l),'primary huge',{'data-zgo':'1'})));back=map}
function zachet(l){if(limitHit())return map();const seen=new Set();let task;for(let n=0;n<30;n++){task=l.make(R(0,5));if(!seen.has(key(task)))break}
 run={l,over:false,queue:[],pos:0,score:0,errors:0};actStart('z',l);
 const lose=why=>{if(why==='Время вышло')taskResult('time');actEnd(why==='Время вышло'?'time':'no');const r=record(l);stopTimer();run.over=true;r.zfail=(r.zfail||0)+1;save();
  screen(el('div',{class:'card',style:'align-items:center;text-align:center','data-zfail':'1'},stage(l,'cheer'),el('h1',{},why),el('p',{},'Попробуй с новой задачей.')),
   btn('Потренироваться',()=>startLevel(l)),btn('К уровням',map,'small'),dock(btn('Новая зачётная задача',()=>zachet(l),'primary huge',{'data-zgo':'1'})));back=map};
 taskScreen({task,scored:false},{timed:true,done:ok=>{stopTimer();if(!ok)return lose('Неверно');actEnd('ok');const r=record(l);run.over=true;r.passed=true;r.ready=false;save();levelDone(l,r.last)}});
 run.timed=true;const bar=document.querySelector('[data-timer] i'),end=Date.now()+TIMED_SEC*1000;
 timer=setInterval(()=>{const left=end-Date.now();if(bar)bar.style.width=Math.max(0,left/(TIMED_SEC*10))+'%';if(left<=0)lose('Время вышло')},250)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&run?.timed){stopTimer();actEnd('left');zachetIntro(run.l,'Ты выходил из приложения, поэтому задача заменится.')}});

function levelDone(l,score){const g=l.g,s=l.s,list=levels(g,s),next=list[list.indexOf(l)+1],all=complete(g,me(),s),stars=score===5?3:2;sound('win');
 screen(el('div',{class:'card',style:'align-items:center;text-align:center','data-finish':`${score}/5`,'data-passed':l.id},stage(l,'happy'),el('h1',{},'Уровень пройден!'),
   el('div',{class:'big stars',role:'img','aria-label':`${stars} из 3`},[1,2,3].map(n=>el('span',{style:`animation-delay:${n*.15}s`},n<=stars?'★':'☆'))),el('p',{},`Самостоятельно решено ${score} из 5.`),el('p',{},'Молодец! Ты хорошо постарался.')),
  btn('К уровням',map,'',{'data-home-btn':'1'}),
  dock(all?btn('🎓 Получить диплом',()=>diploma(g,s),'primary huge',{'data-diploma':'1'}):next&&!limitHit()?btn('Следующий уровень',()=>openLevel(next),'primary huge',{'data-nextlevel':'1'}):btn('К уровням',map,'primary huge')));back=map}
function diploma(g,s='l'){run=null;act=task=null;
 if(!License.namedDiploma(s)){screen(el('div',{class:'card pw-lock','data-nodip':s},el('div',{class:'big'},'🎓'),el('h1',{},'Все уровни пройдены!'),el('p',{},'Именной диплом по этому предмету входит в тариф на 270 дней. Позови родителей.')),dock(btn('Я родитель',parentGate,'primary huge'),btn('К уровням',map,'small')));back=map;return}
 const p=me(),d=p.dip=p.dip||{},at=s==='l'?g:s+g;if(!d[at]){d[at]=Date.now();push(p,{k:'dip',g,s,at:d[at]})}save();const date=new Date(d[at]).toLocaleDateString('ru-RU');
 screen(el('div',{class:'card','data-dip':at,style:'align-items:center;text-align:center;border:4px double var(--gold)'},logo(),el('h1',{},'Диплом'),el('p',{},'Нур Мугаллым'),el('h2',{},p.name),el('p',{},`Пройдены все ${levels(g,s).length} уровней: ${SUBJ[s].toLowerCase()}, ${g} класс`),stage(null,'happy'),el('p',{class:'mute'},date)),
  g<5?el('p',{class:'mute'},`Родитель может перевести тебя в ${g+1} класс в разделе «Родителям».`):null,s==='l'?License.offer():null,dock(btn('К уровням',map,'primary huge')));back=map}

/* ---- раздел родителя ---- */
const code6=()=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return String(a[0]%1e6).padStart(6,'0')};
let tries=0,lockUntil=0;
const miss=(err,text)=>{if(++tries>=5){tries=0;lockUntil=Date.now()+60000;err.textContent='Слишком много попыток. Подождите минуту.'}else err.textContent=text};
const clearPin=()=>{st.pin=null;st.rec=null;st.recSeen=false;delete st.resetAt;save()};
const digits=(id,label,n,enter)=>el('input',{id,type:'password',inputmode:'numeric',maxlength:n,autocomplete:'off','aria-label':label,placeholder:label,onkeydown:e=>{if(e.key==='Enter')enter()}});
function recScreen(){screen(el('h1',{},'Код восстановления'),el('div',{class:'card',style:'text-align:center'},el('div',{class:'big','data-code':'1'},st.rec),el('p',{},'Запишите его и храните отдельно от ребёнка. Он понадобится, если забудете код.')),
 dock(btn('Записал',()=>{st.recSeen=true;save();enterParent()},'primary huge',{'data-recdone':'1'})));adult=true;back=map}
/* куда идти после кода родителя */
let afterGate=null;
const enterParent=()=>{const next=afterGate||parentScreen;afterGate=null;next()};
function parentGate(){run=null;act=task=null;if(st.resetAt&&Date.now()>=st.resetAt)clearPin();
 const err=el('p',{class:'err','aria-live':'polite'}),f=digits('pin','4 цифры',4,()=>go());
 function go(){if(Date.now()<lockUntil){err.textContent='Слишком много попыток. Подождите минуту.';return}if(!/^\d{4}$/.test(f.value)){err.textContent='Нужно 4 цифры';return}
  if(!st.pin){st.pin=f.value;st.rec=code6();st.recSeen=false;delete st.resetAt;save();return recScreen()}
  if(f.value!==st.pin)return miss(err,'Неверный код');
  tries=0;delete st.resetAt;if(!st.rec){st.rec=code6();st.recSeen=false}save();st.recSeen?enterParent():recScreen()}
 screen(el('h1',{},'Для родителей'),el('p',{},st.pin?'Введите код':'Придумайте код из 4 цифр, чтобы ребёнок не открывал этот раздел.'),f,err,
  st.resetAt?el('p',{class:'msg'},`Сброс кода будет доступен ${new Date(st.resetAt).toLocaleDateString('ru-RU')}.`):null,
  st.pin?btn('Забыли код?',forgotScreen,'small'):null,
  dock(btn('Открыть',go,'primary huge',{'data-open':'1'}),btn('Назад',map,'small')));adult=true;back=map}
function forgotScreen(){const err=el('p',{class:'err','aria-live':'polite'}),f=digits('rec','6 цифр кода восстановления',6,()=>go());
 function go(){if(Date.now()<lockUntil)return;if(f.value!==st.rec)return miss(err,'Неверный код восстановления');tries=0;clearPin();parentGate()}
 screen(el('h1',{},'Забыли код?'),st.recSeen?el('div',{class:'card'},f,err,btn('Открыть',go,'primary')):null,
  el('div',{class:'card'},el('h2',{},'Нет кода восстановления?'),el('p',{},'Новый код можно задать через 3 дня. Если до этого ввести старый код, запрос отменится.'),btn('Запросить сброс',()=>{st.resetAt=st.resetAt||Date.now()+3*864e5;save();parentGate()},'small')),
  btn('Назад',parentGate));adult=true;back=parentGate}
const typeTitle=type=>LESSONS.find(l=>l.type===type)?.title||type;
const hard=p=>Object.entries(p.stats||{}).filter(([,s])=>s.err>0&&s.ok<s.n).sort((a,b)=>b[1].err/b[1].n-a[1].err/a[1].n).slice(0,3);
const week=p=>Array.from({length:7},(_,i)=>{const day=today()-6+i,d=p.log?.[day];return{day,sec:d?.app??d?.sec??0,min:Math.round((d?.app??d?.sec??0)/60),n:d?.n||0,ok:d?.ok||0}});
function report(p){const w=week(p),g=p.grade,h=hard(p),n=Object.values(p.stats||{}).reduce((a,s)=>a+s.n,0),ok=Object.values(p.stats||{}).reduce((a,s)=>a+s.ok,0);
 return['Нур Мугаллым: итоги',`Ребёнок: ${p.name}, ${g} класс`,...subjects(g).map(s=>`${SUBJ[s]}: пройдено уровней ${count(g,p,s)} из ${levels(g,s).length}`),
  ...subjects(g).flatMap(s=>levels(g,s)).filter(l=>rec(l,p)?.tries).map(l=>{const r=rec(l,p);return`«${l.title}»: ${r.passed?'пройден':'не пройден'}, в последний раз ${r.last} из 5, попыток ${r.tries}, ошибок ${r.errors}`}),
  `Задач решено самостоятельно: ${ok} из ${n}`,`Всего в приложении: ${dur(p.total)}`,`Сегодня: ${dur(secsToday(p))}, за 7 дней: ${dur(w.reduce((a,d)=>a+d.sec,0))}`,h.length?`Трудные типы: ${h.map(([k])=>typeTitle(k)).join(', ')}`:'Трудностей пока не видно'].join('\n')}
const sharer=()=>window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins?.Share:null;
function share(ev){const b=ev.currentTarget,text=report(me()),show=()=>{const x=el('textarea',{readonly:true,rows:9});x.value=text;b.after(x);x.select();b.disabled=true};
 const P=sharer();if(P)return P.share({text}).catch(()=>{});
 if(navigator.share)return navigator.share({text}).catch(e=>{if(e?.name!=='AbortError')show()});
 if(navigator.clipboard)return navigator.clipboard.writeText(text).then(()=>b.textContent='Скопировано',show);show()}
const DAYNAME=['вс','пн','вт','ср','чт','пт','сб'];
function parentScreen(){run=null;const p=migrate(me()),w=week(p),max=Math.max(1,...w.map(d=>d.min)),h=hard(p),n=Object.values(p.stats||{}).reduce((a,s)=>a+s.n,0),ok=Object.values(p.stats||{}).reduce((a,s)=>a+s.ok,0);
 let armed=false;const g=p.grade;
 screen(el('h1',{},`${p.name}: успехи`),
  el('div',{class:'card','data-report':'1'},
   subjects(g).map(s=>el('div',{class:'kv'},el('span',{},`${SUBJ[s]}, ${g} класс`),el('b',{},`${count(g,p,s)} из ${levels(g,s).length}`))),
   el('div',{class:'kv'},el('span',{},'Решено самостоятельно'),el('b',{},`${ok} из ${n}`)),
   el('div',{class:'kv','data-total':'1'},el('span',{},'Всего в приложении'),el('b',{},dur(p.total))),
   el('div',{class:'kv'},el('span',{},'Сегодня'),el('b',{},dur(secsToday(p)))),
   el('div',{class:'kv'},el('span',{},'За 7 дней'),el('b',{},dur(w.reduce((a,d)=>a+d.sec,0)))),
   el('span',{class:'mute'},'Минуты по дням:'),
   el('div',{style:'display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:96px','aria-hidden':'true'},w.map(d=>el('div',{style:'display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%;gap:2px'},el('span',{class:'mute'},String(d.min)),el('div',{style:`width:100%;border-radius:6px;background:var(--green);height:${Math.max(3,d.min/max*52)}px;opacity:${d.min?1:.25}`}),el('span',{class:'mute'},DAYNAME[new Date(d.day*864e5).getUTCDay()]))))),
  btn('📋 Все действия ребёнка',()=>historyScreen(),'primary',{'data-history':'1'}),
  liveCard(),
  Object.keys(p.lv||{}).length?el('div',{class:'card','data-bylevel':'1'},el('h2',{},'Время по уровням'),Object.entries(p.lv).sort((a,b)=>b[1]-a[1]).map(([id,sec])=>el('div',{class:'kv'},el('span',{},levelName(id)),el('b',{},dur(sec))))):null,
  el('div',{class:'card'},el('h2',{},'Где трудности'),h.length?h.map(([k,s])=>el('div',{class:'kv'},el('span',{},typeTitle(k)),el('b',{},`${s.err} ${plural(s.err,'ошибка','ошибки','ошибок')}`))):el('p',{class:'mute'},'Пока трудностей не видно.')),
  License.parentCard(),
  el('div',{class:'card'},el('h2',{},'Дневной лимит'),(()=>{const box=el('div',{class:'grid g4'},[0,15,30,45].map(m=>btn(m?`${m} мин`:'нет',ev=>{p.limit=m;save();for(const b of box.children)b.classList.remove('sel');ev.currentTarget.classList.add('sel')},(p.limit||0)===m?'small sel':'small',{'data-limit-set':m})));return box})()),
  el('div',{class:'card'},el('h2',{},'Класс'),gradePick(g,n=>{p.grade=n;save();parentScreen()})),
  subjects(g).filter(s=>complete(g,p,s)).map(s=>btn(`🎓 Диплом: ${SUBJ[s].toLowerCase()}`,()=>diploma(g,s))),
  btn('📤 Поделиться результатами',share,'primary',{'data-share':'1'}),
  btn(st.sound===false?'🔈 Звук выключен':'🔊 Звук включён',ev=>{st.sound=st.sound===false;save();ev.currentTarget.textContent=st.sound===false?'🔈 Звук выключен':'🔊 Звук включён'},'small'),
  btn('Стереть прогресс этого ученика',ev=>{if(!armed){armed=true;ev.currentTarget.textContent='Нажмите ещё раз: прогресс будет стёрт';return}Object.assign(p,{done:{},stats:{},log:{},dip:{},secs:0,total:0,history:[],lv:{}});visit=null;save();parentScreen()},'small'),
  dock(btn('К уровням',map,'primary huge')));adult=true;back=map}

/* ---- запуск ---- */
const appPlugin=window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins?.App:null;
/* шаг назад: кнопка Android и взмах пальцем слева направо */
function goBack(){if(overlays.length)overlays.at(-1)();else if(run&&!run.over)askLeave();else if(back)back();else return false;return true}
appPlugin?.addListener('backButton',()=>{if(!goBack())appPlugin.exitApp()});
let swipe=null;
addEventListener('touchstart',e=>{const p=e.touches[0];swipe=e.touches.length===1&&!e.target.closest?.('canvas,input,textarea')?{x:p.clientX,y:p.clientY,at:Date.now()}:null},{passive:true});
addEventListener('touchcancel',()=>{swipe=null},{passive:true});
addEventListener('touchend',e=>{const s=swipe;swipe=null;if(!s||run?.timed)return;   // в зачётной на время случайный взмах не должен менять задачу
 const p=e.changedTouches[0],dx=p.clientX-s.x,dy=p.clientY-s.y;if(dx>70&&Math.abs(dy)<dx/2&&Date.now()-s.at<700)goBack()},{passive:true});
const begin=()=>st.profiles.length?(me()?map():whoScreen()):st.intro?newProfile():welcome();
async function boot(){const P=prefs();if(P){try{const{value}=await Promise.race([P.get({key:KEY}),new Promise((ok,no)=>setTimeout(no,3000))]);
  const d=value&&JSON.parse(value);prefsReady=true;
  if(d&&(d.at||0)>(st.at||0)){st=Object.assign(st,d);try{localStorage.setItem(KEY,value)}catch(e){}}else if(st.profiles.length)save()}catch(e){}}
 await License.init().catch(()=>{});begin()}
boot();
