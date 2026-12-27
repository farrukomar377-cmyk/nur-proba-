// Общие помощники и языковые уроки. S(туркменский, русский, английский). Первый вариант ответа всегда правильный.
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const S=(tk,ru,en)=>({tk,ru,en}), X=x=>({tk:x,ru:x,en:x});
const ch=(q,o,x={})=>({type:'choice',q,o,...x});
const inp=(q,a,x={})=>({type:'input',q,a:String(a),...x});
const mt=(q,p,x={})=>({type:'match',q,p,...x});
const ls=(q,word,o,x={})=>({type:'listen',q,word,o,...x});
const rd=(text,q,o,x={})=>({type:'choice',text,q,o,...x});
const opts=(a,min=0)=>{const s=new Set([a]);let d=1;while(s.size<3){const v=a+(Math.random()<.5?-1:1)*R(1,3+d++);if(v>=min)s.add(v)}return [...s].map(String)};
const Q={pick:S('Dogry jogaby saýla','Выбери правильный ответ','Choose the right answer'),
 match:S('Jübütleri birikdir','Соедини пары','Match the pairs'),count:S('Näçe? Sana','Сколько? Посчитай','How many? Count'),calc:S('Hasapla','Посчитай','Work it out'),
 listen:S('Diňle we suraty saýla','Послушай и выбери картинку','Listen and choose the picture')};
const H=(a,b)=>[a,b];
/* русское склонение после числа: pl(2,'яблоко','яблока','яблок') */
const pl=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>20)?b:c;
const FR=['🍎','⭐','🐟','🌷','⚽'];

/* ---- курс → раздел → тема ---- */
const LESSONS=[],UNITS={};
/* 6 заданий: первое — совместный пример; повторы по возможности отсеиваются */
function gen(make){return()=>{const out=[],seen=new Set();for(let i=0;i<6;i++){let task,key,n=0;do{task=make(i);key=JSON.stringify([task.q,task.pic,task.svg,task.text])}while(seen.has(key)&&++n<20);seen.add(key);out.push(task)}return out}}
const sk=(id,title,show,hints,make)=>({id,title,show,hints,make});
function unit(g,s,title,skills){const list=UNITS[g+s]=UNITS[g+s]||[];const u={title,ids:[]};list.push(u);let prev=null;
 for(const k of skills){const bank=Array.isArray(k.make)?k.make:null;LESSONS.push({...k,g,s,prev,build:bank?()=>sh(bank).slice(0,6):gen(k.make),make:bank?null:k.make,bank});u.ids.push(k.id);prev=k.id}}
const LANGUNIT=S('Sapaklar','Уроки','Lessons');
const two={};
/* языковые уроки: два урока одного предмета и класса образуют раздел */
function L(g,s,n,title,show,hints,make){const k=g+s;(two[k]=two[k]||[]).push(sk(k+n,title,show,hints,make));if(two[k].length===2)unit(g,s,LANGUNIT,two[k])}

/* ---------- ТУРКМЕНСКИЙ ЯЗЫК ---------- */
const W=(w,p)=>({w,p});
const t1=[W('alma','🍎'),W('balyk','🐟'),W('pişik','🐈'),W('it','🐕'),W('gül','🌷'),W('kitap','📕'),W('ýyldyz','⭐'),W('towuk','🐔')];
const t2=[W('at','🐎'),W('gün','☀️'),W('aý','🌙'),W('öý','🏠'),W('guş','🐦'),W('alma','🍎'),W('balyk','🐟')];
/* ---------- АНГЛИЙСКИЙ ---------- */
const V=(en,tk,ru,p)=>({en,tk,ru,p});
function vocab(g,n,title,list){L(g,'e',n,title,
 list.slice(0,4).map(v=>({t:S(`${v.en} — ${v.tk}`,`${v.en} — ${v.ru}`,`Say it: ${v.en}`),big:`${v.p}  ${v.en}`,say:v.en,lang:'en'})),
 H(S('Sözi ýene bir gezek diňle.','Послушай слово ещё раз.','Listen to the word again.'),S('Surat bilen sözi ýatla.','Вспомни картинку, которая была с этим словом.','Think of the picture that went with the word.')),
 [...list.map(v=>ls(Q.listen,v.en,[v.p,...sh(list.filter(x=>x!==v)).slice(0,2).map(x=>x.p)],{lang:'en'})),
  mt(Q.match,list.slice(0,3).map(v=>[v.en,v.p])),mt(Q.match,list.slice(3,6).map(v=>[v.en,v.p]))])}
vocab(1,1,S('Reňkler','Цвета','Colours'),[V('red','gyzyl','красный','🔴'),V('blue','gök','синий','🔵'),V('green','ýaşyl','зелёный','🟢'),V('yellow','sary','жёлтый','🟡'),V('black','gara','чёрный','⚫'),V('white','ak','белый','⚪')]);
vocab(1,2,S('Haýwanlar','Животные','Animals'),[V('cat','pişik','кошка','🐈'),V('dog','it','собака','🐕'),V('horse','at','лошадь','🐎'),V('fish','balyk','рыба','🐟'),V('bird','guş','птица','🐦'),V('camel','düýe','верблюд','🐪')]);
vocab(2,1,S('Maşgala','Семья','Family'),[V('mother','eje','мама','👩'),V('father','kaka','папа','👨'),V('sister','gyz dogan','сестра','👧'),V('brother','oglan dogan','брат','👦'),V('grandmother','ene','бабушка','👵'),V('grandfather','ata','дедушка','👴')]);
vocab(2,2,S('Mekdep esbaplary','Школьные вещи','School things'),[V('book','kitap','книга','📕'),V('pen','ruçka','ручка','🖊️'),V('pencil','galam','карандаш','✏️'),V('bag','sumka','сумка','🎒'),V('ruler','çyzgyç','линейка','📏'),V('scissors','gaýçy','ножницы','✂️')]);
const eng=(g,n,title,show,list)=>L(g,'e',n,title,show,
 H(S('Iňlis sözlemini haýal okap gör.','Прочитай английское предложение медленно.','Read the sentence slowly.'),S('Tanyş sözleri tap.','Найди знакомые слова.','Find the words you know.')),list);
eng(3,1,S('Gysga sözlemler','Короткие фразы','Short phrases'),[{t:S('I have — mende bar.','I have — у меня есть.','Use “I have” for things that are yours.'),big:'I have a book.',say:'I have a book.',lang:'en'},{t:S('This is — bu.','This is — это.','Use “This is” to show something.'),big:'This is my bag.',say:'This is my bag.',lang:'en'}],
 [['___ a cat.','I have','I am','I is'],['This ___ my bag.','is','am','are'],['I ___ a pupil.','am','is','are'],['They ___ friends.','are','is','am'],['She ___ my sister.','is','am','are'],['We ___ at school.','are','is','am']].map(([q,...o])=>ch(X(q),o)));
vocab(3,2,S('Iýmit','Еда','Food'),[V('bread','çörek','хлеб','🍞'),V('milk','süýt','молоко','🥛'),V('apple','alma','яблоко','🍎'),V('water','suw','вода','💧'),V('egg','ýumurtga','яйцо','🥚'),V('grapes','üzüm','виноград','🍇')]);
eng(4,1,S('Gysga gürrüňdeşlik','Простые диалоги','Simple dialogues'),[{t:S('Salamlaşmak we tanyşmak.','Приветствие и знакомство.','Greeting and meeting people.'),big:'Hello! What is your name?\nMy name is Aman.',say:'Hello! What is your name? My name is Aman.',lang:'en'}],
 [['What is your name?','My name is Aýna.','I am ten.','Goodbye.'],['How are you?','I am fine, thank you.','My name is Aman.','It is red.'],['How old are you?','I am ten.','I am fine.','I am at home.'],['Where are you from?','I am from Turkmenistan.','I am fine.','Yes, I do.'],['Goodbye!','See you!','How are you?','Thank you.'],['Thank you!','You are welcome.','I am ten.','Hello.']].map(([q,...o])=>ch(X(q),o)));
eng(4,2,S('Gün tertibi','Мой день','My day'),[{t:S('Her gün edýän işlerimiz.','Что мы делаем каждый день.','Things we do every day.'),big:'I get up. I go to school.',say:'I get up. I go to school.',lang:'en'}],
 [['get up','turmak','вставать','uklamak','спать','leave your bed','close your eyes and rest'],['go to school','mekdebe gitmek','идти в школу','öýe gelmek','приходить домой','set off to your lessons','come back to your house'],['have breakfast','ertirlik edinmek','завтракать','kitap okamak','читать книгу','eat the morning meal','look through a book'],['read a book','kitap okamak','читать книгу','surat çekmek','рисовать','look at the words and understand them','make a picture'],['wash my face','ýüzümi ýuwmak','умываться','turmak','вставать','clean my face with water','leave my bed'],['sleep','uklamak','спать','oýnamak','играть','rest with your eyes closed','have fun with toys'],['play','oýnamak','играть','ýazmak','писать','have fun with toys','put words on paper']]
  .map(([en,a,b,c,d,e,f])=>ch(S(`«${en}» nämäni aňladýar?`,`Что значит «${en}»?`,`What does «${en}» mean?`),[S(a,b,e),S(c,d,f)])));
const e1='My name is Aman. I am eleven. I live in Ashgabat. I have a small cat. Its name is Tom. After school I play with Tom.';
eng(5,1,S('Teksti okamak','Чтение текста','Reading a text'),[{t:S('Kiçijik teksti oka.','Прочитай короткий текст.','Read the short text.'),big:'📖'}],
 [['How old is Aman?','eleven','ten','twelve'],['Where does Aman live?','in Ashgabat','in Mary','in London'],['What pet does he have?','a cat','a dog','a fish'],['Is the cat big?','No, it is small.','Yes, it is big.','He has no cat.'],['What is the cat’s name?','Tom','Aman','Sam'],['When does Aman play with Tom?','after school','before school','at night']].map(([q,...o])=>rd(e1,X(q),o)));
const e2='Aýna gets up at seven o’clock. She goes to school with her friend. She likes maths. In the evening she helps her mother.';
eng(5,2,S('Häzirki zaman','Настоящее время','Present simple'),[{t:S('He, she, it bilen işlige -s goşulýar.','С he, she, it к глаголу добавляется -s.','With he, she and it, the verb takes -s.'),big:'I play.\nShe plays.',say:'I play. She plays.',lang:'en'}],
 [...[['When does Aýna get up?','at seven','at six','at nine'],['What does she like?','maths','music','sport'],['Who does she help?','her mother','her teacher','her brother']].map(([q,...o])=>rd(e2,X(q),o)),
  ...[['She ___ to school.','goes','go','going'],['I ___ maths.','like','likes','liking'],['He ___ his mother.','helps','help','helping'],['They ___ football.','play','plays','playing']].map(([q,...o])=>ch(X(q),o))]);
