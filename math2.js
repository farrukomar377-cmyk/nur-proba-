// Математика, 2–5 классы: перенесено из прежней версии приложения. Порядок тем — по учебникам, задачи составлены заново.
{
const n2=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const gcd=(a,b)=>b?gcd(b,a%b):a;
const num=(q,v,x)=>inp(q,v,x);
const calc=(expr,v)=>inp(Q.calc,v,{pic:expr});
const pickN=(q,v,x={},min=0)=>ch(q,opts(v,min),x);

/* рисунки */
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" role="img" style="max-width:100%;width:${w}px">${body}</svg>`;
const txt=(x,y,s,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="15" fill="#16261f">${s}</text>`;
const rectPic=(a,b)=>{const k=Math.min(200/a,110/b),w=Math.max(60,a*k),h=Math.max(40,b*k);return svg(w+70,h+40,`<rect x="10" y="8" width="${w}" height="${h}" fill="#d9f0e3" stroke="#0f6b4f" stroke-width="3"/>${txt(10+w/2,h+28,a)}${txt(w+18,8+h/2+5,b,'start')}`)};
const barPic=(a,d)=>{const w=260/d;return svg(264,44,Array.from({length:d},(_,i)=>`<rect x="${2+i*w}" y="2" width="${w}" height="40" fill="${i<a?'#e3a51f':'#fff'}" stroke="#16261f" stroke-width="1.5"/>`).join(''))};
const clockPic=(h,m)=>{const pt=(a,r)=>[60+r*Math.sin(a),60-r*Math.cos(a)];let s='<circle cx="60" cy="60" r="56" fill="#fff" stroke="#16261f" stroke-width="3"/>';
 for(let i=1;i<=12;i++){const[x,y]=pt(i*Math.PI/6,44);s+=`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="12" fill="#16261f">${i}</text>`}
 const[hx,hy]=pt((h%12+m/60)*Math.PI/6,27),[mx,my]=pt(m*Math.PI/30,37);
 return svg(120,120,s+`<path d="M60 60L${hx} ${hy}" stroke="#9a2b2b" stroke-width="5" stroke-linecap="round"/><path d="M60 60L${mx} ${my}" stroke="#0f6b4f" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="60" r="3"/>`)};
const linePic=seg=>{let x=14,p=[[x,70]],lab='';seg.forEach((v,i)=>{const nx=x+270/seg.length,ny=i%2?70:25;p.push([nx,ny]);lab+=txt((x+nx)/2+(i%2?12:-12),(p[i][1]+ny)/2,v);x=nx});
 return svg(300,90,`<polyline points="${p.map(a=>a.join(',')).join(' ')}" fill="none" stroke="#0f6b4f" stroke-width="3"/>${p.map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4" fill="#9a2b2b"/>`).join('')}${lab}`)};


/* ============ 2 КЛАСС ============ */
unit(2,'m',S('Geometrik şekiller we uzynlyk','Фигуры и длина','Shapes and length'),[
 sk('2-broken',S('Döwük çyzygyň uzynlygy','Длина ломаной','Length of a broken line'),
  [{t:S('Döwük çyzygyň uzynlygy — kesimleriniň uzynlyklarynyň jemi.','Длина ломаной — сумма длин её отрезков.','The length of a broken line is the sum of its segments.'),big:'3 + 4 + 2 = 9 sm'}],
  H(S('Ähli kesimleri goş.','Сложи все отрезки.','Add all the segments.'),S('Ilki iki kesimi goş, soň üçünjisini.','Сначала сложи два отрезка, потом третий.','Add two segments first, then the third.')),
  i=>{const s=[R(2,9),R(2,9),R(2,9)];return num(S('Döwük çyzygyň uzynlygy näçe santimetr?','Чему равна длина ломаной в сантиметрах?','How long is the broken line, in centimetres?'),s[0]+s[1]+s[2],{svg:linePic(s)})}),
 sk('2-units',S('Santimetr, desimetr, metr','Сантиметр, дециметр, метр','Centimetre, decimetre, metre'),
  [{t:S('1 desimetr 10 santimetre deň.','1 дециметр равен 10 сантиметрам.','1 decimetre equals 10 centimetres.'),big:'1 dm = 10 sm'},{t:S('1 metr 10 desimetre deň.','1 метр равен 10 дециметрам.','1 metre equals 10 decimetres.'),big:'1 m = 10 dm'}],
  H(S('1 dm = 10 sm, 1 m = 10 dm.','1 дм = 10 см, 1 м = 10 дм.','1 dm = 10 cm, 1 m = 10 dm.'),S('Onluklar bilen sana.','Считай десятками.','Count in tens.')),
  i=>{const a=R(2,9),b=R(1,9),k=i%3;if(k===0)return num(S('Näçe santimetr?','Сколько сантиметров?','How many centimetres?'),a*10+b,{pic:`${a} dm ${b} sm`});
   if(k===1)return num(S('Näçe desimetr?','Сколько дециметров?','How many decimetres?'),a*10,{pic:`${a} m`});return num(S('Näçe desimetr?','Сколько дециметров?','How many decimetres?'),a,{pic:`${a*10} sm`})}),
 sk('2-clock',S('Sagat we minut','Часы и минуты','Hours and minutes'),
  [{t:S('Gysga dil sagady, uzyn dil minudy görkezýär.','Короткая стрелка показывает часы, длинная — минуты.','The short hand shows hours, the long hand shows minutes.'),big:'1 sagat = 60 minut'}],
  H(S('Ilki gysga dile seret.','Сначала посмотри на короткую стрелку.','Look at the short hand first.'),S('Uzyn diliň her sany 5 minut.','Каждая цифра для длинной стрелки — 5 минут.','Each number is 5 minutes for the long hand.')),
  i=>{const h=R(1,12),m=[0,15,30,45][R(0,3)],f=(a,b)=>`${a}:${String(b).padStart(2,'0')}`;return ch(S('Sagat näçe?','Который час?','What time is it?'),[f(h,m),f(h%12+1,m),f(h,(m+30)%60)],{svg:clockPic(h,m)})})]);
unit(2,'m',S('21-den 100-e çenli sanlar','Числа от 21 до 100','Numbers 21 to 100'),[
 sk('2-tens',S('Onluklar we birlikler','Десятки и единицы','Tens and ones'),
  [{t:S('Sanda onluklar we birlikler bar.','В числе есть десятки и единицы.','A number has tens and ones.'),big:'47 = 40 + 7'}],
  H(S('Çepdäki sifr onluklary görkezýär.','Левая цифра показывает десятки.','The left digit shows the tens.'),S('Onluklary 10-a köpelt diýen ýaly sana.','Считай десятками: 10, 20, 30…','Count in tens: 10, 20, 30…')),
  i=>{const a=R(2,9),b=R(1,9);if(i%2===0)return num(S(`${a} onluk we ${b} birlik haýsy san?`,`${a} дес. и ${b} ед. — какое это число?`,`${a} tens and ${b} ones make which number?`),a*10+b);
   return num(S(`${a*10+b} sanynda näçe onluk bar?`,`Сколько десятков в числе ${a*10+b}?`,`How many tens are in ${a*10+b}?`),a)}),
 sk('2-cmp100',S('100-e çenli sanlary deňeşdirmek','Сравнение чисел до 100','Comparing numbers up to 100'),
  [{t:S('Ilki onluklary deňeşdirýäris.','Сначала сравниваем десятки.','First we compare the tens.'),big:'62 > 58'}],
  H(S('Haýsynda onluk köp?','У какого числа больше десятков?','Which number has more tens?'),S('Onluklar deň bolsa, birliklere seret.','Если десятки равны, смотри на единицы.','If the tens are equal, look at the ones.')),
  i=>{const a=R(21,99);let b=i%3?R(21,99):(a%10)*10+Math.floor(a/10);while(b===a||b<10)b=R(21,99);return ch(S('Haýsy belgi dogry?','Какой знак верный?','Which sign is correct?'),a>b?['>','<','=']:['<','>','='],{pic:`${a}  ?  ${b}`})})]);
unit(2,'m',S('100 içinde goşmak we aýyrmak','Сложение и вычитание до 100','Adding and subtracting up to 100'),[
 sk('2-easy',S('Onlukdan geçmezden','Без перехода через десяток','Without regrouping'),
  [{t:S('Onluklary onluklara, birlikleri birliklere goşýarys.','Десятки складываем с десятками, единицы с единицами.','Add tens to tens and ones to ones.'),big:'35 + 24 = 59'}],
  H(S('Onluklary we birlikleri aýratyn hasapla.','Считай десятки и единицы отдельно.','Work out tens and ones separately.'),S('Sütün görnüşinde ýazyp gör.','Запиши в столбик.','Write it in columns.')),
  i=>{const p=i%2===0;let a,b;if(p){a=R(2,6)*10+R(1,5);b=R(1,3)*10+R(1,4)}else{a=R(5,9)*10+R(5,9);b=R(1,4)*10+R(1,5)}return calc(`${a} ${p?'+':'−'} ${b}`,p?a+b:a-b)}),
 sk('2-carry',S('26 + 19 görnüşli goşmak','Сложение с переходом: 26 + 19','Adding with carrying: 26 + 19'),
  [{t:S('Birlikler 10-dan geçse, 1 onluk ýatda saklanýar.','Если единиц больше 9, один десяток запоминаем.','If the ones pass 9, carry 1 ten.'),big:'26 + 19 = 45'}],
  H(S('Ilki birlikleri goş.','Сначала сложи единицы.','Add the ones first.'),S('Ýatdaky onlugy unutma.','Не забудь запомненный десяток.','Don’t forget the carried ten.')),
  i=>{const u1=R(3,9),u2=R(10-u1,9),a=R(1,6)*10+u1,b=R(1,(9-Math.floor(a/10))-1||1)*10+u2;return calc(`${a} + ${b}`,a+b)}),
 sk('2-borrow',S('42 − 15 görnüşli aýyrmak','Вычитание с переходом: 42 − 15','Subtracting with regrouping: 42 − 15'),
  [{t:S('Birlik ýetmese, bir onlugy bölýäris.','Если единиц не хватает, берём один десяток.','If there are not enough ones, take 1 ten.'),big:'42 − 15 = 27'}],
  H(S('Ikinji sany bölek-bölek aýyr.','Вычитай второе число по частям.','Take away the second number in parts.'),S('42 − 10 − 5.','Сначала отними десятки, потом единицы.','Subtract the tens first, then the ones.')),
  i=>{const u1=R(0,7),u2=R(u1+1,9),a=R(3,9)*10+u1,b=R(1,Math.floor(a/10)-1)*10+u2;return calc(`${a} − ${b}`,a-b)})]);
unit(2,'m',S('Köpeltmek we bölmek','Умножение и деление','Multiplication and division'),[
 sk('2-mulsense',S('Köpeltmegiň manysy','Смысл умножения','What multiplication means'),
  [{t:S('Deň goşulyjylary goşmagyň ýerine köpeldýäris.','Вместо сложения равных слагаемых умножаем.','Instead of adding equal numbers, we multiply.'),big:'2 + 2 + 2 = 2 · 3'}],
  H(S('Bir toparda näçe? Näçe topar?','Сколько в группе? Сколько групп?','How many in a group? How many groups?'),S('Toparlary gezekli-gezegine goş.','Прибавляй группы по очереди.','Add the groups one by one.')),
  i=>{const a=R(2,5),b=R(2,5),e=FR[R(0,4)];return i<3?pickN(S('Hemmesi näçe?','Сколько всего?','How many in total?'),a*b,{pic:Array(b).fill(e.repeat(a)).join('\n')},1):calc(Array(b).fill(a).join(' + '),a*b)}),
 sk('2-by2',S('2-ä köpeltmek we bölmek','Умножение и деление на 2','Multiplying and dividing by 2'),
  [{t:S('2-ä köpeltmek — sany iki gezek almak.','Умножить на 2 — взять число два раза.','Times 2 means take the number twice.'),big:'2 · 7 = 14'},{t:S('2-ä bölmek — deň ikä paýlamak.','Разделить на 2 — разделить пополам.','Divide by 2 means split into two equal parts.'),big:'14 : 2 = 7'}],
  H(S('Sany özüne goş.','Прибавь число к самому себе.','Add the number to itself.'),S('Haýsy sany 2-ä köpeltseň çykar?','Какое число умножить на 2?','What number times 2 gives this?')),
  i=>{const a=R(1,10);return i%2===0?calc(`2 · ${a}`,2*a):calc(`${2*a} : 2`,a)}),
 sk('2-times',S('Esse köp, esse az','Во столько раз больше и меньше','Times more, times less'),
  [{t:S('3 esse köp diýmek — 3-e köpeltmek. 3 esse az — 3-e bölmek.','В 3 раза больше — умножить на 3. В 3 раза меньше — разделить на 3.','3 times as many means multiply by 3. 3 times fewer means divide by 3.'),big:'4 · 3 = 12\n12 : 3 = 4'}],
  H(S('“Köp” — köpelt, “az” — böl.','«Больше» — умножай, «меньше» — дели.','“More” — multiply, “fewer” — divide.'),S('Meseläni ýene bir gezek oka.','Прочитай задачу ещё раз.','Read the problem again.')),
  i=>{const a=R(2,5),k=R(2,4);return i%2===0?num(S(`Aýnanyň ${a} almasy bar. Merdanyňky ${k} esse köp. Merdanyň näçe almasy bar?`,`У Айны ${a} ${pl(a,'яблоко','яблока','яблок')}. У Мердана в ${k} раза больше. Сколько яблок у Мердана?`,`Aýna has ${a} apples. Merdan has ${k} times as many. How many apples does Merdan have?`),a*k)
   :num(S(`Bir sebetde ${a*k} alma bar. Beýlekisinde ${k} esse az. Ikinji sebetde näçe alma bar?`,`В одной корзине ${a*k} ${pl(a*k,'яблоко','яблока','яблок')}, а в другой в ${k} раза меньше. Сколько яблок во второй?`,`One basket has ${a*k} apples. The other has ${k} times fewer. How many are in the second?`),a)}),
 sk('2-order',S('Amallaryň ýerine ýetiriliş tertibi','Порядок действий','Order of operations'),
  [{t:S('Ilki ýaýyň içindäki amal ýerine ýetirilýär.','Сначала выполняют действие в скобках.','Do the brackets first.'),big:'20 − (5 + 3) = 12'},{t:S('Ýaý ýok bolsa, köpeltmek we bölmek goşmakdan öň edilýär.','Без скобок сначала умножают и делят, потом складывают.','Without brackets, multiply and divide before adding.'),big:'4 + 2 · 3 = 10'}],
  H(S('Ýaý barmy? Ilki şony hasapla.','Есть скобки? Считай сначала в них.','Any brackets? Do them first.'),S('Soň köpeltmek, iň soňunda goşmak we aýyrmak.','Потом умножение, в конце сложение и вычитание.','Then multiply, and add or subtract last.')),
  i=>{const a=R(20,50),b=R(3,9),c=R(2,5),k=i%3;if(k===0)return calc(`${a} − (${b} + ${c})`,a-b-c);if(k===1)return calc(`${b} + 2 · ${c}`,b+2*c);return calc(`${a} − (${b*2} − ${b})`,a-b)})]);

/* ============ 3 КЛАСС ============ */
unit(3,'m',S('Tegelek sanlar','Круглые числа','Round numbers'),[
 sk('3-round',S('Tegelek sanlary goşmak we aýyrmak','Сложение и вычитание круглых чисел','Adding and subtracting round numbers'),
  [{t:S('Ýüzlükleri we onluklary sanaýarys.','Считаем сотни и десятки.','Count the hundreds and tens.'),big:'340 + 200 = 540'}],
  H(S('Soňundaky noly wagtlaýyn ýap.','Временно прикрой ноль в конце.','Cover the last zero for a moment.'),S('Onluklar bilen hasapla.','Считай десятками.','Work in tens.')),
  i=>{const p=i%2===0,a=R(p?11:40,p?50:90)*10,b=R(11,p?45:39)*10;return calc(`${a} ${p?'+':'−'} ${b}`,p?a+b:a-b)})]);
unit(3,'m',S('1000 içinde sütünleýin goşmak we aýyrmak','Сложение и вычитание в столбик до 1000','Column addition and subtraction to 1000'),[
 sk('3-add',S('Sütünleýin goşmak','Сложение в столбик','Column addition'),
  [{t:S('Birliklerden başlap, razrýad boýunça goşýarys.','Складываем по разрядам, начиная с единиц.','Add place by place, starting with the ones.'),big:'  367\n+ 425\n  792'}],
  H(S('Birliklerden başla.','Начинай с единиц.','Start with the ones.'),S('Ýatdaky onlugy ýa-da ýüzlügi unutma.','Не забудь запомненный десяток или сотню.','Don’t forget what you carried.')),
  i=>{const a=R(125,540),b=R(115,450);return calc(`${a} + ${b}`,a+b)}),
 sk('3-sub',S('Sütünleýin aýyrmak','Вычитание в столбик','Column subtraction'),
  [{t:S('Birlik ýetmese, ýokary razrýaddan alýarys.','Если не хватает, занимаем из старшего разряда.','If there is not enough, borrow from the next place.'),big:'  824\n− 349\n  475'}],
  H(S('Birliklerden başla.','Начинай с единиц.','Start with the ones.'),S('Jogaby goşmak bilen barla.','Проверь ответ сложением.','Check by adding.')),
  i=>{const a=R(500,980),b=R(130,480);return calc(`${a} − ${b}`,a-b)})]);
unit(3,'m',S('Perimetr','Периметр','Perimeter'),[
 sk('3-perim',S('Gönüburçlugyň perimetri','Периметр прямоугольника','Perimeter of a rectangle'),
  [{t:S('Perimetr — şekiliň ähli taraplarynyň uzynlyklarynyň jemi.','Периметр — сумма длин всех сторон.','The perimeter is the sum of all the sides.'),big:'P = (a + b) · 2'}],
  H(S('Gönüburçlukda garşylykly taraplar deň.','У прямоугольника противоположные стороны равны.','Opposite sides of a rectangle are equal.'),S('Iki tarapy goş, soň 2-ä köpelt.','Сложи две стороны и умножь на 2.','Add two sides, then multiply by 2.')),
  i=>{if(i%3===2){const a=R(3,12);return num(S(`Kwadratyň tarapy ${a} sm. Perimetri näçe santimetr?`,`Сторона квадрата ${a} см. Чему равен периметр в см?`,`A square has sides of ${a} cm. What is its perimeter in cm?`),a*4)}
   const a=R(5,15),b=R(2,a-1);return num(S('Perimetri näçe santimetr?','Чему равен периметр в сантиметрах?','What is the perimeter in centimetres?'),2*(a+b),{svg:rectPic(a,b)})})]);
unit(3,'m',S('Köpeltmek we bölmek','Умножение и деление','Multiplication and division'),[
 sk('3-table',S('Köpeltmek tablisasy','Таблица умножения','Times tables'),
  [{t:S('Köpeldijileriň orny çalşylsa, netije üýtgemeýär.','От перестановки множителей результат не меняется.','Swapping the factors does not change the product.'),big:'6 · 4 = 4 · 6 = 24'}],
  H(S('Ýanyndaky mysaly ýatla.','Вспомни соседний пример.','Think of a fact you already know.'),S('Goşmak arkaly barla.','Проверь через сложение.','Check by adding.')),
  i=>{const a=R(3,9),b=R(3,9),k=i%3;return k===0?calc(`${a} · ${b}`,a*b):k===1?calc(`${a*b} : ${b}`,a):num(S('Ýitirilen sany tap','Найди пропущенное число','Find the missing number'),b,{pic:`${a} · ? = ${a*b}`})}),
 sk('3-10',S('10-a we 100-e köpeltmek, bölmek','Умножение и деление на 10 и 100','Multiplying and dividing by 10 and 100'),
  [{t:S('10-a köpeldende soňuna bir nol goşulýar.','При умножении на 10 приписываем ноль.','Multiplying by 10 adds a zero at the end.'),big:'47 · 10 = 470\n600 : 100 = 6'}],
  H(S('10-da bir nol, 100-de iki nol bar.','В числе 10 один ноль, в 100 — два.','10 has one zero, 100 has two.'),S('Bölende nollar aýrylýar.','При делении нули убираются.','Dividing removes zeros.')),
  i=>{const k=i%3,a=R(3,9),b=R(12,95);return k===0?calc(`${b} · 10`,b*10):k===1?calc(`${a} · 100`,a*100):calc(`${b*10} : 10`,b)}),
 sk('3-mul2',S('Ikibelgili sany birbelgili sana köpeltmek','Двузначное число на однозначное','Two-digit times one-digit'),
  [{t:S('Sany jeme bölüp köpeldýäris.','Разбиваем число на сумму и умножаем.','Split the number and multiply each part.'),big:'23 · 4 = 20 · 4 + 3 · 4 = 92'}],
  H(S('Onluklary we birlikleri aýratyn köpelt.','Умножь десятки и единицы отдельно.','Multiply the tens and the ones separately.'),S('Netijeleri goş.','Сложи результаты.','Add the results.')),
  i=>{const a=R(12,49),b=R(3,8);return calc(`${a} · ${b}`,a*b)}),
 sk('3-div2',S('Ikibelgili sany birbelgili sana bölmek','Двузначное число на однозначное: деление','Two-digit divided by one-digit'),
  [{t:S('Bölünýäni amatly goşulyjylara bölýäris.','Разбиваем делимое на удобные слагаемые.','Split the dividend into easy parts.'),big:'96 : 4 = 80 : 4 + 16 : 4 = 24'}],
  H(S('Bölünýäni iki bölege böl.','Раздели делимое на две удобные части.','Split the number into two easy parts.'),S('Köpeltmek bilen barla.','Проверь умножением.','Check by multiplying.')),
  i=>{const b=R(2,6),q=R(11,Math.floor(96/b));return calc(`${q*b} : ${b}`,q)}),
 sk('3-rem',S('Galyndyly bölmek','Деление с остатком','Division with a remainder'),
  [{t:S('Galyndy elmydama bölüjiden kiçi bolmaly.','Остаток всегда меньше делителя.','The remainder is always smaller than the divisor.'),big:'17 : 5 = 3 (galyndy 2)'}],
  H(S('Bölüjä köpeldilende bölünýänden geçmeýän iň uly sany tap.','Найди самое большое число раз, не превышая делимое.','Find the most times the divisor fits.'),S('Galany galyndydyr.','То, что осталось, — остаток.','What is left over is the remainder.')),
  i=>{const b=R(3,9),q=R(2,9),r=R(1,b-1),a=q*b+r,f=(x,y)=>S(`${x}, galyndy ${y}`,`${x}, остаток ${y}`,`${x}, remainder ${y}`);return ch(Q.calc,[f(q,r),f(q+1,r),f(q,r===1?r+1:r-1)],{pic:`${a} : ${b}`})})]);
unit(3,'m',S('Deňleme we meseleler','Уравнения и задачи','Equations and problems'),[
 sk('3-eq',S('Deňleme çözmek','Решаем уравнения','Solving equations'),
  [{t:S('Näbelli goşulyjyny tapmak üçin jemden belli goşulyjyny aýyrýarys.','Чтобы найти слагаемое, из суммы вычитаем известное слагаемое.','To find a missing addend, subtract the known one from the sum.'),big:'x + 25 = 60\nx = 60 − 25 = 35'}],
  H(S('x nämäni aňladýar: goşulyjymy, kemelijimi?','Что такое x: слагаемое, уменьшаемое?','What is x: an addend, or the number you subtract from?'),S('Jogaby deňlemä goýup barla.','Подставь ответ и проверь.','Put your answer back and check.')),
  i=>{const x=R(30,80),k=i%3,b=R(12,k===1?x-5:60);return num(S('x näçä deň?','Чему равен x?','What is x?'),x,{pic:k===0?`x + ${b} = ${x+b}`:k===1?`x − ${b} = ${x-b}`:`${x+b} − x = ${b}`})}),
 sk('3-unit',S('Birlige getirmek','Приведение к единице','Finding the value of one first'),
  [{t:S('Ilki bir zadyň bahasyny tapýarys.','Сначала находим, сколько стоит одна вещь.','First find the price of one item.'),big:'3 → 15 manat\n1 → 5 manat\n7 → 35 manat'}],
  H(S('1 sanysy näçe?','Сколько приходится на одну?','How much is one?'),S('Soň gerek sana köpelt.','Потом умножь на нужное количество.','Then multiply by how many you need.')),
  i=>{const a=R(2,6),p=R(3,9);let c=R(2,9);while(c===a)c=R(2,9);return num(S(`${a} depder ${a*p} manat. Şeýle ${c} depder näçe manat bolar?`,`За ${a} ${pl(a,'тетрадь','тетради','тетрадей')} заплатили ${a*p} ${pl(a*p,'манат','маната','манатов')}. Сколько манатов стоят ${c} ${pl(c,'такая тетрадь','такие тетради','таких тетрадей')}?`,`${a} notebooks cost ${a*p} manat. How much do ${c} of them cost?`),p*c)})]);

/* ============ 4 КЛАСС ============ */
unit(4,'m',S('Birbelgili sana bölmek','Деление на однозначное число','Dividing by a one-digit number'),[
 sk('4-div1',S('Köpbelgili sany bölmek','Деление многозначного числа','Dividing large numbers'),
  [{t:S('Iň uly razrýaddan başlap bölýäris.','Делим, начиная со старшего разряда.','Divide starting from the highest place.'),big:'2 428 : 4 = 607'}],
  H(S('Ilki paýda näçe sifr boljagyny kesgitle.','Сначала определи, сколько цифр будет в частном.','First decide how many digits the answer has.'),S('Köpeltmek bilen barla.','Проверь умножением.','Check by multiplying.')),
  i=>{const b=R(3,9),q=R(112,980);return calc(`${n2(q*b)} : ${b}`,q)}),
 sk('4-rem',S('Galyndyly bölmek','Деление с остатком','Division with a remainder'),
  [{t:S('Barlag: paý · bölüji + galyndy = bölünýän.','Проверка: частное · делитель + остаток = делимое.','Check: quotient · divisor + remainder = dividend.'),big:'267 : 6 = 44 (3)\n44 · 6 + 3 = 267'}],
  H(S('Galyndy bölüjiden kiçi bolmaly.','Остаток меньше делителя.','The remainder is smaller than the divisor.'),S('Paý · bölüji + galyndy bilen barla.','Проверь: частное · делитель + остаток.','Check: quotient · divisor + remainder.')),
  i=>{const b=R(4,9),q=R(23,140),r=R(1,b-1),f=(x,y)=>S(`${x}, galyndy ${y}`,`${x}, остаток ${y}`,`${x}, remainder ${y}`);return ch(Q.calc,[f(q,r),f(q+1,r),f(q,r===1?r+1:r-1)],{pic:`${q*b+r} : ${b}`})})]);
unit(4,'m',S('Köpbelgili sanlary köpeltmek','Умножение многозначных чисел','Multiplying large numbers'),[
 sk('4-zeros',S('Nollar bilen gutarýan sanlar','Числа, оканчивающиеся нулями','Numbers ending in zeros'),
  [{t:S('Ilki nolsuz köpeldýäris, soň nollary ýazýarys.','Сначала умножаем без нулей, потом приписываем их.','Multiply without the zeros, then write them back.'),big:'120 · 30 = 3 600'}],
  H(S('Nollary sana.','Посчитай нули.','Count the zeros.'),S('Ilki 12 · 3 ýaly hasapla.','Сначала посчитай без нулей.','First multiply without the zeros.')),
  i=>{const a=R(3,49),b=R(2,9);return i%2===0?calc(`${a*10} · ${b*10}`,a*b*100):calc(`${a*100} · ${b}`,a*b*100)}),
 sk('4-mul2d',S('Ikibelgili sana köpeltmek','Умножение на двузначное число','Multiplying by a two-digit number'),
  [{t:S('Ilki birliklere, soň onluklara köpeldýäris we goşýarys.','Умножаем на единицы, потом на десятки и складываем.','Multiply by the ones, then the tens, and add.'),big:'46 · 23 = 46 · 3 + 46 · 20 = 1 058'}],
  H(S('Ikinji sany onluk we birlige böl.','Разбей второй множитель на десятки и единицы.','Split the second number into tens and ones.'),S('Iki netijäni goş.','Сложи два произведения.','Add the two products.')),
  i=>{const a=R(14,98),b=R(12,45);return calc(`${a} · ${b}`,a*b)}),
 sk('4-mul3d',S('Üçbelgili sana köpeltmek','Умножение на трёхзначное число','Multiplying by a three-digit number'),
  [{t:S('Birlik, onluk, ýüzlük boýunça köpeldip goşýarys.','Умножаем по разрядам и складываем.','Multiply place by place and add.'),big:'214 · 123 = 26 322'}],
  H(S('Üç bölek köpeltmek hasyly bolar.','Получится три неполных произведения.','There will be three partial products.'),S('Her hataryň ornuny dogry ýaz.','Правильно смещай строки.','Line up each row correctly.')),
  i=>{const a=R(102,320),b=R(111,230);return calc(`${a} · ${b}`,a*b)})]);
unit(4,'m',S('Ikibelgili we üçbelgili sana bölmek','Деление на двузначное и трёхзначное','Dividing by two- and three-digit numbers'),[
 sk('4-div2d',S('Ikibelgili sana bölmek','Деление на двузначное число','Dividing by a two-digit number'),
  [{t:S('Bölüjini tegelekläp, paýy çaklaýarys.','Округляем делитель и подбираем цифру частного.','Round the divisor and estimate each digit.'),big:'2 356 : 62 = 38'}],
  H(S('Bölüjini tegelek onluga golaýlaşdyr.','Округли делитель до десятков.','Round the divisor to the nearest ten.'),S('Paýy bölüjä köpeldip barla.','Умножь частное на делитель для проверки.','Multiply to check.')),
  i=>{const b=R(12,68),q=R(14,95);return calc(`${n2(q*b)} : ${b}`,q)}),
 sk('4-div3d',S('Üçbelgili sana bölmek','Деление на трёхзначное число','Dividing by a three-digit number'),
  [{t:S('Bölüjini tegelek ýüzlüge golaýlaşdyryp çaklaýarys.','Округляем делитель до сотен и подбираем.','Round the divisor to hundreds and estimate.'),big:'6 976 : 218 = 32'}],
  H(S('Ilki paýda näçe sifr bar?','Сколько цифр в частном?','How many digits are in the answer?'),S('Köpeltmek bilen barla.','Проверь умножением.','Check by multiplying.')),
  i=>{const b=R(112,420),q=R(12,48);return calc(`${n2(q*b)} : ${b}`,q)})]);
unit(4,'m',S('Meýdan we masştab','Площадь и масштаб','Area and scale'),[
 sk('4-area',S('Gönüburçlugyň meýdany','Площадь прямоугольника','Area of a rectangle'),
  [{t:S('Meýdan uzynlygyň inine köpeltmek hasylyna deň.','Площадь равна длине, умноженной на ширину.','Area equals length times width.'),big:'S = a · b'}],
  H(S('Uzynlygy inine köpelt.','Умножь длину на ширину.','Multiply length by width.'),S('Kwadratyň iki tarapy deň.','У квадрата стороны равны.','A square’s sides are equal.')),
  i=>{const a=R(5,19),b=R(3,a-1);return i%3===2?num(S(`Kwadratyň tarapy ${b} m. Meýdany näçe m²?`,`Сторона квадрата ${b} м. Чему равна площадь в м²?`,`A square has sides of ${b} m. What is its area in m²?`),b*b):num(S('Meýdany näçe kwadrat santimetr?','Чему равна площадь в квадратных сантиметрах?','What is the area in square centimetres?'),a*b,{svg:rectPic(a,b)})}),
 sk('4-areaunits',S('Meýdan ölçeg birlikleri','Единицы площади','Units of area'),
  [{t:S('1 dm² = 100 sm², 1 m² = 100 dm².','1 дм² = 100 см², 1 м² = 100 дм².','1 dm² = 100 cm², 1 m² = 100 dm².'),big:'1 m² = 100 dm² = 10 000 sm²'}],
  H(S('Meýdan birlikleri 100 esse tapawutlanýar.','Соседние единицы площади отличаются в 100 раз.','Neighbouring area units differ by 100.'),S('Kiçi birlige geçende köpelt.','Переходя к меньшей единице, умножай.','Multiply when changing to a smaller unit.')),
  i=>{const a=R(2,9),k=i%3;return num(k===0?S('Näçe dm²?','Сколько дм²?','How many dm²?'):k===1?S('Näçe sm²?','Сколько см²?','How many cm²?'):S('Näçe m²?','Сколько м²?','How many m²?'),k===2?a:a*100,{pic:k===0?`${a} m²`:k===1?`${a} dm²`:`${a*100} dm²`})}),
 sk('4-scale',S('Masştab','Масштаб','Map scale'),
  [{t:S('1 : 100 masştab: çyzgydaky 1 sm hakykatda 100 sm, ýagny 1 m.','Масштаб 1 : 100 — 1 см на плане это 100 см, то есть 1 м.','Scale 1 : 100 means 1 cm on the plan is 100 cm, or 1 m.'),big:'1 : 100\n1 sm → 1 m'}],
  H(S('Çyzgydaky uzynlygy masştaba köpelt.','Умножь длину на плане на масштаб.','Multiply the plan length by the scale.'),S('100 sm = 1 m.','100 см = 1 м.','100 cm = 1 m.')),
  i=>{const a=R(3,18),k=[100,200,500][R(0,2)];return num(S(`Masştab 1 : ${k}. Çyzgyda ${a} sm. Hakykatda näçe metr?`,`Масштаб 1 : ${k}. На плане ${a} см. Сколько метров на самом деле?`,`Scale 1 : ${k}. It is ${a} cm on the plan. How many metres is it really?`),a*k/100)})]);
unit(4,'m',S('Harply aňlatmalar we deňlemeler','Выражения с буквами и уравнения','Letters and equations'),[
 sk('4-expr',S('Harply aňlatmanyň bahasy','Значение выражения с буквой','Value of an expression with a letter'),
  [{t:S('Harpyň ýerine onuň bahasyny goýýarys.','Вместо буквы подставляем её значение.','Replace the letter with its value.'),big:'a = 8\n5 · a + 3 = 43'}],
  H(S('Harpyň ýerine sany ýaz.','Напиши число вместо буквы.','Write the number in place of the letter.'),S('Ilki köpelt, soň goş.','Сначала умножь, потом сложи.','Multiply first, then add.')),
  i=>{const a=R(4,25),b=R(3,9),c=R(5,60);return num(S(`a = ${a} bolsa, aňlatmanyň bahasyny tap`,`Найди значение выражения при a = ${a}`,`Find the value when a = ${a}`),b*a+c,{pic:`${b} · a + ${c}`})}),
 sk('4-eq',S('Deňleme çözmek','Решаем уравнения','Solving equations'),
  [{t:S('Näbelli köpeldijini tapmak üçin köpeltmek hasylyny bölýäris.','Чтобы найти множитель, делим произведение на известный.','To find a missing factor, divide the product by the known one.'),big:'x · 6 = 84\nx = 84 : 6 = 14'}],
  H(S('Ters amaly ulan.','Используй обратное действие.','Use the opposite operation.'),S('Jogaby deňlemä goýup barla.','Подставь и проверь.','Substitute and check.')),
  i=>{const x=R(12,95),b=R(3,9),k=i%2;return num(S('x näçä deň?','Чему равен x?','What is x?'),x,{pic:k?`x · ${b} = ${x*b}`:`x + ${b*25} = ${x+b*25}`})})]);
unit(4,'m',S('Hereket meseleleri','Задачи на движение','Motion problems'),[
 sk('4-speed',S('Tizlik, wagt, aralyk','Скорость, время, расстояние','Speed, time, distance'),
  [{t:S('Aralyk = tizlik · wagt.','Расстояние = скорость · время.','Distance = speed · time.'),big:'s = v · t\nv = s : t\nt = s : v'}],
  H(S('Näme belli, näme näbelli?','Что известно и что надо найти?','What do you know, and what must you find?'),S('Aralyk üçin köpelt, tizlik ýa-da wagt üçin böl.','Расстояние — умножай; скорость или время — дели.','Multiply for distance; divide for speed or time.')),
  i=>{const v=R(4,18)*5,h=R(2,8),s=v*h,k=i%3;return k===0?num(S(`Maşyn ${v} km/sag tizlik bilen ${h} sagat ýöredi. Näçe kilometr geçdi?`,`Машина ехала ${h} ч со скоростью ${v} км/ч. Сколько километров она проехала?`,`A car drove for ${h} h at ${v} km/h. How many kilometres did it go?`),s)
   :k===1?num(S(`Otly ${h} sagatda ${s} km geçdi. Tizligi näçe km/sag?`,`Поезд прошёл ${s} км за ${h} ч. Какова его скорость в км/ч?`,`A train covered ${s} km in ${h} h. What was its speed in km/h?`),v)
   :num(S(`Awtobus ${v} km/sag tizlik bilen ${s} km geçdi. Ol näçe sagat ýöredi?`,`Автобус проехал ${s} км со скоростью ${v} км/ч. Сколько часов он ехал?`,`A bus went ${s} km at ${v} km/h. How many hours did it take?`),h)}),
 sk('4-meet',S('Garşylyklaýyn we ters ugurly hereket','Встречное движение и в противоположные стороны','Moving towards or away'),
  [{t:S('Ýakynlaşma tizligi — iki tizligiň jemi.','Скорость сближения — сумма скоростей.','The closing speed is the sum of both speeds.'),big:'s = (v₁ + v₂) · t'}],
  H(S('Ilki iki tizligi goş.','Сначала сложи две скорости.','Add the two speeds first.'),S('Soň wagta köpelt.','Потом умножь на время.','Then multiply by the time.')),
  i=>{const a=R(3,6),b=R(3,6),h=R(2,4);return i%2===0?num(S(`Iki obadan iki pyýada bir wagtda biri-birine tarap ugrady. Tizlikleri ${a} km/sag we ${b} km/sag. ${h} sagatdan duşuşdylar. Obalaryň arasy näçe kilometr?`,`Из двух сёл навстречу друг другу одновременно вышли два пешехода со скоростями ${a} и ${b} км/ч. Они встретились через ${h} ч. Сколько километров между сёлами?`,`Two walkers leave two villages at the same time towards each other, at ${a} and ${b} km/h. They meet after ${h} h. How many kilometres apart are the villages?`),(a+b)*h)
   :num(S(`Bir ýerden iki welosipedçi ters taraplara ugrady. Tizlikleri ${a*3} km/sag we ${b*3} km/sag. ${h} sagatdan soň aralary näçe kilometr bolar?`,`Из одного места в противоположные стороны выехали два велосипедиста со скоростями ${a*3} и ${b*3} км/ч. Какое расстояние будет между ними через ${h} ч?`,`Two cyclists leave the same place in opposite directions at ${a*3} and ${b*3} km/h. How far apart are they after ${h} h?`),(a+b)*3*h)})]);

/* ============ 5 КЛАСС ============ */
const PR=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47],CO=[4,6,8,9,10,12,14,15,16,18,20,21,22,25,26,27,33,35,39,49,51];
const fr=(a,b)=>`${a}/${b}`,red=(a,b)=>{const g=gcd(a,b);return b/g===1?String(a/g):fr(a/g,b/g)};
const fropts=(a,b,wrong)=>{const out=[red(a,b)],seen=new Set([a/b]);for(const[x,y]of[...wrong,[a+1,b],[a,b+1],[a+2,b+1],[a+1,b+3]]){if(out.length>2)break;if(x>0&&y>0&&!seen.has(x/y)){seen.add(x/y);out.push(red(x,y))}}return out};
unit(5,'m',S('Natural sanlaryň bölünijiligi','Делимость натуральных чисел','Divisibility of natural numbers'),[
 sk('5-divisors',S('Bölüjiler we kratnylar','Делители и кратные','Divisors and multiples'),
  [{t:S('12-ni galyndysyz bölýän sanlar — onuň bölüjileri.','Числа, на которые 12 делится без остатка, — его делители.','Numbers that divide 12 exactly are its divisors.'),big:'12: 1, 2, 3, 4, 6, 12'},{t:S('12-ä galyndysyz bölünýän sanlar — onuň kratnylary.','Числа, которые делятся на 12, — его кратные.','Numbers that 12 divides are its multiples.'),big:'12, 24, 36, 48 …'}],
  H(S('Galyndy galýarmy?','Остаётся ли остаток?','Is there a remainder?'),S('Köpeltmek tablisasyny ýatla.','Вспомни таблицу умножения.','Think of the times tables.')),
  i=>{const n=[12,18,24,30,36,40][R(0,5)],d=[],nd=[];for(let k=2;k<n;k++)(n%k?nd:d).push(k);
   if(i%2===0){const w=sh(nd);return ch(S(`Haýsy san ${n}-${({12:'niň',18:'iň',24:'üň',30:'yň',36:'nyň',40:'yň'})[n]} bölüjisi?`,`Какое число является делителем ${n}?`,`Which number is a divisor of ${n}?`),[String(d[R(0,d.length-1)]),String(w[0]),String(w[1])])}
   const m=R(6,14),k=R(2,7);return ch(S(`Haýsy san ${m}-${({6:'nyň',7:'niň',8:'iň',9:'yň',10:'uň',11:'iň',12:'niň',13:'üň',14:'üň'})[m]} kratnysy?`,`Какое число кратно ${m}?`,`Which number is a multiple of ${m}?`),[String(m*k),String(m*k+1),String(m*k-2)])}),
 sk('5-rules',S('Bölünijilik nyşanlary','Признаки делимости','Divisibility rules'),
  [{t:S('Jübüt sifr bilen gutarýan san 2-ä, 0 ýa-da 5 bilen gutarýan san 5-e bölünýär.','На 2 делятся числа с чётной последней цифрой, на 5 — оканчивающиеся на 0 или 5.','Numbers ending in an even digit divide by 2; ending in 0 or 5 they divide by 5.'),big:'2, 5, 10'},{t:S('Sifrleriniň jemi 9-a bölünse, san 9-a bölünýär.','Число делится на 9, если сумма цифр делится на 9.','A number divides by 9 if its digit sum does.'),big:'738: 7+3+8 = 18'}],
  H(S('2, 5, 10 üçin soňky sifre seret.','Для 2, 5 и 10 смотри на последнюю цифру.','For 2, 5 and 10, look at the last digit.'),S('3 we 9 üçin sifrleri goş.','Для 3 и 9 сложи цифры.','For 3 and 9, add the digits.')),
  i=>{const d=[2,5,9,10,3][i%5],x=d*R(23,95);const bad=[];while(bad.length<2){const y=R(101,999);if(y%d&&!bad.includes(y))bad.push(y)}return ch(S(`Haýsy san ${({2:'2-ä',5:'5-e',9:'9-a',10:'10-a',3:'3-e'})[d]} galyndysyz bölünýär?`,`Какое число делится на ${d}?`,`Which number is divisible by ${d}?`),[String(x),...bad.map(String)])}),
 sk('5-prime',S('Ýönekeý we düzme sanlar','Простые и составные числа','Prime and composite numbers'),
  [{t:S('Ýönekeý san diňe 1-e we özüne bölünýär.','Простое число делится только на 1 и на себя.','A prime number divides only by 1 and itself.'),big:'2, 3, 5, 7, 11, 13 …'}],
  H(S('2, 3, 5, 7-ä bölünýärmi, barla.','Проверь деление на 2, 3, 5, 7.','Try dividing by 2, 3, 5 and 7.'),S('1 ýönekeý san däl.','Число 1 не является простым.','1 is not a prime number.')),
  i=>{const p=sh(PR),c=sh(CO);return i%2===0?ch(S('Haýsy san ýönekeý?','Какое число простое?','Which number is prime?'),[String(p[0]),String(c[0]),String(c[1])]):ch(S('Haýsy san düzme?','Какое число составное?','Which number is composite?'),[String(c[0]),String(p[0]),String(p[1])])}),
 sk('5-power',S('Natural görkezijili dereje','Степень числа','Powers'),
  [{t:S('Dereje — birmeňzeş köpeldijileriň köpeltmek hasyly.','Степень — произведение одинаковых множителей.','A power is a product of equal factors.'),big:'2³ = 2 · 2 · 2 = 8'}],
  H(S('Görkeziji näçe köpeldiji barlygyny aýdýar.','Показатель говорит, сколько множителей.','The exponent says how many factors there are.'),S('3² bu 3 · 2 däl, 3 · 3.','3² — это 3 · 3, а не 3 · 2.','3² is 3 · 3, not 3 · 2.')),
  i=>{const c=[[2,3],[2,4],[2,5],[3,2],[3,3],[4,2],[4,3],[5,2],[5,3],[6,2],[7,2],[8,2],[9,2],[10,3]][R(0,13)];return calc(c[0]+(c[1]===2?'²':c[1]===3?'³':c[1]===4?'⁴':'⁵'),Math.pow(c[0],c[1]))}),
 sk('5-gcd',S('Iň uly umumy bölüji we iň kiçi umumy kratny','НОД и НОК','Greatest common divisor and least common multiple'),
  [{t:S('IUUB — iki sanyň ikisini hem bölýän iň uly san.','НОД — самое большое число, на которое делятся оба.','The GCD is the largest number that divides both.'),big:'IUUB(12; 18) = 6'},{t:S('IKUK — iki sana-da bölünýän iň kiçi san.','НОК — самое маленькое число, которое делится на оба.','The LCM is the smallest number that both divide.'),big:'IKUK(4; 6) = 12'}],
  H(S('Sanlaryň bölüjilerini ýazyp çyk.','Выпиши делители обоих чисел.','List the divisors of both numbers.'),S('IKUK üçin uly sanyň kratnylaryny barla.','Для НОК проверяй кратные большего числа.','For the LCM, try multiples of the bigger number.')),
  i=>{const g=R(2,9);let a=R(2,6),b=R(2,7);while(a===b||gcd(a,b)>1){a=R(2,6);b=R(2,7)}return i%2===0?num(S('Iň uly umumy bölüjini tap','Найди наибольший общий делитель','Find the greatest common divisor'),g,{pic:`${g*a}; ${g*b}`}):num(S('Iň kiçi umumy kratnyny tap','Найди наименьшее общее кратное','Find the least common multiple'),g*a*b,{pic:`${g*a}; ${g*b}`})})]);
unit(5,'m',S('Ady droblar: goşmak we aýyrmak','Обыкновенные дроби: сложение и вычитание','Fractions: adding and subtracting'),[
 sk('5-concept',S('Drob düşünjesi','Что такое дробь','What a fraction is'),
  [{t:S('Maýdalawjy bitiniň näçe deň bölege bölünendigini, sanawjy näçesiniň alnandygyny görkezýär.','Знаменатель — на сколько частей разделили, числитель — сколько взяли.','The denominator is how many parts, the numerator is how many we take.'),big:'3/4'}],
  H(S('Ähli bölekleri sana.','Посчитай все части.','Count all the parts.'),S('Boýalan bölekler — sanawjy.','Закрашенные части — это числитель.','The coloured parts are the numerator.')),
  i=>{const d=R(4,10),a=R(1,d-1);return ch(S('Boýalan bölek haýsy drob?','Какая дробь закрашена?','Which fraction is coloured?'),[...new Set([fr(a,d),fr(d,a),fr(a,d+1),fr(a+1,d+1)])].slice(0,3),{svg:barPic(a,d)})}),
 sk('5-compare',S('Droblary deňeşdirmek','Сравнение дробей','Comparing fractions'),
  [{t:S('Maýdalawjylary deň bolsa, sanawjysy uly drob uludyr.','При равных знаменателях больше дробь с большим числителем.','With equal denominators, the bigger numerator wins.'),big:'3/5 > 2/5'},{t:S('Sanawjylary deň bolsa, maýdalawjysy kiçi drob uludyr.','При равных числителях больше дробь с меньшим знаменателем.','With equal numerators, the smaller denominator wins.'),big:'1/3 > 1/5'}],
  H(S('Haýsy sanlar deň: ýokarkymy ýa aşakymy?','Что одинаковое: верх или низ?','Which is the same: top or bottom?'),S('Bölek näçe köp bolsa, her bölek şonça kiçi.','Чем больше частей, тем меньше каждая.','The more parts, the smaller each one.')),
  i=>{const d=R(5,11),a=R(1,d-2),b=R(a+1,d-1);return i%2===0?ch(S('Haýsy drob uly?','Какая дробь больше?','Which fraction is bigger?'),[fr(b,d),fr(a,d)]):ch(S('Haýsy drob uly?','Какая дробь больше?','Which fraction is bigger?'),[fr(a,b),fr(a,d+1)])}),
 sk('5-reduce',S('Droblary gysgaltmak','Сокращение дробей','Simplifying fractions'),
  [{t:S('Sanawjyny we maýdalawjyny şol bir sana bölsek, drob üýtgemeýär.','Если числитель и знаменатель разделить на одно число, дробь не изменится.','Dividing top and bottom by the same number keeps the value.'),big:'6/8 = 3/4'}],
  H(S('Ikisini hem bölýän sany tap.','Найди общий делитель.','Find a number that divides both.'),S('Has gysgalmaýança dowam et.','Сокращай, пока возможно.','Keep going until you can’t.')),
  i=>{const k=R(2,6);let a=R(1,5),b=R(a+1,9);while(gcd(a,b)>1){a=R(1,5);b=R(a+1,9)}return ch(S('Drobuny gysgaldyň','Сократи дробь','Simplify the fraction'),fropts(a,b,[[b,a],[a+1,b+1]]),{pic:fr(a*k,b*k)})}),
 sk('5-mixed',S('Garyşyk sanlar','Смешанные числа','Mixed numbers'),
  [{t:S('Nädogry drobdan bitin bölegi aýryp bolýar.','Из неправильной дроби можно выделить целую часть.','An improper fraction has a whole part.'),big:'11/4 = 2 bitin 3/4'}],
  H(S('Sanawjyny maýdalawja galyndyly böl.','Раздели числитель на знаменатель с остатком.','Divide the top by the bottom with a remainder.'),S('Paý — bitin bölek, galyndy — täze sanawjy.','Частное — целая часть, остаток — новый числитель.','The quotient is the whole, the remainder the new numerator.')),
  i=>{const d=R(3,9),w=R(1,6),r=R(1,d-1),f=(x,y)=>S(`${x} bitin ${y}/${d}`,`${x} целых ${y}/${d}`,`${x} and ${y}/${d}`);return ch(S('Garyşyk san görnüşinde ýazyň','Запиши в виде смешанного числа','Write as a mixed number'),[f(w,r),f(w+1,r),f(w,r===1?r+1:r-1)],{pic:fr(w*d+r,d)})}),
 sk('5-same',S('Maýdalawjylary deň droblar','Дроби с равными знаменателями','Equal denominators'),
  [{t:S('Maýdalawjy üýtgemeýär, diňe sanawjylar goşulýar ýa-da aýrylýar.','Знаменатель не меняется, складываются только числители.','Keep the denominator; add or subtract the numerators.'),big:'2/7 + 3/7 = 5/7'}],
  H(S('Maýdalawjy üýtgemeýär.','Знаменатель не меняется.','The denominator stays.'),S('Diňe ýokarky sanlar bilen amal et.','Считай только числители.','Work with the top numbers only.')),
  i=>{const d=R(7,13),p=i%2===0,a=p?R(1,Math.floor(d/2)):R(3,d-1),b=p?R(1,Math.floor((d-1)/2)):R(1,a-1),r=p?a+b:a-b;return ch(Q.calc,[fr(r,d),fr(r,d*2),fr(r+1,d)],{pic:`${a}/${d} ${p?'+':'−'} ${b}/${d}`})}),
 sk('5-diff',S('Maýdalawjylary dürli droblar','Дроби с разными знаменателями','Different denominators'),
  [{t:S('Ilki umumy maýdalawja getirýäris.','Сначала приводим к общему знаменателю.','First make the denominators the same.'),big:'1/2 + 1/3 = 3/6 + 2/6 = 5/6'}],
  H(S('Maýdalawjylaryň IKUK-syny tap.','Найди НОК знаменателей.','Find the LCM of the denominators.'),S('Sanawjyny hem şol sana köpeltmegi unutma.','Не забудь умножить и числитель.','Remember to multiply the numerator too.')),
  i=>{const P=[[2,3],[2,5],[3,4],[3,5],[4,5],[2,7],[4,6],[3,6]][R(0,7)],[x,y]=P,a=1,b=R(1,y-1),l=x*y/gcd(x,y),p=i%2===0||a*l/x<=b*l/y;const r=p?a*l/x+b*l/y:a*l/x-b*l/y;return ch(Q.calc,fropts(r,l,[[p?a+b:Math.abs(a-b)||1,x+y],[r+1,l]]),{pic:`${a}/${x} ${p?'+':'−'} ${b}/${y}`})})]);
unit(5,'m',S('Ady droblary köpeltmek we bölmek','Умножение и деление дробей','Multiplying and dividing fractions'),[
 sk('5-mul',S('Droblary köpeltmek','Умножение дробей','Multiplying fractions'),
  [{t:S('Sanawjyny sanawja, maýdalawjyny maýdalawja köpeldýäris.','Числитель умножаем на числитель, знаменатель на знаменатель.','Multiply top by top and bottom by bottom.'),big:'2/3 · 4/5 = 8/15'}],
  H(S('Ýokarkylary aýratyn, aşakylary aýratyn köpelt.','Умножь отдельно верхние и нижние.','Multiply tops and bottoms separately.'),S('Soň gysgalt.','Потом сократи.','Then simplify.')),
  i=>{const a=R(1,4),b=R(a+1,7),c=R(1,4),d=R(c+1,7);return ch(Q.calc,fropts(a*c,b*d,[[a+c,b+d],[a*d,b*c]]),{pic:`${a}/${b} · ${c}/${d}`})}),
 sk('5-part',S('Sanyň bölegini tapmak','Часть от числа','A fraction of a number'),
  [{t:S('Sanyň bölegini tapmak üçin ony droba köpeldýäris.','Чтобы найти часть числа, умножаем число на дробь.','To find a fraction of a number, multiply by the fraction.'),big:'3/4 · 20 = 20 : 4 · 3 = 15'}],
  H(S('Ilki maýdalawja böl.','Сначала раздели на знаменатель.','Divide by the denominator first.'),S('Soň sanawja köpelt.','Потом умножь на числитель.','Then multiply by the numerator.')),
  i=>{const b=R(3,9),a=R(1,b-1),k=R(3,12);return num(S(`${b*k} sanyň ${a}/${b} bölegini tap`,`Найди ${a}/${b} от числа ${b*k}`,`Find ${a}/${b} of ${b*k}`),a*k)}),
 sk('5-div',S('Droblary bölmek','Деление дробей','Dividing fractions'),
  [{t:S('Droba bölmek — onuň ters sanyna köpeltmek.','Разделить на дробь — умножить на обратную.','Dividing by a fraction is multiplying by its reciprocal.'),big:'2/3 : 4/5 = 2/3 · 5/4 = 5/6'}],
  H(S('Ikinji drobuny agdar.','Переверни вторую дробь.','Flip the second fraction.'),S('Soň köpelt we gysgalt.','Потом умножь и сократи.','Then multiply and simplify.')),
  i=>{const a=R(1,4),b=R(a+1,7),c=R(1,4),d=R(c+1,7);return ch(Q.calc,fropts(a*d,b*c,[[a*c,b*d],[b*c,a*d]]),{pic:`${a}/${b} : ${c}/${d}`})})]);
unit(5,'m',S('Proporsiýa we masştab','Пропорции и масштаб','Proportion and scale'),[
 sk('5-prop',S('Proporsiýanyň näbelli agzasy','Неизвестный член пропорции','Missing term of a proportion'),
  [{t:S('Proporsiýada gyraky agzalaryň köpeltmek hasyly ortaky agzalaryňkä deň.','В пропорции произведение крайних членов равно произведению средних.','In a proportion the cross products are equal.'),big:'x : 6 = 10 : 4\nx · 4 = 6 · 10\nx = 15'}],
  H(S('Gyrakylary we ortakylary köpelt.','Перемножь крайние и средние.','Multiply the outer and inner terms.'),S('x-y tapmak üçin böl.','Чтобы найти x, раздели.','Divide to find x.')),
  i=>{const a=R(2,9),b=R(2,9),k=R(2,6);return num(S('x näçä deň?','Чему равен x?','What is x?'),a*k,{pic:`x : ${b*k} = ${a} : ${b}`})}),
 sk('5-ratio',S('Göni we ters proporsional ululyklar','Прямая и обратная пропорциональность','Direct and inverse proportion'),
  [{t:S('Göni: biri näçe esse artsa, beýlekisi hem şonça esse artýar.','Прямая: одна растёт во столько же раз, что и другая.','Direct: both grow by the same factor.'),big:'2 kg → 10\n6 kg → 30'},{t:S('Ters: biri näçe esse artsa, beýlekisi şonça esse kemelýär.','Обратная: одна растёт — другая во столько же раз убывает.','Inverse: one grows, the other shrinks by the same factor.'),big:'2 işçi → 12 gün\n4 işçi → 6 gün'}],
  H(S('Biri artanda beýlekisi artýarmy ýa kemelýärmi?','Когда одно растёт, другое растёт или убывает?','When one grows, does the other grow or shrink?'),S('Näçe esse üýtgändigini tap.','Найди, во сколько раз изменилось.','Find how many times it changed.')),
  i=>{const a=R(2,5),k=R(2,4),p=R(3,9);return i%2===0?num(S(`${a} kg alma ${a*p} manat. ${a*k} kg näçe manat?`,`${a} кг яблок стоят ${a*p} манат. Сколько стоят ${a*k} кг?`,`${a} kg of apples cost ${a*p} manat. How much do ${a*k} kg cost?`),a*k*p)
   :num(S(`${a} işçi işi ${k*p} günde gutarýar. ${a*k} işçi näçe günde gutarar?`,`${a} рабочих выполняют работу за ${k*p} ${pl(k*p,'день','дня','дней')}. За сколько дней её выполнят ${a*k} рабочих?`,`${a} workers finish a job in ${k*p} days. How many days would ${a*k} workers need?`),p)})]);

Object.assign(globalThis,{gcd,fr,red});   // нужны разборам в why.js
/* ---- в этом приложении пока только русский: тексты превращаем в строки, разборы получают исходную задачу ---- */
const WORD=[[/bitin/g,'целых'],[/IUUB/g,'НОД'],[/IKUK/g,'НОК'],[/işçi/g,'рабочих'],[/gün/g,'дней']];
const UNIT={dm:'дм',sm:'см',mm:'мм',km:'км',m:'м',kg:'кг',sagat:'час',minut:'минут',galyndy:'остаток'};
const str=x=>{const v=x&&typeof x==='object'?x.ru:x;return typeof v!=='string'?v:WORD.reduce((x,[a,b])=>x.replace(a,b),v).replace(/(\d[\d ]*) манат(?![а-я])/g,(_,n)=>n+' '+pl(+n.replace(/ /g,''),'манат','маната','манатов')).replace(/(\d[\d ]*) manat/g,(_,n)=>{const c=+n.replace(/ /g,'');return n+' '+pl(c,'манат','маната','манатов')}).replace(/(?<![A-Za-z])(dm|sm|mm|km|m|kg|sagat|minut|galyndy)(?![A-Za-z])/g,u=>UNIT[u])};
for(let g=2;g<=5;g++){let prev=null;
 for(const l of LESSONS.filter(l=>l.s==='m'&&l.g===g)){const make=l.make,why=WHY[l.id];
  l.type=l.id;l.title=str(l.title);l.hints=l.hints.map(str);l.show=l.show.map(s=>({t:str(s.t),big:str(s.big)}));
  l.make=i=>{const k=make(i),out={...k,q:str(k.q)};if(k.text)out.text=str(k.text);if(k.pic)out.pic=str(k.pic);if(k.o)out.o=k.o.map(str);if(k.a!=null)out.a=String(str(k.a));Object.defineProperty(out,'src',{value:k});return out};
  l.build=gen(l.make);l.prev=prev;prev=l.id;
  if(why)WHY[l.id]=k=>{const w=why(k.src||k);if(w){w.a=str(w.a);w.s=w.s.map(s=>({...s,t:str(s.t),m:str(s.m)}))}return w}}}
}
