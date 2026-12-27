// Логика: собственный курс приложения, не входит в программу министерства.
const SEQ=['🔴','🔵','🟢','🟡','🟣','⭐','🔺','🟦','🌙','🍎','🐟','🌷'];
const NAMES=['Aman','Aýna','Merdan','Maral','Serdar','Jeren','Döwlet','Läle'];
const FROM={Aman:'Amandan',Aýna:'Aýnadan',Merdan:'Merdandan',Maral:'Maraldan',Serdar:'Serdardan',Jeren:'Jerenden',Döwlet:'Döwletden',Läle:'Läleden'};
const yrs=n=>pl(n,'год','года','лет');
const GROUPS=[
 [S('miweler','фрукты','fruits'),['🍎','🍐','🍇','🍉','🍌','🍑']],
 [S('haýwanlar','животные','animals'),['🐈','🐕','🐎','🐪','🐑','🐄']],
 [S('ulaglar','транспорт','vehicles'),['🚗','🚌','🚲','✈️','🚂','🚢']],
 [S('egin-eşik','одежда','clothes'),['👕','👗','🧦','🧥','👖','🧢']],
 [S('okuw esbaplary','школьные вещи','school things'),['📕','✏️','📏','✂️','🖊️','🎒']],
 [S('guşlar','птицы','birds'),['🐔','🦆','🦅','🦉','🕊️','🦜']]];
const PAIRS=[['🐄','🥛','🐔','🥚'],['🐝','🍯','🐑','🧶'],['👟','🦶','🧤','✋'],['🐟','🌊','🐦','🌳'],['✏️','📝','🖌️','🎨'],['👓','👁️','🎧','👂'],['🚗','🛣️','🚂','🛤️'],['🌱','🌳','🐣','🐔'],['👂','🎵','👁️','🖼️'],['🔑','🔒','🪥','🦷']];
const DAYS=[S('duşenbe','понедельник','Monday'),S('sişenbe','вторник','Tuesday'),S('çarşenbe','среда','Wednesday'),S('penşenbe','четверг','Thursday'),S('anna','пятница','Friday'),S('şenbe','суббота','Saturday'),S('ýekşenbe','воскресенье','Sunday')];

const pattern=g=>i=>{const e=sh(SEQ),P=g===1?[[0,1],[0,0,1]]:g===2?[[0,1,2],[0,1,1]]:g===3?[[0,0,1,1],[0,1,2,1]]:[[0,1,2,3],[0,1,0,2],[0,0,1,2,2]];
 const p=P[R(0,P.length-1)],len=p.length*2+R(1,p.length),at=k=>e[p[k%p.length]];
 return ch(S('Indiki haýsy bolmaly?','Что должно быть следующим?','What comes next?'),[...new Set([at(len),...p.map(k=>e[k]),e[5],e[6]])].slice(0,3),{pic:Array.from({length:len},(_,k)=>at(k)).join(' ')+' ❓'})};
const odd=i=>{const[a,b]=sh(GROUPS),it=sh(a[1]).slice(0,3),x=b[1][R(0,5)];
 return ch(S('Haýsysy artykmaç?','Что лишнее?','Which one does not belong?'),[x,...it])};
const sequence=g=>i=>{let s,n;const k=i%3;
 if(g===1){const d=R(1,2),a=R(1,8);s=[0,1,2,3].map(j=>a+j*d);n=a+4*d}
 else if(g===2){const d=[2,3,5,10][R(0,3)],down=k===2,a=down?R(50,90):R(1,20);s=[0,1,2,3].map(j=>a+(down?-j:j)*d);n=a+(down?-4:4)*d}
 else if(g===3){if(k===0){const a=R(1,4);s=[0,1,2,3].map(j=>a*2**j);n=a*16}else{const a=R(1,9),d=R(2,4);s=[a];for(let j=0;j<4;j++)s.push(s[j]+d+j);n=s.pop()}}
 else{if(k===0){const a=R(1,6);s=[0,1,2,3].map(j=>(a+j)**2);n=(a+4)**2}else if(k===1){s=[R(1,4),R(2,6)];while(s.length<6)s.push(s.at(-1)+s.at(-2));n=s.pop()}else{const a=R(8,12),d=R(3,7);s=[a];for(let j=0;j<5;j++)s.push(j%2?s[j]-d:s[j]*2);n=s.pop()}}
 return inp(S('Indiki sany tap','Найди следующее число','Find the next number'),n,{pic:s.join(', ')+', …'})};
const order=g=>i=>{const[a,b,c,d]=sh(NAMES),four=g>=4;
 const rel=i%2===0?{f:(x,y)=>S(`${x} ${FROM[y]} uzyn.`,`${x} выше, чем ${y}.`,`${x} is taller than ${y}.`),top:S('Iň uzyn boýly kim?','Кто самый высокий?','Who is the tallest?'),low:S('Iň gysga boýly kim?','Кто самый низкий?','Who is the shortest?')}
  :{f:(x,y)=>S(`${x} ${FROM[y]} uly ýaşly.`,`${x} старше, чем ${y}.`,`${x} is older than ${y}.`),top:S('Iň uly ýaşly kim?','Кто самый старший?','Who is the oldest?'),low:S('Iň kiçi ýaşly kim?','Кто самый младший?','Who is the youngest?')};
 const facts=[rel.f(a,b),rel.f(b,c),...(four?[rel.f(c,d)]:[])];const fs=g>=3?sh(facts):facts,low=g>=2&&R(0,1),last=four?d:c;
 const names=low?[last,a,b]:[a,b,last];
 return ch(low?rel.low:rel.top,names,{text:S(fs.map(x=>x.tk).join(' '),fs.map(x=>x.ru).join(' '),fs.map(x=>x.en).join(' '))})};
const balance=g=>i=>{const[x,y,z]=sh(['🍎','🍐','🍇','🍉','⭐','🌷']),a=R(2,g<3?6:15),b=R(1,g<3?5:12),c=R(1,9);
 const lines=[`${x} + ${x} = ${2*a}`,`${x} + ${y} = ${a+b}`];if(g>=4)lines.push(`${y} + ${z} = ${b+c}`);
 const ask=g>=4?z:y,v=g>=4?c:b;return inp(S(`${ask} näçä deň?`,`Чему равно ${ask}?`,`What is ${ask} worth?`),v,{pic:lines.join('\n')})};
const analogy=i=>{const[p,q]=sh(PAIRS);return ch(S('Meňzeşligi tap','Найди такую же связь','Find the matching pair'),[...new Set([p[3],p[1],q[1],q[3],p[0]])].slice(0,3),{pic:`${p[0]} → ${p[1]}\n${p[2]} → ❓`})};
const days=g=>i=>{const d=R(0,6),n=g===2?R(2,5):R(8,g===3?20:60),back=g>=4&&i%2===1,r=((back?d-n:d+n)%7+7)%7;
 const q=back?S(`Şu gün ${DAYS[d].tk}. ${n} gün öň haýsy gündi?`,`Сегодня ${DAYS[d].ru}. Какой день был ${n} ${pl(n,'день','дня','дней')} назад?`,`Today is ${DAYS[d].en}. What day was it ${n} days ago?`)
  :S(`Şu gün ${DAYS[d].tk}. ${n} günden soň haýsy gün bolar?`,`Сегодня ${DAYS[d].ru}. Какой день будет через ${n} ${pl(n,'день','дня','дней')}?`,`Today is ${DAYS[d].en}. What day will it be in ${n} days?`);
 return ch(q,[DAYS[r],DAYS[(r+1)%7],DAYS[(r+6)%7]])};
const age=g=>i=>{const a=R(5,9),d=R(2,6),y=R(2,8),name=sh(NAMES),k=i%2;
 if(k===0)return inp(S(`${name[0]} ${a} ýaşynda. ${name[1]} ondan ${d} ýaş uly. ${y} ýyldan soň ${name[1]} näçe ýaşar?`,`${name[0]}: ${a} ${yrs(a)}. ${name[1]} на ${d} ${yrs(d)} старше. Какой возраст будет у ${name[1]} через ${y} ${yrs(y)}?`,`${name[0]} is ${a}. ${name[1]} is ${d} years older. How old will ${name[1]} be in ${y} years?`),a+d+y);
 const heads=R(5,12),sheep=R(1,heads-1);return inp(S(`Howluda towuklar we goýunlar bar. Jemi ${heads} kelle we ${2*(heads-sheep)+4*sheep} aýak. Näçe goýun bar?`,`Во дворе куры и овцы. Всего ${heads} ${pl(heads,'голова','головы','голов')} и ${2*(heads-sheep)+4*sheep} ${pl(2*(heads-sheep)+4*sheep,'нога','ноги','ног')}. Сколько овец?`,`There are hens and sheep in the yard: ${heads} heads and ${2*(heads-sheep)+4*sheep} legs in all. How many sheep are there?`),sheep)};
const liar=i=>{const n=sh(NAMES).slice(0,3),w=R(0,2),o=(w+1)%3;
 const t=[0,1,2].map(k=>k===w?null:S(`${n[k]} açary almady.`,`${n[k]} не брал(а) ключ.`,`${n[k]} did not take the key.`)).filter(Boolean);
 return ch(S('Açary kim aldy?','Кто взял ключ?','Who took the key?'),[n[w],n[o],n[(w+2)%3]],{text:S(`Açary üç çaganyň biri aldy: ${n.join(', ')}. ${sh(t).map(x=>x.tk).join(' ')}`,`Ключ взял один из троих: ${n.join(', ')}. ${t.map(x=>x.ru).join(' ')}`,`One of three children took the key: ${n.join(', ')}. ${t.map(x=>x.en).join(' ')}`)})};

const one=(t,big)=>[{t,big}];
const sPattern=g=>sk(`l${g}-pattern`,S('Nusgany dowam et','Продолжи узор','Continue the pattern'),one(S('Gaýtalanýan bölegi tap.','Найди часть, которая повторяется.','Find the part that repeats.'),'🔴 🔵 🔴 🔵 ❓'),
 H(S('Nusgany sesli aýdyp çyk.','Назови узор вслух.','Say the pattern out loud.'),S('Gaýtalanýan bölek nireden başlanýar?','Где начинается повтор?','Where does the repeat start?')),pattern(g));
const sOdd=g=>sk(`l${g}-odd`,S('Artykmajyny tap','Найди лишнее','Odd one out'),one(S('Üçüsi bir topardan, biri başga topardan.','Три из одной группы, один из другой.','Three belong together, one does not.'),'🍎 🍐 🚗 🍇'),
 H(S('Her suratyň adyny aýt.','Назови каждую картинку.','Name each picture.'),S('Haýsylary bir toparda?','Какие из них из одной группы?','Which ones are in the same group?')),odd);
const sSeq=g=>sk(`l${g}-seq`,S('San yzygiderligi','Числовой ряд','Number sequences'),one(S('Sanlaryň nähili üýtgeýändigini tap.','Найди, как меняются числа.','Find how the numbers change.'),g<3?'2, 4, 6, 8, …':'1, 2, 4, 7, 11, …'),
 H(S('Goňşy sanlaryň tapawudyna seret.','Посмотри на разницу соседних чисел.','Look at the difference between neighbours.'),S('Belki köpeldilýändir ýa-da amallar gezekleşýändir.','Возможно, умножение или действия чередуются.','Maybe it multiplies, or two steps take turns.')),sequence(g));
const sOrder=g=>sk(`l${g}-order`,S('Kim uly, kim kiçi?','Кто выше и старше?','Who is taller or older?'),one(S('Atlary tertip bilen ýazyp gör.','Расставь имена по порядку.','Put the names in order.'),'A > B > C'),
 H(S('Ilki birinji sözlemi oka.','Начни с первого предложения.','Start with the first sentence.'),S('Atlary hatara düz.','Расставь имена в ряд.','Line the names up.')),order(g));
const sBal=g=>sk(`l${g}-balance`,S('Suratly deňlikler','Равенства с картинками','Picture equations'),one(S('Ilki bir suratyň bahasyny tap.','Сначала найди, сколько стоит одна картинка.','First find what one picture is worth.'),'🍎 + 🍎 = 10\n🍎 = 5'),
 H(S('Diňe bir görnüşli suraty bolan setirden başla.','Начни со строки с одинаковыми картинками.','Start with the line that has two identical pictures.'),S('Tapan sanyňy indiki setire goý.','Подставь найденное в следующую строку.','Put that value into the next line.')),balance(g));
const sAna=g=>sk(`l${g}-analogy`,S('Meňzeşlik','Аналогии','Analogies'),one(S('Birinji jübütiň nähili baglanyşygy bar?','Как связана первая пара?','How is the first pair connected?'),'🐄 → 🥛\n🐔 → 🥚'),
 H(S('Birinji jübüti sözlem bilen aýt.','Опиши первую пару предложением.','Describe the first pair in a sentence.'),S('Şol sözlemi ikinji jübüte ulan.','Примени то же предложение ко второй.','Use the same sentence for the second.')),analogy);
const sDays=g=>sk(`l${g}-days`,S('Günler we hepde','Дни недели','Days of the week'),one(S('Her 7 günden hepdäniň güni gaýtalanýar.','Через каждые 7 дней день недели повторяется.','The day of the week repeats every 7 days.'),'7 gün = 1 hepde'),
 H(S('Barmak bilen günleri sana.','Считай дни по пальцам.','Count the days on your fingers.'),S('7-ligi aýyryp, galyndyny sana.','Убери полные недели и считай остаток.','Take away full weeks and count the rest.')),days(g));
const sAge=g=>sk(`l${g}-puzzle`,S('Akyl ýumuşlary','Задачи на смекалку','Brain teasers'),one(S('Meseläni kiçi ädimlere böl.','Раздели задачу на маленькие шаги.','Break the problem into small steps.'),'🐔 2 · 🐑 4'),
 H(S('Nämäni bilýändigiňi ýazyp al.','Запиши, что известно.','Write down what you know.'),S('Ählisi towuk bolsa, näçe aýak bolardy?','Если бы все были курами, сколько было бы ног?','If they were all hens, how many legs would there be?')),age(g));
const sLiar=g=>sk(`l${g}-deduce`,S('Netije çykarmak','Делаем вывод','Deduction'),one(S('Mümkin däl jogaplary aýyryp taşla.','Вычёркивай то, что невозможно.','Cross out what cannot be true.'),'❌ ❌ ✅'),
 H(S('Kim açary almady?','Кто точно не брал?','Who definitely did not take it?'),S('Galan adam — jogap.','Оставшийся — ответ.','The one left is the answer.')),liar);

const U_A=S('Ünslülik we nusgalar','Внимание и закономерности','Attention and patterns'),U_B=S('Pikirlenmek','Рассуждения','Reasoning'),U_C=S('Akyl maşklary','Смекалка','Puzzles');
unit(1,'l',U_A,[sPattern(1),sOdd(1),sSeq(1)]);unit(1,'l',U_B,[sOrder(1),sAna(1)]);
unit(2,'l',U_A,[sPattern(2),sOdd(2),sSeq(2)]);unit(2,'l',U_B,[sOrder(2),sAna(2),sDays(2)]);
unit(3,'l',U_A,[sPattern(3),sSeq(3)]);unit(3,'l',U_B,[sOrder(3),sDays(3),sLiar(3)]);unit(3,'l',U_C,[sBal(3)]);
unit(4,'l',U_A,[sPattern(4),sSeq(4)]);unit(4,'l',U_B,[sOrder(4),sLiar(4)]);unit(4,'l',U_C,[sBal(4),sDays(4),sAge(4)]);
unit(5,'l',U_A,[sPattern(5),sSeq(5)]);unit(5,'l',U_B,[sOrder(5),sLiar(5)]);unit(5,'l',U_C,[sBal(5),sDays(5),sAge(5)]);
