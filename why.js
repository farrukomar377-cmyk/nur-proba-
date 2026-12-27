// Разбор по шагам: решает задачу по тому, что видит ребёнок. Шаг: {t: пояснение, m: запись}.
const WL={
 count:S('Sanaýarys','Считаем','Count'),forward:S('Öňe sanaýarys','Считаем вперёд','Count forward'),back:S('Yza sanaýarys','Считаем назад','Count back'),
 ten:S('10-a çenli dolduryp goşýarys','Сначала дополняем до 10','Make ten first'),ten2:S('Ilki 10-a çenli aýyrýarys','Сначала вычитаем до 10','Go down to ten first'),
 parts:S('Bölek-bölek hasaplaýarys','Считаем по частям','Work it out in parts'),tens:S('Onluklar bilen hasaplaýarys','Считаем десятками','Count in tens'),
 zeros:S('Nollary hasaba alýarys','Учитываем нули','Deal with the zeros'),sum:S('Netijeleri goşýarys','Складываем результаты','Add the results'),
 check:S('Barlaýarys','Проверяем','Check'),brackets:S('Ilki ýaýyň içi','Сначала скобки','Brackets first'),mulfirst:S('Ilki köpeltmek','Сначала умножение','Multiply first'),
 then:S('Soň','Потом','Then'),answer:S('Jogap','Ответ','Answer'),later:S('Sanalanda soň gelýän san uludyr','Большее число идёт позже при счёте','The bigger number comes later when counting'),
 cmptens:S('Onluklary deňeşdirýäris','Сравниваем десятки','Compare the tens'),cmpones:S('Birlikleri deňeşdirýäris','Сравниваем единицы','Compare the ones'),
 corners:S('Burçlaryny sanaýarys','Считаем углы','Count the corners'),segments:S('Kesimleri goşýarys','Складываем отрезки','Add the segments'),
 short:S('Gysga dil sagady görkezýär','Короткая стрелка показывает часы','The short hand shows the hour'),long:S('Uzyn dil minudy görkezýär','Длинная стрелка показывает минуты','The long hand shows the minutes'),
 known:S('Belli san','Что известно','What we know'),inverse:S('Ters amaly ulanýarys','Используем обратное действие','Use the opposite operation'),
 one:S('Ilki birini tapýarys','Сначала находим одну часть','First find one'),need:S('Soň gerek sanyny','Потом столько, сколько нужно','Then as many as we need'),
 maxfit:S('Iň uly laýyk köpeltmek','Самое большое подходящее произведение','The biggest product that fits'),rest:S('Galyndy','Остаток','Remainder'),
 sides:S('Iki tarapy goşýarys','Складываем две стороны','Add two sides'),twice:S('2-ä köpeldýäris','Умножаем на 2','Multiply by 2'),area:S('Uzynlygy inine köpeldýäris','Умножаем длину на ширину','Multiply length by width'),
 subst:S('Harpyň ýerine sany goýýarys','Подставляем число вместо буквы','Put the number in place of the letter'),
 together:S('Umumy tizlik','Общая скорость','Combined speed'),
 div:S('Galyndysyz bölünýär','Делится без остатка','Divides exactly'),lastd:S('Soňky sifre seredýäris','Смотрим на последнюю цифру','Look at the last digit'),digits:S('Sifrleri goşýarys','Складываем цифры','Add the digits'),
 composite:S('Düzme sanlaryň başga bölüjisi bar','У составных чисел есть другие делители','Composite numbers have other divisors'),prime:S('Ýönekeý san diňe 1-e we özüne bölünýär','Простое делится только на 1 и на себя','A prime divides only by 1 and itself'),
 divisors:S('Bölüjileri ýazýarys','Выписываем делители','List the divisors'),multiples:S('Kratnylary ýazýarys','Выписываем кратные','List the multiples'),
 allparts:S('Ähli bölekler','Всего частей','All the parts'),coloured:S('Boýalan bölekler','Закрашено частей','Coloured parts'),
 samed:S('Maýdalawjylar deň: sanawjylary deňeşdirýäris','Знаменатели равны: сравниваем числители','Same denominators: compare the numerators'),
 samen:S('Sanawjylar deň: maýdalawjysy kiçisi uly','Числители равны: чем меньше знаменатель, тем больше дробь','Same numerators: the smaller denominator is bigger'),
 gcdstep:S('Ikisini hem bölýän iň uly san','Самое большое число, на которое делятся оба','The biggest number that divides both'),
 whole:S('Sanawjyny maýdalawja bölýäris','Делим числитель на знаменатель','Divide the top by the bottom'),keepd:S('Maýdalawjy üýtgemeýär','Знаменатель не меняется','The denominator stays'),
 common:S('Umumy maýdalawja getirýäris','Приводим к общему знаменателю','Make the denominators the same'),tops:S('Sanawja sanawjy, maýdalawja maýdalawjy','Числитель на числитель, знаменатель на знаменатель','Top by top, bottom by bottom'),
 flip:S('Ikinji drobuny agdarýarys','Переворачиваем вторую дробь','Flip the second fraction'),simplify:S('Gysgaldýarys','Сокращаем','Simplify'),
 cross:S('Gyraky we ortaky agzalaryň köpeltmek hasyllary deň','Крайние перемножить и средние перемножить','Cross products are equal'),
 work:S('Ähli iş','Вся работа','All the work'),
 block:S('Gaýtalanýan bölek','Часть, которая повторяется','The part that repeats'),nextone:S('Indiki','Дальше идёт','Next comes'),
 group:S('Üçüsi bir topardan','Три из одной группы','Three belong together'),oddone:S('Artykmajy','Лишнее','The odd one'),
 diff:S('Goňşy sanlaryň tapawudy deň','Соседние числа отличаются одинаково','The difference stays the same'),dbl:S('Her san 2 esse köp','Каждое число в 2 раза больше','Each number is doubled'),
 squares:S('Sanlar özüne köpeldilen','Числа умножены сами на себя','Each is a number times itself'),fib:S('Her san öňki ikisiniň jemi','Каждое число — сумма двух предыдущих','Each is the sum of the two before'),
 grow:S('Tapawut her gezek 1 artýar','Разница каждый раз растёт на 1','The difference grows by 1'),alt:S('Amallar gezekleşýär','Действия чередуются','Two steps take turns'),
 order:S('Tertip bilen','По порядку','In order'),week:S('Doly hepdeler günüň adyny üýtgetmeýär','Полные недели не меняют день','Whole weeks do not change the day'),
 forwardd:S('Galan günleri öňe sanaýarys','Остальные дни считаем вперёд','Count the other days forward'),backd:S('Galan günleri yza sanaýarys','Остальные дни считаем назад','Count the other days back'),
 allhens:S('Ählisi towuk bolsa','Если бы все были курами','If they were all hens'),extra:S('Artyk aýaklar','Лишние ноги','Extra legs'),each2:S('Her goýunda 2 aýak artyk','У каждой овцы на 2 ноги больше','Each sheep has 2 more legs'),
 nottook:S('Açary almadyklar','Не брали ключ','Did not take the key'),left:S('Galan adam','Остаётся','The one left'),
 pv:S('Razrýadlar tablisasy','Таблица разрядов','Place value table'),line:S('San okunda görkezýäris','Покажем на числовой прямой','On a number line'),
 pv1:S('Birlik','Ед.','Ones'),pv10:S('Onluk','Дес.','Tens'),pv100:S('Ýüzlük','Сотни','Hundreds'),pv1000:S('Müňlük','Тыс.','Thousands')};
const RELS=[S('Haýwan bize näme berýär?','Что нам даёт животное?','What does the animal give us?'),S('Haýwan bize näme berýär?','Что нам даёт животное?','What does the animal give us?'),
 S('Ol nirä geýilýär?','На что это надевают?','What is it worn on?'),S('Ol nirede ýaşaýar?','Где это живёт?','Where does it live?'),S('Munuň bilen näme edilýär?','Что этим делают?','What is it used for?'),
 S('Bedeniň haýsy agzasy üçin?','Для какой части тела?','Which part of the body is it for?'),S('Ol nireden ýöreýär?','По чему это едет?','What does it travel on?'),
 S('Ulalanda nämä öwrülýär?','Кем или чем станет, когда вырастет?','What does it grow into?'),S('Bu agza bilen näme edýäris?','Что мы этим делаем?','What do we do with it?'),S('Bu zat nämä gerek?','Для чего нужна эта вещь?','What is this thing for?')];

const stp=(t,m)=>({t,m}), res=(a,...s)=>({a,s});
const nums=x=>(x.match(/\d+/g)||[]).map(Number);
const parts=n=>String(n).split('').map((d,i,a)=>+d*10**(a.length-1-i)).filter(Boolean);
const rep=(x,n)=>Array(n).fill(x);

/* четыре действия: возвращают шаги */
function add(a,b){const r=a+b,end=stp(WL.answer,`${a} + ${b} = ${r}`);
 if(r<=10)return[stp(WL.forward,`${a} → ${Array.from({length:b},(_,i)=>a+i+1).join(', ')}`),end];
 if(a<10&&b<10){const n=10-a;return[stp(WL.ten,`${a} + ${n} = 10`),stp(null,`${b} − ${n} = ${b-n}`),stp(null,`10 + ${b-n} = ${r}`),end]}
 if(a%10===0&&b%10===0)return[stp(WL.tens,`${a/10} + ${b/10} = ${r/10}`),stp(null,`${r/10} · 10 = ${r}`),end];
 let c=a;return[...parts(b).map(p=>{const s=stp(WL.parts,`${c} + ${p} = ${c+p}`);c+=p;return s}),end]}
function sub(a,b){const r=a-b,end=stp(WL.answer,`${a} − ${b} = ${r}`);
 if(a<=10)return[stp(WL.back,`${a} → ${Array.from({length:b},(_,i)=>a-i-1).join(', ')}`),end];
 if(a<20&&b<10&&r<10){const n=a-10;return n?[stp(WL.ten2,`${a} − ${n} = 10`),stp(null,`10 − ${b-n} = ${r}`),end]:[end]}
 if(a%10===0&&b%10===0)return[stp(WL.tens,`${a/10} − ${b/10} = ${r/10}`),stp(null,`${r/10} · 10 = ${r}`),end];
 let c=a;return[...parts(b).map(p=>{const s=stp(WL.parts,`${c} − ${p} = ${c-p}`);c-=p;return s}),end]}
function mul(a,b){const r=a*b,end=stp(WL.answer,`${a} · ${b} = ${r}`);
 if(a<=10&&b<=10){if(a<=5)return[stp(WL.parts,`${rep(b,a).join(' + ')} = ${r}`),end];
  return[stp(WL.parts,`5 · ${b} = ${5*b}`),stp(null,`${a-5} · ${b} = ${(a-5)*b}`),stp(WL.sum,`${5*b} + ${(a-5)*b} = ${r}`),end]}
 if(b===10||b===100)return[stp(WL.zeros,`${a} · ${b} = ${r}`)];
 if(a%10===0||b%10===0){const x=String(a).replace(/0+$/,''),y=String(b).replace(/0+$/,''),z=a*b/(x*y);return[stp(WL.parts,`${x} · ${y} = ${x*y}`),stp(WL.zeros,`${x*y} · ${z} = ${r}`),end]}
 const splitA=b<10,p=parts(splitA?a:b),v=p.map(q=>splitA?q*b:a*q);
 return[...p.map((q,i)=>stp(i?null:WL.parts,splitA?`${q} · ${b} = ${v[i]}`:`${a} · ${q} = ${v[i]}`)),...(v.length>1?[stp(WL.sum,`${v.join(' + ')} = ${r}`)]:[]),end]}
function divide(a,b){const q=a/b,end=stp(WL.answer,`${a} : ${b} = ${q}`),chk=stp(WL.check,`${q} · ${b} = ${a}`);
 if(b===10||b===100)return[stp(WL.zeros,`${a} : ${b} = ${q}`),chk];
 if(q<=10)return[stp(WL.inverse,`${b} · ${q} = ${a}`),end];
 let rest=a;const s=[],qs=[];
 for(let p=10**(String(q).length-1);p>=1;p/=10){const d=Math.floor(rest/(b*p));if(!d)continue;s.push(stp(s.length?null:WL.parts,`${d*b*p} : ${b} = ${d*p}`));qs.push(d*p);rest-=d*b*p}
 if(qs.length>1)s.push(stp(WL.sum,`${qs.join(' + ')} = ${q}`));return[...s,chk,end]}
function calcWhy(pic){const e=pic.replace(/(\d) (?=\d{3})/g,'$1');let m;
 if(m=e.match(/^(\d+) − \((\d+) ([+−]) (\d+)\)$/)){const[,a,b,o,c]=m,v=o==='+'?+b+ +c:b-c;return res(String(a-v),stp(WL.brackets,`${b} ${o} ${c} = ${v}`),stp(WL.then,`${a} − ${v} = ${a-v}`))}
 if(m=e.match(/^(\d+) \+ (\d+) · (\d+)$/)){const[,a,b,c]=m.map(Number);return res(String(a+b*c),stp(WL.mulfirst,`${b} · ${c} = ${b*c}`),stp(WL.then,`${a} + ${b*c} = ${a+b*c}`))}
 const list=e.split(' + ');if(list.length>2&&list.every(x=>x===list[0])){const a=+list[0],n=list.length;return res(String(a*n),stp(WL.count,`${n} × «${a}»`),stp(WL.answer,`${a} · ${n} = ${a*n}`))}
 if(m=e.match(/^(\d+) ([+−·:]) (\d+)$/)){const a=+m[1],b=+m[3],o=m[2],f={'+':add,'−':sub,'·':mul,':':divide}[o],v=o==='+'?a+b:o==='−'?a-b:o==='·'?a*b:a/b;return res(String(v),...f(a,b))}
 return null}

const gcdList=n=>Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
const ru=x=>typeof x==='string'?x:x.ru;
const WHY={
 '1-count':k=>{const n=k.pic.split(' ').length,g=rep(5,Math.floor(n/5));if(n%5)g.push(n%5);return res(String(n),stp(WL.count,g.length>1?`${g.join(' + ')} = ${n}`:Array.from({length:n},(_,i)=>i+1).join(', ')))},
 '1-compare':k=>{const[a,b]=k.o.map(Number).sort((x,y)=>x-y),big=k.q.ru.includes('больше');return res(String(big?b:a),stp(WL.later,`${a} < ${b}`),stp(WL.answer,String(big?b:a)))},
 '1-shapes':k=>{const F={'🔴':[S('tegelek','круг','circle'),0],'🔺':[S('üçburçluk','треугольник','triangle'),3],'🟦':[S('kwadrat','квадрат','square'),4]},[name,n]=F[k.pic];
  return k.q.ru.startsWith('Какая')?res(name.ru,stp(WL.corners,`${k.pic} ${n}`),stp(WL.answer,name)):res(String(n),stp(WL.corners,`${k.pic} ${n}`))},
 '2-broken':k=>{const v=[...k.svg.matchAll(/>(\d+)<\/text>/g)].map(x=>+x[1]);let c=v[0];return res(String(v.reduce((a,b)=>a+b)),...v.slice(1).map((x,i)=>{const s=stp(i?null:WL.segments,`${c} + ${x} = ${c+x}`);c+=x;return s}))},
 '2-units':k=>{let m;if(m=k.pic.match(/^(\d+) dm (\d+) sm$/)){const[,a,b]=m.map(Number);return res(String(a*10+b),stp(WL.known,'1 dm = 10 sm'),stp(null,`${a} dm = ${a*10} sm`),stp(WL.then,`${a*10} + ${b} = ${a*10+b}`))}
  if(m=k.pic.match(/^(\d+) m$/))return res(String(m[1]*10),stp(WL.known,'1 m = 10 dm'),stp(null,`${m[1]} · 10 = ${m[1]*10}`));
  const n=nums(k.pic)[0];return res(String(n/10),stp(WL.known,'10 sm = 1 dm'),stp(null,`${n} : 10 = ${n/10}`))},
 '2-clock':k=>{const p=[...k.svg.matchAll(/M60 60L([\d.e+-]+) ([\d.e+-]+)/g)].map(x=>(Math.atan2(x[1]-60,60-x[2])+2*Math.PI)%(2*Math.PI)),
   m=Math.round(p[1]/(Math.PI/30))%60,h=Math.round(p[0]/(Math.PI/6)-m/60)%12||12,a=`${h}:${String(m).padStart(2,'0')}`;
  return res(a,stp(WL.short,String(h)),stp(WL.long,`${m/5||12} → ${String(m).padStart(2,'0')}`),stp(WL.answer,a))},
 '2-tens':k=>{const n=nums(k.q.ru);if(k.q.ru.includes('дес. и')){const[a,b]=n;return res(String(a*10+b),stp(WL.tens,`${a} · 10 = ${a*10}`),stp(WL.then,`${a*10} + ${b} = ${a*10+b}`))}
  const v=n[0],a=Math.floor(v/10);return res(String(a),stp(WL.parts,`${v} = ${a*10} + ${v%10}`),stp(WL.tens,`${a*10} = ${a} · 10`))},
 '2-cmp100':k=>{const[a,b]=nums(k.pic),x=Math.floor(a/10),y=Math.floor(b/10),c=(p,q)=>p>q?'>':'<',sg=c(a,b);
  return res(sg,stp(WL.cmptens,x===y?`${x} = ${y}`:`${x} ${c(x,y)} ${y}`),...(x===y?[stp(WL.cmpones,`${a%10} ${sg} ${b%10}`)]:[]),stp(WL.answer,`${a} ${sg} ${b}`))},
 '2-mulsense':k=>{if(!k.pic.includes('\n'))return calcWhy(k.pic);const l=k.pic.split('\n'),n=l.length,a=[...l[0]].length;return res(String(a*n),stp(WL.count,`${rep(a,n).join(' + ')} = ${a*n}`),stp(WL.answer,`${a} · ${n} = ${a*n}`))},
 '2-times':k=>{const[a,n]=nums(k.q.ru),less=k.q.ru.includes('меньше');return res(String(less?a/n:a*n),...(less?divide(a,n):mul(a,n)))},
 '3-table':k=>{if(!k.pic.includes('?'))return calcWhy(k.pic);const[a,c]=nums(k.pic);return res(String(c/a),stp(WL.inverse,`${c} : ${a} = ${c/a}`),stp(WL.check,`${a} · ${c/a} = ${c}`))},
 '3-perim':k=>{if(!k.svg){const a=nums(k.q.ru)[0];return res(String(4*a),stp(WL.parts,`${a} + ${a} + ${a} + ${a} = ${4*a}`),stp(WL.answer,`${a} · 4 = ${4*a}`))}
  const[a,b]=[...k.svg.matchAll(/>(\d+)<\/text>/g)].map(x=>+x[1]);return res(String(2*(a+b)),stp(WL.sides,`${a} + ${b} = ${a+b}`),stp(WL.twice,`${a+b} · 2 = ${2*(a+b)}`))},
 '3-rem':k=>remWhy(k),'4-rem':k=>remWhy(k),
 '3-eq':k=>eqWhy(k),'4-eq':k=>eqWhy(k),
 '3-unit':k=>{const[a,p,c]=nums(k.q.ru),one=p/a;return res(String(one*c),stp(WL.one,`${p} : ${a} = ${one}`),stp(WL.need,`${one} · ${c} = ${one*c}`))},
 '4-area':k=>{const[a,b]=k.svg?[...k.svg.matchAll(/>(\d+)<\/text>/g)].map(x=>+x[1]):[nums(k.q.ru)[0],nums(k.q.ru)[0]];return res(String(a*b),stp(WL.area,`${a} · ${b} = ${a*b}`))},
 '4-areaunits':k=>{const n=nums(k.pic)[0],toM=k.q.ru.includes(' м²'),u=k.pic.endsWith('m²')&&!k.pic.endsWith('dm²')?'1 m² = 100 dm²':toM?'100 dm² = 1 m²':'1 dm² = 100 sm²';
  return res(String(toM?n/100:n*100),stp(WL.known,u),stp(null,toM?`${n} : 100 = ${n/100}`:`${n} · 100 = ${n*100}`))},
 '4-scale':k=>{const[,s,a]=nums(k.q.ru);return res(String(a*s/100),stp(WL.known,`1 sm → ${s} sm`),stp(null,`${a} · ${s} = ${a*s} sm`),stp(WL.then,`${a*s} : 100 = ${a*s/100} m`))},
 '4-expr':k=>{const x=nums(k.q.ru)[0],[b,c]=nums(k.pic);return res(String(b*x+c),stp(WL.subst,`${b} · ${x} + ${c}`),stp(WL.mulfirst,`${b} · ${x} = ${b*x}`),stp(WL.then,`${b*x} + ${c} = ${b*x+c}`))},
 '4-speed':k=>{const[x,y]=nums(k.q.ru),q=k.q.ru;if(q.includes('Сколько километров'))return res(String(x*y),stp(WL.known,'s = v · t'),stp(null,`${y} · ${x} = ${x*y}`));
  return res(String(x/y),stp(WL.known,q.includes('Сколько часов')?'t = s : v':'v = s : t'),stp(null,`${x} : ${y} = ${x/y}`))},
 '4-meet':k=>{const[a,b,h]=nums(k.q.ru);return res(String((a+b)*h),stp(WL.together,`${a} + ${b} = ${a+b}`),stp(WL.then,`${a+b} · ${h} = ${(a+b)*h}`))},
 '5-divisors':k=>{const n=nums(k.q.ru)[0],v=k.o.map(Number);if(k.q.ru.includes('делителем')){const d=v.find(x=>n%x===0);return res(String(d),stp(WL.div,`${n} : ${d} = ${n/d}`),stp(WL.answer,String(d)))}
  const x=v.find(x=>x%n===0);return res(String(x),stp(WL.multiples,`${n}, ${2*n}, ${3*n}, …`),stp(WL.div,`${x} : ${n} = ${x/n}`))},
 '5-rules':k=>{const d=nums(k.q.ru)[0],x=+k.o.find(o=>o%d===0),ds=String(x).split('').map(Number),sum=ds.reduce((a,b)=>a+b);
  return res(String(x),d===3||d===9?stp(WL.digits,`${x}: ${ds.join(' + ')} = ${sum}`):stp(WL.lastd,`${x} → ${x%10}`),stp(WL.div,d===3||d===9?`${sum} : ${d} = ${sum/d}`:`${x} : ${d} = ${x/d}`),stp(WL.answer,String(x)))},
 '5-prime':k=>{const v=k.o.map(Number),low=n=>gcdList(n)[1],isP=n=>low(n)===n,wantP=k.q.ru.includes('простое'),a=v.find(n=>isP(n)===wantP),comp=v.filter(n=>!isP(n));
  return res(String(a),stp(WL.composite,comp.map(n=>`${n} = ${low(n)} · ${n/low(n)}`).join('\n')),stp(WL.prime,v.filter(isP).join(', ')),stp(WL.answer,String(a)))},
 '5-power':k=>{const e={'²':2,'³':3,'⁴':4,'⁵':5}[k.pic.slice(-1)],b=+k.pic.slice(0,-1);return res(String(b**e),stp(WL.parts,`${k.pic} = ${rep(b,e).join(' · ')}`),stp(WL.answer,String(b**e)))},
 '5-gcd':k=>{const[a,b]=nums(k.pic);if(k.q.ru.includes('делитель')){const x=gcdList(a),y=gcdList(b),g=Math.max(...x.filter(v=>y.includes(v)));return res(String(g),stp(WL.divisors,`${a}: ${x.join(', ')}\n${b}: ${y.join(', ')}`),stp(WL.gcdstep,String(g)))}
  const hi=Math.max(a,b),lo=Math.min(a,b),m=[];for(let v=hi;;v+=hi){m.push(v);if(v%lo===0)break}return res(String(m.at(-1)),stp(WL.multiples,`${hi}: ${m.join(', ')}`),stp(WL.div,`${m.at(-1)} : ${lo} = ${m.at(-1)/lo}`))},
 '5-concept':k=>{const d=(k.svg.match(/<rect/g)||[]).length,a=(k.svg.match(/#e3a51f/g)||[]).length;return res(`${a}/${d}`,stp(WL.allparts,String(d)),stp(WL.coloured,String(a)),stp(WL.answer,`${a}/${d}`))},
 '5-compare':k=>{const[x,y]=k.o.map(o=>o.split('/').map(Number)),big=x[0]/x[1]>y[0]/y[1]?x:y,small=big===x?y:x,f=p=>p.join('/');
  return res(f(big),stp(x[1]===y[1]?WL.samed:WL.samen,`${f(big)} > ${f(small)}`),stp(WL.answer,f(big)))},
 '5-reduce':k=>{const[a,b]=nums(k.pic),g=gcd(a,b);return res(red(a,b),stp(WL.gcdstep,String(g)),stp(WL.simplify,`${a} : ${g} = ${a/g}\n${b} : ${g} = ${b/g}`),stp(WL.answer,`${a}/${b} = ${red(a,b)}`))},
 '5-mixed':k=>{const[a,d]=nums(k.pic),w=Math.floor(a/d),r=a%d,ans=S(`${w} bitin ${r}/${d}`,`${w} целых ${r}/${d}`,`${w} and ${r}/${d}`);
  return res(ans.ru,stp(WL.whole,`${a} : ${d} = ${w}`),stp(WL.rest,`${a} − ${w} · ${d} = ${r}`),stp(WL.answer,ans))},
 '5-same':k=>{const[a,d,b]=nums(k.pic),p=k.pic.includes('+'),r=p?a+b:a-b;return res(`${r}/${d}`,stp(WL.keepd,`${a} ${p?'+':'−'} ${b} = ${r}`),stp(WL.answer,`${r}/${d}`))},
 '5-diff':k=>{const[a,x,b,y]=nums(k.pic),p=k.pic.includes('+'),l=x*y/gcd(x,y),a1=a*l/x,b1=b*l/y,r=p?a1+b1:a1-b1,o=p?'+':'−';
  return res(red(r,l),stp(WL.common,`${a}/${x} = ${a1}/${l}\n${b}/${y} = ${b1}/${l}`),stp(WL.then,`${a1}/${l} ${o} ${b1}/${l} = ${r}/${l}`),stp(WL.answer,red(r,l)))},
 '5-mul':k=>{const[a,b,c,d]=nums(k.pic),n=a*c,m=b*d;return res(red(n,m),stp(WL.tops,`${a} · ${c} = ${n}\n${b} · ${d} = ${m}`),stp(WL.simplify,`${n}/${m} = ${red(n,m)}`))},
 '5-div':k=>{const[a,b,c,d]=nums(k.pic),n=a*d,m=b*c;return res(red(n,m),stp(WL.flip,`${a}/${b} : ${c}/${d} = ${a}/${b} · ${d}/${c}`),stp(WL.tops,`${a} · ${d} = ${n}\n${b} · ${c} = ${m}`),stp(WL.simplify,`${n}/${m} = ${red(n,m)}`))},
 '5-part':k=>{const[a,b,n]=nums(k.q.ru),v=n/b;return res(String(v*a),stp(WL.one,`${n} : ${b} = ${v}`),stp(WL.need,`${v} · ${a} = ${v*a}`))},
 '5-prop':k=>{const[B,a,b]=nums(k.pic),v=B*a/b;return res(String(v),stp(WL.cross,`x · ${b} = ${B} · ${a}`),stp(null,`x · ${b} = ${B*a}`),stp(WL.inverse,`x = ${B*a} : ${b} = ${v}`))},
 '5-ratio':k=>{const[a,p,c]=nums(k.q.ru);if(k.q.ru.includes('яблок')){const one=p/a;return res(String(one*c),stp(WL.one,`${p} : ${a} = ${one}`),stp(WL.need,`${one} · ${c} = ${one*c}`))}
  return res(String(a*p/c),stp(WL.work,`${a} · ${p} = ${a*p}`),stp(WL.then,`${a*p} : ${c} = ${a*p/c}`))}};
function remWhy(k){const[a,b]=nums(k.pic.replace(/(\d) (?=\d{3})/g,'$1')),q=Math.floor(a/b),r=a%b,ans=S(`${q}, galyndy ${r}`,`${q}, остаток ${r}`,`${q}, remainder ${r}`);
 return res(ans.ru,stp(WL.maxfit,`${b} · ${q} = ${b*q}`),stp(WL.rest,`${a} − ${b*q} = ${r}`),stp(WL.check,`${r} < ${b}`),stp(WL.answer,ans))}
function eqWhy(k){const e=k.pic.replace(/(\d) (?=\d{3})/g,'$1');let m,x,line;
 if(m=e.match(/^x \+ (\d+) = (\d+)$/)){x=m[2]-m[1];line=`x = ${m[2]} − ${m[1]} = ${x}`}
 else if(m=e.match(/^x − (\d+) = (\d+)$/)){x=+m[2]+ +m[1];line=`x = ${m[2]} + ${m[1]} = ${x}`}
 else if(m=e.match(/^(\d+) − x = (\d+)$/)){x=m[1]-m[2];line=`x = ${m[1]} − ${m[2]} = ${x}`}
 else{m=e.match(/^x · (\d+) = (\d+)$/);x=m[2]/m[1];line=`x = ${m[2]} : ${m[1]} = ${x}`}
 return res(String(x),stp(WL.inverse,line),stp(WL.check,e.replace('x',x)))}

/* логика */
const LOGIC={
 pattern:k=>{const s=k.pic.split(' ').slice(0,-1),p=Array.from({length:s.length},(_,i)=>i+1).find(p=>s.every((x,i)=>x===s[i%p])),a=s[s.length%p];return res(a,stp(WL.block,s.slice(0,p).join(' ')),stp(WL.nextone,a))},
 odd:k=>{const[name,items]=GROUPS.find(g=>k.o.filter(x=>g[1].includes(x)).length===3),x=k.o.find(v=>!items.includes(v));
  return res(x,stp(WL.group,S(`${name.tk}: ${k.o.filter(v=>v!==x).join(' ')}`,`${name.ru}: ${k.o.filter(v=>v!==x).join(' ')}`,`${name.en}: ${k.o.filter(v=>v!==x).join(' ')}`)),stp(WL.oddone,x))},
 seq:k=>{const s=nums(k.pic),last=s.at(-1),d=s.slice(1).map((v,i)=>v-s[i]),same=a=>a.every(v=>v===a[0]);
  if(same(d))return res(String(last+d[0]),stp(WL.diff,`${s[1]} − ${s[0]} = ${d[0]}`.replace(/(\d+) − (\d+) = -(\d+)/,'$2 − $1 = $3')),stp(WL.nextone,`${last} ${d[0]<0?'−':'+'} ${Math.abs(d[0])} = ${last+d[0]}`));
  if(s.slice(1).every((v,i)=>v===s[i]*2))return res(String(last*2),stp(WL.dbl,`${s[0]} · 2 = ${s[1]}`),stp(WL.nextone,`${last} · 2 = ${last*2}`));
  const r=s.map(Math.sqrt);if(r.every((v,i)=>Number.isInteger(v)&&(!i||v===r[i-1]+1))){const n=r.at(-1)+1;return res(String(n*n),stp(WL.squares,r.map((v,i)=>`${v} · ${v} = ${s[i]}`).join('\n')),stp(WL.nextone,`${n} · ${n} = ${n*n}`))}
  if(s.slice(2).every((v,i)=>v===s[i]+s[i+1])){const n=last+s.at(-2);return res(String(n),stp(WL.fib,`${s[0]} + ${s[1]} = ${s[2]}`),stp(WL.nextone,`${s.at(-2)} + ${last} = ${n}`))}
  if(d.slice(1).every((v,i)=>v===d[i]+1)){const nd=d.at(-1)+1;return res(String(last+nd),stp(WL.grow,d.map(v=>'+'+v).join(', ')),stp(WL.nextone,`${last} + ${nd} = ${last+nd}`))}
  const dbl=(s.length-1)%2===0,down=s[1]-s[2],n=dbl?last*2:last-down;
  return res(String(n),stp(WL.alt,`· 2, − ${down}`),stp(WL.nextone,dbl?`${last} · 2 = ${n}`:`${last} − ${down} = ${n}`))},
 order:k=>{const f=[...k.text.ru.matchAll(/(\S+) (?:выше|старше), чем (\S+?)\./g)].map(m=>[m[1],m[2]]);let x=f.map(p=>p[0]).find(a=>!f.some(p=>p[1]===a));const chain=[x];
  while(x=f.find(p=>p[0]===x)?.[1])chain.push(x);const low=/низкий|младший/.test(k.q.ru),a=low?chain.at(-1):chain[0];
  return res(a,stp(WL.order,chain.join(' > ')),stp(WL.answer,a))},
 balance:k=>{const L=k.pic.split('\n').map(l=>{const[p,v]=l.split(' = ');return{i:p.split(' + '),v:+v}}),x=L[0].i[0],y=L[1].i[1],a=L[0].v/2,b=L[1].v-a;
  const s=[stp(WL.one,`${x} = ${L[0].v} : 2 = ${a}`),stp(WL.then,`${y} = ${L[1].v} − ${a} = ${b}`)];if(!L[2])return res(String(b),...s);
  const z=L[2].i[1],c=L[2].v-b,askZ=k.q.ru.includes(z);s.push(stp(WL.then,`${z} = ${L[2].v} − ${b} = ${c}`));return res(String(askZ?c:b),...s)},
 analogy:k=>{const[p,q,r]=k.pic.split(/ → |\n/),i=PAIRS.findIndex(x=>x[0]===p&&x[1]===q),a=PAIRS[i][3];return res(a,stp(RELS[i],`${p} → ${q}`),stp(RELS[i],`${r} → ${a}`))},
 days:k=>{const d=DAYS.findIndex(x=>k.q.ru.startsWith(`Сегодня ${x.ru}.`)),n=nums(k.q.ru)[0],back=k.q.ru.includes('назад'),w=Math.floor(n/7),r=n%7,a=DAYS[((back?d-n:d+n)%7+7)%7];
  const path=Array.from({length:r},(_,i)=>DAYS[((back?d-i-1:d+i+1)%7+7)%7]),line=S(path.map(x=>x.tk).join(' → '),path.map(x=>x.ru).join(' → '),path.map(x=>x.en).join(' → '));
  return res(a.ru,stp(WL.week,`${n} = ${w} · 7 + ${r}`),...(r?[stp(back?WL.backd:WL.forwardd,line)]:[]),stp(WL.answer,a))},
 puzzle:k=>{const n=nums(k.q.ru);if(!k.q.ru.includes('куры')){const[a,d,y]=n;return res(String(a+d+y),stp(WL.known,`${a} + ${d} = ${a+d}`),stp(WL.then,`${a+d} + ${y} = ${a+d+y}`))}
  const[h,legs]=n,e=legs-2*h;return res(String(e/2),stp(WL.allhens,`${h} · 2 = ${2*h}`),stp(WL.extra,`${legs} − ${2*h} = ${e}`),stp(WL.each2,`${e} : 2 = ${e/2}`))},
 deduce:k=>{const all=k.text.ru.match(/троих: ([^.]+)\./)[1].split(', '),no=[...k.text.ru.matchAll(/(\S+) не брал/g)].map(m=>m[1]),a=all.find(x=>!no.includes(x));return res(a,stp(WL.nottook,no.join(', ')),stp(WL.left,a))}};

/* пошаговое решение задачи (математика и логика) или null для языков */
/* добавляет к шагам таблицу разрядов (в начале) и числовую прямую (перед ответом) */
function illustrate(w,task){const e=(task.pic||'').replace(/(\d) (?=\d{3})/g,'$1');let m;
 const table=nums_=>{if(Math.max(...nums_)>=10&&Math.max(...nums_)<10000)w.s.unshift({t:WL.pv,m:null,v:{pv:nums_}})};
 if(m=e.match(/^(\d+)\s+\?\s+(\d+)$/))return table([+m[1],+m[2]]);
 if(!(m=e.match(/^(\d+) ([+−·]) (\d+)$/)))return;
 const a=+m[1],b=+m[3],o=m[2];let jumps=null;
 if(o==='·'){if(a<=10&&b<=10)jumps=rep(b,a)}
 else{const s=o==='+'?1:-1,cross=o==='+'?a<10&&b<10&&a+b>10&&10-a:a>10&&a<20&&b<10&&a-b<10&&a-10;
  jumps=(cross?[cross,b-cross]:a<=20&&b<=10?rep(1,b):parts(b)).map(j=>j*s)}
 if(jumps&&jumps.length&&jumps.length<=10)w.s.splice(w.s.length-1,0,{t:WL.line,m:null,v:{line:{from:o==='·'?0:a,jumps}}});
 if(o!=='·')table([a,b])}
function solve(l,task){try{if(l.s==='l')return LOGIC[l.id.split('-')[1]](task);if(l.s!=='m')return null;const w=WHY[l.id]?WHY[l.id](task):calcWhy(task.pic);if(w){illustrate(w,task);
 /* если в последней строке нет самого ответа (как у НОК), дописываем его */
 const m=w.s.at(-1).m,end=typeof m==='string'?m:m.ru;if(!end.includes(w.a)||(/ : |…/.test(end)&&!end.endsWith('= '+w.a)))w.s.push({t:WL.answer,m:String(w.a)})}return w}catch(e){return null}}
