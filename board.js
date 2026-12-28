// «Доска» (пример пишется на экране), объяснение поверх задания, черновик и картинки к шагам.
// Всё вызывается из app.js, поэтому здесь можно пользоваться el, btn, t, u и остальным.

/* ---- картинки к шагам: таблица разрядов и числовая прямая ---- */
const PV=[['pv1000',1000],['pv100',100],['pv10',10],['pv1',1]];
function pvTable(nums){const n=Math.max(...nums.map(x=>String(x).length)),head=PV.slice(-n);
 return `<table class="pv"><tr>${head.map(([k])=>`<th>${t(WL[k])}</th>`).join('')}</tr>${nums.map(x=>`<tr>${head.map(([,p])=>`<td>${x>=p||p===1?Math.floor(x/p)%10:''}</td>`).join('')}</tr>`).join('')}</table>`}
function lineSvg({from,jumps}){const n=jumps.length,pts=[from];for(const j of jumps)pts.push(pts.at(-1)+j);
 const pad=20,dx=(320-2*pad)/n,down=jumps[0]<0,x=i=>+(pad+(down?n-i:i)*dx).toFixed(1);
 return `<svg class="nl" viewBox="0 0 320 ${n>6?106:92}" role="img" aria-label="${pts.join(', ')}"><path d="M6 60H314" stroke="currentColor" stroke-width="2" fill="none"/>`+
  jumps.map((j,i)=>{const a=x(i),b=x(i+1),mid=(a+b)/2,s=b>a?1:-1;return `<path class="arc" pathLength="1" d="M${a} 56Q${mid} 14 ${b} 56" stroke="#e3a51f" stroke-width="2.5" fill="none"/><path d="M${b} 58l${-7*s} -5l${5*s} -4z" fill="#e3a51f"/><text x="${mid}" y="${n>6&&i%2?15:31}" font-size="19" text-anchor="middle" fill="currentColor">${j>0?'+':'−'}${Math.abs(j)}</text>`}).join('')+
  pts.map((p,i)=>`<circle cx="${x(i)}" cy="60" r="3.5" fill="currentColor"/><text x="${x(i)}" y="${n>6&&i%2?102:80}" font-size="19" text-anchor="middle" fill="currentColor">${p}</text>`).join('')+'</svg>'}
const visual=v=>v.pv?pvTable(v.pv):lineSvg(v.line);
const stepNode=x=>el('div',{class:'why'},x.t?el('p',{class:'mute'},t(x.t)):null,x.v?picture(visual(x.v)):null,x.m!=null?el('p',{class:'line'},t(x.m)):null);

/* пример в столбик: разряд под разрядом, знак слева, черта перед ответом */
const COL=/^\s*(\d+)\s*\n\s*([+−])\s*(\d+)\s*\n\s*(\d+)\s*$/;
function bigNode(x,long=x.length>24){const m=COL.exec(x),cls='big'+(long?' long':'');if(!m)return el('div',{class:cls},x);
 const row=(op,n,c)=>[el('span',{class:'op '+c},op),el('span',{class:c},n)];
 return el('div',{class:cls},el('div',{class:'column',role:'img','aria-label':`${m[1]} ${m[2]} ${m[3]} = ${m[4]}`},row('',m[1],''),row(m[2],m[3],''),row('',m[4],'sum')))}

/* ---- окно поверх задания: задание не теряется ---- */
const overlays=[];let stopSound=null;
function overlay(label,...kids){const kept=[...$app.childNodes],y=window.scrollY,prev=back;
 const close=()=>{stopSound?.();stopSound=null;overlays.pop();$app.replaceChildren(...kept);window.scrollTo(0,y);back=prev};
 overlays.push(close);
 screen(el('div',{class:'row between'},btn('✕',close,'small',{'aria-label':u('back'),'data-close':'1'}),el('span',{class:'mute'},label)),...kids,dock(btn(u('back'),close,'primary huge',{'data-close':'1'})));}

/* ---- доска ---- */
/* один и тот же пример для урока при каждом запуске — учитель записывает голос один раз */
function seeded(seed,fn){const old=Math.random;let a=seed;
 Math.random=()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x^=x+Math.imul(x^x>>>7,61|x);return((x^x>>>14)>>>0)/4294967296};
 try{return fn()}finally{Math.random=old}}
const boards={};
function boardExample(l){if(!(l.id in boards))boards[l.id]=l.s!=='m'&&l.s!=='l'?null:seeded([...l.id].reduce((h,c)=>Math.imul(h,31)+c.charCodeAt(0)|0,7),()=>{
  let best=null;for(const k of l.build().slice(1)){const w=solve(l,k);if(w&&(!best||w.s.length>best.w.s.length))best={k,w}}return best});
 return boards[l.id]}
const boardKey=l=>'board:'+l.id;
/* текст для учителя: что читать под доску */
function boardScript(l){const b=boardExample(l),tk=x=>x==null?'':typeof x==='string'?x:x.tk;
 return[tk(b.k.q),tk(b.k.text),b.k.pic,...b.w.s.map(x=>[tk(x.t),tk(x.m)].filter(Boolean).join(': '))].filter(Boolean)}
const WORDS={ru:{'·':'умножить на',':':'разделить на','−':'минус','=':'равно','>':'больше','<':'меньше'},en:{'·':'times',':':'divided by','−':'minus','=':'equals','>':'is greater than','<':'is less than'}};
const readable=x=>x.replace(/ ([·:−=<>]) /g,(m,c)=>` ${WORDS[lang][c]} `).replace(/→/g,',');
/* голос телефона для русского и английского; обещание завершается, когда фраза прочитана */
function speak(text,k=1){const ids=Voice.find(text,lang==='en'?'en':'ru');if(ids)return Voice.play(ids,k);return new Promise(done=>{try{const n=native(),code=lang==='en'?'en-US':'ru-RU';
 if(n){n.speak({text,lang:code,rate:.85*k}).then(done,done);return}
 if(!synth){done();return}const m=new SpeechSynthesisUtterance(text);m.lang=code;m.rate=.85*k;m.onend=m.onerror=done;synth.speak(m);setTimeout(done,(2500+text.length*110)/k)}catch(e){done()}})}
const hush=()=>{try{Voice.stop();synth?.cancel();native()?.stop?.()?.catch?.(()=>{})}catch(e){}};

function boardScreen(l){const{k,w}=boardExample(l),src=lang==='tk'?clip(boardKey(l)):null,audio=src?new Audio(src):null;
 const part=(text,node)=>({text,node,len:text?text.length:14});
 const items=[part(t(k.q),()=>el('p',{},el('b',{},t(k.q)))),
  k.text?part(t(k.text),()=>el('p',{},t(k.text))):null,
  k.svg?part('',()=>picture(k.svg)):null,
  k.pic?part(k.pic,()=>bigNode(k.pic)):null,
  ...w.s.map(x=>part([x.t?t(x.t):'',x.m!=null?t(x.m):''].filter(Boolean).join('. '),()=>stepNode(x)))].filter(Boolean);
 const board=el('div',{class:'board','data-board':l.id,'data-lines':items.length});let i=0,token=0,paused=false,total=items.reduce((n,x)=>n+x.len+14,0),duration=0;
 const playBtn=btn('⏸ '+u('pause'),()=>paused?resume():pause(),'small',{'data-pause':'1'});
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 let rate=1;
 async function play(){const mine_=++token;
  while(i<items.length){const it=items[i++],write=Math.min(2600,500+it.len*55)/rate,node=el('div',{class:'chalk',style:`--d:${write}ms`},it.node());
   board.append(node);node.scrollIntoView?.({block:'nearest'});
   await Promise.all([wait(duration?duration*(it.len+14)/total/rate:write+900/rate),!audio&&lang!=='tk'&&it.text?speak(readable(it.text),rate):null]);
   if(mine_!==token||!board.isConnected)return}
  board.setAttribute('data-done','1');playBtn.hidden=true}
 function pause(){paused=true;token++;audio?.pause();hush();board.classList.add('paused');playBtn.textContent='▶ '+u('cont')}
 function resume(){paused=false;board.classList.remove('paused');playBtn.textContent='⏸ '+u('pause');audio?.play().catch(()=>{});play()}
 function start(){token++;hush();i=0;paused=false;board.replaceChildren();board.classList.remove('paused');board.removeAttribute('data-done');playBtn.hidden=false;playBtn.textContent='⏸ '+u('pause');
  if(audio){audio.currentTime=0;audio.play().catch(()=>{})}play()}
 const speedBtn=btn('1×',()=>{rate=rate===1?1.5:rate===1.5?.75:1;speedBtn.textContent=rate+'×';if(audio)audio.playbackRate=rate},'small',{'data-speed':'1','aria-label':u('speed')});
 const script=el('div',{class:'card','data-script':'1'},items.filter(x=>x.text).map(x=>el('p',{class:'line'},x.text)));script.hidden=true;
 const scriptBtn=btn('📄 '+u('script'),()=>{script.hidden=!script.hidden;scriptBtn.setAttribute('aria-pressed',String(!script.hidden));if(!script.hidden)script.scrollIntoView?.({block:'nearest'})},'small',{'data-scriptbtn':'1','aria-pressed':'false'});
 overlay(u('boardT'),el('div',{class:'row'},teacher(l,'explain','mini'),el('h2',{style:'flex:1;min-width:150px'},t(l.title))),board,el('div',{class:'tools'},playBtn,btn('↺ '+u('replay'),start,'small',{'data-replay':'1'}),speedBtn,scriptBtn),script);
 stopSound=()=>{token++;audio?.pause();hush()};
 if(audio){let started=false;const go=()=>{if(started)return;started=true;if(isFinite(audio.duration))duration=audio.duration*1000;start()};audio.onloadedmetadata=go;audio.onerror=go;setTimeout(go,1500)}else start()}
const boardBtn=l=>boardExample(l)?btn('✍️ '+u('board'),()=>boardScreen(l),'small',{'data-openboard':l.id}):null;

/* объяснение урока поверх задания */
function explainScreen(l){overlay(u('explain'),el('div',{class:'row'},teacher(l,'explain'),el('h1',{style:'flex:1;min-width:150px'},t(l.title))),
 l.show.map(s=>{const spoken=s.say||t(s.t),ln=s.say?(s.lang||'tk'):lang;return el('div',{class:'card','data-explain':l.id},el('p',{},t(s.t)),bigNode(t(s.big)),sayBtn(spoken,ln))}),boardBtn(l))}

/* ---- черновик: рисовать пальцем ---- */
function scratchPad(){const c=el('canvas',{'aria-label':u('scratch')}),box=el('div',{class:'pad'},c,btn(u('wipe'),()=>c.getContext('2d').clearRect(0,0,c.width,c.height),'small',{'data-wipe':'1'}));
 let g=null,down=false;
 const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 const size=()=>{const k=window.devicePixelRatio||1;c.width=Math.round(c.clientWidth*k);c.height=Math.round(c.clientHeight*k);g=c.getContext('2d');g.lineWidth=2.5*k;g.lineCap=g.lineJoin='round';g.strokeStyle='#16261f'};
 c.onpointerdown=e=>{if(!g)size();down=true;c.setPointerCapture?.(e.pointerId);const[x,y]=at(e);g.beginPath();g.moveTo(x,y);g.lineTo(x+.1,y);g.stroke()};
 c.onpointermove=e=>{if(!down)return;const[x,y]=at(e);g.lineTo(x,y);g.stroke()};
 c.onpointerup=c.onpointercancel=()=>{down=false};
 return box}
