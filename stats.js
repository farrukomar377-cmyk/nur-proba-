// Статистика: сколько времени ребёнок в приложении и что он делал. Всё хранится только в телефоне.
// Время идёт, пока приложение на экране и его трогали за последние 3 минуты. Раздел родителя не считается.
const IDLE=180000, KEEP=300;
let adult=false, act=null, task=null, visit=null;
let lastTouch=Date.now(), lastTick=Date.now(), hiddenAt=0, ticks=0;
const dayOf=ts=>Math.floor((ts-new Date(ts).getTimezoneOffset()*60000)/864e5);
function migrate(p){if(p.total!==undefined)return p;p.total=0;for(const d of Object.values(p.log||{})){d.app=d.sec||0;p.total+=d.app}p.history=p.history||[];p.lv={};return p}
function dayRec(p){p.log=p.log||{};return p.log[today()]=p.log[today()]||{sec:0,app:0,n:0,ok:0}}
function push(p,e){p.history=p.history||[];p.history.push(e);if(p.history.length>KEEP)p.history.splice(0,p.history.length-KEEP);return e}
function ensureVisit(){const p=me();if(!p)return;migrate(p);if(!visit||visit.p!==p)visit={p,e:push(p,{k:'in',at:Date.now(),sec:0})}}
function actStart(k,l){ensureVisit();task=null;act=push(me(),{k,l:l.id,at:Date.now(),sec:0,tasks:[],h:{}});save()}
function actEnd(res,extra){if(!act)return;act.res=res;Object.assign(act,extra);act=null;task=null;save()}
function taskStart(k,together){if(!act)return;task={q:(k.text?t(k.text)+' ':'')+t(k.q),p:k.pic&&k.pic.length<=160?k.pic:'',w:together?1:0,sec:0,a:[],h:{},r:null};act.tasks.push(task)}
const taskAnswer=(v,ok)=>task?.a.push([String(v).slice(0,40),ok?1:0]);
const taskResult=r=>{if(task&&!task.r){task.r=r;save()}};
function helpUsed(x){const to=task||act;if(to)to.h[x]=(to.h[x]||0)+1}

function tick(){const now=Date.now(),dt=Math.min(now-lastTick,1500)/1000;lastTick=now;const p=me();
 if(document.hidden||adult||!p||now-lastTouch>IDLE||dt<=0)return;
 ensureVisit();const d=dayRec(p);d.app=(d.app||0)+dt;p.total+=dt;visit.e.sec+=dt;
 if(act){act.sec+=dt;d.sec=(d.sec||0)+dt;p.lv=p.lv||{};p.lv[act.l]=(p.lv[act.l]||0)+dt;if(task&&!task.r)task.sec+=dt}
 if(++ticks%10===0)save()}
setInterval(tick,1000);
for(const e of['pointerdown','keydown','input','touchstart','scroll'])addEventListener(e,()=>{lastTouch=Date.now()},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();if(me())save()}else{const now=Date.now();if(hiddenAt&&now-hiddenAt>60000)visit=null;lastTouch=lastTick=now}});
addEventListener('pagehide',()=>{if(me())save()});
/* какой помощью пользовался */
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b)return;const d=b.dataset;
 const x=d.step?'step':d.similar?'similar':d.explainbtn?'explain':d.scratch?'draft':d.howBtn?'how':d.openboard?'board':b.classList.contains('listen')?'say':null;
 if(x)helpUsed(x)},true);

/* ---- показ родителю ---- */
function dur(sec){const s=Math.round(sec||0);if(s<60)return`${s} с`;const m=Math.floor(s/60);return m<60?`${m} мин${s%60?` ${s%60} с`:''}`:`${Math.floor(m/60)} ч ${m%60} мин`}
// слова без «он/она»: занимаются и мальчики, и девочки
const HELP={say:'озвучка',step:'подсказка по шагам',similar:'похожий пример',example:'разбор похожего примера',explain:'объяснение',board:'разбор на доске',draft:'черновик',how:'разбор решения'};
const helpText=h=>Object.entries(h||{}).map(([k,n])=>HELP[k]+(n>1?` ×${n}`:'')).join(', ');
const RES={self:'без помощи',help:'с помощью',no:'не решено',ok:'решено',time:'время вышло'};
const levelName=id=>{const l=LESSONS.find(x=>x.id===id);return l?`«${l.title}», ${l.s==='m'?'математика, ':''}${l.g} класс`:id};
function actResult(e){if(e.k==='z')return{ok:'решено, уровень пройден',no:'ответ неверный',time:'90 секунд не хватило',left:'выход, задача заменена'}[e.res]||'не закончено';
 if(e.res==='exit')return'выход из уровня';if(typeof e.res!=='number')return'не закончено';return`${e.res} из 5`+(e.res<PASS?', нужно ещё':e.wait?', осталась зачётная задача':', пройден')}
function actView(e){const clock=new Date(e.at).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
 if(e.k==='in')return el('div',{class:'kv','data-entry':'in'},el('span',{},`${clock} · Вход в приложение`),el('b',{},dur(e.sec)));
 if(e.k==='dip')return el('div',{class:'kv','data-entry':'dip'},el('span',{},`${clock} · 🎓 Диплом: ${SUBJ[e.s||'l'].toLowerCase()}, ${e.g} класс`));
 let n=0;const lines=e.tasks.map(k=>el('div',{class:'task'},
  el('div',{class:'kv'},el('b',{},k.w?'Вместе с учителем':e.k==='z'?'Зачётная задача':`Задача ${++n}`),el('span',{style:'text-align:right'},`${dur(k.sec)} · ${RES[k.r]||'без ответа'}`)),
  el('div',{},k.q),
  k.p?el('div',{class:'taskpic'},k.p):null,
  k.a.length?el('div',{class:'mute'},'Ответы: ',k.a.map(([v,ok],i)=>[i?'; ':'',v,ok?' ✓':' ✗'])):null,
  helpText(k.h)?el('div',{class:'mute'},'Помощь: '+helpText(k.h)):null));
 return el('details',{class:'act','data-entry':e.k},el('summary',{},el('span',{class:'grow'},`${clock} · ${e.k==='z'?'Зачётная по уровню':'Уровень'} ${levelName(e.l)}`,el('span',{class:'mute'},actResult(e))),el('b',{},dur(e.sec))),
  helpText(e.h)?el('div',{class:'mute'},'До заданий: '+helpText(e.h)):null,lines.length?lines:el('div',{class:'mute'},'Только объяснение, без заданий.'))}
function historyScreen(shown=7){const p=migrate(me()),days=new Map();
 for(const e of(p.history||[]).slice().reverse()){const d=dayOf(e.at);if(!days.has(d))days.set(d,[]);days.get(d).push(e)}
 const list=[...days];
 screen(el('h1',{},`${p.name}: все действия`),
  list.length?list.slice(0,shown).map(([d,entries])=>{const r=p.log?.[d]||{};
   return el('div',{class:'card','data-day':d},el('h2',{},new Date(d*864e5).toLocaleDateString('ru-RU',{day:'numeric',month:'long',timeZone:'UTC'})),
    el('div',{class:'kv'},el('span',{},'В приложении'),el('b',{},dur(r.app??r.sec))),
    el('div',{class:'kv'},el('span',{},'Из них за заданиями'),el('b',{},dur(r.sec))),
    el('div',{class:'kv'},el('span',{},'Решено самостоятельно'),el('b',{},`${r.ok||0} из ${r.n||0}`)),
    entries.map(actView))}):el('p',{class:'mute'},'Пока записей нет.'),
  list.length>shown?btn('Показать раньше',()=>historyScreen(shown+7)):null,
  el('p',{class:'mute'},`Здесь хранятся последние ${KEEP} действий. Общее время считается за всё время.`),
  dock(btn('Назад',parentScreen,'primary huge',{'data-histback':'1'})));adult=true;back=parentScreen}
