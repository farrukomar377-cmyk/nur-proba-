// Заставка при открытии: знак приложения (бесконечность в лучах света), белый Ашхабад и учителя.
(()=>{
if(navigator.webdriver&&!location.search.includes('splash'))return;   // автоматические проверки идут без заставки
const css=`
#splash{position:fixed;inset:0;z-index:100;overflow:hidden;display:flex;flex-direction:column;align-items:center;text-align:center;cursor:pointer;
 background:radial-gradient(circle at 50% 30%,#fff 0,#fff 16%,#eaf8e2 34%,#bfe3b4 60%,#0f6b4f 118%);transition:opacity .5s,transform .5s;font-family:inherit}
#splash.out{opacity:0;transform:scale(1.08);pointer-events:none}
#splash .mark{width:min(92vw,380px,52vh);margin-top:calc(env(safe-area-inset-top,0px) + 3vh);flex:none;overflow:visible}
#splash .rays{transform-origin:200px 200px;animation:sp-bloom 1.4s .5s both cubic-bezier(.2,.8,.2,1),sp-turn 40s linear infinite}
#splash .inf{stroke-dasharray:1000;animation:sp-draw 1.5s .15s both ease-in-out}
#splash .spark{opacity:0;animation:sp-show .4s 1.5s forwards}
#splash .dust{animation:sp-dust 3s ease-in-out infinite;opacity:0}
#splash h1{margin:-2vh 16px 0;font-size:clamp(2rem,10vw,2.9rem);color:#0b4f3a;letter-spacing:.02em;animation:sp-up .8s 1.2s both}
#splash .sub{margin:6px 16px 0;color:#0f6b4f;font-weight:700;animation:sp-up .8s 1.5s both}
#splash .go{margin-top:2vh;z-index:2;border:0;border-radius:999px;padding:14px 46px;font:800 1.15rem inherit;font-family:inherit;color:#fff;background:#0f6b4f;box-shadow:0 8px 24px #0b4f3a55;animation:sp-up .7s 1.9s both,sp-pulse 1.8s 2.6s infinite}
#splash .city{position:absolute;left:0;right:0;bottom:0;width:100%;height:27vh;animation:sp-rise 1.1s .6s both cubic-bezier(.2,.8,.2,1)}
#splash .who{position:absolute;bottom:-4px;height:min(25vh,210px);animation:sp-rise .9s 1.4s both cubic-bezier(.2,.9,.3,1.3)}
#splash .who.w{left:2vw}#splash .who.m{right:2vw}
@keyframes sp-draw{from{stroke-dashoffset:1000}to{stroke-dashoffset:0}}
@keyframes sp-bloom{from{opacity:0;scale:.2}to{opacity:1;scale:1}}
@keyframes sp-turn{to{rotate:360deg}}
@keyframes sp-show{to{opacity:1}}
@keyframes sp-up{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes sp-rise{from{transform:translateY(105%)}to{transform:none}}
@keyframes sp-pulse{50%{transform:scale(1.05)}}
@keyframes sp-dust{0%{opacity:0;transform:translateY(12px)}45%{opacity:.9}100%{opacity:0;transform:translateY(-34px)}}
@media (prefers-reduced-motion:reduce){#splash *{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important}#splash .dust{display:none}}`;
const INF='M200 200C232 168 262 152 292 156C322 160 340 178 340 200C340 222 322 240 292 244C262 248 232 232 200 200C168 168 138 152 108 156C78 160 60 178 60 200C60 222 78 240 108 244C138 248 168 232 200 200Z';
let rays='';for(let i=0;i<32;i++){const a=i*Math.PI/16,L=i%2?150:198,w=i%2?2:3.2;rays+=`<line x1="${200+92*Math.cos(a)}" y1="${200+92*Math.sin(a)}" x2="${200+L*Math.cos(a)}" y2="${200+L*Math.sin(a)}" stroke="url(#sp-ray)" stroke-width="${w}" stroke-linecap="round"/>`}
let dust='';[[90,120],[310,130],[150,300],[260,290],[70,240],[335,250],[200,90],[120,70],[290,70]].forEach(([x,y],i)=>dust+=`<circle class="dust" style="animation-delay:${1.6+i*.33}s" cx="${x}" cy="${y}" r="${i%3+2}" fill="#8ede5f"/>`);
const mark=`<svg class="mark" viewBox="0 0 400 400" aria-hidden="true"><defs>
<radialGradient id="sp-ray" gradientUnits="userSpaceOnUse" cx="200" cy="200" r="200"><stop offset=".4" stop-color="#7fe04c"/><stop offset="1" stop-color="#7fe04c" stop-opacity="0"/></radialGradient>
<linearGradient id="sp-g" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="340" y2="0"><stop offset="0" stop-color="#149111"/><stop offset=".5" stop-color="#a6ee55"/><stop offset="1" stop-color="#149111"/></linearGradient>
<radialGradient id="sp-glow"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<g class="rays">${rays}</g><circle cx="200" cy="200" r="150" fill="url(#sp-glow)"/>${dust}
<path class="inf" d="${INF}" pathLength="1000" fill="none" stroke="url(#sp-g)" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/>
<g class="spark"><circle r="13" fill="url(#sp-glow)"/><circle r="4.5" fill="#fff"/><animateMotion dur="3.2s" repeatCount="indefinite" path="${INF}"/></g></svg>`;
// белый мраморный город: купола с золотом, колонны, высокие дома
const win=(x,y,n,m)=>{let s='';for(let i=0;i<n;i++)for(let j=0;j<m;j++)s+=`<rect x="${x+i*9}" y="${y+j*13}" width="4" height="8" rx="2" fill="#9cc7d8"/>`;return s};
const house=(x,h,w)=>`<rect x="${x}" y="${170-h}" width="${w}" height="${h}" fill="#fbfdfc" stroke="#cfdcd4"/><rect x="${x-3}" y="${170-h-6}" width="${w+6}" height="7" fill="#fff" stroke="#cfdcd4"/><rect x="${x}" y="${170-h+3}" width="${w}" height="2" fill="#d9a93f"/>${win(x+6,170-h+12,Math.floor((w-8)/9),Math.floor((h-22)/13))}`;
const dome=(x,y,r)=>`<path d="M${x-r} ${y}C${x-r} ${y-r*1.15} ${x-r*.3} ${y-r*1.1} ${x} ${y-r*1.5}C${x+r*.3} ${y-r*1.1} ${x+r} ${y-r*1.15} ${x+r} ${y}Z" fill="#e8b84a"/><line x1="${x}" y1="${y-r*1.5}" x2="${x}" y2="${y-r*1.95}" stroke="#d9a93f" stroke-width="2"/>`;
const palace=`<rect x="142" y="112" width="116" height="58" fill="#fff" stroke="#cfdcd4"/>${[152,170,188,206,224,242].map(x=>`<rect x="${x}" y="122" width="6" height="48" fill="#e4eee8"/>`).join('')}<rect x="136" y="106" width="128" height="8" fill="#fff" stroke="#cfdcd4"/>${dome(200,106,30)}${dome(154,106,11)}${dome(246,106,11)}`;
const tower=`<path d="M300 170L309 52h6l9 118z" fill="#fff" stroke="#cfdcd4"/><rect x="304" y="44" width="16" height="9" fill="#d9a93f"/><circle cx="312" cy="36" r="8" fill="#e8b84a"/>`;
const city=`<svg class="city" viewBox="0 0 400 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${house(4,74,44)}${house(52,108,40)}${house(98,62,38)}${palace}${house(266,88,30)}${tower}${house(332,104,42)}${house(378,66,36)}<rect x="0" y="163" width="400" height="7" fill="#1f7a4d"/></svg>`;
document.head.append(Object.assign(document.createElement('style'),{textContent:css}));
const d=document.createElement('div');d.id='splash';d.setAttribute('data-splash','1');
d.innerHTML=`${mark}<h1>Нур Мугаллым</h1><p class="sub">Свет знаний · 1–5 классы</p><button type="button" class="go">Начать</button>${city}<img class="who w" src="teachers/w-happy.webp" alt=""><img class="who m" src="teachers/m-happy.webp" alt="">`;
document.body.append(d);
let done=false;const close=()=>{if(done)return;done=true;d.classList.add('out');setTimeout(()=>d.remove(),550)};
d.addEventListener('click',close);d.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});
setTimeout(close,7000);
})();
