// Настройки оплаты. Менять нужно только этот файл.
// Пока publicKey пустой, оплата ВЫКЛЮЧЕНА: всё открыто, как раньше.
const LICENSE_CONFIG={
 publicKey:'',        // открытый ключ из keygen.html
 api:'',              // адрес веб-приложения Apps Script, https://script.google.com/macros/s/…/exec
 imo:'',              // номер для IMO, например '+9936XXXXXXX'
 sms:'',              // номер для SMS
 whatsapp:'',         // номер только цифрами: '9936XXXXXXX'
 telegram:'',         // имя пользователя без @
 prices:{B30:'',Q90:'',Y270:''}   // например '50 манат'
};
