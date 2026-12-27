/* Нур Мугаллым: коды доступа в Google Таблице.
   1) Таблица → Расширения → Apps Script → вставить этот файл.
   2) Настройки проекта → Свойства скрипта → PRIVATE_KEY = закрытый ключ из keygen.html.
   3) Выбрать функцию setup → Выполнить → разрешить доступ.
   4) Развернуть → Веб-приложение: «Выполнять от моего имени», доступ «Все». */
const TARIFFS = {'30 дней, один класс':'B30', '90 дней, все классы':'Q90', '270 дней, все классы и дипломы':'Y270'};
const DAYS = {B30:30, Q90:90, Y270:270};
const ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const HEAD = ['Код','Тариф','Создан','Активирован','Действует до','Класс','Телефон','Заметка'];

function setup() {
  const ss = SpreadsheetApp.getActive();
  const codes = ss.getSheetByName('Коды') || ss.insertSheet('Коды');
  if (codes.getLastRow() === 0) { codes.appendRow(HEAD); codes.setFrozenRows(1); }
  const p = ss.getSheetByName('Панель') || ss.insertSheet('Панель', 0);
  p.getRange('A1:A16').setValues([['СОЗДАТЬ КОДЫ'],['Тариф'],['Сколько'],['Создать →'],[''],
    ['КЛЮЧ ДЛЯ ОТПРАВКИ СООБЩЕНИЕМ'],['Код покупателя'],['Код телефона покупателя'],['Класс (только для 30 дней)'],['Получить ключ →'],['Ключ'],[''],
    ['СМЕНА ТЕЛЕФОНА'],['Код покупателя'],['Отвязать →'],['Ответ']]);
  p.getRange('B2').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(Object.keys(TARIFFS), true).build()).setValue(Object.keys(TARIFFS)[1]);
  p.getRange('B3').setValue(1);
  ['B4','B10','B15'].forEach(a => p.getRange(a).insertCheckboxes());
  p.setColumnWidth(1, 230); p.setColumnWidth(2, 260);
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'onPanelEdit') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('onPanelEdit').forSpreadsheet(ss).onEdit().create();
}

/* «кнопки» — это галочки: они работают и в приложении Google Таблиц на телефоне */
function onPanelEdit(e) {
  const r = e.range, p = r.getSheet();
  if (p.getName() !== 'Панель' || r.getValue() !== true) return;
  const cell = a => String(p.getRange(a).getValue()).trim();
  const say = text => p.getRange('B16').setValue(text);
  const at = r.getA1Notation();
  r.setValue(false);
  if (at === 'B4') say(createCodes(TARIFFS[cell('B2')], Number(cell('B3'))));
  if (at === 'B10') {
    const res = activate(cell('B7'), cell('B8').toUpperCase(), Number(cell('B9')));
    p.getRange('B11').setValue(res.ok ? res.token : '');
    say(res.ok ? 'Скопируйте ключ из B11 и отправьте покупателю' : res.error);
  }
  if (at === 'B15') say(unbind(cell('B14')));
}

function createCodes(tier, count) {
  if (!tier || !(count >= 1 && count <= 100)) return 'Выберите тариф и число от 1 до 100';
  const sheet = SpreadsheetApp.getActive().getSheetByName('Коды');
  for (let i = 0; i < count; i++) sheet.appendRow([newCode(), tier, new Date(), '', '', '', '', '']);
  return 'Создано кодов: ' + count + '. Они внизу листа «Коды»';
}
function newCode() {
  const b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid());
  const s = b.slice(0, 8).map(x => ABC[(x + 256) % 32]).join('');
  return 'NUR-' + s.slice(0, 4) + '-' + s.slice(4);
}
function normalize(v) {
  const s = String(v).toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^NUR/, '');
  return s.length === 8 ? 'NUR-' + s.slice(0, 4) + '-' + s.slice(4) : '';
}
function find(code) {
  const sheet = SpreadsheetApp.getActive().getSheetByName('Коды');
  const rows = sheet.getDataRange().getValues();
  const c = normalize(code);
  for (let i = 1; i < rows.length; i++) if (c && rows[i][0] === c) return {sheet: sheet, n: i + 1, row: rows[i]};
  return null;
}

function activate(code, dev, grade) {
  if (!/^[A-Z0-9]{8}$/.test(dev)) return {ok: false, error: 'Неверный код телефона'};
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const f = find(code);
    if (!f) return {ok: false, error: 'Такого кода нет'};
    const tier = f.row[1];
    let [, , , started, until, g, phone] = f.row;
    if (!DAYS[tier]) return {ok: false, error: 'В таблице неизвестный тариф'};
    if (phone && phone !== dev) return {ok: false, error: 'Код уже используется на другом телефоне'};
    const now = Date.now();
    if (!until) {
      if (tier === 'B30' && !(grade >= 1 && grade <= 5)) return {ok: false, error: 'Выберите класс от 1 до 5'};
      started = new Date(now);
      until = new Date(now + DAYS[tier] * 864e5);
      g = tier === 'B30' ? grade : '';
    }
    const exp = new Date(until).getTime();
    if (exp <= now) return {ok: false, error: 'Срок этого кода закончился'};
    f.sheet.getRange(f.n, 4, 1, 4).setValues([[started, until, g, dev]]);
    return {ok: true, token: sign({t: 'lic', code: f.row[0], tier: tier, grade: Number(g) || 0, dev: dev, iat: now, exp: exp})};
  } finally {
    lock.releaseLock();
  }
}
function unbind(code) {
  const f = find(code);
  if (!f) return 'Такого кода нет';
  f.sheet.getRange(f.n, 7).setValue('');
  return 'Телефон отвязан. Срок кода не изменился';
}

function sign(data) {
  const pk = PropertiesService.getScriptProperties().getProperty('PRIVATE_KEY').replace(/\s/g, '');
  const pem = '-----BEGIN PRIVATE KEY-----\n' + pk.match(/.{1,64}/g).join('\n') + '\n-----END PRIVATE KEY-----\n';
  const body = Utilities.base64EncodeWebSafe(JSON.stringify(data)).replace(/=+$/, '');
  const sig = Utilities.base64EncodeWebSafe(Utilities.computeRsaSha256Signature(body, pem)).replace(/=+$/, '');
  return body + '.' + sig;
}

function doPost(e) {
  let out;
  try {
    const q = JSON.parse(e.postData.contents);
    if (q.action === 'activate') out = activate(q.code, String(q.dev), Number(q.grade));
    else if (q.action === 'time') out = {ok: true, token: sign({t: 'time', now: Date.now(), nonce: String(q.nonce).slice(0, 16)})};
    else out = {ok: false, error: 'Неизвестный запрос'};
  } catch (err) {
    out = {ok: false, error: 'Ошибка сервера'};
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
