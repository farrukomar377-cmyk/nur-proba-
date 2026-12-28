/* Туркменский язык, 1–5 классы. 1 класс — по букварю «Harplyk» (2021); 2–5 — по учебникам «Türkmen dili» II (2020), III (2018), IV (2020), V (2017).
   Примеры и задания составлены заново. Тексты должен проверить учитель. Первый вариант ответа всегда правильный. */
{
const T=(g,title,skills)=>unit(g,'t',title,skills);
const q=(tk,ru,en)=>S(tk,ru,en);
/* выбор из двух–трёх названий: k — номер правильного */
const pick=(names,k)=>[names[k],...[1,2].map(i=>names[(k+i)%names.length]).filter((x,i,a)=>x!==names[k]&&a.indexOf(x)===i)];
const kind=(names,list,ask)=>list.map(([w,k])=>ch(ask(w),pick(names,k)));
/* «выбери верное написание»: первое слово — верное */
const SPELL=q('Dogry ýazylan sözi saýla','Выбери, как правильно','Choose the correct spelling');
const spell=list=>list.map(o=>ch(SPELL,o));
const form=(word,list)=>list.map(([w,...o])=>ch(word(w),o));
const plus=sfx=>w=>q(`«${w}» + ${sfx}. Dogry sözi saýla`,`«${w}» + ${sfx}. Выбери верное слово`,`«${w}» + ${sfx}. Choose the right word`);
const PAIR=q('Jübütleri birikdir','Соедини пары','Match the pairs');
const fill=list=>list.map(([x,...o])=>ch(q(`Nokatlaryň ýerine laýyk sözi saýla: «${x}»`,`Вставь подходящее слово: «${x}»`,`Choose the missing word: «${x}»`),o));

/* ================= 1 КЛАСС: по букварю «Harplyk» (2021), буквы в порядке учебника ================= */
/* слово: [туркменское, картинка, по-русски, по-английски]; syl: [слог, слог, два других слова]; miss: [слово, буква, картинка] */
const FIRST=q('Söz haýsy harpdan başlanýar?','С какой буквы начинается слово?','Which letter does the word start with?');
const up=c=>c.toUpperCase();
function letterLesson(id,letters,words,read,syl,miss){
 const list=letters.map(up).join(', ');
 const show=letters.map(c=>{const w=words.find(x=>x[0][0]===c)||words.find(x=>x[0].includes(c));
  return{t:q(`${up(c)} harpy. ${up(w[0][0])+w[0].slice(1)}.`,`Буква ${up(c)}. ${w[0]} — ${w[2]}.`,`The letter ${up(c)}. “${w[0]}” means ${w[3]}.`),big:`${up(c)} ${c}  ${w[1]}\n${w[0]}`,say:w[0]}});
 show.push({t:q('Bogunlap okaň.','Прочитай по слогам.','Read it syllable by syllable.'),big:read});
 const others=c=>letters.filter(x=>x!==c).map(up);
 const bank=[...words.filter(w=>letters.includes(w[0][0])).map(w=>ch(FIRST,[up(w[0][0]),...others(w[0][0])],{pic:w[1],sayword:w[0]})),
  ...words.slice(0,4).map(w=>ls(Q.listen,w[0],[w[1],...sh(words.filter(x=>x[1]!==w[1])).slice(0,2).map(x=>x[1])],{lang:'tk'})),
  mt(q('Uly harpy kiçi harp bilen birikdir','Соедини большую букву с маленькой','Match the capital and small letters'),letters.map(c=>[up(c),c])),
  ...syl.map(([a,b,...o])=>ch(q(`${a} + ${b} → ?`,`${a} + ${b} → ?`,`${a} + ${b} → ?`),[a+b,...o])),
  ...miss.map(([w,c,pic])=>ch(q('Haýsy harp ýetmeýär?','Какой буквы не хватает?','Which letter is missing?'),[c,...letters.filter(x=>x!==c)],{pic:`${pic}  ${w.replace(c,'_')}`,sayword:w}))];
 words.forEach(([w,p])=>{if(!t1.some(x=>x.w===w))t1.push(W(w,p))}); /* чтобы учитель мог записать каждое слово */
 return sk(id,q(`${list} harplary`,`Буквы ${list}`,`Letters ${list}`),show,
  H(q('Sözi haýal aýt we ilkinji sesi diňle.','Произнеси слово медленно и услышь первый звук.','Say the word slowly and hear the first sound.'),q('Surata seret we adyny sesli aýt.','Посмотри на картинку и назови её вслух.','Look at the picture and say its name.')),bank)}

T(1,q('Harplyk: A – Y','Букварь: от A до Y','Alphabet book: A – Y'),[
 letterLesson('1t1',['a','k','t'],[['at','🐎','лошадь','horse'],['kitap','📕','книга','book'],['towuk','🐔','курица','hen'],['alma','🍎','яблоко','apple'],['aý','🌙','луна','moon'],['armyt','🍐','груша','pear'],['kädi','🎃','тыква','pumpkin'],['traktor','🚜','трактор','tractor']],
  'at\na-ta\nka-ka',[['a','ta','aka','at'],['ka','ka','ata','ak']],[['at','t','🐎'],['kitap','k','📕'],['alma','a','🍎']]),
 letterLesson('1h2',['m','l','o'],[['maşyn','🚗','машина','car'],['limon','🍋','лимон','lemon'],['ot','🌿','трава','grass'],['oglan','👦','мальчик','boy'],['maýmyn','🐒','обезьяна','monkey'],['läle','🌺','мак','poppy'],['ok','🏹','стрела','arrow']],
  'ma-ma\nma-ta\nal-ma',[['al','ma','mala','mata'],['ma','ta','mama','tam'],['ma','la','mal','alma']],[['alma','l','🍎'],['limon','m','🍋'],['ot','o','🌿']]),
 letterLesson('1h3',['b','r','ý'],[['balyk','🐟','рыба','fish'],['raketa','🚀','ракета','rocket'],['ýolbars','🐅','тигр','tiger'],['ýyldyz','⭐','звезда','star'],['bal','🍯','мёд','honey'],['robot','🤖','робот','robot'],['ýaprak','🍃','лист','leaf']],
  'ba-ba\no-rak\nta-bak',[['ba','ba','oba','bar'],['o','rak','okar','otar'],['ta','bak','baba','bal']],[['balyk','b','🐟'],['ýyldyz','ý','⭐'],['raketa','r','🚀']]),
 letterLesson('1h4',['e','n','y'],[['erik','🍑','абрикос','apricot'],['nan','🍞','хлеб','bread'],['yz','👣','след','footprint'],['el','✋','рука','hand'],['ene','👵','бабушка','grandmother'],['nahar','🍲','еда, обед','a meal']],
  'e-ne\nke-lem\ne-lek',[['e','lek','ýelek','ýeke'],['ke','lem','elek','ek'],['e','ne','el','ýene']],[['nan','n','🍞'],['erik','e','🍑'],['yz','y','👣']])]);

T(1,q('Harplyk: P – U','Букварь: от P до U','Alphabet book: P – U'),[
 letterLesson('1h5',['p','i','d'],[['pil','🐘','слон','elephant'],['it','🐕','собака','dog'],['düýe','🐪','верблюд','camel'],['pişik','🐈','кошка','cat'],['iňňe','🪡','игла','needle'],['derýa','🏞️','река','river'],['pomidor','🍅','помидор','tomato']],
  'pa-pak\nki-tap\ndep-der',[['pa','pak','tabak','parta'],['ki','tap','iki','bir'],['dep','der','deprek','derýa']],[['pil','p','🐘'],['it','i','🐕'],['düýe','d','🐪']]),
 letterLesson('1h6',['ä','ö','h'],[['ädik','👢','сапог','boot'],['ördek','🦆','утка','duck'],['horaz','🐓','петух','rooster'],['äýnek','👓','очки','glasses'],['öý','🏠','дом','house'],['hat','✉️','письмо','letter'],['öküz','🐂','бык','ox']],
  'ä-dik\nör-dek\nha-ly',[['ä','dik','kädi','älem'],['ör','dek','öý','ördi'],['ha','ly','halta','hatar']],[['ädik','ä','👢'],['ördek','ö','🦆'],['horaz','h','🐓']]),
 letterLesson('1h7',['z','j','u'],[['zemzen','🦎','варан','monitor lizard'],['jorap','🧦','носок','sock'],['uçar','✈️','самолёт','plane'],['jaň','🔔','колокольчик','bell']],
  'jo-rap\ndur-na\nho-raz',[['jo','rap','jora','ojak'],['dur','na','durmak','Durdy'],['ho','raz','hoz','zor']],[['zemzen','z','🦎'],['jorap','j','🧦'],['uçar','u','✈️']])]);

T(1,q('Harplyk: S – F','Букварь: от S до F','Alphabet book: S – F'),[
 letterLesson('1h8',['s','ş','ň'],[['suw','💧','вода','water'],['şar','🎈','шар','balloon'],['iňňe','🪡','игла','needle'],['sagat','⌚','часы','watch'],['süýt','🥛','молоко','milk'],['şemal','🌬️','ветер','wind']],
  'san-dyk\nşä-her\niň-ňe',[['san','dyk','sapak','selin'],['sa','pak','saz','söz'],['iň','ňe','inçe','ine']],[['suw','s','💧'],['şar','ş','🎈'],['iňňe','ň','🪡']]),
 letterLesson('1h9',['ü','g','ç'],[['ülje','🍒','вишня','cherry'],['garpyz','🍉','арбуз','watermelon'],['çaý','🍵','чай','tea'],['üzüm','🍇','виноград','grapes'],['gül','🌷','цветок','flower'],['çörek','🍞','хлеб','bread'],['galam','✏️','карандаш','pencil']],
  'ü-züm\nga-lam\nçö-rek',[['ga','lam','gant','gatlak'],['gar','pyz','garmak','gap'],['çö','rek','çaga','çäýnek']],[['üzüm','ü','🍇'],['garpyz','g','🍉'],['çaý','ç','🍵']]),
 letterLesson('1h10',['w','ž','f'],[['wagon','🚃','вагон','railway carriage'],['žiraf','🦒','жираф','giraffe'],['futbol','⚽','футбол','football'],['towuk','🐔','курица','hen']],
  'wa-gon\nži-raf\nfut-bol',[['wa','gon','Watan','wagt'],['ži','raf','žurnal','fabrik'],['fut','bol','fabrik','festiwal']],[['wagon','w','🚃'],['žiraf','ž','🦒'],['futbol','f','⚽']])]);

const ABC='A B Ç D E Ä F G H I J Ž K L M N Ň O Ö P R S Ş T U Ü W Y Ý Z'.split(' ');
const after=c=>{const i=ABC.indexOf(c);return ch(q(`Elipbiýde «${c}» harpyndan soň haýsy harp gelýär?`,`Какая буква идёт в алфавите после «${c}»?`,`Which letter comes after «${c}» in the alphabet?`),[ABC[i+1],ABC[(i+5)%30],ABC[(i+11)%30]])};
const SUP=[['kitap','📕'],['depder','📓'],['galam','✏️'],['sumka','🎒'],['çyzgyç','📏'],['gaýçy','✂️'],['ruçka','🖊️']];
const tx1='Aman irden turdy. Ol çaý içdi we mekdebe gitdi. Amanyň sumkasynda kitap bar. Mekdepde ol harp ýazdy.';
T(1,q('Harplykdan soň','После букваря','After the alphabet'),[
 sk('1abc',q('Türkmen elipbiýi','Туркменский алфавит','The Turkmen alphabet'),
  [{t:q('Türkmen elipbiýinde 30 harp bar.','В туркменском алфавите 30 букв.','The Turkmen alphabet has 30 letters.'),big:'A B Ç D E Ä F G H I\nJ Ž K L M N Ň O Ö P\nR S Ş T U Ü W Y Ý Z'}],
  H(q('Elipbiýi başdan sanap çyk.','Проговори алфавит с начала.','Say the alphabet from the start.'),q('A B Ç D E Ä F G H I J Ž…','A B Ç D E Ä F G H I J Ž…','A B Ç D E Ä F G H I J Ž…')),
  [...['A','Ç','E','J','L','N','O','S','U','Y'].map(after),
   ch(q('Türkmen elipbiýinde näçe harp bar?','Сколько букв в туркменском алфавите?','How many letters does the Turkmen alphabet have?'),['30','26','33']),
   ch(q('Elipbiýiň birinji harpy haýsy?','Какая буква первая в алфавите?','Which is the first letter?'),['A','B','Z']),
   ch(q('Elipbiýiň iň soňky harpy haýsy?','Какая буква последняя в алфавите?','Which is the last letter?'),['Z','Ý','A'])]),
 sk('1t2',q('Sözler we suratlar','Слова и картинки','Words and pictures'),
  [{t:q('At, gün, öý.','At — лошадь, gün — солнце, öý — дом.','At is horse, gün is sun, öý is house.'),big:'🐎  ☀️  🏠'}],
  H(q('Sözüň ilkinji harpyna seret.','Посмотри на первую букву слова.','Look at the first letter.'),q('Sözi bogunlap oka.','Прочитай слово по слогам.','Read the word syllable by syllable.')),
  [...t2.slice(0,5).map(x=>ls(Q.listen,x.w,[x.p,...sh(t2.filter(y=>y!==x)).slice(0,2).map(y=>y.p)],{lang:'tk'})),
   mt(Q.match,[['at','🐎'],['gün','☀️'],['öý','🏠']]),mt(Q.match,[['aý','🌙'],['guş','🐦'],['alma','🍎']])]),
 sk('1sup',q('Okuw esbaplary','Школьные принадлежности','School things'),
  [{t:q('Mekdepde gerek zatlar.','Что нужно в школе.','Things you need at school.'),big:'📕 kitap\n📓 depder\n✏️ galam\n🎒 sumka'}],
  H(q('Zadyň adyny sesli aýt.','Назови предмет вслух.','Say the name aloud.'),q('Ilkinji harpyna seret.','Посмотри на первую букву.','Look at the first letter.')),
  [...SUP.map(([w,p])=>ls(Q.listen,w,[p,...sh(SUP.filter(x=>x[0]!==w)).slice(0,2).map(x=>x[1])],{lang:'tk'})),
   mt(Q.match,[['kitap','📕'],['galam','✏️'],['sumka','🎒']]),mt(Q.match,[['depder','📓'],['çyzgyç','📏'],['gaýçy','✂️']])]),
 sk('1read',q('Gysga tekst','Короткий текст','A short text'),[{t:q('Teksti bogunlap oka, soň soraglara jogap ber.','Прочитай текст по слогам и ответь на вопросы.','Read the text slowly, then answer.'),big:'📖'}],
  H(q('Teksti ýene bir gezek oka.','Прочитай текст ещё раз.','Read the text again.'),q('Soragdaky sözi tekstden gözle.','Найди в тексте слово из вопроса.','Find the question’s word in the text.')),
  [['Aman haçan turdy?','irden','gijede','agşam'],['Aman näme içdi?','çaý','süýt','suw'],['Aman nirä gitdi?','mekdebe','bazara','seýilgähe'],['Sumkada näme bar?','kitap','alma','top'],['Aman mekdepde näme etdi?','harp ýazdy','surat çekdi','top oýnady'],['Mekdebe kim gitdi?','Aman','Aýna','Merdan']]
   .map(([x,...o])=>rd(tx1,X(x),o)))]);

/* ================= 2 КЛАСС ================= */
const vq=c=>q(`«${c}» haýsy çekimli?`,`Какой гласный «${c}»?`,`What kind of vowel is «${c}»?`);
const HARD=q('ýogyn','твёрдый','hard (back)'),SOFT=q('inçe','мягкий','soft (front)');
const VC=[q('çekimli','гласный','a vowel'),q('çekimsiz','согласный','a consonant')];
const AD=[q('açyk','звонкий','voiced'),q('dymyk','глухой','voiceless')];
const letters=list=>list.map(([w,n,a,b])=>ch(q(`«${w}» sözünde näçe harp bar?`,`Сколько букв в слове «${w}»?`,`How many letters are in «${w}»?`),[n,a,b]));
const syll=list=>list.map(([w,n,a,b])=>ch(q(`«${w}» sözünde näçe bogun bar?`,`Сколько слогов в слове «${w}»?`,`How many syllables are in «${w}»?`),[n,a,b]));
const split=list=>list.map(([w,...o])=>ch(q(`«${w}» sözi bogunlara nähili bölünýär?`,`Как разделить на слоги слово «${w}»?`,`How is «${w}» split into syllables?`),o));
const ASK=['Kim?','Näme?','Nähili?','Näçe?','Näme edýär?'];
const askOf=w=>q(`«${w}» sözi haýsy soraga jogap bolýar?`,`На какой вопрос отвечает «${w}»?`,`Which question does «${w}» answer?`);
const MARK=q('Sözlemiň soňunda haýsy belgi goýulýar?','Какой знак ставится в конце?','Which mark goes at the end?');
const STYPE=[q('habar sözlemi','повествовательное','statement'),q('sorag sözlemi','вопросительное','question'),q('ýüzlenme sözlemi','восклицательное, обращение','exclamation or address')];

T(2,q('Ses we harp','Звук и буква','Sounds and letters'),[
 sk('2-ses',q('Ses we harp','Звук и буква','Sound and letter'),
  [{t:q('Sesi eşidýäris we aýdýarys, harpy görýäris we ýazýarys.','Звук мы слышим и произносим, букву видим и пишем.','We hear and say sounds; we see and write letters.'),big:'ses → 👂 👄\nharp → 👀 ✍️'},
   {t:q('Türkmen elipbiýinde 30 harp bar.','В туркменском алфавите 30 букв.','The Turkmen alphabet has 30 letters.'),big:'A a  B b  Ç ç  D d  E e  Ä ä …'}],
  H(q('Harplary birin-birin sana.','Посчитай буквы по одной.','Count the letters one by one.'),q('Harpy ýazýarys, sesi eşidýäris.','Букву пишем, звук слышим.','We write letters and hear sounds.')),
  [...letters([['alma','4','3','5'],['kitap','5','4','6'],['it','2','1','3'],['mekdep','6','5','7'],['üzüm','4','3','5'],['dutar','5','4','6'],['garpyz','6','5','7']]),
   ch(q('Harpy näme edýäris?','Что мы делаем с буквой?','What do we do with a letter?'),[q('görýäris we ýazýarys','видим и пишем','see and write it'),q('eşidýäris we aýdýarys','слышим и произносим','hear and say it')]),
   ch(q('Sesi näme edýäris?','Что мы делаем со звуком?','What do we do with a sound?'),[q('eşidýäris we aýdýarys','слышим и произносим','hear and say it'),q('görýäris we ýazýarys','видим и пишем','see and write it')]),
   ch(q('Türkmen elipbiýinde näçe harp bar?','Сколько букв в туркменском алфавите?','How many letters does the Turkmen alphabet have?'),['30','21','9'])]),
 sk('2t1',q('Çekimli sesler','Гласные звуки','Vowel sounds'),
  [{t:q('Türkmen dilinde 9 çekimli ses bar.','В туркменском языке 9 гласных звуков.','Turkmen has 9 vowel sounds.'),big:'a e ä y i o ö u ü'},
   {t:q('Ýogyn çekimliler.','Твёрдые гласные.','Hard (back) vowels.'),big:'a o u y'},{t:q('Inçe çekimliler.','Мягкие гласные.','Soft (front) vowels.'),big:'e ä i ö ü'}],
  H(q('Ýogyn çekimliler: a, o, u, y.','Твёрдые гласные: a, o, u, y.','Hard vowels: a, o, u, y.'),q('Inçe çekimliler: e, ä, i, ö, ü.','Мягкие гласные: e, ä, i, ö, ü.','Soft vowels: e, ä, i, ö, ü.')),
  [...['a','o','u','y'].map(c=>ch(vq(c),[HARD,SOFT])),...['e','ä','i','ö','ü'].map(c=>ch(vq(c),[SOFT,HARD])),
   ...['ä','ö','ü'].map(c=>ch(q('Çekimli sesi tap','Найди гласный звук','Find the vowel'),[c,...sh(['b','d','k','m','s','ň','ş']).slice(0,2)]))]),
 sk('2-cons',q('Çekimsiz sesler: açyk we dymyk','Согласные: звонкие и глухие','Consonants: voiced and voiceless'),
  [{t:q('Türkmen dilinde 21 çekimsiz ses bar.','В туркменском языке 21 согласный звук.','Turkmen has 21 consonant sounds.'),big:'b ç d f g h j ž k l\nm n ň p r s ş t w ý z'},
   {t:q('b, d, g, j — açyk çekimsizler. p, t, k, ç — dymyk çekimsizler.','b, d, g, j — звонкие. p, t, k, ç — глухие.','b, d, g, j are voiced; p, t, k, ç are voiceless.'),big:'b — p\nd — t\ng — k\nj — ç'}],
  H(q('Çekimliler: a, e, ä, y, i, o, ö, u, ü. Galanlary çekimsiz.','Гласные: a, e, ä, y, i, o, ö, u, ü. Остальные — согласные.','The vowels are a, e, ä, y, i, o, ö, u, ü. The rest are consonants.'),q('Açyk: b, d, g, j. Dymyk: p, t, k, ç.','Звонкие: b, d, g, j. Глухие: p, t, k, ç.','Voiced: b, d, g, j. Voiceless: p, t, k, ç.')),
  [...kind(VC,[['m',1],['r',1],['ň',1],['a',0],['ö',0]],w=>q(`«${w}» çekimlimi ýa-da çekimsiz?`,`«${w}» — гласный или согласный?`,`Is «${w}» a vowel or a consonant?`)),
   ...kind(AD,[['b',0],['d',0],['g',0],['p',1],['t',1],['k',1],['ç',1]],w=>q(`«${w}» açykmy ýa-da dymyk?`,`«${w}» — звонкий или глухой?`,`Is «${w}» voiced or voiceless?`)),
   mt(q('Açyk çekimsizi dymyk jübüti bilen birikdir','Соедини звонкий согласный с глухим','Match each voiced consonant with its voiceless pair'),[['b','p'],['d','t'],['g','k'],['j','ç']]),
   ch(q('Türkmen dilinde näçe çekimsiz ses bar?','Сколько согласных звуков в туркменском языке?','How many consonant sounds are there in Turkmen?'),['21','9','30'])])]);

T(2,q('Bogun we söz','Слог и слово','Syllables and words'),[
 sk('2-bogun',q('Bogun','Слог','Syllables'),
  [{t:q('Sözüň birbada aýdylýan bölegine bogun diýilýär.','Часть слова, которая произносится одним толчком, — это слог.','A part of a word said in one beat is a syllable.'),big:'al-ma\nmek-dep'},
   {t:q('Sözde näçe çekimli bolsa, şonça-da bogun bar.','Сколько в слове гласных, столько и слогов.','A word has as many syllables as it has vowels.'),big:'ki-tap → 2\no-kuw-çy → 3'}],
  H(q('Sözdäki çekimlileri sana.','Посчитай гласные в слове.','Count the vowels in the word.'),q('Sözi haýal aýt we el çarp.','Произнеси медленно и хлопни на каждый слог.','Say it slowly and clap on each syllable.')),
  [...syll([['alma','2','1','3'],['it','1','2','3'],['okuwçy','3','2','4'],['maşgala','3','2','4'],['üç','1','2','3'],['Türkmenistan','4','3','5']]),
   ...split([['mekdep','mek-dep','me-kdep','mekd-ep'],['kitap','ki-tap','kit-ap','k-itap'],['alma','al-ma','a-lma','alm-a'],['okuwçy','o-kuw-çy','ok-uw-çy','o-ku-wçy']])]),
 sk('2-capital',q('Baş harp bilen ýazylýan sözler','Слова с большой буквы','Words with a capital letter'),
  [{t:q('Adam atlary we haýwanlara dakylýan atlar baş harp bilen ýazylýar.','Имена людей и клички животных пишутся с большой буквы.','Names of people and pets start with a capital letter.'),big:'Meret, Jeren\nAkbaý'},
   {t:q('Şäher, oba, dag, derýa atlary hem baş harp bilen ýazylýar.','Названия городов, сёл, гор и рек тоже пишутся с большой буквы.','Names of towns, villages, mountains and rivers start with a capital too.'),big:'Aşgabat\nKöpetdag\nAmyderýa'}],
  H(q('Bu bir adamyň ýa-da ýeriň öz adymy?','Это собственное имя человека или места?','Is it the own name of a person or a place?'),q('Sözlemiň birinji harpy hem baş harp.','Первая буква предложения тоже большая.','A sentence also starts with a capital.')),
  [...[['Merdan','oglan','kitap'],['Jeren','gyz','halyçy'],['Mary','şäher','oba'],['Amyderýa','derýa','suw'],['Köpetdag','dag','agaç'],['Akbaý','it','güjük']].map(o=>ch(q('Haýsy söz baş harp bilen ýazylýar?','Какое слово пишется с большой буквы?','Which word is written with a capital letter?'),o)),
   ...[['Meniň adym Aman.','Meniň adym aman.','meniň adym Aman.'],['Biz Aşgabatda ýaşaýarys.','Biz aşgabatda ýaşaýarys.','biz Aşgabatda ýaşaýarys.'],['Bu gyzyň ady Aýna.','Bu gyzyň ady aýna.','bu gyzyň ady Aýna.']].map(o=>ch(q('Dogry ýazylan sözlemi saýla','Выбери правильно записанное предложение','Choose the correctly written sentence'),o))]),
 sk('2-words',q('Kim? Näme? Nähili? Näçe?','Кто? Что? Какой? Сколько?','Who? What? What kind? How many?'),
  [{t:q('Kim? näme? soraglaryna jogap bolýan sözler adamlary we zatlary atlandyrýar.','Слова на вопросы кто? что? называют людей и предметы.','Words answering who? what? name people and things.'),big:'Kim? mugallym\nNäme? kitap'},
   {t:q('Nähili? soragy zadyň hilini, reňkini, uly-kiçiligini bildirýär.','Вопрос какой? — о качестве, цвете, размере.','“What kind?” asks about quality, colour or size.'),big:'gyzyl alma\nuly jaý'},
   {t:q('Näçe? — mukdar. Näme edýär? — hereket.','Сколько? — количество. Что делает? — действие.','“How many?” is number; “What does it do?” is action.'),big:'bäş kitap\nOl ýazýar.'}],
  H(q('Sözden sorag ber.','Задай слову вопрос.','Ask the word a question.'),q('Kim? diňe adamlar barada soralýar.','Кто? спрашивают только о людях.','“Kim?” is asked only about people.')),
  kind(ASK,[['mugallym',0],['lukman',0],['kitap',1],['alma',1],['gyzyl',2],['uly',2],['süýji',2],['bäş',3],['on',3],['ýazýar',4],['ylgaýar',4]],askOf))]);

T(2,q('Sözlem','Предложение','The sentence'),[
 sk('2t2',q('Sözlem','Предложение','The sentence'),
  [{t:q('Sözlem baş harpdan başlanýar we soňunda nokat goýulýar.','Предложение начинается с большой буквы и заканчивается точкой.','A sentence starts with a capital letter and ends with a full stop.'),big:'Men kitap okaýaryn.'}],
  H(q('Sözlemiň başyna we soňuna seret.','Посмотри на начало и конец предложения.','Look at the start and end of the sentence.'),q('Iş-hereketi aňladýan söz köplenç sözlemiň soňunda gelýär.','Слово-действие обычно стоит в конце.','The action word usually comes last.')),
  [...[['Men kitap okaýaryn.','kitap Men okaýaryn','Okaýaryn men kitap'],['Pişik süýt içýär.','pişik süýt içýär','Süýt içýär pişik'],['Aýna alma iýýär.','aýna alma iýýär.','Iýýär alma Aýna'],
    ['Merdan surat çekýär.','Surat Merdan çekýär','merdan surat çekýär'],['Guşlar uçýar.','guşlar uçýar','Uçýar guşlar']].map(o=>ch(q('Dogry ýazylan sözlemi saýla','Выбери правильно записанное предложение','Choose the correctly written sentence'),o)),
   ch(q('Sözlem näme aňladýar?','Что выражает предложение?','What does a sentence express?'),[q('gutaran pikiri','законченную мысль','a complete thought'),q('diňe bir sesi','только один звук','just one sound'),q('diňe bir harpy','только одну букву','just one letter')])]),
 sk('2-stype',q('Sözlemiň görnüşleri','Виды предложений','Kinds of sentences'),
  [{t:q('Habar sözlemi bir zady habar berýär. Soňunda nokat goýulýar.','Повествовательное предложение сообщает. В конце точка.','A statement tells something and ends with a full stop.'),big:'Güýz geldi.'},
   {t:q('Sorag sözlemi bir zady soraýar. Soňunda sorag belgisi goýulýar.','Вопросительное предложение спрашивает. В конце вопросительный знак.','A question asks and ends with a question mark.'),big:'Sen nirede okaýarsyň?'},
   {t:q('Ýüzlenme sözlemi belent äheňde aýdylýar.','Восклицание или обращение произносится с подъёмом голоса.','An exclamation is said with a raised voice.'),big:'Salam, mekdep!'}],
  H(q('Sözlem habar berýärmi, soraýarmy ýa-da ýüzlenýärmi?','Предложение сообщает, спрашивает или обращается?','Does it tell, ask or call out?'),q('Sözlemi sesli oka we äheňine üns ber.','Прочитай вслух и послушай интонацию.','Read it aloud and listen to the tone.')),
  [...[['Sen nirede okaýarsyň','?','.','!'],['Bu näme','?','.','!'],['Men ikinji synpda okaýaryn','.','?','!'],['Güýz geldi','.','?','!'],['Salam, mekdep','!','?','.'],['Ýaşasyn parahatçylyk','!','?','.']].map(([x,...o])=>ch(q(`${MARK.tk} «${x}»`,`${MARK.ru} «${x}»`,`${MARK.en} «${x}»`),o)),
   ...kind(STYPE,[['Howa maýyl.',0],['Kakam işden geldi.',0],['Seniň adyň näme?',1],['Kitap kimiňki?',1],['Salam, täze okuw ýyly!',2]],w=>q(`«${w}» nähili sözlem?`,`Какое это предложение: «${w}»`,`What kind of sentence is «${w}»`))])]);

/* ================= 3 КЛАСС ================= */
const WB=[q('söz ýasaýjy','словообразующий','word-building'),q('söz üýtgediji','изменяющий форму','form-changing')];
const SG=[q('sada söz','простое слово','a simple word'),q('goşma söz','сложное слово','a compound word')];
const HJ=[q('has at','собственное имя','a proper noun'),q('jyns at','нарицательное имя','a common noun')];
const PT=[q('at (kim? näme?)','существительное','noun'),q('sypat (nähili?)','прилагательное','adjective'),q('işlik (näme edýär?)','глагол','verb')];
const TIME=[q('öten zaman','прошедшее время','past'),q('häzirki zaman','настоящее время','present'),q('geljek zaman','будущее время','future')];
const MT=[q('mukdar san','количественное','cardinal number'),q('tertip san','порядковое','ordinal number')];
const ROOT=list=>list.map(([w,...o])=>ch(q(`«${w}» sözüniň asyl sözi haýsy?`,`Какой корень у слова «${w}»?`,`What is the root of «${w}»?`),o));
const ORD=list=>list.map(([w,...o])=>ch(q(`«${w}» sanynyň tertip görnüşi haýsy?`,`Порядковое числительное от «${w}»?`,`What is the ordinal form of «${w}»?`),o));

T(3,q('Sesleriň ýazuw düzgüni','Правописание звуков','Spelling the sounds'),[
 sk('3-harm',q('Ýogyn we inçe çekimlileriň ýazylyşy','Твёрдые и мягкие гласные в слове','Back and front vowels in a word'),
  [{t:q('Birinji bogunda ýogyn çekimli bolsa, soňky bogunlarda hem ýogyn çekimli ýazylýar.','Если в первом слоге твёрдый гласный, дальше тоже пишутся твёрдые.','If the first syllable has a back vowel, the later ones do too.'),big:'o-kuw-çy\nba-la-lar'},
   {t:q('Birinji bogunda inçe çekimli bolsa, soňky bogunlarda hem inçe çekimli ýazylýar.','Если в первом слоге мягкий гласный, дальше тоже пишутся мягкие.','If the first syllable has a front vowel, the later ones do too.'),big:'e-dep-li\nmek-dep-de'}],
  H(q('Birinji bognundaky çekimlä seret.','Посмотри на гласный в первом слоге.','Look at the vowel in the first syllable.'),q('Ýogyn: a, o, u, y. Inçe: e, ä, i, ö, ü.','Твёрдые: a, o, u, y. Мягкие: e, ä, i, ö, ü.','Back: a, o, u, y. Front: e, ä, i, ö, ü.')),
  spell([['okuwçy','okuwçi'],['mekdepde','mekdepda'],['balalar','balaler'],['gözler','gözlar'],['dostlar','dostler'],['işçi','işçy'],['garpyzdan','garpyzden'],['üzümler','üzümlar'],['edepli','edeply'],['ýoldaşym','ýoldaşim']])),
 sk('3-voice',q('Dymyk çekimsizleriň açyga öwrülişi','Озвончение согласных','When consonants become voiced'),
  [{t:q('ç, k, p, t bilen gutarýan sözlere çekimli goşulanda, olar köplenç j, g, b, d seslerine öwrülýär.','Если к слову на ç, k, p, t прибавить гласный, они часто переходят в j, g, b, d.','When a vowel is added after ç, k, p, t, they often become j, g, b, d.'),big:'kitap → kitaby\nagaç → agajy\nçörek → çöregi'},
   {t:q('Çekimlisi gysga bir bogunly sözlerde olar öwrülmeýär.','В односложных словах с кратким гласным они не меняются.','In one-syllable words with a short vowel they do not change.'),big:'at (🐎) → aty\not (🌿) → oty'}],
  H(q('Söz näçe bogunly? Çekimlisi uzynmy ýa-da gysga?','Сколько слогов? Гласный долгий или краткий?','How many syllables? Is the vowel long or short?'),q('ç → j, k → g, p → b, t → d.','ç → j, k → g, p → b, t → d.','ç → j, k → g, p → b, t → d.')),
  [...form(plus('-y/-i'),[['kitap','kitaby','kitapy'],['agaç','agajy','agaçy'],['çörek','çöregi','çöreki'],['jorap','joraby','jorapy'],['maksat','maksady','maksaty'],['gap','gaby','gapy'],['ot (🌿)','oty','ody'],['saç (💇)','saçy','sajy'],['kök (🌱)','köki','kögi']]),
   mt(q('Sözi dogry görnüşi bilen birikdir','Соедини слово с его формой','Match each word with its form'),[['gap','gaby'],['kitap','kitaby'],['agaç','agajy'],['çörek','çöregi']])]),
 sk('3-labial',q('Dodak çekimlileriniň ýazylyşy','Правописание o, ö, u, ü','Spelling o, ö, u, ü'),
  [{t:q('o, ö sada sözleriň diňe birinji bognunda ýazylýar.','o, ö в простых словах пишутся только в первом слоге.','o and ö are written only in the first syllable of simple words.'),big:'oglan\nördek\nçörek'},
   {t:q('u, ü birinji we ikinji bogunlarda ýazylýar.','u, ü пишутся в первом и втором слогах.','u and ü are written in the first and second syllables.'),big:'ogul\nüzüm\ngürrüň'}],
  H(q('Ikinji bogunda o, ö ýazylmaýar.','Во втором слоге o, ö не пишутся.','o and ö are not written in the second syllable.'),q('Birinji bognunda dodak çekimlisi bolsa, ikinji bogunda u, ü eşidilýän ýerde u, ü ýaz.','Если в первом слоге o, ö, u, ü, то во втором на слух u, ü и пиши.','After a rounded first vowel, write u or ü where you hear it in the second.')),
  spell([['oglan','oglon'],['ördek','ördök'],['çörek','çörök'],['kömelek','kömölek'],['dogan','dogon'],['üzüm','üzim'],['ogul','ogyl'],['goýun','goýyn'],['durmuş','durmyş'],['gürrüň','gürriň']])),
 sk('3-drop',q('y, i, u, ü çekimlileriniň düşüp galmagy','Выпадение гласных y, i, u, ü','Dropping y, i, u, ü'),
  [{t:q('Käbir iki bogunly sözlere çekimli goşulanda, ikinji bogundaky y, i, u, ü düşüp galýar.','Когда к некоторым двусложным словам прибавляют гласный, y, i, u, ü во втором слоге выпадают.','When a vowel is added to some two-syllable words, y, i, u or ü drops out.'),big:'ogul → ogly\nagyz → agzy\ndeňiz → deňzi'}],
  H(q('Ikinji bogundaky y, i, u, ü sesine seret.','Посмотри на y, i, u, ü во втором слоге.','Look at y, i, u, ü in the second syllable.'),q('Sözi goşulma bilen sesli aýt.','Произнеси слово с окончанием вслух.','Say the word with its ending aloud.')),
  [...form(plus('-y/-i'),[['ogul','ogly','oguly'],['agyz','agzy','agyzy'],['deňiz','deňzi','deňizi'],['köwüş','köwşi','köwüşi'],['bogun','bogny','boguny'],['tomus','tomsy','tomusy'],['bagyr','bagry','bagyry']]),
   ...form(plus('-yň'),[['sygyr','sygryň','sygyryň']])])]);

T(3,q('Söz we onuň düzümi','Слово и его строение','The word and its parts'),[
 sk('3-suffix',q('Asyl söz we goşulmalar','Корень и суффиксы','Roots and endings'),
  [{t:q('Sözüň özbaşdak many aňladýan bölegine asyl söz, many aňlatmaýan bölegine goşulma diýilýär.','Часть слова со своим значением — корень, без него — суффикс или окончание.','The part with its own meaning is the root; the other part is an ending.'),big:'balyk + çy\nkitap + lar'},
   {t:q('Söz ýasaýjy goşulma täze söz ýasaýar, söz üýtgediji goşulma sözüň görnüşini üýtgedýär.','Словообразующий суффикс даёт новое слово, изменяющий — другую форму.','A word-building ending makes a new word; a form-changing one only changes its form.'),big:'demir → demirçi\nkitap → kitaplar'}],
  H(q('Sözüň haýsy bölegi aýratyn many aňladýar?','Какая часть слова имеет смысл сама по себе?','Which part has a meaning on its own?'),q('Täze söz ýasaldymy?','Получилось новое слово?','Did it make a new word?')),
  [...ROOT([['balykçy','balyk','balykç','çy'],['demirçi','demir','demirç','çi'],['mekdepde','mekdep','mekde','depde'],['güller','gül','güll','ler'],['ýoldaş','ýol','ýold','daş']]),
   ...kind(WB,[['balyk → balykçy',0],['demir → demirçi',0],['watan → watandaş',0],['kitap → kitaplar',1],['mekdep → mekdebe',1]],w=>q(`«${w}»: haýsy goşulma goşuldy?`,`«${w}»: какой суффикс добавлен?`,`«${w}»: what kind of ending was added?`))]),
 sk('3-compound',q('Sada we goşma sözler','Простые и сложные слова','Simple and compound words'),
  [{t:q('Bir sözden ybarat bolan sözlere sada sözler diýilýär.','Слово из одной основы — простое.','A word made of one word is simple.'),big:'köçe, ot, galam'},
   {t:q('Birden artyk sözden düzülip, bir many aňladýan sözlere goşma sözler diýilýär. Olar goşulyp ýazylýar.','Слово из двух и более слов с одним значением — сложное, пишется слитно.','A word made of two or more words is compound and is written as one.'),big:'gün + dogar → gündogar'}],
  H(q('Sözi iki söze bölüp bolýarmy?','Можно разделить на два слова?','Can it be split into two words?'),q('Goşma söz bir many aňladýar.','У сложного слова одно значение.','A compound word has one meaning.')),
  kind(SG,[['kitap',0],['köçe',0],['üzüm',0],['haly',0],['galam',0],['gündogar',1],['orunbasar',1],['demirtiken',1],['üçburçluk',1],['aýakgap',1],['oklukirpi',1]],w=>q(`«${w}» nähili söz?`,`«${w}» — какое это слово?`,`What kind of word is «${w}»?`))),
 sk('3t2',q('Köplük san','Множественное число','Plurals'),
  [{t:q('Köplük san -lar ýa-da -ler goşulmasy bilen ýasalýar.','Множественное число образуют суффиксы -lar и -ler.','Plurals are made with -lar or -ler.'),big:'kitap → kitaplar\ngül → güller'}],
  H(q('Sözdäki çekimlä seret: ýogynmy ýa-da inçemi?','Посмотри на гласный: твёрдый или мягкий?','Look at the vowel: hard or soft?'),q('Ýogyn çekimliden soň -lar, inçeden soň -ler.','После твёрдых гласных -lar, после мягких -ler.','-lar after hard vowels, -ler after soft ones.')),
  [['kitap','lar','ler'],['alma','lar','ler'],['guş','lar','ler'],['at','lar','ler'],['gül','ler','lar'],['mekdep','ler','lar'],['öý','ler','lar'],['it','ler','lar']]
   .map(([w,a,b])=>ch(q(`«${w}» sözüniň köplük sany`,`Множественное число слова «${w}»`,`The plural of «${w}»`),[w+a,w+b])))]);

T(3,q('Söz toparlary','Части речи','Parts of speech'),[
 sk('3-proper',q('Has we jyns atlar','Собственные и нарицательные имена','Proper and common nouns'),
  [{t:q('Kim? näme? nire? soraglaryna jogap bolýan sözlere atlar diýilýär.','Слова на вопросы кто? что? где? — имена существительные.','Words answering who? what? where? are nouns.'),big:'okuwçy, kitap, Mary'},
   {t:q('Has atlar baş harp bilen, jyns atlar setir harp bilen ýazylýar.','Собственные имена пишутся с большой буквы, нарицательные — со строчной.','Proper nouns take a capital letter; common nouns a small one.'),big:'Aşgabat — şäher\nAýgül — gyz'}],
  H(q('Bu bir adamyň ýa-da ýeriň öz adymy?','Это собственное имя?','Is it someone’s or somewhere’s own name?'),q('Has atlaryň birinji harpy baş harp.','Собственное имя начинается с большой буквы.','A proper noun starts with a capital.')),
  kind(HJ,[['Aşgabat',0],['Aýgül',0],['Köpetdag',0],['Amyderýa',0],['Magtymguly',0],['şäher',1],['gyz',1],['dag',1],['derýa',1],['şahyr',1]],w=>q(`«${w}» nähili at?`,`«${w}» — какое это имя?`,`What kind of noun is «${w}»?`))),
 sk('3t1',q('At, sypat, işlik','Существительное, прилагательное, глагол','Noun, adjective, verb'),
  [{t:q('At kim? näme? soraglaryna jogap berýär.','Существительное отвечает на вопросы кто? что?','A noun answers who? or what?'),big:'kitap, mekdep'},
   {t:q('Sypat nähili? soragyna jogap berýär.','Прилагательное отвечает на вопрос какой?','An adjective answers what kind?'),big:'gyzyl, uly'},
   {t:q('Işlik hereketi aňladýar.','Глагол обозначает действие.','A verb shows an action.'),big:'okaýar, ýazýar'}],
  H(q('Sözden sorag ber: kim? näme? nähili? näme edýär?','Задай слову вопрос: кто, что, какой, что делает?','Ask the word: who, what, what kind, what does it do?'),q('Sözi gysga sözlemde ulanyp gör.','Составь с этим словом короткое предложение.','Use the word in a short sentence.')),
  kind(PT,[['kitap',0],['mekdep',0],['agaç',0],['gyzyl',1],['uly',1],['süýji',1],['okaýar',2],['ýazýar',2],['ylgaýar',2]],w=>q(`«${w}» haýsy söz topary?`,`Какая часть речи «${w}»?`,`What part of speech is «${w}»?`))),
 sk('3-num',q('Mukdar we tertip sanlar','Количественные и порядковые числительные','Cardinal and ordinal numbers'),
  [{t:q('Mukdar sanlar näçe? soragyna jogap bolýar.','Количественные отвечают на вопрос сколько?','Cardinal numbers answer “how many?”'),big:'bäş kitap'},
   {t:q('Tertip sanlar näçenji? soragyna jogap bolýar. Olar -njy, -nji, -ynjy, -inji, -unjy, -ünji goşulmalary bilen ýasalýar.','Порядковые отвечают на вопрос который? и образуются суффиксами -njy, -nji, -ynjy, -inji, -unjy, -ünji.','Ordinals answer “which one?” and take -njy, -nji, -ynjy, -inji, -unjy or -ünji.'),big:'bäşinji\naltynjy\nüçünji'}],
  H(q('Näçe? ýa-da näçenji?','Сколько или который?','“How many” or “which one”?'),q('Sanyň soňky sesine we çekimlisine seret.','Посмотри на последний звук и гласный числа.','Look at the number’s last sound and vowel.')),
  [...ORD([['bäş','bäşinji','bäşnji','bäşynjy'],['alty','altynjy','altyinji','altyjy'],['üç','üçünji','üçinji','üçnji'],['on','onunjy','onynjy','onnjy'],['iki','ikinji','ikiinji','ikinjy'],['dokuz','dokuzynjy','dokuzunjy','dokuzinji']]),
   ...kind(MT,[['bäş kitap',0],['on okuwçy',0],['üçünji synp',1],['birinji gün',1]],w=>q(`«${w}»: san nähili?`,`«${w}»: какое числительное?`,`«${w}»: what kind of number?`))]),
 sk('3-tense',q('Işligiň zamanlary','Времена глагола','Verb tenses'),
  [{t:q('Öten zaman: -dy, -di.','Прошедшее время: -dy, -di.','Past: -dy, -di.'),big:'okady, geldi'},
   {t:q('Häzirki zaman: -ýar, -ýär.','Настоящее время: -ýar, -ýär.','Present: -ýar, -ýär.'),big:'okaýar, gelýär'},
   {t:q('Geljek zaman: -jak, -jek, -ar, -er.','Будущее время: -jak, -jek, -ar, -er.','Future: -jak, -jek, -ar, -er.'),big:'okajak, geler'}],
  H(q('Hereket haçan bolýar: düýn, häzir ýa-da ertir?','Когда это: вчера, сейчас или завтра?','When: yesterday, now or tomorrow?'),q('Sözüň soňundaky goşulma seret.','Посмотри на окончание.','Look at the ending.')),
  kind(TIME,[['okady',0],['geldi',0],['bardy',0],['ýazýar',1],['gelýär',1],['okaýar',1],['gitjek',2],['aljak',2],['oýnar',2],['geler',2]],w=>q(`«${w}» haýsy zamanda?`,`В каком времени «${w}»?`,`Which tense is «${w}»?`)))]);

/* ================= 4 КЛАСС ================= */
const CASES=['baş','eýelik','ýöneliş','ýeňiş','wagt-orun','çykyş'];
const CF={mekdep:['mekdep','mekdebiň','mekdebe','mekdebi','mekdepde','mekdepden'],kitap:['kitap','kitabyň','kitaba','kitaby','kitapda','kitapdan']};
const caseq=list=>list.map(([w,c,...o])=>ch(q(`«${w}» sözi ${c} düşümde nähili bolýar?`,`Форма слова «${w}» в падеже ${c}?`,`What is the ${c} case of «${w}»?`),o));
const pronq=list=>list.map(([w,c,...o])=>ch(q(`«${w}» ${c} düşümde nähili bolýar?`,`Форма «${w}» в падеже ${c}?`,`What is the ${c} case of «${w}»?`),o));
const EH=[q('eýe','подлежащее','the subject'),q('habar','сказуемое','the predicate')];
const YG=[q('ýönekeý sözlem','простое предложение','a simple sentence'),q('goşma sözlem','сложное предложение','a compound sentence')];
const PUNCT=q('Dogry ýazylan sözlemi saýla','Выбери правильно записанное предложение','Choose the correctly written sentence');
const member=(ask,list)=>list.map(([x,...o])=>ch(q(`«${x}» ${ask.tk}`,`«${x}» ${ask.ru}`,`«${x}» ${ask.en}`),o));

T(4,q('Atlaryň üýtgeýşi','Изменение существительных','How nouns change'),[
 sk('4-poss',q('Atlaryň ýöňkeme bilen üýtgeýşi','Притяжательные формы','Possessive forms'),
  [{t:q('Ýöňkeme goşulmalary zadyň kime degişlidigini aňladýar.','Притяжательные окончания показывают, чей предмет.','Possessive endings show whose a thing is.'),big:'meniň galamym\nseniň galamyň\nonuň galamy'},
   {t:q('Käbir e bilen gutarýan sözlerde e sesi ä sesine öwrülýär. Garyndaşlyk sözleri muňa girmeýär.','В словах на -e звук e переходит в ä, но не в словах родства.','In words ending in e it becomes ä, but not in family words.'),big:'käse → käsäm\nene → enem'}],
  H(q('Kimiň zady: meniň, seniň, onuň?','Чей предмет: мой, твой, его?','Whose is it: mine, yours, theirs?'),q('Meniň — -m, seniň — -ň, onuň — -y, -i, -sy, -si.','Мой — -m, твой — -ň, его — -y, -i, -sy, -si.','My: -m, your: -ň, his or her: -y, -i, -sy, -si.')),
  [...fill([['Meniň ___ (galam).','galamym','galamyň','galamy'],['Seniň ___ (depder).','depderiň','depderim','depderi'],['Onuň ___ (keçe).','keçesi','keçem','keçäň'],['Biziň ___ (towşan).','towşanymyz','towşanyňyz','towşany'],['Siziň ___ (galam).','galamyňyz','galamymyz','galamym'],
    ['Meniň ___ (ene).','enem','enäm','enesi'],['Meniň ___ (käse).','käsäm','käsem','käsesi'],['Onuň ___ (guty).','gutusy','gutysy','gutum']])]),
 sk('4t1',q('Düşümler','Падежи','Cases'),
  [{t:q('Türkmen dilinde 6 düşüm bar.','В туркменском языке 6 падежей.','Turkmen has 6 cases.'),big:CASES.join('\n')},
   {t:q('«Mekdep» sözüniň düşümlerde üýtgeýşi.','Как меняется слово «mekdep».','How the word «mekdep» changes.'),big:CF.mekdep.join('\n')}],
  H(q('Sorag ber: kimiň? nämä? nämäni? nirede? nireden?','Задай вопрос: чей, куда, что, где, откуда?','Ask: whose, to what, what, where, from where?'),q('Sözüň soňundaky goşulma seret.','Посмотри на окончание слова.','Look at the ending.')),
  Object.entries(CF).flatMap(([w,f])=>[1,2,4,5].map(k=>ch(q(`«${f[k]}» haýsy düşümde?`,`В каком падеже «${f[k]}»?`,`Which case is «${f[k]}»?`),[CASES[k],CASES[(k+2)%6],CASES[(k+3)%6]])))),
 sk('4-caseq',q('Düşüm soraglary we goşulmalary','Вопросы и окончания падежей','Case questions and endings'),
  [{t:q('Her düşümiň öz soragy bar.','У каждого падежа свой вопрос.','Each case has its own question.'),big:'baş: kim? näme?\neýelik: kimiň?\nýöneliş: kime? nämä?\nýeňiş: kimi? nämäni?\nwagt-orun: nirede?\nçykyş: nireden?'}],
  H(q('Ilki düşümiň soragyny ýatla.','Сначала вспомни вопрос падежа.','First remember the case question.'),q('ç, k, p, t eýelik, ýöneliş, ýeňiş düşümlerde köplenç j, g, b, d bolýar.','В eýelik, ýöneliş, ýeňiş звуки ç, k, p, t часто переходят в j, g, b, d.','In eýelik, ýöneliş and ýeňiş, ç, k, p, t often become j, g, b, d.')),
  [mt(PAIR,[['baş','kim? näme?'],['eýelik','kimiň? nämäniň?'],['ýöneliş','kime? nämä?']]),
   mt(PAIR,[['ýeňiş','kimi? nämäni?'],['wagt-orun','kimde? nirede?'],['çykyş','kimden? nireden?']]),
   ...caseq([['depder','ýöneliş','depdere','depderi','depderde'],['açar','çykyş','açardan','açara','açarda'],['gawun','eýelik','gawunyň','gawuny','gawunda'],['çörek','ýeňiş','çöregi','çöreki','çörege'],['jorap','wagt-orun','jorapda','jorabda','joraba'],['maksat','eýelik','maksadyň','maksatyň','maksady'],['pagta','eýelik','pagtanyň','pagtaň','pagtany']])]),
 sk('4-pron',q('At çalyşmalary','Личные местоимения','Personal pronouns'),
  [{t:q('Men, sen, ol — birlik; biz, siz, olar — köplük.','Men, sen, ol — единственное число; biz, siz, olar — множественное.','Men, sen, ol are singular; biz, siz, olar are plural.'),big:'men  sen  ol\nbiz  siz  olar'},
   {t:q('At çalyşmalary hem düşüm bilen üýtgeýär.','Местоимения тоже изменяются по падежам.','Pronouns change by case too.'),big:'men, meniň, maňa,\nmeni, mende, menden'}],
  H(q('Düşümiň soragyny ýatla.','Вспомни вопрос падежа.','Remember the case question.'),q('«Ol» üýtgände «on-» bolýar: onuň, ony, onda.','«Ol» в падежах меняется на «on-»: onuň, ony, onda.','«Ol» changes to «on-»: onuň, ony, onda.')),
  pronq([['men','ýöneliş','maňa','mene','meni'],['sen','ýöneliş','saňa','sene','seni'],['ol','ýöneliş','oňa','ola','ony'],['ol','eýelik','onuň','olyň','ony'],['biz','ýöneliş','bize','biza','bizi'],['men','çykyş','menden','mendan','mende'],['sen','ýeňiş','seni','seniň','sende'],['ol','wagt-orun','onda','olda','ondan'],['olar','çykyş','olardan','olarden','olarda']]))]);

T(4,q('Işlik','Глагол','The verb'),[
 sk('4-tense',q('Işlikleriň ýöňkeme we ýokluk şekilleri','Лицо и отрицание глагола','Verb persons and negatives'),
  [{t:q('Işlik kimiň hereket edýändigine görä üýtgeýär.','Глагол меняется по лицам.','A verb changes with the person.'),big:'men okaýaryn\nsen okaýarsyň\nol okaýar\nbiz okaýarys'},
   {t:q('Ýokluk şekili -ma, -me bilen ýasalýar.','Отрицание образуется с помощью -ma, -me.','The negative is made with -ma or -me.'),big:'okaýar → okamaýar\ngeldi → gelmedi'}],
  H(q('Sözlemiň eýesine seret: men, sen, ol, biz...','Посмотри, кто действует: я, ты, он, мы...','Look who is acting: I, you, he, we...'),q('Ýokluk: -ma, -me.','Отрицание: -ma, -me.','Negative: -ma, -me.')),
  [...fill([['Men kitap ___.','okaýaryn','okaýarsyň','okaýar'],['Sen surat ___.','çekýärsiň','çekýärin','çekýär'],['Biz mekdebe ___.','barýarys','barýarsyňyz','barýar'],['Olar top ___.','oýnaýarlar','oýnaýaryn','oýnaýarsyň'],['Ol mekdebe ___.','gidýär','gitýär','gidýärin']]),
   ...form(w=>q(`«${w}» sözüniň ýokluk şekili haýsy?`,`Отрицательная форма «${w}»?`,`What is the negative of «${w}»?`),[['okady','okamady','okadyk','okajak'],['ýazýar','ýazmaýar','ýazmady','ýazjak'],['geldim','gelmedim','gelerin','geljek'],['aldy','almady','aljak','alýar']])])]);

T(4,q('Sözlem','Предложение','The sentence'),[
 sk('4-main',q('Sözlemiň baş agzalary: eýe we habar','Подлежащее и сказуемое','Subject and predicate'),
  [{t:q('Sözlemiň eýesi bilen habaryna baş agzalar diýilýär.','Подлежащее и сказуемое — главные члены предложения.','The subject and predicate are the main parts of a sentence.'),big:'Aman kitap okaýar.'},
   {t:q('Eýe kim? näme? soraglaryna, habar bolsa näme edýär? ýaly soraglara jogap bolýar.','Подлежащее отвечает на кто? что?, сказуемое — что делает?','The subject answers who? what?; the predicate answers what does it do?'),big:'eýe: Aman\nhabar: okaýar'}],
  H(q('Sözlem kim barada?','О ком или о чём предложение?','Who or what is the sentence about?'),q('Habar köplenç sözlemiň soňunda gelýär.','Сказуемое обычно стоит в конце.','The predicate usually comes last.')),
  [...member(q('sözleminiň eýesi haýsy?','— где подлежащее?','— which is the subject?'),[['Aman kitap okaýar.','Aman','kitap','okaýar'],['Daýhan gowaça ekýär.','Daýhan','gowaça','ekýär'],['Işçiler jaý gurýarlar.','Işçiler','jaý','gurýarlar'],['Biz mekdebe barýarys.','Biz','mekdebe','barýarys']]),
   ...member(q('sözleminiň habary haýsy?','— где сказуемое?','— which is the predicate?'),[['Aman kitap okaýar.','okaýar','Aman','kitap'],['Daýhan gowaça ekýär.','ekýär','Daýhan','gowaça'],['Myhmanlar öýe geldiler.','geldiler','Myhmanlar','öýe']]),
   mt(PAIR,[['eýe','kim? näme?'],['habar','näme edýär?']])]),
 sk('4-second',q('Aýyklaýjy we deňdeş agzalar','Второстепенные и однородные члены','Other and similar parts'),
  [{t:q('Eýe bilen habardan beýleki sözlere aýyklaýjy agzalar diýilýär.','Все члены, кроме подлежащего и сказуемого, — второстепенные.','Words other than the subject and predicate are the secondary parts.'),big:'Men kitap okaýaryn.'},
   {t:q('Bir soraga jogap bolup, bir agza baglanýan sözlere deňdeş agzalar diýilýär. Olaryň arasynda otur goýulýar.','Слова на один вопрос при одном члене — однородные. Между ними запятая.','Words answering the same question are similar parts, separated by commas.'),big:'Aman, Meret okaýarlar.'}],
  H(q('Ilki eýäni we habary tap.','Сначала найди подлежащее и сказуемое.','Find the subject and predicate first.'),q('Deňdeş agzalaryň arasynda otur goýulýar.','Между однородными членами — запятая.','Similar parts are separated by commas.')),
  [...member(q('sözleminiň aýyklaýjy agzasy haýsy?','— где второстепенный член?','— which is a secondary part?'),[['Men kitap okaýaryn.','kitap','Men','okaýaryn'],['Daýhan gowaça ekýär.','gowaça','Daýhan','ekýär'],['Myhmanlar öýe geldiler.','öýe','Myhmanlar','geldiler'],['Işçiler jaý gurýarlar.','jaý','Işçiler','gurýarlar']]),
   ...[['Biz okadyk, ýazdyk, surat çekdik.','Biz okadyk ýazdyk surat çekdik.','Biz, okadyk ýazdyk surat çekdik.'],['Aman, Meret, Jeren bir synpda okaýarlar.','Aman Meret Jeren bir synpda okaýarlar.','Aman Meret, Jeren bir, synpda okaýarlar.'],['Bazarda alma, armyt, üzüm köp.','Bazarda alma armyt üzüm köp.','Bazarda, alma armyt üzüm, köp.']].map(o=>ch(PUNCT,o))]),
 sk('4-comp',q('Ýönekeý we goşma sözlemler','Простые и сложные предложения','Simple and compound sentences'),
  [{t:q('Bir eýesi we bir habary bolan sözleme ýönekeý sözlem diýilýär.','Предложение с одним подлежащим и одним сказуемым — простое.','A sentence with one subject and one predicate is simple.'),big:'Güýz geldi.'},
   {t:q('Birden artyk ýönekeý sözlemden ybarat sözleme goşma sözlem diýilýär. Ol otur ýa-da we, hem, emma, ýöne bilen baglanyşýar.','Сложное предложение состоит из простых; их связывают запятая или we, hem, emma, ýöne.','A compound sentence joins simple ones with a comma or we, hem, emma, ýöne.'),big:'Güýz geldi, ýapraklar saraldy.'}],
  H(q('Sözlemde näçe habar we näçe eýe bar?','Сколько здесь подлежащих и сказуемых?','How many subjects and predicates are there?'),q('Otur we baglaýjy sözlere seret.','Посмотри на запятые и союзы.','Look for commas and linking words.')),
  kind(YG,[['Güýz geldi.',0],['Meret surat çekýär.',0],['Biz mekdebe barýarys.',0],['Daýhan gowaça ekýär.',0],['Güýz geldi, ýapraklar saraldy.',1],['Gün dogdy we guşlar saýrady.',1],['Men geldim, emma ol öýde ýokdy.',1],['Ýagyş ýagdy, ýöne howa sowamady.',1]],w=>q(`«${w}» nähili sözlem?`,`Какое это предложение: «${w}»`,`What kind of sentence is «${w}»`)))]);

const tx4='Merdan ir turdy. Ol ýüzüni ýuwdy we ertirlik edindi. Soň mekdebe gitdi. Mekdepde ol täze kitap okady.';
const AGAIN=H(q('Teksti ýene bir gezek oka.','Прочитай текст ещё раз.','Read the text again.'),q('Soragdaky sözi tekstden gözle.','Найди в тексте слово из вопроса.','Find the question’s word in the text.'));
const readShow=(tk,ru,en)=>[{t:q(tk,ru,en),big:'📖'}];
T(4,q('Tekst','Текст','Texts'),[
 sk('4t2',q('Teksti düşünmek','Понимание текста','Understanding a text'),readShow('Teksti üns bilen oka, soň soraglara jogap ber.','Внимательно прочитай текст, потом ответь на вопросы.','Read the text carefully, then answer.'),AGAIN,
  [['Merdan haçan turdy?','ir','giç','gijede'],['Merdan ertirlikden soň nirä gitdi?','mekdebe','bazara','seýilgähe'],['Merdan mekdepde näme etdi?','kitap okady','surat çekdi','top oýnady'],
   ['Merdan ertirlikden öň näme etdi?','ýüzüni ýuwdy','mekdebe gitdi','uklady'],['Kitap nähili?','täze','köne','ýyrtyk'],['Ertirlik edinen kim?','Merdan','Aýna','mugallym']]
   .map(([x,...o])=>rd(tx4,X(x),o)))]);

/* ================= 5 КЛАСС ================= */
const DG=[q('dar çekimli','узкий гласный','a close vowel'),q('giň çekimli','широкий гласный','an open vowel')];
const DD=[q('dodaklanýan','губной','rounded'),q('dodaklanmaýan','негубной','unrounded')];
const UG=[q('uzyn','долгий','long'),q('gysga','краткий','short')];
const AY=[q('açyk bogun','открытый слог','an open syllable'),q('ýapyk bogun','закрытый слог','a closed syllable')];
const AG=[q('asyl many','прямое значение','literal meaning'),q('göçme many','переносное значение','figurative meaning')];
const YY=[q('ýygnak sözlem','нераспространённое','a bare sentence'),q('ýaýraň sözlem','распространённое','an expanded sentence')];
const darq=w=>q(`«${w}» darmy ýa-da giň?`,`«${w}» — узкий или широкий?`,`Is «${w}» close or open?`);
const lipq=w=>q(`«${w}» dodaklanýarmy ýa-da dodaklanmaýarmy?`,`«${w}» — губной или негубной?`,`Is «${w}» rounded or unrounded?`);
const meaning=(x,...o)=>ch(q(x,x,x),o);
const word=(tk,ru,en,list)=>list.map(([w,...o])=>ch(q(`«${w}» ${tk}`,`${ru} «${w}»?`,`${en} «${w}»?`),o));
const SYN=list=>word('sözüniň sinonimi haýsy?','Синоним слова','Which is a synonym of',list);
const ANT=list=>word('sözüniň antonimi haýsy?','Антоним слова','Which is the opposite of',list);
const IDIOM=list=>word('nämäni aňladýar?','Что значит','What does it mean:',list);
const hom=(x,w,...o)=>ch(q(`«${x}» Bu ýerde «${w}» sözi nämäni aňladýar?`,`«${x}» Что здесь значит «${w}»?`,`«${x}» What does «${w}» mean here?`),o);
const NUM=q('san: 100','число 100','the number 100'),FACE=q('adamyň ýüzi','лицо','a face'),SWIM=q('suwda ýüzmek','плавать','to swim');
const FLOWER=q('ösümlik','цветок','a flower'),LAUGH=q('gülmek','смеяться','to laugh');
const HORSE=q('haýwan','лошадь','a horse'),NAME=q('adamyň ady','имя','a name'),THROW=q('zyňmak','бросать','to throw');

T(5,q('Fonetika','Фонетика','Phonetics'),[
 sk('5-vowel',q('Çekimlileriň toparlary','Группы гласных','Groups of vowels'),
  [{t:q('y, i, u, ü — dar çekimliler; a, ä, o, ö, e — giň çekimliler.','y, i, u, ü — узкие гласные; a, ä, o, ö, e — широкие.','y, i, u, ü are close vowels; a, ä, o, ö, e are open.'),big:'dar: y i u ü\ngiň: a ä o ö e'},
   {t:q('o, ö, u, ü — dodaklanýan çekimliler; galanlary dodaklanmaýan.','o, ö, u, ü — губные; остальные — негубные.','o, ö, u, ü are rounded; the others are not.'),big:'o ö u ü\na ä y i e'}],
  H(q('Sesi aýdanda agzyň nä derejede açylýar?','Насколько открыт рот, когда говоришь звук?','How wide is your mouth when you say it?'),q('Sesi aýdanda dodaklaryňa seret.','Следи за губами, когда говоришь звук.','Watch your lips as you say it.')),
  [...kind(DG,[['y',0],['i',0],['u',0],['a',1],['o',1],['e',1],['ä',1]],darq),...kind(DD,[['o',0],['ö',0],['ü',0],['a',1],['y',1],['e',1]],lipq)]),
 sk('5-length',q('Uzyn we gysga çekimliler','Долгие и краткие гласные','Long and short vowels'),
  [{t:q('Käbir sözlerde çekimliniň uzyn ýa-da gysga aýdylmagy manyny üýtgedýär.','Иногда от долготы гласного меняется значение слова.','Sometimes vowel length changes the meaning.'),big:'ak [a:k] — reňk\nak [ak] — suw akýar'},
   {t:q('Uzyn we gysga çekimliler ýazuwda aýratyn bellik bilen tapawutlandyrylmaýar.','На письме долгота никак не обозначается.','Writing does not mark the difference.'),big:'at [a:t] — ady\nat [at] — 🐎'}],
  H(q('Sözi sesli aýt we çekimlini diňle.','Произнеси слово вслух и послушай гласный.','Say the word aloud and listen to the vowel.'),q('Manysyna seret: reňkmi, hereketmi, atmy?','Обрати внимание на значение.','Think about the meaning.')),
  [...kind(UG,[['ak (reňk)',0],['ak (suw akýar)',1],['at (adyň)',0],['at (🐎)',1],['ot (🔥)',0],['ot (🌿)',1]],w=>q(`«${w}» sözünde çekimli nähili aýdylýar?`,`Как звучит гласный в «${w}»?`,`How does the vowel sound in «${w}»?`)),
   ch(q('Uzyn çekimli ýazuwda bellik bilen görkezilýärmi?','Обозначается ли долгота на письме?','Is a long vowel marked in writing?'),[q('ýok','нет','no'),q('hawa','да','yes')])]),
 sk('5-syl',q('Açyk we ýapyk bogun','Открытый и закрытый слог','Open and closed syllables'),
  [{t:q('Çekimli bilen gutarýan bogna açyk bogun diýilýär.','Слог, который кончается на гласный, — открытый.','A syllable ending in a vowel is open.'),big:'o, ki, ma'},
   {t:q('Çekimsiz bilen gutarýan bogna ýapyk bogun diýilýär.','Слог, который кончается на согласный, — закрытый.','A syllable ending in a consonant is closed.'),big:'al, tap, mek'}],
  H(q('Bognuň soňky sesine seret.','Посмотри на последний звук слога.','Look at the last sound.'),q('Soňy çekimli — açyk, çekimsiz — ýapyk.','Кончается на гласный — открытый, на согласный — закрытый.','Vowel at the end: open; consonant: closed.')),
  kind(AY,[['ma',0],['ki',0],['o',0],['ga',0],['al',1],['tap',1],['mek',1],['daş',1],['üç',1]],w=>q(`«${w}» nähili bogun?`,`«${w}» — какой это слог?`,`What kind of syllable is «${w}»?`)))]);

T(5,q('Leksika','Лексика','Vocabulary'),[
 sk('5-mean',q('Sözüň asyl we göçme manysy','Прямое и переносное значение','Literal and figurative meaning'),
  [{t:q('Sözüň ilkinji, esasy manysyna asyl many diýilýär.','Основное значение слова — прямое.','The basic meaning of a word is its literal meaning.'),big:'ýiti pyçak\nduzly nahar'},
   {t:q('Meňzetmek arkaly başga manyda ulanylsa, ol göçme many bolýar.','Когда слово употреблено по сходству в другом смысле, это переносное значение.','Used by likeness in another sense, it is figurative.'),big:'ýiti zehin\nduzly gürrüň'}],
  H(q('Bu zady elläp ýa-da dadyp bolýarmy?','Это можно потрогать или попробовать на вкус?','Can you touch or taste it?'),q('Söz öz manysyndamy ýa-da meňzetme barmy?','Это сравнение или буквальный смысл?','Is it literal or a comparison?')),
  kind(AG,[['ýiti pyçak',0],['duzly nahar',0],['süýji gawun',0],['sowuk suw',0],['altyn ýüzük',0],['ýiti zehin',1],['duzly gürrüň',1],['süýji söz',1],['sowuk salam',1],['altyn güýz',1]],w=>q(`«${w}»: söz haýsy manyda?`,`«${w}»: в каком значении слово?`,`«${w}»: which meaning is it?`))),
 sk('5-syn',q('Sinonimler','Синонимы','Synonyms'),
  [{t:q('Manysy biri-birine meňzeş ýa-da ýakyn bolan sözlere sinonimler diýilýär.','Слова с одинаковым или близким значением — синонимы.','Words with the same or close meaning are synonyms.'),big:'ýagşy, gowy, oňat\ngurt, böri, möjek'}],
  H(q('Haýsy söz şol bir manyny berýär?','Какое слово значит то же самое?','Which word means the same?'),q('Sözlemde sözi çalşyp gör.','Замени слово в предложении и проверь смысл.','Swap the word in a sentence and check.')),
  SYN([['gowy','oňat','erbet','uly'],['gurt','möjek','guzy','tilki'],['ýel','şemal','ýagyş','gar'],['batyr','edermen','gorkak','ýalta'],['çalt','tiz','haýal','giç'],['ýagşy','gowy','ýaman','köne'],['owadan','görmegeý','ýaman','kiçi'],['uly','äpet','kiçi','dar']])),
 sk('5-ant',q('Antonimler','Антонимы','Antonyms'),
  [{t:q('Manysy biri-birine gapma-garşy bolan sözlere antonimler diýilýär.','Слова с противоположным значением — антонимы.','Words with opposite meanings are antonyms.'),big:'uly — kiçi\nak — gara'}],
  H(q('Tersine manyly sözi gözle.','Найди слово с обратным смыслом.','Find the word with the opposite meaning.'),q('«Hil», «reňk» ýa-da «ölçeg» boýunça deňeşdir.','Сравни по качеству, цвету или размеру.','Compare quality, colour or size.')),
  [...ANT([['arassa','hapa','täze','ak'],['giň','dar','uly','uzyn'],['yssy','sowuk','maýyl','ýyly'],['köne','täze','garry','uzak'],['batyr','gorkak','güýçli','edermen'],['golaý','uzak','ýakyn','beýik'],['gije','gündiz','agşam','ertir']]),
   mt(PAIR,[['uly','kiçi'],['uzyn','gysga'],['köp','az'],['ak','gara']])]),
 sk('5-hom',q('Omonimler','Омонимы','Homonyms'),
  [{t:q('Aýdylyşy we ýazylyşy birmeňzeş, manysy başga sözlere omonimler diýilýär.','Слова, которые звучат и пишутся одинаково, но значат разное, — омонимы.','Words that sound and look alike but mean different things are homonyms.'),big:'ýüz — 100\nýüz — 🙂\nýüz — 🏊'}],
  H(q('Sözlemiň manysyny üns bilen oka.','Вчитайся в смысл предложения.','Read the meaning of the sentence.'),q('Sözlemde san, zat ýa-da hereket barmy?','Здесь число, предмет или действие?','Is it a number, a thing or an action?')),
  [hom('Ýüz sany agaç ekdik.','ýüz',NUM,FACE,SWIM),hom('Ir bilen ýüzüňi ýuw.','ýüz',FACE,NUM,SWIM),hom('Balyk suwda ýüzýär.','ýüz',SWIM,FACE,NUM),
   hom('Biz bagdan gül ýygdyk.','gül',FLOWER,LAUGH),hom('Surata düşeniňde gül.','gül',LAUGH,FLOWER),
   hom('At meýdanda çapýar.','at',HORSE,NAME,THROW),hom('Seniň adyň kim?','at',NAME,HORSE,THROW),hom('Topy maňa at.','at',THROW,HORSE,NAME)]),
 sk('5-fraz',q('Durnukly söz düzümleri','Фразеологизмы','Idioms'),
  [{t:q('Göçme manyda ulanylýan durnukly söz düzümlerine frazeologizmler diýilýär.','Устойчивые выражения с переносным смыслом — фразеологизмы.','Fixed phrases with a figurative meaning are idioms.'),big:'eli açyk — jomart\ndünýä inmek — dogulmak'}],
  H(q('Sözme-söz düşünme, umumy manysyny gözle.','Не понимай буквально, ищи общий смысл.','Don’t read it word for word.'),q('Haýsy ýagdaýda beýle diýilýändigini ýatla.','Вспомни, когда так говорят.','Think when people say this.')),
  [...IDIOM([['dünýä inmek','dogulmak','syýahat etmek','uklamak'],['depesi göge ýetmek','örän begenmek','uçara münmek','gorkmak'],['eli açyk','jomart','sabyrsyz','ýalta'],['gulak gabartmak','üns bilen diňlemek','gulagyny ýuwmak','uklamak'],['diline berk bolmak','syr saklamak','köp gürlemek','aýdym aýtmak'],['ýola rowana bolmak','ýola düşmek','ýol gurmak','öýde galmak']]),
   mt(PAIR,[['eli açyk','jomart'],['dünýä inmek','dogulmak'],['ýola rowana bolmak','ýola düşmek']])]),
 sk('5-dict',q('Sözlükler','Словари','Dictionaries'),
  [{t:q('Orfografik sözlük dogry ýazylyşy, orfoepik sözlük dogry aýdylyşy görkezýär.','Орфографический словарь показывает написание, орфоэпический — произношение.','A spelling dictionary shows spelling; a pronunciation one, how to say it.'),big:'ýazylyş → orfografik\naýdylyş → orfoepik'},
   {t:q('Düşündirişli sözlük sözüň manysyny, terjime sözlügi başga dildäki aňladylyşyny berýär.','Толковый словарь объясняет значение, переводной — даёт перевод.','An explanatory dictionary gives meaning; a translation one, another language.'),big:'many → düşündirişli\nbaşga dil → terjime'}],
  H(q('Saňa näme gerek: ýazylyşymy, aýdylyşymy, manysymy?','Что нужно: написание, произношение или значение?','Do you need spelling, sound or meaning?'),q('Sözlükde sözler elipbiý tertibinde ýerleşýär.','Слова в словаре идут по алфавиту.','Dictionary words are in alphabetical order.')),
  [...[['Sözüň dogry ýazylyşyny haýsy sözlük görkezýär?','Какой словарь показывает написание?','Which dictionary shows spelling?','orfografik','orfoepik','terjime'],
    ['Sözüň dogry aýdylyşyny haýsy sözlük görkezýär?','Какой словарь показывает произношение?','Which dictionary shows pronunciation?','orfoepik','orfografik','düşündirişli'],
    ['Sözüň manysyny haýsy sözlük düşündirýär?','Какой словарь объясняет значение?','Which dictionary explains meaning?','düşündirişli','orfografik','terjime'],
    ['Sözi başga dile geçirmek üçin haýsy sözlük gerek?','Какой словарь нужен для перевода?','Which dictionary do you need to translate?','terjime','düşündirişli','orfoepik'],
    ['Durnukly söz düzümlerini haýsy sözlük düşündirýär?','Какой словарь объясняет фразеологизмы?','Which dictionary explains idioms?','frazeologik','orfografik','terjime']].map(([a,b,c,...o])=>ch(q(a,b,c),o)),
   mt(PAIR,[['orfografik','ýazylyş'],['orfoepik','aýdylyş'],['düşündirişli','many']])])]);

const tx5='Ýazda okuwçylar mekdebiň howlusynda agaç ekdiler. Her gün olar agaçlara suw guýdular. Tomusda agaçlar gök öwüsdi.';
T(5,q('Söz ýasalyşy, sözlem, tekst','Словообразование, предложение, текст','Word building, sentences, texts'),[
 sk('5t1',q('Söz ýasaýjy goşulmalar','Словообразование','Word-building suffixes'),
  [{t:q('-çy, -çi goşulmasy käriň adyny ýasaýar.','Суффиксы -çy, -çi образуют названия профессий.','-çy and -çi make names of jobs.'),big:'balyk → balykçy\ndemir → demirçi'},
   {t:q('-daş, -deş goşulmasy umumylygy aňladýar.','Суффиксы -daş, -deş означают общность.','-daş and -deş mean sharing something.'),big:'ýol → ýoldaş\nsynp → synpdaş'}],
  H(q('Ilki asyl sözi tap.','Сначала найди корень.','Find the root word first.'),q('Çekimliniň ýogyn-inçeligine seret.','Посмотри, твёрдый гласный или мягкий.','Check whether the vowel is hard or soft.')),
  [['balyk','çy','çi'],['aýdym','çy','çi'],['demir','çi','çy'],['deňiz','çi','çy'],['ýol','daş','deş'],['synp','daş','deş'],['pikir','deş','daş'],['watan','daş','deş']]
   .map(([w,a,b])=>ch(plus('goşulma')(w),[w+a,w+b]))),
 sk('5-sent',q('Ýygnak we ýaýraň sözlemler','Нераспространённые и распространённые предложения','Bare and expanded sentences'),
  [{t:q('Diňe baş agzalary bolan sözleme ýygnak ýönekeý sözlem diýilýär.','Предложение только с главными членами — нераспространённое.','A sentence with only subject and predicate is bare.'),big:'Güýz geldi.'},
   {t:q('Baş we aýyklaýjy agzalary bolan sözleme ýaýraň ýönekeý sözlem diýilýär.','Если есть и второстепенные члены — распространённое.','With secondary parts too, it is expanded.'),big:'Altyn güýz geldi.'}],
  H(q('Eýe bilen habardan başga söz barmy?','Есть ли слова кроме подлежащего и сказуемого?','Are there words besides subject and predicate?'),q('Aýyklaýjy agza bar bolsa, sözlem ýaýraň.','Есть второстепенный член — предложение распространённое.','A secondary part makes it expanded.')),
  kind(YY,[['Güýz geldi.',0],['Guşlar uçýar.',0],['Men okaýaryn.',0],['Gün dogdy.',0],['Altyn güýz geldi.',1],['Guşlar asmanda uçýar.',1],['Men gyzykly kitap okaýaryn.',1],['Irden Gün dogdy.',1]],w=>q(`«${w}» nähili sözlem?`,`Какое это предложение: «${w}»`,`What kind of sentence is «${w}»`))),
 sk('5t2',q('Tekst bilen işlemek','Работа с текстом','Working with a text'),readShow('Teksti okap, manysyna we sözlerine üns ber.','Читая, обращай внимание на смысл и слова.','As you read, notice the meaning and the words.'),AGAIN,
  [['Okuwçylar agajy haçan ekdiler?','ýazda','gyşda','güýzde'],['Agaçlar nirede ekildi?','mekdebiň howlusynda','seýilgähde','dag eteginde'],['Okuwçylar her gün näme etdiler?','suw guýdular','agaç kesdiler','surat çekdiler'],
   ['«Ekdiler» haýsy söz topary?','işlik','at','sypat'],['«Howlusynda» sözi haýsy düşümde?','wagt-orun','eýelik','ýöneliş'],['«Agaçlar» haýsy sanda?','köplük','birlik']]
   .map(([x,...o])=>rd(tx5,X(x),o)))]);
}
