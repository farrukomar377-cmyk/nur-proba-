const $app=document.getElementById('app');
const U={
 quiz:S('Özüňi barla','Проверь себя','Quiz'),quizUp:S('Ýokardaky temalary gaýtala we derejäňi galdyr','Повтори темы выше и подними уровень','Practise the topics above and level up'),
 script:S('Tekst','Текст','Transcript'),speed:S('Tizlik','Скорость','Speed'),
 l:S('Logika','Логика','Logic'),challenge:S('Umumy synag','Итоговое испытание','Course challenge'),skills:S('tema','тем','skills'),courses:S('Dersler','Курсы','Courses'),
 own:S('Goşmaça ders: mekdep maksatnamasyndan daşary','Дополнительный курс вне школьной программы','Extra course, outside the school programme'),
 draft:S('1-nji synpyň matematika temalary deslapky','Темы математики 1 класса предварительные','Grade 1 maths topics are provisional'),
 pickLang:S('Dili saýlaň','Выберите язык','Choose a language'),who:S('Adyň näme?','Как тебя зовут?','What is your name?'),grade:S('Haýsy synpda okaýarsyň?','В каком ты классе?','Which grade are you in?'),
 start:S('Başla','Начать','Start'),newp:S('Täze okuwçy','Новый ученик','New pupil'),change:S('Okuwçyny çalyş','Сменить ученика','Switch pupil'),back:S('Yza','Назад','Back'),
 m:S('Matematika','Математика','Maths'),t:S('Türkmen dili','Туркменский язык','Turkmen language'),e:S('Iňlis dili','Английский язык','English'),
 lock:S('Ilki öňki sapagy geç','Сначала пройди предыдущий урок','Finish the previous lesson first'),look:S('Gör we diňle','Смотри и слушай','Watch and listen'),
 together:S('Bile edeliň','Сделаем вместе','Let’s do it together'),alone:S('Indi özüň et','Теперь сам','Your turn'),recap:S('Gaýtalaýarys','Повторим','Review'),
 next:S('Indiki','Дальше','Next'),check:S('Barla','Проверить','Check'),right:S('Dogry!','Верно!','Correct!'),again:S('Ýene bir gezek synanyş.','Попробуй ещё раз.','Try again.'),
 hint:S('Kömek','Подсказка','Hint'),answer:S('Dogry jogap','Правильный ответ','Correct answer'),later:S('Meňzeş ýumuşy soňra ýene ederis.','Похожее задание будет ещё раз.','You will get a similar one later.'),
 passed:S('Sapak geçildi!','Урок пройден!','Lesson complete!'),almost:S('Az galdy. Ýene bir gezek synanyş.','Чуть-чуть не хватило. Попробуй ещё раз.','Not quite yet. Try again.'),
 praise:S('Berekella! Gowy tagalla etdiň.','Молодец! Ты хорошо постарался.','Well done! You worked hard.'),score:S('Dogry jogaplar','Верных ответов','Correct answers'),
 home:S('Sapaklara dolan','К урокам','Home'),review:S('Gaýtalamak wagty','Пора повторить','Time to review'),parents:S('Ene-atalar üçin','Для родителей','For parents'),
 listen:S('Diňle','Слушать','Listen'),newpin:S('4 sanly kod oýlap tapyň','Придумайте код из 4 цифр','Make up a 4-digit code'),pin:S('Kody ýazyň','Введите код','Enter the code'),
 badpin:S('Kod nädogry','Неверный код','Wrong code'),open:S('Aç','Открыть','Open'),report:S('Netijeler','Успехи','Progress'),voice:S('Ses ýazgylary','Озвучка','Recordings'),
 texts:S('Tekstleri barlamak','Тексты на проверку','Texts to check'),time:S('Sapakda geçen wagt, minut','Минут на уроках','Minutes spent learning'),done:S('Geçilen sapaklar','Пройдено уроков','Lessons done'),
 hard:S('Kynçylyk çekýän temalary','Где трудности','Where it is hard'),nohard:S('Häzirlikçe kynçylyk ýok.','Пока трудностей не видно.','No difficulties yet.'),
 copy:S('Göçür','Скопировать','Copy'),copied:S('Göçürildi','Скопировано','Copied'),upload:S('Ses faýlyny saýla','Выбрать запись','Choose a recording'),play:S('Diňle','Прослушать','Play'),
 reset:S('Netijeleri poz','Стереть прогресс','Erase progress'),sure:S('Ýene bir gezek basyň: netijeler pozular','Нажмите ещё раз: прогресс будет стёрт','Tap again: progress will be erased'),
 noname:S('Adyňy ýaz','Напиши своё имя','Type your name'),
 lv0:S('Başlanmadyk','Не начато','Not started'),lv1:S('Synanyşyldy','Пробовал','Attempted'),lv2:S('Tanyş','Знаком','Familiar'),lv3:S('Gowy','Уверенно','Proficient'),lv4:S('Ezber','Освоено','Mastered'),
 mastery:S('Özleşdiriş','Освоение','Mastery'),test:S('Barlag işi','Проверочная работа','Unit test'),points:S('Utuk','Очки','Points'),streak:S('Yzygiderli gün','Дней подряд','Day streak'),
 goal:S('Şu günki maksat','Цель на сегодня','Today’s goal'),awards:S('Sylaglar','Награды','Awards'),up:S('Dereje ýokarlandy','Уровень вырос','Level up'),
 a1:S('Ilkinji sapak','Первый урок','First lesson'),a2:S('3 gün yzygider','3 дня подряд','3 days in a row'),a3:S('7 gün yzygider','7 дней подряд','7 days in a row'),a4:S('Ilkinji ezber tema','Первая освоенная тема','First mastered skill'),a5:S('500 utuk','500 очков','500 points'),a6:S('Bir ders doly özleşdirildi','Предмет освоен полностью','A whole course mastered'),nosave:S('Bu ýerde netijeler ýatda saklanmaýar.','Здесь прогресс не сохраняется.','Progress is not saved here.'),
 today:S('Şu gün','Сегодня','Today'),plan:S('Şu günki meýilnama','План на сегодня','Today’s plan'),cont:S('Dowam et','Продолжить','Continue'),
 teacherW:S('Mugallym','Учительница','Teacher'),teacherM:S('Mugallym','Учитель','Teacher'),
allL:S('Ähli sapaklar','Все уроки','All lessons'),planDone:S('Şu günki meýilnama ýerine ýetirildi!','План на сегодня выполнен!','Today’s plan is done!'),
 more:S('Ýene bir sapak','Ещё один урок','One more lesson'),nextStep:S('Meýilnama boýunça dowam et','Дальше по плану','Continue the plan'),
 base:S('Esasy bilimleri gaýtalaýarys','Повторим основу','Review the basics'),baseAsk:S('Bu temadan öň esasy bilimleri gaýtalalyň.','Перед этой темой повторим основу.','Before this topic, let’s review the basics.'),
 baseGo:S('Gaýtala','Повторить','Review'),skip:S('Göni temany aç','Сразу к теме','Go straight to the topic'),toTopic:S('Indi tema geçeliň','Теперь к теме','Now the topic'),
 baseDone:S('Esasy bilimler gaýtalandy!','Основа повторена!','Basics reviewed!'),similar:S('Meňzeş mysaly gör','Разобрать похожий пример','See a similar example'),
 how:S('Nähili çözülýär','Как это решить','How to solve it'),example:S('Meňzeş mysal','Похожий пример','A similar example'),
 step:S('Ädimi görkez','Показать шаг','Show a step'),stepNext:S('Indiki ädim','Следующий шаг','Next step'),steps:S('Ädimme-ädim çözülişi','Решение по шагам','Step by step'),
 nocount:S('Bu ýumuş hasaba alynmaz.','Это задание не засчитается.','This question won’t count.'),explain:S('Düşündiriş','Объяснение','Explanation'),
 board:S('Tagtada görkez','Показать на доске','Watch on the board'),boardT:S('Tagta','Доска','Board'),pause:S('Saklat','Пауза','Pause'),replay:S('Täzeden','Сначала','Replay'),
 scratch:S('Garalama','Черновик','Scratchpad'),wipe:S('Arassala','Стереть','Clear'),pass:S('Geç','Пропустить','Skip'),
 quizAsk:S('Barlaga taýýarmy?','Готов к проверке?','Ready for a quiz?'),qCount:S('Ýumuşlar','Заданий','Questions'),qTime:S('Wagt, minut','Время, минут','Time, minutes'),
 oneTry:S('Her ýumuşa bir synanyşyk.','На каждое задание одна попытка.','One try per question.'),
 week:S('Yzygiderli hepdeler','Недель подряд','Week streak'),weekAsk:S('Bu hepde bir temany «Gowy» derejesine ýetir.','Доведи на этой неделе одну тему до уровня «Уверенно».','Get one skill to Proficient this week.'),
 weekOk:S('Bu hepde hasaba alyndy.','Эта неделя засчитана.','This week counts.'),boardRec:S('Tagtanyň sesi','Озвучка доски','Board narration'),
 leaveAsk:S('Sapakdan çykmalymy?','Выйти из урока?','Leave the lesson?'),leaveKeep:S('Soň şu ýerden dowam edip bolar.','Потом можно продолжить с этого места.','You can continue from here later.'),
 stay:S('Sapakda gal','Остаться в уроке','Stay in the lesson'),quit:S('Çyk','Выйти','Leave'),unfinished:S('Ýarym galan sapak','Незаконченный урок','Unfinished lesson'),
 pupils:S('Okuwçylar','Ученики','Pupils'),saveName:S('Ady ýatda sakla','Сохранить имя','Save the name'),del:S('Okuwçyny poz','Удалить ученика','Delete pupil'),
 delSure:S('Ýene bir gezek basyň: okuwçy we netijeleri pozular','Нажмите ещё раз: ученик и его прогресс будут удалены','Tap again: the pupil and their progress will be deleted'),
 backup:S('Ätiýaçlyk nusga','Резервная копия','Backup'),backupNote:S('Nusgada okuwçylar we netijeler bar. Ses ýazgylary girmeýär.','В копии ученики и их прогресс. Записи голоса в неё не входят.','The backup holds pupils and progress. Voice recordings are not included.'),
 bsend:S('Nusgany sakla ýa-da ugrat','Сохранить или отправить копию','Save or send a backup'),bcopy:S('Nusgany tekst edip göçür','Скопировать копию текстом','Copy the backup as text'),
 restore:S('Nusgadan dikelt','Восстановить из копии','Restore from a backup'),pick:S('Nusga faýlyny saýla','Выбрать файл копии','Choose a backup file'),
 paste:S('Ýa-da nusganyň tekstini şu ýere goý','Или вставьте сюда текст копии','Or paste the backup text here'),readIt:S('Nusgany oka','Прочитать копию','Read the backup'),
 notBackup:S('Bu Nur Mugallymyň nusgasy däl.','Это не копия «Нур Мугаллым».','This is not a Nur Mugallym backup.'),found:S('Nusgada tapylan okuwçylar','Ученики в копии','Pupils in the backup'),
 willReplace:S('Şol okuwçylaryň häzirki netijeleri nusgadaky bilen çalşylar.','Прогресс тех же учеников будет заменён данными из копии.','Progress of the same pupils will be replaced by the backup.'),doRestore:S('Dikelt','Восстановить','Restore'),
 forgot:S('Kody ýatdan çykardyňyzmy?','Забыли код?','Forgot the code?'),recTitle:S('Dikeldiş kody','Код восстановления','Recovery code'),
 recNote:S('Ony ýazyp alyň we çagadan aýratyn saklaň. Kody ýatdan çykarsaňyz gerek bolar.','Запишите его и храните отдельно от ребёнка. Он понадобится, если забудете код.','Write it down and keep it away from the child. You will need it if you forget the code.'),
 recDone:S('Ýazyp aldym','Записал','I wrote it down'),recAsk:S('6 sanly dikeldiş koduny ýazyň','Введите 6 цифр кода восстановления','Enter the 6-digit recovery code'),recBad:S('Dikeldiş kody nädogry','Неверный код восстановления','Wrong recovery code'),
 noRec:S('Dikeldiş kody ýokmy?','Нет кода восстановления?','No recovery code?'),
 noRecNote:S('Täze kody 3 günden soň goýup bolar. Oňa çenli köne kod ýazylsa, haýyş ýatyrylar.','Новый код можно будет задать через 3 дня. Если до этого ввести старый код, запрос отменится.','You can set a new code in 3 days. Entering the old code before then cancels the request.'),
 askReset:S('3 günden soň täzelemegi sora','Запросить сброс через 3 дня','Request a reset in 3 days'),resetOn:S('Kody täzelemek soraldy. Açyljak güni:','Запрошен сброс кода. Будет доступен:','Code reset requested. Available on:'),
 waitMin:S('Synanyşyk köp boldy. 1 minut garaşyň.','Слишком много попыток. Подождите минуту.','Too many tries. Wait a minute.'),
 hi:S('Salam','Привет','Hi'),subjects:S('Dersler','Предметы','Subjects'),navAw:S('Sylaglar','Награды','Awards'),navPar:S('Ene-atalar','Родители','Parents'),sections:S('Bölümler','Разделы','Sections'),
 here:S('Sen şu ýerde','Ты здесь','You are here'),close:S('Az galdy!','Почти!','Almost!'),
 advice:S('Maslahat: gaýtalamak üçin her gün 10 minut ýeterlik.','Совет: для повторения достаточно 10 минут в день.','Tip: 10 minutes of review a day is enough.')};
let lang='ru',st={lang:'ru',profiles:[],cur:null,pin:null},saveOK=true;
try{st=Object.assign(st,JSON.parse(localStorage.getItem('nmproba')||'{}'));}catch(e){saveOK=false}
if(st.lang){lang=st.lang;document.documentElement.lang=lang}
/* в телефонном приложении копия данных лежит и в хранилище телефона: память веб-страницы система может очистить */
const prefs=()=>window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins?.Preferences:null;
let prefsReady=false;
const save=()=>{st.at=Date.now();const v=JSON.stringify(st);try{localStorage.setItem('nmproba',v)}catch(e){saveOK=false}
 if(prefsReady)prefs()?.set({key:'nmproba',value:v}).catch(()=>{})};
const t=x=>typeof x==='string'?x:(x[lang]??x.ru), u=k=>t(U[k]);
const SUBJ=['l'];
/* значки предметов и разделов: свои векторные, без эмодзи */
const PATHS={m:'M5 3v7M1.5 6.5h7M14 6.5h8M3 15l5 5M8 15l-5 5M14 16h8M14 20h8',l:'M3 7h5c-1.500-5 6-5 4.500 0H18v5c5-1.500 5 6 0 4.500V21H3z',t:'M12 6C9 3.500 5 3.500 2.500 4.500v15c2.500-1 6.500-1 9.500 1.500 3-2.500 7-2.500 9.500-1.500v-15C19 3.500 15 3.500 12 6zM12 6v15',
 today:'M3 11l9-8 9 8v10H3z',subj:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',aw:'M12 3l2.700 5.600 6.100.900-4.400 4.300 1 6.100-5.400-2.900-5.400 2.900 1-6.100-4.400-4.300 6.100-.900z',par:'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21c1-5 15-5 16 0',lock:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3'};
function icon(k){const s=document.createElement('span');s.className='ico';s.setAttribute('aria-hidden','true');
 s.innerHTML=k==='e'?'<svg viewBox="0 0 24 24"><text x="12" y="18" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">Ab</text></svg>'
  :`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${PATHS[k]}"/></svg>`;return s}
/* главная кнопка и нижнее меню прижаты к низу экрана */
const dock=(...kids)=>el('div',{class:'dock'},...kids);
const nav=active=>el('nav',{class:'nav','aria-label':u('sections')},[['today','today',daily,{}],['subj','subjects',map,{'data-all':'1'}],['aw','navAw',awards,{'data-nav-aw':'1'}],['par','navPar',parentGate,{'data-nav-par':'1'}]]
 .map(([k,label,go,attrs])=>btn([icon(k),el('span',{},u(label))],go,k===active?'on':'',{...attrs,...(k===active?{'aria-current':'page'}:{})})));
const me=()=>st.profiles.find(p=>p.id===st.cur);
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);
function el(tag,attrs={},...kids){const n=document.createElement(tag);for(const[k,v]of Object.entries(attrs)){if(k.startsWith('on'))n[k]=v;else if(k==='class')n.className=v;else if(v!==false&&v!=null)n.setAttribute(k,v===true?'':v)}
 for(const c of kids.flat(Infinity))if(c!=null&&c!==false)n.append(typeof c==='string'?ART.show(c):c);return n}
const btn=(label,fn,cls='',attrs={})=>el('button',{type:'button',class:cls,onclick:fn,...attrs},label);
/* кнопка «назад» на Android: с любого экрана на карту, с карты — выход */
const appPlugin=window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins?.App:null;
appPlugin?.addListener('backButton',()=>{if(overlays.length)overlays.at(-1)();else if(inLesson())askLeave();else if(!st.cur||document.querySelector('[data-today]'))appPlugin.exitApp();else daily()});
function screen(...kids){stopSound?.();stopSound=null;clearTimeout(voiceTimer);quiet();$app.replaceChildren(el('div',{class:'band'}),...kids.flat().filter(Boolean));window.scrollTo(0,0)}
const logo=()=>el('img',{class:'logo',src:'logo.png',alt:'Нур Мугаллым',width:'64',height:'64'});
/* два учителя. В уроках два урока подряд ведёт один, следующие два — другой; предметы начинают по очереди.
   Вне уроков учитель меняется по дням. */
function tutor(l){if(!l)return today()%2?'m':'w';
 const ids=(UNITS[l.g+l.s]||[]).flatMap(x=>x.ids),n=Math.max(0,ids.indexOf(l.id));
 return['w','m'][(SUBJ.indexOf(l.s)+Math.floor(n/2))%2]}
/* mood: happy радуется, explain объясняет, cheer подбадривает, think думает */
function teacher(l,mood='happy',cls='',who=tutor(l)){return el('img',{class:('teacher '+cls).trim(),src:`teachers/${who}-${mood}.webp`,alt:u(who==='w'?'teacherW':'teacherM'),'data-teacher':who,'data-mood':mood,width:'96',height:'96'})}
/* учитель перед туркменским пейзажем: для конца урока */
const stage=(l,mood)=>el('div',{class:'stage'},picture(ART.scene),teacher(l,mood,'big'));

/* ---- голос: записи диктора в памяти телефона, для ru/en — голос телефона ---- */
const voices={};let db=null;
try{const r=indexedDB.open('nm-voice',1);r.onupgradeneeded=()=>r.result.createObjectStore('v');r.onsuccess=()=>{db=r.result;const c=db.transaction('v').objectStore('v').openCursor();c.onsuccess=()=>{const x=c.result;if(x){voiceBlobs[x.key]=x.value;voices[x.key]=URL.createObjectURL(x.value);x.continue()}}}}catch(e){}
const synth=window.speechSynthesis;
/* в телефонном приложении ru/en читает системный голос через плагин */
const native=()=>window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins?.TextToSpeech:null;
const clip=text=>voices[text]||AUDIO[text];
const canSay=(text,l)=>!!clip(text)||(l!=='tk'&&!!(native()||synth));
let playing=null;
function quiet(){playing?.pause();playing=null;hush()}
function say(text,l){try{playing?.pause();if(clip(text)){playing=new Audio(clip(text));playing.play().catch(()=>{});return}if(l==='tk')return;const n=native();if(n){n.speak({text,lang:l==='en'?'en-US':'ru-RU',rate:.85}).catch(()=>{});return}if(!synth)return;synth.cancel();const m=new SpeechSynthesisUtterance(text);m.lang=l==='en'?'en-US':'ru-RU';m.rate=.85;synth.speak(m)}catch(e){}}
const sayBtn=(text,l)=>canSay(text,l)?btn('🔊 '+u('listen'),()=>say(text,l),'small'):null;

/* ---- первые экраны ---- */
function langScreen(){screen(el('div',{class:'row'},logo(),el('h1',{},'Нур Мугаллым')),el('div',{class:'duo'},teacher(null,'happy','mid','w'),teacher(null,'happy','mid','m')),el('h2',{},'Dili saýlaň · Выберите язык · Choose a language'),
 btn('Türkmen dili',()=>setLang('tk'),'primary'),btn('Русский',()=>setLang('ru'),'primary'),btn('English',()=>setLang('en'),'primary'))}
function setLang(l){lang=st.lang=l;save();document.documentElement.lang=l;st.profiles.length?(st.cur&&me()?daily():whoScreen()):st.intro?newProfile():welcome()}
function whoScreen(){screen(el('div',{class:'row'},logo(),el('h1',{},'Нур Мугаллым')),
 st.profiles.map(p=>btn([ava(p),`${p.name} · ${gradeName(p.grade)}`],()=>{st.cur=p.id;save();daily()},'primary')),
 btn(u('newp'),newProfile),null)}
function newProfile(){let g=1,face=AVATARS[0];const name=el('input',{id:'name',maxlength:20,autocomplete:'off',enterkeyhint:'done','aria-label':u('who'),onkeydown:e=>{if(e.key==='Enter')name.blur()}}),err=el('p',{class:'err'});
 const gs=el('div',{class:'grid g5'},[1,2,3,4,5].map(n=>btn(String(n),ev=>{g=n;[...gs.children].forEach(b=>b.classList.remove('sel'));ev.currentTarget.classList.add('sel')},n===1?'sel':'')));
 screen(el('div',{class:'row'},logo(),el('h1',{},u('who'))),name,avatarPick(face,a=>face=a),err,
 dock(btn(u('start'),()=>{const v=name.value.trim();if(!v){err.textContent=u('noname');return}const p={id:'p'+Date.now(),name:v,grade:g,avatar:face,done:{},secs:0};st.profiles.push(p);st.cur=p.id;save();daily()},'primary huge')),
 st.profiles.length?btn(u('back'),whoScreen,'small'):[btn(u('restore'),()=>restoreScreen(newProfile),'small',{'data-restore':'1'}),null])}

/* ---- карта уроков и освоение (как в mastery-системе) ---- */
const rec=id=>me().done[id];
/* уровни: 0 не начато, 1 пробовал (<70%), 2 знаком (70–99%), 3 уверенно (100%), 4 освоено (подтверждено проверкой) */
const lvl=(id,p=me())=>{const r=p.done[id];return r?(r.level??(r.passed?(r.last===5?3:2):1)):0};
const PTS=[0,0,50,80,100];
const points=()=>LESSONS.reduce((n,l)=>n+PTS[lvl(l.id)],0);
const mine=s=>LESSONS.filter(l=>l.g===me().grade&&(!s||l.s===s));
const mastery=a=>a.length?Math.round(a.filter(l=>lvl(l.id)>=3).length/a.length*100):0;
const streak=()=>{const d=me().days||{};let n=0,x=today();if(!d[x])x--;while(d[x]){n++;x--}return n};
const todayCount=()=>(me().days||{})[today()]||0;
/* неделя с понедельника; зачтена, если хотя бы одна тема поднялась до «Уверенно» */
const week=()=>Math.floor((today()+3)/7);
const weekStreak=()=>{const w=me().weeks||{};let n=0,x=week();if(!w[x])x--;while(w[x]){n++;x--}return n};
function mark(){const p=me();p.days=p.days||{};p.days[today()]=(p.days[today()]||0)+1}
function setLevel(id,level){const p=me();const r=p.done[id]=p.done[id]||{tries:0,errors:0};r.level=level;r.passed=r.passed||level>=2;r.next=today()+[1,1,1,3,7][level]}
const unlocked=l=>!l.prev||!!rec(l.id)||!!rec(l.prev)?.passed||lvl(l.prev)>=2;
const due=()=>mine().filter(l=>lvl(l.id)>=2&&rec(l.id).next<=today());
const pill=n=>el('span',{class:'pill l'+n},u('lv'+n));
const gradeName=g=>lang==='tk'?`${g}-nji synp`:lang==='en'?`Grade ${g}`:`${g} класс`;
const byId=id=>LESSONS.find(l=>l.id===id);
const units=s=>(UNITS[me().grade+s]||[]).map(x=>({title:x.title,skills:x.ids.map(byId)}));
const bar=n=>el('div',{class:'bar'},el('i',{style:`width:${n}%`}));
const meter=v=>el('span',{class:'meter l'+v,'aria-hidden':'true'},[1,2,3,4].map(n=>el('i',{class:n<=v?'on':''})));
const squares=a=>el('div',{class:'squares'},a.map(l=>el('span',{class:'sq l'+lvl(l.id),title:t(l.title)})));
function map(){fromDaily=false;const p=me(),d=due();run=null;
 screen(el('div',{class:'row between','data-home':'1'},el('div',{},el('h1',{},u('subjects')),el('p',{class:'mute'},`${p.name} · ${gradeName(p.grade)}`)),teacher(null,'explain')),
 
 !saveOK&&el('p',{class:'mute'},u('nosave')),
 SUBJ.map(s=>{const a=mine(s);return btn([el('span',{class:'badge sub-'+s},icon(s)),el('span',{class:'grow'},el('b',{},u(s)),el('span',{class:'mute'},`${a.length} ${lang==='ru'?pl(a.length,'тема','темы','тем'):lang==='en'&&a.length===1?'skill':u('skills')} · ${mastery(a)}%`),bar(mastery(a)))],()=>course(s),'course',{'data-course':s})}),
 
 el('div',{class:'grid g2'},btn(u('change'),whoScreen,'small'),null),
 dock(d.length?btn('🔁 '+u('review'),()=>startReview(d),'primary huge',{'data-review':'1'}):null,nav('subj')))}
/* курс — дорожка шагов: что пройдено, где я сейчас, что дальше */
const current=a=>a.find(l=>unlocked(l)&&lvl(l.id)<2)||a.find(l=>unlocked(l)&&lvl(l.id)<4);
function course(s){const a=mine(s),cur=current(a);run=null;fromDaily=false;let n=0;
 const node=l=>{const open=unlocked(l),v=lvl(l.id),here=l===cur;n++;
  const main=el('button',{type:'button',class:'lesson'+(v>=2?' passed':'')+(here?' here':''),'data-id':l.id,disabled:!open,'aria-label':open?false:`${t(l.title)}. ${u('lock')}`,'aria-current':here?'step':false,onclick:()=>startLesson(l)},
   el('span',{class:'node','aria-hidden':'true'},!open?icon('lock'):v===4?'★':v>=2?'✓':String(n)),
   el('span',{class:'grow'},here?el('span',{class:'flag'},u('here')):null,el('span',{},t(l.title)),open?el('span',{class:'lv'},meter(v),v?pill(v):null):null));
  return el('div',{class:'skill'},main,open?btn('▶',()=>explainScreen(l),'small watch',{'aria-label':`${u('explain')}: ${t(l.title)}`,'data-watch':l.id}):null)};
 const path=(un,i)=>{const list=un.skills.map(node);if(un.skills.length>=4){const half=Math.ceil(un.skills.length/2);
   list.splice(half,0,el('div',{class:'quizbox'},el('b',{},u('quiz')),el('span',{class:'mute'},u('quizUp')),btn(u('start'),()=>startQuiz(s,un.skills.slice(0,half)),'small',{'data-midquiz':`${s}${i}`})))}
  return list};
 screen(head(gradeName(me().grade)),el('div',{class:'row'},el('span',{class:'badge sub-'+s},icon(s)),el('h1',{},u(s))),el('p',{class:'mute'},`${u('mastery')} ${mastery(a)}%${s==='l'?' · '+u('own'):''}`),bar(mastery(a)),
 units(s).map((un,i)=>el('section',{class:'card'},el('div',{class:'row between'},el('h2',{},`${i+1}. ${t(un.title)}`),el('span',{class:'pill'},`✓ ${un.skills.filter(l=>lvl(l.id)>=2).length}/${un.skills.length}`)),
  el('div',{class:'path'},path(un,i)),
  btn(u('test'),()=>startTest(s,un),'small',{'data-test':`${s}${i}`}))),
 btn('🏆 '+u('challenge'),()=>startChallenge(s),'',{'data-challenge':s}),
 dock(cur?btn(`${u(lvl(cur.id)?'cont':'start')}: ${t(cur.title)}`,()=>startLesson(cur),'primary huge',{'data-continue':cur.id}):null,nav('subj')));
 if(cur)document.querySelector('.lesson.here')?.scrollIntoView?.({block:'nearest'})}
function awards(){run=null;fromDaily=false;const p=me(),n=Object.values(p.done).filter(r=>r.passed).length,best=Math.max(streak(),p.best||0),goal=Math.min(todayCount(),2);
 const list=[['a1',n>0],['a2',best>=3],['a3',best>=7],['a4',Object.keys(p.done).some(id=>lvl(id)===4)],['a5',points()>=500],['a6',SUBJ.some(s=>{const a=mine(s);return a.length&&a.every(l=>lvl(l.id)===4)})]];
 screen(el('div',{class:'row between'},el('h1',{},u('awards')),teacher(null,'cheer')),
  el('div',{class:'grid g3'},[[points(),'points'],[streak(),'streak'],[goal+'/2','goal']].map(([v,k])=>el('div',{class:'stat'},el('b',{},String(v)),el('span',{},u(k))))),
  el('p',{class:'week','data-week':String(weekStreak())},`🔥 ${u('week')}: ${weekStreak()}. ${(p.weeks||{})[week()]?u('weekOk'):u('weekAsk')}`),
  list.map(([k,ok])=>el('div',{class:'card'+(ok?'':' off')},el('div',{class:'row between'},el('b',{},u(k)),el('span',{'aria-hidden':'true'},ok?'🏅':'🔒')))),
  allDone()?btn('🎓 Мой диплом',diploma,'',{'data-diploma':'1'}):null,
  dock(btn(u('home'),map,'primary huge'),nav('aw')))}

/* ---- «Сегодня»: план из двух шагов ---- */
let fromDaily=false;
function nextSkill(skip=[],used=[]){const p=me(),open=mine().filter(l=>unlocked(l)&&!skip.includes(l.id)),a=open.filter(l=>!used.includes(l.s)),last=s=>(p.last||{})[s]||0;
 const order=['m','t','l','e'].sort((x,y)=>last(x)-last(y)),bySubj=f=>order.map(s=>a.find(l=>l.s===s&&f(l))).find(Boolean);
 return bySubj(l=>lvl(l.id)===1)||bySubj(l=>lvl(l.id)===0)||bySubj(l=>lvl(l.id)<4)||sh(a.length?a:open)[0]||mine()[0]}
function mission(){const p=me();if(p.mission&&p.mission.day===today()&&p.mission.grade===p.grade)return p.mission;
 const steps=[];if(due().length)steps.push({type:'review'});
 while(steps.length<2){const l=nextSkill(steps.map(x=>x.id),steps.map(x=>x.id&&byId(x.id).s));steps.push({type:'lesson',id:l.id})}
 p.mission={day:today(),grade:p.grade,steps};save();return p.mission}
function doStep(x){fromDaily=true;if(x.type==='review'){const d=due();if(!d.length){x.done=true;save();return daily()}startReview(d)}else startLesson(byId(x.id))}
function daily(){const p=me(),m=mission(),nx=m.steps.find(x=>!x.done),k=m.steps.filter(x=>x.done).length;run=null;fromDaily=false;
 const title=x=>x.id?t(byId(x.id).title):u('review'),kept=resumeBtn(),same=kept&&nx&&kept.dataset.resume===(nx.id||'review');
 let main;
 if(!nx)main=btn(u('more'),()=>startLesson(nextSkill()),'primary huge',{'data-more':'1'});
 else{main=btn(`${u(k||same?'cont':'start')}: ${title(nx)}`,()=>doStep(nx),'primary huge',{'data-go':'1'});if(same)main.setAttribute('data-resume',nx.id||'review')}
 screen(el('div',{class:'row','data-today':'1'},teacher(),el('div',{style:'flex:1;min-width:0'},el('h1',{},ava(p),`${u('hi')}, ${p.name}`),el('p',{class:'mute'},`${gradeName(p.grade)} · ${u('points')}: ${points()} · ${u('streak')}: ${streak()}`))),
  !saveOK&&el('p',{class:'mute'},u('nosave')),
  el('div',{class:'card plan'},el('div',{class:'row between'},el('b',{},u('plan')),el('b',{},`${k} / ${m.steps.length}`)),
   el('div',{class:'segs'},m.steps.map((x,i)=>el('span',{class:'step'+(x.done?' done':x===nx?' now':''),'data-step':x.type,role:'img','aria-label':`${i+1}. ${title(x)}${x.done?' ✓':''}`},x.done?'✓':String(i+1)))),
   !nx&&el('p',{class:'msg ok'},u('planDone'))),
  same?null:kept,
  el('div',{class:'tiles'},SUBJ.map(s=>btn([icon(s),el('b',{},u(s)),el('span',{},mastery(mine(s))+'%')],()=>course(s),'tile sub-'+s,{'data-course':s}))),
  dock(main,nav('today')))}
/* зачесть пройденный урок или повторение в план */
function count(type,id){const m=me().mission;if(!m||m.day!==today()||m.grade!==me().grade)return;
 const x=m.steps.find(x=>!x.done&&x.type===type&&(type==='review'||x.id===id))||(type==='lesson'&&m.steps.find(x=>!x.done&&x.type===type));if(x)x.done=true}
const pending=()=>{const m=me().mission;return !!m&&m.day===today()&&m.grade===me().grade&&m.steps.some(x=>!x.done)};

/* ---- повторение основы перед трудной темой ---- */
const PRE={'1-add20':'1-add10','2-carry':'2-easy','2-mulsense':'1-add20','3-add':'2-carry','3-sub':'2-borrow','3-table':'2-mulsense','3-perim':'3-add','3-mul2':'3-table','3-div2':'3-table','3-rem':'3-table','3-eq':'3-sub','3-unit':'3-table',
 '4-div1':'3-div2','4-rem':'3-rem','4-zeros':'3-10','4-mul2d':'3-mul2','4-mul3d':'4-mul2d','4-div2d':'4-div1','4-div3d':'4-div2d','4-area':'3-table','4-areaunits':'4-area','4-expr':'3-table','4-eq':'3-eq','4-speed':'3-table','4-meet':'4-speed',
 '5-divisors':'3-table','5-gcd':'5-divisors','5-reduce':'5-divisors','5-diff':'5-gcd','5-mul':'3-table','5-part':'4-div1','5-div':'5-mul','5-prop':'4-eq'};
const prereq=l=>byId(PRE[l.id]||l.prev);
/* тема трудная: пробовали и не прошли — её саму или её основу */
const needPrep=l=>{const pre=prereq(l);return !!pre&&(lvl(l.id)===1||lvl(pre.id)===1)&&(me().prep||{})[l.id]!==today()};
function prepScreen(l){const pre=prereq(l);run={s:l.s};
 screen(head(u('base')),el('h1',{},t(l.title)),el('div',{class:'card','data-prep':pre.id},el('div',{class:'row'},teacher(l,'explain'),el('p',{style:'flex:1;min-width:180px'},u('baseAsk'))),el('h2',{},t(pre.title))),
  btn(u('skip'),()=>startLesson(l,true),'',{'data-skip':'1'}),dock(btn(u('baseGo'),()=>startPrep(l),'primary huge',{'data-prepgo':'1'})))}
function startPrep(l){if(restore('prep:'+l.id))return;const pre=prereq(l);const queue=pre.build().slice(1,4).map((task,k)=>({task,k,scored:true,l:pre}));
 run={key:'prep:'+l.id,prep:l,s:l.s,queue,score:0,total:queue.length,pos:0,t0:Date.now(),errors:0};step()}

/* ---- разбор примера после ошибки ---- */
const taskKey=k=>JSON.stringify([t(k.q),k.pic,k.text&&t(k.text),k.word,k.svg,k.p,k.o&&k.o.map(t).sort(),k.a]);
const answerOf=k=>k.type==='input'?k.a:k.type==='match'?k.p.map(p=>p.join(' — ')).join('\n'):t(k.o[0]);
/* похожее задание, но не то же самое: чтобы не выдать ответ на текущее */
function similar(l,cur){const shape=k=>k.type+t(k.q).replace(/[\d«].*/,'')+(k.pic||'').replace(/[^+−·:?]/g,'');
 const pool=l.bank?sh(l.bank):Array.from({length:60},()=>l.make(R(0,5)));
 const other=pool.filter(k=>taskKey(k)!==taskKey(cur));
 return other.find(k=>shape(k)===shape(cur)&&answerOf(k)!==answerOf(cur))||other.find(k=>answerOf(k)!==answerOf(cur))||other[0]}
const solution=(l,k)=>{const w=solve(l,k);return w&&w.s.map(stepNode)};
function exampleCard(l,k,own){const steps=solution(l,k);
 const tips=!steps&&!own?[l.g>1&&!(l.bank||[]).some(x=>x.type==='listen')?el('p',{},t(l.show[0].t)):null,el('p',{class:'mute'},t((k.hints||l.hints)[1]))]:null;
 return el('div',{class:'card example','data-example':own?'own':taskKey(k)},el('h2',{},u(own?'how':'example')),
  own?null:el('div',{class:'grid'},k.text?el('p',{class:'text'},t(k.text)):null,el('p',{},el('b',{},t(k.q))),k.svg?picture(k.svg):null,k.pic?el('div',{class:'big long'},k.pic):null,
   k.word?el('div',{class:'big long'},k.word):null,k.word?sayBtn(k.word,k.lang):null),
  tips,steps,!steps?el('p',{class:'msg ok line'},`✅ ${answerOf(k)}`):null)}

/* ---- незаконченный урок: сохраняется после каждого шага и переживает закрытие приложения ---- */
let run=null;
const inLesson=()=>!!(run&&run.phase&&run.phase!=='intro'&&!run.over);
function keep(){const p=me(),r=run;if(!p||!inLesson()||(r.phase==='slide'&&!r.i))return;
 const{l,slides,queue,skills,prep,t0,key,...rest}=r;r.kept=rest.kept=true;
 const all=p.resumes=p.resumes||{};
 all[key]={at:Date.now(),spent:Date.now()-t0,l:l?.id,prep:prep?.id,skills:skills?.map(x=>x.id),queue:queue.map(q=>({...q,l:q.l.id})),rest};
 Object.keys(all).sort((a,b)=>all[b].at-all[a].at).slice(5).forEach(k=>delete all[k]);save()}
function restore(key){const p=me(),raw=p.resumes?.[key];if(!raw)return false;
 const drop=()=>{delete p.resumes[key];save();return false};
 try{const d=JSON.parse(JSON.stringify(raw));
  if(![d.l,d.prep,...(d.skills||[]),...d.queue.map(q=>q.l)].filter(Boolean).every(byId))return drop();
  run={...d.rest,from:undefined,key,l:d.l&&byId(d.l),prep:d.prep&&byId(d.prep),skills:d.skills?.map(byId),queue:d.queue.map(q=>({...q,l:byId(q.l)})),t0:Date.now()-d.spent};
  if(run.l)run.slides=run.l.show;
  if(run.phase==='slide')slide();
  else if(run.phase==='together')run.tstate?.locked?step():together();
  else{if(run.queue[run.pos]?.locked)run.pos++;step()}
  return true}catch(e){return drop()}}
function resumeBtn(){const last=Object.entries(me().resumes||{}).sort((a,b)=>b[1].at-a[1].at)[0];if(!last)return null;
 const[key,d]=last,l=byId(d.l||d.prep),name=l?t(l.title):d.rest.review?u('review'):`${u(d.rest.test)} · ${u(d.rest.s||d.queue[0].l[0])}`;
 return btn(`▶ ${u('unfinished')}: ${name}`,()=>{fromDaily=true;if(!restore(key))daily()},'',{'data-resume':key})}
function askLeave(){if(overlays.length)return;const kept=[...$app.childNodes],y=window.scrollY;
 const close=()=>{overlays.pop();$app.replaceChildren(...kept);window.scrollTo(0,y)};
 const saved=run.kept;overlays.push(close);
 screen(el('div',{class:'card',style:'align-items:center;text-align:center','data-leave':'1'},teacher(run?.l,'think','mid'),el('h1',{},u('leaveAsk')),saved?el('p',{},u('leaveKeep')):null),
  dock(btn(u('stay'),close,'primary huge',{'data-stay':'1'}),btn(u('quit'),()=>{overlays.pop();leave()},'',{'data-quit':'1'})))}

/* ---- урок ---- */
function startLesson(l,ready){if(restore(l.id)||(!ready&&restore('prep:'+l.id)))return;if(!ready&&needPrep(l))return prepScreen(l);
 const tasks=l.build();run={key:l.id,l,s:l.s,i:0,slides:l.show,together:tasks[0],queue:tasks.slice(1).map((task,k)=>({task,k,scored:true,l})),score:0,total:5,pos:0,t0:Date.now(),errors:0};slide()}
function mixed(skills,per,flags){const key=flags.review?'review':`${flags.test}:${flags.s}:${flags.test!=='challenge'?skills.map(l=>l.id).join(','):''}`;if(restore(key))return;
 const queue=skills.flatMap(l=>l.build().slice(1,1+per).map((task,k)=>({task,k,scored:true,l})));
 run={key,skills,queue:sh(queue),score:0,total:queue.length,pos:0,t0:Date.now(),errors:0,right:{},exam:true,...flags};run.test?quizIntro():step()}
function quizIntro(){run.phase='intro';const n=run.queue.length;
 screen(head(u(run.test)),el('div',{class:'card','data-intro':run.test,style:'align-items:center;text-align:center'},teacher(run.l,'cheer','mid'),el('h1',{},u('quizAsk')),
   el('p',{},`${u('qCount')}: ${n}`),el('p',{},`${u('qTime')}: ${Math.ceil(n/2)}–${n}`),el('p',{class:'mute'},u('oneTry'))),
  dock(btn(u('start'),()=>{run.t0=Date.now();step()},'primary huge',{'data-quizgo':'1'})))}
function startReview(d){mixed(sh(d).slice(0,3),2,{review:true})}
function startTest(s,un){mixed(un.skills,un.skills.length<3?3:2,{test:'test',s})}
function startQuiz(s,skills){mixed(skills,2,{test:'quiz',s})}
function startChallenge(s){mixed(sh(mine(s)).slice(0,10),1,{test:'challenge',s})}
const leave=()=>!me()?(st.profiles.length?whoScreen():newProfile()):run&&run.s&&run.from!=='daily'?course(run.s):daily();
/* доля пройденного в уроке; не уменьшается, когда добавляется повторное задание */
function progress(){const r=run,lesson=r.slides&&!r.exam&&!r.prep,before=lesson?r.slides.length+1:0;
 const at=r.phase==='slide'?r.i:r.phase==='together'?r.slides.length:before+r.pos;
 return r.max=Math.max(r.max||0,Math.round(100*at/(before+r.queue.length||1)))}
function head(label){if(run&&fromDaily)run.from='daily';const x=btn('✕',()=>inLesson()?askLeave():leave(),'small',{'aria-label':u('back'),'data-exit':'1'});
 if(!inLesson())return el('div',{class:'row between'},x,el('span',{class:'mute'},label));
 const n=progress();return el('div',{class:'top'},x,el('div',{class:'grow'},el('span',{class:'mute'},label),el('div',{class:'bar big-bar',role:'progressbar','aria-label':label,'aria-valuemin':0,'aria-valuemax':100,'aria-valuenow':n},el('i',{style:`width:${n}%`}))))}
function together(){run.phase='together';taskScreen(run.tstate=run.tstate||{task:run.together,together:true},()=>step())}
function slide(){run.phase='slide';const s=run.slides[run.i];const spoken=s.say||t(s.t),l=s.say?(s.lang||'tk'):lang;
 screen(head(u('look')),el('h1',{},t(run.l.title)),el('div',{class:'card'},el('div',{class:'row'},teacher(run.l,'explain'),el('p',{style:'flex:1;min-width:150px'},t(s.t))),
  bigNode(t(s.big)),sayBtn(spoken,l)),
 boardBtn(run.l),
 dock(btn(u('next'),()=>{if(++run.i<run.slides.length)slide();else together()},'primary huge',{'data-next':'1'})));
 if(run.l.g<3)say(spoken,l);keep()}
function step(){run.phase='queue';if(run.pos>=run.queue.length)return finish();taskScreen(run.queue[run.pos],()=>{run.pos++;step()});keep()}

function picture(code){const d=el('div',{class:'pic'});d.innerHTML=code;return d}
function taskScreen(item,done){const{task,together}=item,l=item.l||run.l;let wrong=item.wrong||0,locked=false,peeked=!!item.peeked;
 /* состояние задания запоминается, чтобы выход и повторный вход не давали новую попытку */
 const note=()=>{Object.assign(item,{wrong,peeked,locked});keep()};
 const twoStep=l.g>=3;let chosen=null,checkBtn=null;
 const dots=el('div',{class:'dots','aria-hidden':'true'});
 const marks=()=>{if(together)return;dots.replaceChildren(...run.queue.map((q,i)=>el('span',{class:'dot '+(q.res||'')+(q===item?' cur':'')},q.res==='ok'?'✓':'')))};
 const result=r=>{if(!together){item.res=r;marks()}};
 const msg=el('div',{'aria-live':'polite'}),foot=el('div',{class:'grid'}),body=el('div',{class:'grid'}),help=el('div',{class:'grid'}),ex=el('div',{class:'grid'}),tools=el('div',{class:'tools'});
 let shown=false,offered=null,stepBtn=null,pad=null;const extra=[];
 const tool=(label,fn,attr)=>btn(label,fn,'small',{[attr]:'1'});
 const openExample=()=>{if(shown||locked)return;shown=true;offered?.remove();ex.replaceChildren(exampleCard(l,similar(l,task),false))};
 const howTo=()=>{help.replaceChildren();ex.replaceChildren();stepBtn?.remove();extra.forEach(b=>b.remove());if(solution(l,task))tools.append(btn('📘 '+u('how'),ev=>{ev.currentTarget.remove();help.replaceChildren(exampleCard(l,task,true));help.scrollIntoView?.({block:'nearest'})},'small',{'data-how':'1'}))};
 /* свои шаги по одному: открыл — задание не засчитывается */
 const steps=!run.exam&&solve(l,task)?.s;
 if(steps){const card=el('div',{class:'card steps','data-steps':'1'},el('h2',{},u('steps')),item.scored&&!together?el('p',{class:'mute'},u('nocount')):null);let n=0;
  stepBtn=tool('👣 '+u('step'),()=>{if(locked||n>=steps.length)return;peeked=true;if(!n)help.append(card);card.append(stepNode(steps[n++]));if(n===steps.length)stepBtn.remove();else stepBtn.textContent='👣 '+u('stepNext');note()},'data-step-btn');tools.append(stepBtn)}
 if(l.s==='m'||l.s==='l')tools.append(tool('✏️ '+u('scratch'),()=>{if(pad){pad.remove();pad=null}else{pad=scratchPad();tools.after(pad);pad.scrollIntoView?.({block:'nearest'})}},'data-scratch'));
 /* пропустить: балл не даётся, в уроке похожее задание будет ещё раз */
 const passBtn=together?null:tool('⏭ '+u('pass'),()=>{if(locked)return;locked=true;run.errors++;
  if(!run.exam&&item.scored)run.queue.push({task:l.make?l.make(item.k):task,k:item.k,l,scored:false});item.locked=true;item.res='no';done()},'data-pass');
 if(passBtn)tools.append(passBtn);
 const finishTools=()=>{stepBtn?.remove();passBtn?.remove();offered?.remove()};
 const offer=()=>{offered=tool('📘 '+u('similar'),openExample,'data-similar');const e=tool('📖 '+u('explain'),()=>explainScreen(l),'data-explainbtn');extra.push(e);tools.prepend(offered,e)};
 const reveal=()=>(ex.firstChild?ex:tools).scrollIntoView?.({block:'nearest'});
 const react=(sign,text)=>msg.replaceChildren(teacher(l,sign==='✓'?'happy':sign==='↻'?'think':'explain','mini'),el('span',{class:'sign','aria-hidden':'true'},sign),el('span',{},text));
 const good=()=>{locked=true;finishTools();ex.replaceChildren();if(!together&&item.scored&&wrong===0&&!peeked){run.score++;if(run.right)run.right[l.id]=(run.right[l.id]||0)+1}msg.className='msg ok pop';react('✓',u('right'));sound('ok');if(l.g<3)praiseVoice(u('right'));result(wrong===0&&!peeked?'ok':'half');if(!peeked)howTo();foot.replaceChildren(btn(u('next'),done,'primary',{'data-next':'1'}));note();reveal()};
 const bad=answerText=>{wrong++;if(!together)run.errors++;msg.className='msg';sound('no');
  if(run.exam&&!together){locked=true;finishTools();react('💡',`${u('answer')}: ${answerText}`);result('no');foot.replaceChildren(btn(u('next'),done,'primary',{'data-next':'1'}));howTo();note();reveal();return true}
  if(wrong<3){react('↻',`${u('close')} ${u('again')} ${u('hint')} ${wrong}/2: ${t((task.hints||l.hints)[wrong-1])}`);
   if(stepBtn?.isConnected)msg.append(btn('👣 '+u('step'),ev=>{ev.currentTarget.remove();stepBtn.click();help.scrollIntoView?.({block:'nearest'})},'small',{'data-step-msg':'1'}));
   if(l.g<3){const tip=t((task.hints||l.hints)[wrong-1]),b=sayBtn(tip,lang);if(b)msg.append(b);praiseVoice(tip)}
   if(wrong===1)offer();else openExample();note();reveal();return false}
  locked=true;finishTools();react('💡',`${u('answer')}: ${answerText}. ${!together&&item.scored?u('later'):''}`);result('no');
  if(!together&&item.scored){const again=l.make?l.make(item.k):task;run.queue.push({task:again,k:item.k,l,scored:false})}
  foot.replaceChildren(btn(u('next'),done,'primary',{'data-next':'1'}));howTo();note();reveal();return true};
 if(task.type==='choice'||task.type==='listen'){const right=task.o[0];
  if(task.type==='listen'){const heard=canSay(task.word,task.lang);
   body.append(heard?btn('🔊 '+u('listen'),()=>say(task.word,task.lang),'primary'):el('div',{class:'big'},task.word));if(heard)say(task.word,task.lang)}
  const judge=(o,b)=>{if(o===right){b.classList.remove('sel');b.classList.add('ok');good()}else{b.classList.remove('sel');b.classList.add('no');b.disabled=true;bad(t(right))}};
  const letters=lang==='ru'?'АБВГДЕ':'ABCDEF';
  body.append(el('div',{class:'grid'+(task.o.every(o=>t(o).length<9)?' g2':'')},sh(task.o).map((o,n)=>el('button',{type:'button',class:'opt','data-ok':o===right?'1':'0',onclick:ev=>{if(locked)return;const b=ev.currentTarget;
    if(!twoStep)return judge(o,b);
    body.querySelectorAll('.opt').forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-pressed','false')});b.classList.add('sel');b.setAttribute('aria-pressed','true');chosen={o,b};checkBtn.disabled=false}},
   twoStep?el('span',{class:'letter','aria-hidden':'true'},letters[n]):null,t(o)))));
  if(twoStep){checkBtn=btn(u('check'),()=>{if(locked||!chosen)return;const{o,b}=chosen;chosen=null;checkBtn.disabled=true;judge(o,b)},'primary',{'data-check':'1'});checkBtn.disabled=true;foot.append(checkBtn)}}
 else if(task.type==='input'){const f=el('input',{id:'ans',inputmode:task.a==='.'?'text':'numeric',autocomplete:'off','aria-label':u('check'),'data-a':task.a});
  const go=()=>{if(locked)return;const v=f.value.replace(/\s/g,'');if(!v)return;if(v===task.a)good();else if(!bad(task.a))f.select()};
  f.onkeydown=e=>{if(e.key==='Enter')go()};body.append(f);foot.append(btn(u('check'),go,'primary',{'data-check':'1'}))}
 else{let sel=null,left=task.p.length;
  const L_=sh(task.p).map(([a,b])=>el('button',{type:'button',class:'opt','data-k':a,onclick:ev=>{if(locked)return;[...colL.children].forEach(x=>x.classList.remove('sel'));sel=ev.currentTarget;sel.classList.add('sel')}},a));
  const R_=sh(task.p).map(([a,b])=>el('button',{type:'button',class:'opt','data-k':a,onclick:ev=>{if(locked||!sel)return;const r=ev.currentTarget;
    if(sel.dataset.k===a){sel.className=r.className='opt ok';sel.disabled=r.disabled=true;sel=null;if(--left===0)good()}else{bad(task.p.map(p=>p.join(' — ')).join(', '));sel.classList.remove('sel');sel=null}}},b));
  const colL=el('div',{class:'grid'},L_),colR=el('div',{class:'grid'},R_);body.append(el('div',{class:'grid g2'},colL,colR))}
 const q=t(task.q),qLang=task.q.tk===task.q.ru?(l.s==='e'?'en':'tk'):lang;
 const young=l.g<3,heard=task.sayword||(task.text&&qLang!=='tk'?`${t(task.text)} ${q}`:q),listen=sayBtn(heard,task.sayword?'tk':qLang);
 if(listen&&young)listen.classList.add('listen');
 const top=head(run.prep?u('base'):together?u('together'):run.test?u(run.test):run.review?u('recap'):`${u('alone')} · ${Math.min(run.pos+1,run.queue.length)}/${run.queue.length}`);
 marks();if(!together)top.querySelector('.grow')?.append(dots);
 screen(top,
  el('div',{class:'card'+(young?' young':'')},task.text?el('p',{class:'text'},t(task.text)):null,el('h2',{},q),listen,
   task.svg?picture(task.svg):null,
   task.pic?bigNode(task.pic,task.pic.length>30):null,
   together?el('p',{class:'msg'},`${u('hint')}: ${t((task.hints||l.hints)[0])}`):null,body),tools,help,ex,dock(msg,foot));
 if(wrong&&!together&&!run.exam)offer();
 if(young&&task.type!=='listen')say(heard,task.sayword?'tk':qLang)}

function finish(){const p=me(),sec=Math.round((Date.now()-run.t0)/1000);p.secs+=sec;logRun(run,sec);sound(run.score>=Math.ceil(run.total*.7)?'win':'ok');run.over=true;if(p.resumes)delete p.resumes[run.key];
 if(run.prep){const l=run.prep;(p.prep=p.prep||{})[l.id]=today();save();
  return screen(el('div',{class:'card',style:'align-items:center;text-align:center','data-prepdone':`${run.score}/${run.total}`},stage(run.l,'happy'),el('h1',{},u('baseDone')),el('p',{},`${u('score')}: ${run.score}/${run.total}`),el('p',{},u('praise'))),
   btn(u('home'),leave),dock(btn(u('toTopic'),()=>startLesson(l,true),'primary huge',{'data-totopic':'1'})))}
 mark();p.best=Math.max(p.best||0,streak());
 const passed=run.score>=Math.ceil(run.total*.7),stars=run.score===run.total?3:passed?2:1;const changes=[],before=new Map((run.exam?run.skills:[run.l]).map(l=>[l,lvl(l.id)]));
 if(run.exam){for(const l of run.skills){const of=run.queue.filter(i=>i.l===l).length,ok=(run.right[l.id]||0)===of,was=lvl(l.id);
   const now=ok?Math.min(4,was<2?2:was+1):Math.max(1,was-1);setLevel(l.id,now);changes.push([l,now])}}
 else{const l=run.l,was=lvl(l.id),got=run.score===run.total?3:passed?2:1;setLevel(l.id,Math.max(was,got));const r=p.done[l.id];r.tries++;r.errors+=run.errors;r.last=run.score;changes.push([l,lvl(l.id)])}
 const lesson=run.l,subj=run.s;
 (p.last=p.last||{});for(const[l]of changes)p.last[l.s]=Date.now();
 if(changes.some(([l,n])=>n>=3&&before.get(l)<3))(p.weeks=p.weeks||{})[week()]=1;
 if(run.review)count('review');else if(lesson&&passed)count('lesson',lesson.id);
 save();const more=pending(),pre=lesson&&!passed&&prereq(lesson);
 const acts=[allDone()?btn('🎓 Получить диплом',diploma,'primary',{'data-diploma':'1'}):null,pre?btn(u('base')+': '+t(pre.title),()=>startPrep(lesson),'primary',{'data-base':'1'}):null,
  !passed&&lesson?btn(u('again'),()=>startLesson(lesson,true),pre?'':'primary'):null,
  passed&&more?btn(u('nextStep'),daily,'primary',{'data-plan':'1'}):null,
  subj?btn(u(subj),()=>course(subj),passed&&!more?'primary':''):null,btn(u('today'),daily,subj?'':'primary',{'data-totoday':'1'})].filter(Boolean);
 const main=acts.find(b=>b.classList.contains('primary'))||acts[0];main.classList.add('primary','huge');
 screen(el('div',{class:'card',style:'align-items:center;text-align:center','data-finish':`${run.score}/${run.total}`},stage(run.l,passed?'happy':'cheer'),el('h1',{},passed?(lesson?u('passed'):u('right')):u('almost')),
   el('div',{class:'big stars',role:'img','aria-label':`${stars}/3`},[1,2,3].map(n=>el('span',{style:`animation-delay:${n*.15}s`},n<=stars?'★':'☆'))),el('p',{},`${u('score')}: ${run.score}/${run.total}`),passed&&el('p',{},u('praise'))),
  el('div',{class:'card'},changes.map(([l,n])=>el('div',{class:'row between'},el('span',{},t(l.title)),pill(n)))),
  lesson&&el('div',{class:'card'},el('h2',{},u('recap')),lesson.show.map(s=>bigNode(t(s.big),true))),
  acts.filter(b=>b!==main),dock(main))}

/* ---- родители ---- */
const code6=()=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return String(a[0]%1e6).padStart(6,'0')};
let tries=0,lockUntil=0;
const locked=()=>Date.now()<lockUntil;
const miss=(err,text)=>{if(++tries>=5){tries=0;lockUntil=Date.now()+60000;err.textContent=u('waitMin')}else err.textContent=text};
const dmy=ms=>{const d=new Date(ms),z=n=>String(n).padStart(2,'0');return`${z(d.getDate())}.${z(d.getMonth()+1)}.${d.getFullYear()}`};
const clearPin=()=>{st.pin=null;st.rec=null;st.recSeen=false;delete st.resetAt;save()};
const digits=(id,label,n,enter)=>el('input',{id,type:'password',inputmode:'numeric',maxlength:n,autocomplete:'off','aria-label':label,onkeydown:e=>{if(e.key==='Enter')enter()}});
function recScreen(){screen(head(u('parents')),el('h1',{},u('recTitle')),el('div',{class:'card',style:'text-align:center'},el('div',{class:'big','data-code':'1'},st.rec),el('p',{},u('recNote'))),
 btn(u('recDone'),()=>{st.recSeen=true;save();parent()},'primary',{'data-recdone':'1'}))}
function parentGate(){if(st.resetAt&&Date.now()>=st.resetAt)clearPin();
 const err=el('p',{class:'err','aria-live':'polite'}),f=digits('pin',u('pin'),4,()=>go());
 function go(){if(locked()){err.textContent=u('waitMin');return}if(!/^\d{4}$/.test(f.value)){err.textContent=u('newpin');return}
  if(!st.pin){st.pin=f.value;st.rec=code6();st.recSeen=false;delete st.resetAt;save();return recScreen()}
  if(f.value!==st.pin)return miss(err,u('badpin'));
  tries=0;delete st.resetAt;if(!st.rec){st.rec=code6();st.recSeen=false}save();st.recSeen?parent():recScreen()}
 screen(head(u('parents')),el('h1',{},st.pin?u('pin'):u('newpin')),f,err,st.resetAt?el('p',{class:'msg','data-pending':'1'},`${u('resetOn')} ${dmy(st.resetAt)}`):null,
  st.pin?btn(u('forgot'),forgotScreen,'small',{'data-forgot':'1'}):null,dock(btn(u('open'),go,'primary huge',{'data-open':'1'}),nav('par')))}
function forgotScreen(){const err=el('p',{class:'err','aria-live':'polite'}),f=digits('rec',u('recAsk'),6,()=>go());
 function go(){if(locked()){err.textContent=u('waitMin');return}if(f.value!==st.rec)return miss(err,u('recBad'));tries=0;clearPin();parentGate()}
 screen(head(u('parents')),el('h1',{},u('forgot')),st.recSeen?el('div',{class:'card'},el('p',{},u('recAsk')),f,err,btn(u('open'),go,'primary',{'data-recgo':'1'})):null,
  el('div',{class:'card'},el('h2',{},u('noRec')),el('p',{},u('noRecNote')),btn(u('askReset'),()=>{st.resetAt=st.resetAt||Date.now()+3*864e5;save();parentGate()},'small',{'data-askreset':'1'})),
  btn(u('back'),parentGate))}

function pupilsScreen(){screen(head(u('parents')),el('h1',{},u('pupils')),st.profiles.map(p=>btn(`${p.name} · ${gradeName(p.grade)}`,()=>pupilScreen(p),'',{'data-pupil':p.id})),btn(u('back'),parent,'primary'))}
function pupilScreen(p){let armed=false;const err=el('p',{class:'err'}),f=el('input',{id:'pname',maxlength:20,autocomplete:'off','aria-label':u('who'),value:p.name});
 let face=p.avatar;
 screen(head(u('parents')),el('h1',{},p.name),f,err,avatarPick(face,a=>face=a),
  btn(u('saveName'),()=>{const v=f.value.trim();if(!v){err.textContent=u('noname');return}p.name=v;if(face)p.avatar=face;save();pupilsScreen()},'primary',{'data-savename':'1'}),
  btn(u('del'),ev=>{if(!armed){armed=true;ev.currentTarget.textContent=u('delSure');return}
   st.profiles=st.profiles.filter(x=>x!==p);if(st.cur===p.id)st.cur=st.profiles[0]?.id??null;save();st.profiles.length?pupilsScreen():newProfile()},'',{'data-del':'1'}),
  btn(u('back'),pupilsScreen,'small'))}

/* копия: ученики и прогресс одним текстом; читается обратно с проверкой каждого поля */
const backupText=()=>JSON.stringify({app:'nur-mugallym',v:1,profiles:st.profiles.map(({mission,prep,resumes,...p})=>p)});
const int=(x,lo,hi)=>Number.isFinite(x)?Math.min(hi,Math.max(lo,Math.round(x))):lo;
const numbers=o=>Object.fromEntries(Object.entries(o&&typeof o==='object'?o:{}).filter(([k,v])=>/^(\d+|[mlte])$/.test(k)&&Number.isFinite(v)));
function clean(p){if(!p||typeof p.name!=='string'||!p.name.trim()||![1,2,3,4,5].includes(p.grade))return null;const done={};
 for(const[id,r]of Object.entries(p.done||{})){if(!byId(id)||!r||typeof r!=='object')continue;
  const d={tries:int(r.tries,0,1e6),errors:int(r.errors,0,1e6),passed:!!r.passed,next:int(r.next,0,1e7)};
  if(r.level!=null)d.level=int(r.level,0,4);if(r.last!=null)d.last=int(r.last,0,100);done[id]=d}
 return{id:/^p\d+$/.test(p.id)?p.id:'p'+Date.now()+int(Math.random()*1e4,0,1e4),name:p.name.trim().slice(0,20),grade:p.grade,done,secs:int(p.secs,0,1e9),best:int(p.best,0,1e5),days:numbers(p.days),weeks:numbers(p.weeks),last:numbers(p.last),avatar:AVATARS.includes(p.avatar)?p.avatar:undefined,
  log:(Array.isArray(p.log)?p.log:[]).slice(-300).filter(x=>x&&(x.l==null||byId(x.l))).map(x=>({d:int(x.d,0,1e7),l:x.l??null,ok:int(x.ok,0,1e4),n:int(x.n,0,1e4),sec:int(x.sec,0,1e6)}))}}
function readBackup(text){try{const d=JSON.parse(text.trim());if(d.app!=='nur-mugallym'||!Array.isArray(d.profiles))return null;const a=d.profiles.slice(0,30).map(clean).filter(Boolean);return a.length?a:null}catch(e){return null}}
const sharer=()=>window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins?.Share:null;
function backupScreen(){const out=el('textarea',{readonly:true,hidden:true,rows:5,'aria-label':u('backup')});
 const show=()=>{out.value=backupText();out.hidden=false;out.select()};
 const send=async()=>{const text=backupText(),name='nur-mugallym-nusga.json';
  try{const n=sharer();if(n){await n.share({title:name,text});return}
   const file=new File([text],name,{type:'application/json'});
   if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});return}
   const a=el('a',{href:URL.createObjectURL(file),download:name});document.body.append(a);a.click();a.remove();show() /* если браузер не дал скачать, копию можно взять текстом */}catch(e){if(e?.name!=='AbortError')show()}};
 const copy=btn(u('bcopy'),()=>{try{navigator.clipboard.writeText(backupText()).then(()=>copy.textContent=u('copied'),show)}catch(e){show()}},'',{'data-bcopy':'1'});
 screen(head(u('parents')),el('h1',{},u('backup')),el('p',{},u('backupNote')),btn(u('bsend'),send,'primary',{'data-bsend':'1'}),copy,out,
  btn(u('restore'),()=>restoreScreen(backupScreen),'',{'data-restore':'1'}),btn(u('back'),parent,'small'))}
function restoreScreen(back){const err=el('p',{class:'err','aria-live':'polite'}),area=el('textarea',{rows:5,'aria-label':u('paste'),placeholder:u('paste')});
 const read=text=>{const a=readBackup(text);if(!a){err.textContent=u('notBackup');return}
  screen(head(u('restore')),el('h1',{},u('found')),el('div',{class:'card'},a.map(p=>el('p',{'data-found':p.id},`${p.name} · ${gradeName(p.grade)}`))),
   a.some(p=>st.profiles.some(x=>x.id===p.id))?el('p',{class:'msg'},u('willReplace')):null,
   btn(u('doRestore'),()=>{for(const p of a){const i=st.profiles.findIndex(x=>x.id===p.id);if(i<0)st.profiles.push(p);else st.profiles[i]=p}
    if(!me())st.cur=a[0].id;save();daily()},'primary',{'data-dorestore':'1'}),btn(u('back'),back))};
 const file=el('input',{type:'file',accept:'.json,.txt,application/json,text/plain',hidden:true,onchange:()=>{const f=file.files[0];if(f)f.text().then(read,()=>err.textContent=u('notBackup'))}});
 screen(head(u('restore')),el('h1',{},u('restore')),btn(u('pick'),()=>file.click(),'primary'),file,area,err,btn(u('readIt'),()=>read(area.value),'',{'data-read':'1'}),btn(u('back'),back,'small'))}
function parent(){const p=me(),ls=LESSONS.filter(l=>l.g===p.grade);
 let armed=false;
 screen(head(u('parents')),el('h1',{},`${p.name}: ${u('report')}`),weekCard(p),workCard(p),
  el('div',{class:'card'},SUBJ.map(s=>{const n=mastery(ls.filter(l=>l.s===s));return el('div',{},el('div',{class:'row between'},el('b',{},u(s)),el('span',{},n+'%')),bar(n),units(s).map(un=>el('div',{class:'row between'},el('span',{class:'mute'},t(un.title)),el('span',{class:'mute'},mastery(un.skills)+'%'))))}),
   el('p',{},`${u('time')}: ${Math.round(p.secs/60)}`)),
  btn(u('pupils'),pupilsScreen,'',{'data-pupils':'1'}),btn(u('backup'),backupScreen,'',{'data-backup':'1'}),
  btn('📤 Поделиться результатами',shareResults,'primary',{'data-share':'1'}),soundToggle(),
  btn(u('reset'),ev=>{if(!armed){armed=true;ev.currentTarget.textContent=u('sure');return}p.done={};p.log=[];p.secs=0;p.days={};p.best=0;p.mission=null;p.prep={};p.last={};p.weeks={};p.resumes={};save();daily()},'small'),
  dock(btn(u('home'),map,'primary huge'),nav('par')))}
/* ---- только для пробы: диплом за три уровня и отправка итогов ---- */
const allDone=()=>!!me()&&LESSONS.every(l=>me().done[l.id]?.passed);
function diploma(){run=null;const p=me();
 screen(el('div',{class:'card','data-dip':'1',style:'align-items:center;text-align:center;border:4px double var(--gold)'},logo(),el('h1',{},'Диплом'),el('p',{},'Нур Мугаллым'),el('h2',{},p.name),el('p',{},'прошёл(а) три уровня логики, 1 класс'),stage(null,'happy'),el('p',{class:'mute'},dmy(Date.now()))),
  dock(btn(u('home'),daily,'primary huge')))}
function resultText(){const p=me();return['Нур Мугаллым, проба',`Ребёнок: ${p.name}`,...LESSONS.map((l,i)=>{const r=p.done[l.id];return`Уровень ${i+1} «${t(l.title)}»: ${r?.tries?`${r.last} из 5, попыток ${r.tries}, ошибок ${r.errors}`:'не проходил(а)'}`}),`Минут в заданиях: ${Math.round(p.secs/60)}`].join('\n')}
function shareResults(ev){const b=ev.currentTarget,text=resultText(),show=()=>{const x=el('textarea',{readonly:true,rows:7});x.value=text;b.after(x);x.select();b.disabled=true};
 const P=sharer();if(P)return P.share({text}).catch(()=>{});
 if(navigator.share)return navigator.share({text}).catch(e=>{if(e?.name!=='AbortError')show()});
 navigator.clipboard?.writeText(text).then(()=>b.textContent='Скопировано',show)??show()}
function allTk(){const a=new Set(),add=x=>{if(x&&typeof x==='object'&&x.tk)a.add(x.tk);else if(typeof x==='string'&&/[a-zäçňöşüýž]{2}/i.test(x))a.add(x)};
 Object.values(U).forEach(add);Object.values(W4).forEach(add);Object.values(WL).forEach(add);RELS.forEach(add);
 for(const x of Object.values(UNITS))x.forEach(un=>add(un.title));
 for(const l of LESSONS){add(l.title);l.show.forEach(s=>add(s.t));l.hints.forEach(add);
  if(!l.bank)l.build().forEach(k=>{add(k.q);if(k.text)add(k.text);(k.o||[]).forEach(o=>{if(o.tk)add(o.tk)})});
  (l.bank||[]).forEach(k=>{add(k.q);if(l.s==='t'){add(k.text);add(k.word);(k.o||[]).forEach(add);(k.p||[]).forEach(p=>p.forEach(add))}})}
 Object.values(Q).forEach(add);return [...a]}
function textsScreen(){const all=allTk().join('\n'),area=el('div',{class:'card list'},allTk().map(x=>el('p',{},x)));
 const c=btn(u('copy'),()=>{const fail=()=>{const r=document.createRange();r.selectNodeContents(area);getSelection().removeAllRanges();getSelection().addRange(r)};
  try{navigator.clipboard.writeText(all).then(()=>c.textContent=u('copied'),fail)}catch(e){fail()}},'primary');
 screen(head(u('texts')),el('h1',{},u('texts')),c,area,btn(u('back'),parent))}

const begin=()=>st.lang?(st.profiles.length?whoScreen():st.intro?newProfile():welcome()):langScreen();
/* на телефоне сначала читаем хранилище: берётся более новая из двух копий */
async function boot(){const P=prefs();if(P){try{const{value}=await Promise.race([P.get({key:'nmproba'}),new Promise((ok,no)=>setTimeout(no,3000))]);
  const d=value&&JSON.parse(value);prefsReady=true;
  if(d&&(d.at||0)>(st.at||0)){st=Object.assign(st,d);if(st.lang){lang=st.lang;document.documentElement.lang=lang}try{localStorage.setItem('nmproba',value)}catch(e){}}
  else if(st.profiles.length)save()}catch(e){}}
 begin()}
boot();
