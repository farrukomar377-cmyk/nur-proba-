// Нур Мугаллым: доступ по кодам. Проверяет подпись ключа открытым ключом; закрытого ключа в приложении нет.
const License=(()=>{
const C=LICENSE_CONFIG, ABC='23456789ABCDEFGHJKLMNPQRSTUVWXYZ', SLACK=10*60000, FREE_LESSONS=3;
const TIERS={B30:{days:30,text:'Все предметы одного класса, до 3 детей'},
 Q90:{days:90,text:'Все предметы, классы 1–5, до 3 детей'},
 Y270:{days:270,text:'Все предметы, классы 1–5, именные дипломы, до 3 детей'}};
/* в приложении из App Store Apple не разрешает коды: там нужна её собственная оплата */
const ios=window.Capacitor?.getPlatform?.()==='ios';
const enabled=()=>!!C.publicKey&&!ios&&!!window.crypto?.subtle;
let lic=null;

const rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>ABC[x%32]).join('');
const dev=()=>{if(!st.dev){st.dev=rnd(8);save()}return st.dev};
const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function verify(token){
 try{const[body,sig]=String(token).replace(/\s/g,'').split('.');if(!body||!sig)return null;
  const alg={name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},key=await crypto.subtle.importKey('spki',bytes(C.publicKey),alg,false,['verify']);
  if(!await crypto.subtle.verify(alg,key,bytes(sig),new TextEncoder().encode(body)))return null;
  return JSON.parse(new TextDecoder().decode(bytes(body)))}catch(e){return null}}

/* ---- TimeGuard: защита от перевода часов назад ---- */
const tg=()=>st.tg||(st.tg={max:0,sync:0,used:0});           // max: самое позднее виденное время; used: секунды работы после сверки
const rolledBack=()=>Date.now()<tg().max-SLACK;
const now=()=>Math.max(Date.now(),tg().max,tg().sync+tg().used*1000);
const mark=()=>{const g=tg();g.max=Math.max(g.max,Date.now())};
function trust(serverNow){const g=tg();if(serverNow>g.sync){g.sync=g.max=serverNow;g.used=0}}  // старый ключ часы не откатит
let last=Date.now(),secs=0;
setInterval(()=>{const t0=Date.now(),dt=Math.min(Math.max(t0-last,0),1500)/1000;last=t0;
 if(!enabled()||!lic||document.hidden)return;tg().used+=dt;if(++secs%300===0){mark();save()}},1000);
document.addEventListener('visibilitychange',()=>{if(enabled()&&lic){mark();save()}});

/* ---- права ---- */
function state(){if(!enabled())return'off';if(!lic)return'free';if(rolledBack())return'clock';
 if(Date.now()-tg().max>60000){mark();save()}              // запоминаем самое позднее время при каждой проверке
 return now()>=lic.exp?'expired':'active'}
const daysLeft=()=>Math.max(0,Math.ceil((lic.exp-now())/864e5));
function allows(l){const s=state();if(s==='off'||l.s==='l')return true;       // логика всегда бесплатна
 if(LESSONS.filter(x=>x.s===l.s&&x.g===l.g).indexOf(l)<FREE_LESSONS)return true;
 return s==='active'&&(lic.tier!=='B30'||lic.grade===l.g)}
const maxProfiles=()=>{const s=state();return s==='off'?Infinity:s==='active'?3:1};
const namedDiploma=subject=>state()==='off'||subject==='l'||(state()==='active'&&lic.tier==='Y270');

/* ---- ключ и сервер ---- */
async function apply(token){const p=await verify(token);
 if(!p||p.t!=='lic'||!TIERS[p.tier])return'Ключ не подходит. Скопируйте его целиком.';
 if(p.dev!==dev())return'Этот ключ выдан для другого телефона.';
 if(lic&&p.iat<lic.iat)return'У вас уже есть более новый ключ.';
 st.lic=String(token).replace(/\s/g,'');lic=p;trust(p.iat);mark();save();return''}
async function call(data){const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),20000);
 try{const r=await fetch(C.api,{method:'POST',body:JSON.stringify(data),signal:stop.signal});return await r.json()}finally{clearTimeout(timer)}}
const normalize=v=>{const s=v.toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/^NUR/,'');return s.length===8?`NUR-${s.slice(0,4)}-${s.slice(4)}`:''};
const OFFLINE='Нет связи с сервером. Попросите продавца прислать ключ сообщением.';
async function activate(code,grade){const c=normalize(code);if(!c)return'Код выглядит так: NUR-XXXX-XXXX';if(!C.api)return OFFLINE;
 try{const r=await call({action:'activate',code:c,dev:dev(),grade});return r.ok?apply(r.token):r.error}catch(e){return OFFLINE}}
async function sync(){try{const nonce=rnd(8),r=await call({action:'time',nonce}),p=await verify(r.token);
  if(!p||p.t!=='time'||p.nonce!==nonce)return OFFLINE;trust(p.now);save();
  return rolledBack()?'На телефоне неверная дата. Включите автоматическую дату и время в настройках.':''}catch(e){return OFFLINE}}
async function init(){if(!enabled())return;dev();if(st.lic){const p=await verify(st.lic);lic=p&&p.dev===st.dev?p:null}
 if(lic){if(!tg().sync)trust(lic.iat);mark();save()}}

/* ---- экраны ---- */
const message=tier=>`Здравствуйте! Хочу купить код доступа для Нур Мугаллым (тариф ${TIERS[tier].days} дней). Код телефона: ${dev()}`;
function copy(text,b){const done=()=>{b.textContent='✓ Скопировано'};
 const old=()=>{const a=el('textarea',{readonly:true});a.value=text;b.after(a);a.select();try{if(document.execCommand('copy')){a.remove();done()}}catch(e){}};
 navigator.clipboard?navigator.clipboard.writeText(text).then(done,old):old()}
const link=(label,href)=>el('a',{class:'btn pw-link',href,target:'_blank',rel:'noopener'},label);
function buyButtons(tier){const text=message(tier),q=encodeURIComponent(text),apple=/iP(hone|ad|od)/.test(navigator.userAgent);
 return el('div',{class:'pw-buy'},
  C.imo?el('div',{class:'pw-imo'},el('span',{},'IMO: ',el('b',{},C.imo)),btn('Скопировать текст для IMO',e=>copy(text,e.currentTarget),'small')):null,
  C.sms?link('SMS',`sms:${C.sms}${apple?'&':'?'}body=${q}`):null,
  C.whatsapp?link('WhatsApp',`https://wa.me/${C.whatsapp}?text=${q}`):null,
  C.telegram?link('Telegram',`https://t.me/${C.telegram}?text=${q}`):null,
  !(C.imo||C.sms||C.whatsapp||C.telegram)?el('p',{class:'mute'},'Контакты для покупки пока не указаны.'):null)}
/* только для родителей: открывается из раздела под кодом */
function plans(){const ready=[...new Set(LESSONS.filter(l=>l.s==='m').map(l=>l.g))];
 screen(el('h1',{},'Тарифы'),
  el('p',{},'Бесплатно: вся логика, первые 3 урока каждого платного предмета, 1 ребёнок.'),
  el('p',{class:'msg'},ready.length?`Из платного сейчас готова только математика: ${ready.join(', ')} класс. Остальное готовится.`:'Туркменский, математика и английский ещё готовятся.'),
  Object.entries(TIERS).map(([id,x])=>el('div',{class:'card pw-plan','data-plan':id},
   el('div',{class:'kv'},el('h2',{},`${x.days} дней`),el('b',{},C.prices[id]||'цену уточните')),el('p',{},x.text),el('span',{class:'mute'},'Купить код:'),buyButtons(id))),
  dock(btn('Назад',parentScreen,'primary huge')));adult=true;back=parentScreen}
function parentCard(){if(!enabled())return null;const s=state();let grade=me().grade;
 const out=el('p',{class:'err','aria-live':'polite'}),
  code=el('input',{class:'pw-code',placeholder:'NUR-XXXX-XXXX',maxlength:16,autocomplete:'off',autocapitalize:'characters','aria-label':'Код доступа'}),
  key=el('textarea',{rows:3,placeholder:'Вставьте сюда ключ из сообщения','aria-label':'Ключ из сообщения'});
 const run=fn=>async e=>{const b=e.currentTarget;b.disabled=true;out.textContent='Проверяю…';const err=await fn();b.disabled=false;out.textContent=err;if(!err)parentScreen()};
 const status={free:'Бесплатный доступ',
  active:lic&&`Оплачено: ${TIERS[lic.tier].days} дней${lic.tier==='B30'?`, ${lic.grade} класс`:''}. Осталось дней: ${daysLeft()}`,
  clock:'Платные уроки на паузе: дата на телефоне раньше, чем была.',expired:'Срок доступа закончился.'}[s];
 return el('div',{class:'card pw-card','data-license':s},el('h2',{},'Доступ'),el('p',{},status),
  s==='clock'?el('div',{class:'grid'},el('p',{class:'mute'},'Поставьте правильную дату и подключите интернет на несколько секунд. Если не получается, попросите у продавца новый ключ.'),btn('Сверить время',run(sync),'primary',{'data-sync':'1'})):null,
  btn('Тарифы и как купить',plans,'small',{'data-plans':'1'}),
  el('span',{},'Код доступа'),code,el('span',{class:'mute'},'Класс для тарифа на 30 дней:'),gradePick(grade,n=>grade=n),
  btn('Активировать',run(()=>activate(code.value,grade)),'primary',{'data-activate':'1'}),
  el('details',{},el('summary',{},'Активация без интернета'),el('div',{class:'grid'},
   el('p',{},'Отправьте продавцу код доступа и код телефона: ',el('b',{class:'pw-dev'},dev())),key,
   btn('Включить по ключу',run(()=>apply(key.value)),'',{'data-apply':'1'}))),
  out)}
/* экран для ребёнка: ничего не продаём, зовём родителей */
function paywall(why){screen(el('div',{class:'card pw-lock','data-paywall':why||'lesson'},el('div',{class:'big'},'🔒'),
  el('h1',{},why==='profiles'?'Нужна подписка':'Этот урок откроют родители'),
  el('p',{},why==='profiles'?'Бесплатно занимается один ребёнок. Позови родителей.':'Позови маму или папу. Логика остаётся бесплатной.')),
 dock(btn('Я родитель',parentGate,'primary huge',{'data-parent':'1'}),btn('Назад',map,'small')));back=map}
/* спокойные напоминания на карте уровней */
function banner(){const s=state(),text=s==='clock'?'Платные уроки на паузе: проверь с родителями дату на телефоне.'
  :s==='expired'?'Срок доступа закончился. Логика остаётся бесплатной.':s==='active'&&daysLeft()<=3?`Доступ заканчивается, осталось дней: ${daysLeft()}. Напомни родителям.`:'';
 return text?el('p',{class:'msg pw-note','data-banner':s},text):null}
/* мягкое предложение после диплома по логике */
function offer(){return state()==='free'?el('div',{class:'card pw-offer','data-offer':'1'},el('p',{},'Родителям: логика пройдена. Можно открыть и другие предметы.'),btn('Я родитель',parentGate,'small')):null}

return{init,allows,maxProfiles,namedDiploma,state,apply,activate,sync,paywall,parentCard,plans,banner,offer}})();
