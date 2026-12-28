// Туркменский и английский: уроки из прежней версии (turkmen.js, content.js). Подсказки и вопросы на русском.
{
const str=x=>x&&typeof x==='object'&&!Array.isArray(x)?x.ru:x;
const conv=k=>{const out={...k,q:str(k.q)};
 if(k.text)out.text=str(k.text);if(k.o)out.o=k.o.map(str);if(k.p)out.p=k.p.map(p=>p.map(str));
 if(k.type==='listen'&&k.lang!=='en')out.q='Прочитай слово и выбери картинку';   // голоса на туркменском в телефоне нет
 return out};
for(const s of['t','e'])for(let g=1;g<=5;g++){let prev=null;const ids=[];
 for(const l of LESSONS.filter(l=>l.s===s&&l.g===g)){const bank=l.bank,make=l.make;
  l.type=l.id;l.title=str(l.title);l.hints=l.hints.map(str);
  l.show=l.show.map(x=>({t:str(x.t),big:str(x.big),say:x.say,lang:x.lang||(s==='e'?'en':'tk')}));
  l.make=bank?i=>conv(bank[R(0,bank.length-1)]):i=>conv(make(i));
  l.build=bank?()=>sh(bank).slice(0,6).map(conv):gen(l.make);
  l.prev=prev;prev=l.id;ids.push(l.id)}
 if(ids.length)UNITS[g+s]=[{title:s==='t'?'Туркменский язык':'Английский язык',ids}]}
}
