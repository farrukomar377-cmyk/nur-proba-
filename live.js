// Премиум: занятия один на один с живым учителем. Только из раздела родителя.
// Сервера нет: родитель сам отправляет заявку своим мессенджером.
function liveCard(){return el('div',{class:'card','data-livecard':'1'},el('h2',{},'👩‍🏫 Живой учитель · Премиум'),
 el('p',{},'Занятия один на один по видеосвязи, из дома. Оплачиваются отдельно.'),
 btn('Оставить заявку',()=>liveScreen(),'primary',{'data-live':'1'}))}
function liveScreen(){const C=LIVE_CONFIG;let role='pupil',subj='Математика',from='местный',when='вечером';
 const out=el('div',{class:'grid'}),form=el('div',{class:'grid'});
 const pick=(title,list,cur,set)=>{const box=el('div',{class:'grid g2'},list.map(([v,label])=>btn(label,ev=>{set(v);for(const b of box.children){b.classList.remove('sel');b.setAttribute('aria-pressed','false')}ev.currentTarget.classList.add('sel');ev.currentTarget.setAttribute('aria-pressed','true');send()},v===cur?'small sel':'small',{'data-pick':v,'aria-pressed':String(v===cur)})));return el('div',{class:'grid'},el('h2',{},title),box)};
 const same=a=>a.map(v=>[v,v]);
 function message(){return role==='pupil'
  ?`Здравствуйте! Нужен живой учитель (Нур Мугаллым).\nПредмет: ${subj}\nКласс: ${me().grade}\nУчитель: ${from}\nУдобно: ${when}`
  :`Здравствуйте! Хочу преподавать в Нур Мугаллым.\nПредмет: ${subj}\nКак: ${from}\nУдобно: ${when}\nО себе: `}
 function send(){const text=message(),q=encodeURIComponent(text),apple=/iP(hone|ad|od)/.test(navigator.userAgent),ta=el('textarea',{rows:6,'aria-label':'Текст заявки'});ta.value=text;
  const link=(label,href)=>el('a',{class:'btn',href,target:'_blank',rel:'noopener'},label);
  const copy=b=>{const done=()=>{b.textContent='✓ Скопировано'},old=()=>{ta.select();try{if(document.execCommand('copy'))done()}catch(e){}};navigator.clipboard?navigator.clipboard.writeText(ta.value).then(done,old):old()};
  ta.addEventListener('input',()=>{for(const a of links)a.href=a.href.replace(/(body|text)=.*$/,(m,k)=>`${k}=${encodeURIComponent(ta.value)}`)});
  const links=[C.sms&&link('SMS',`sms:${C.sms}${apple?'&':'?'}body=${q}`),C.whatsapp&&link('WhatsApp',`https://wa.me/${C.whatsapp}?text=${q}`),C.telegram&&link('Telegram',`https://t.me/${C.telegram}?text=${q}`)].filter(Boolean);
  out.replaceChildren(...[el('h2',{},'Ваша заявка'),ta,btn('Скопировать заявку',e=>copy(e.currentTarget),'primary',{'data-copy':'1'}),
   C.imo?el('p',{},'Отправьте в IMO на номер ',el('b',{},C.imo)):null,...links,
   !(C.imo||C.sms||C.whatsapp||C.telegram)?el('p',{class:'mute','data-nocontacts':'1'},'Номер для заявок пока не указан: приём скоро откроется.'):null].filter(Boolean))}
 function draw(){const pupil=role==='pupil';from=pupil?'местный':'за оплату';
  form.replaceChildren(
   pick('Предмет',same(['Математика','Туркменский','Английский','Другой язык']),subj,v=>subj=v),
   pupil?pick('Какой учитель',[['местный','Местный'],['иностранный','Иностранный']],from,v=>from=v)
        :pick('Как хотите преподавать',[['за оплату','За оплату'],['добровольно','Добровольно']],from,v=>from=v),
   pick('Удобное время',[['утром','Утром'],['днём','Днём'],['вечером','Вечером'],['в выходные','В выходные']],when,v=>when=v));send()}
 screen(el('h1',{},'Живой учитель'),
  el('p',{},'Премиум: занятие один на один по видеосвязи. Учителей мы пока набираем.'),
  C.teachers.map(x=>el('div',{class:'card','data-mentor':'1'},el('h2',{},`${x.name} · ${x.subject}`),x.about?el('p',{},x.about):null,x.price?el('b',{},x.price):null)),
  pick('Кто вы',[['pupil','Нужен учитель'],['mentor','Я репетитор']],role,v=>{role=v;draw()}),
  form,out,
  el('p',{class:'msg'},'Родителям: будьте рядом во время занятия, переписку с учителем ведите сами.'),
  dock(btn('Назад',parentScreen,'primary huge')));draw();adult=true;back=parentScreen}
