// Page language: English is written in the HTML; Russian and Uzbek come from here.
(() => {
const T = {
ru: {
"skip":"Перейти к содержимому",
"nav.features":"Возможности","nav.companions":"Питомцы","nav.pricing":"Цена","nav.faq":"Вопросы","nav.download":"Скачать","nav.buy":"Купить — $4.99",
"hero.h1":"Ваш вырез ожил.",
"hero.p":"Islang превращает место вокруг камеры MacBook в маленький остров для музыки, фокуса, буфера обмена, напоминаний и ИИ-агентов. Он открывается, когда нужен, и не мешает, когда нет.",
"hero.p.s":"Маленький остров вокруг камеры MacBook для музыки, фокуса, буфера обмена, напоминаний и ИИ-агентов.",
"cta.buy":"Купить за $4.99","cta.dl":"Скачать",
"hero.meta":"Покупка один раз  ·  Обновления навсегда  ·  macOS 14 и новее","hero.meta.s":"Один раз  ·  Обновления навсегда  ·  macOS 14+",
"demo.label":"Живая демонстрация острова",
"demo.hint":"Живая демонстрация с примерами. Наведите на остров или нажмите, переключайте страницы, пробуйте.","demo.hint.s":"Нажмите на остров или страницу. Данные для примера.",
"chip.home":"Главная","chip.media":"Музыка","chip.focus":"Фокус","chip.clipboard":"Буфер","chip.reminders":"Напоминания","chip.ai":"Агенты",
"bento.h":"Что живёт в вырезе","bento.p":"Десять маленьких страниц, до каждой один клик. Нажмите на любую, чтобы открыть её в демо.",
"b.music":"Музыка","b.music.d":"Что играет в любом приложении, и мягкий свет, который движется в такт. Выкл., спокойно или ярко.",
"b.focus":"Фокус","b.focus.d":"Раунды помодоро и задачи на сегодня рядом.",
"b.ai":"ИИ-агенты","b.ai.d":"Смотрите, что делает Claude Code, и одобряйте планы прямо с острова.",
"b.messages":"Сообщения","b.messages.d":"Кто написал и что, с логотипом приложения или сайта, откуда пришло сообщение.","b.messages.s":"С логотипом приложения.",
"b.clipboard":"Буфер обмена","b.clipboard.d":"Последние копии, файлы на полке и быстрые заметки.",
"b.companions":"Здесь живёт маленький друг","b.companions.d":"Десять пиксельных питомцев гуляют по Dock, сидят на окнах и реагируют на то, что вы делаете. Выберите до трёх.",
"b.reminders":"Напоминания","b.reminders.d":"Пишите так, как сказали бы вслух. Календарь и мировое время тоже здесь.","b.reminders.s":"Пишите как говорите.",
"b.capture":"Снимки","b.capture.d":"Скриншоты, текст с экрана и суфлёр.","b.capture.s":"Скриншоты и текст с экрана.",
"b.modes":"Режимы","b.modes.d":"Переключайте весь Mac: Работа, Дом, Сон или Фокус.","b.modes.s":"Работа, Дом, Сон или Фокус.",
"b.cleaner":"Очистка","b.cleaner.d":"Смотрите, что занимает место, и удаляйте после проверки.","b.cleaner.s":"Что занимает место.",
"b.private":"Приватно","b.private.d":"Без слежки, аналитики и рекламы. Ваши данные остаются на Mac.","b.private.s":"Без слежки и рекламы.",
"price.h":"Одна цена. Навсегда ваше.","price.once":"один раз",
"price.i1":"Все возможности, сейчас и потом","price.i2":"Обновления навсегда","price.i3":"Один Mac одновременно — переносите когда угодно","price.i4":"Возврат в течение 14 дней, без вопросов","price.i3.s":"Один Mac одновременно","price.i4.s":"Возврат 14 дней",
"price.note":"Оплата через Polar. Ключ лицензии придёт на почту.",
"faq.h":"Вопросы",
"faq.notch.q":"Работает ли на Mac без выреза?","faq.notch.a":"Да. На iMac, внешнем мониторе или старом MacBook остров прилегает к верхнему краю экрана. В настройках можно выбрать плавающий стиль или другой дисплей.",
"faq.activate.q":"Как активировать?","faq.activate.a":"Откройте Islang и введите почту, с которой платили, и ключ лицензии. Ключ есть в письме-чеке от Polar и в <a href=\"https://polar.sh/islang/portal\">кабинете покупателя</a>. Купили до 3 декабря 2026? Ваш ключ в <a href=\"https://polar.sh/ruziev/portal\">прежнем кабинете</a> и продолжает работать.",
"faq.two.q":"Можно на двух Mac?","faq.two.a":"Одна лицензия активна на одном Mac одновременно. Выйдите в Настройки › Аккаунт, чтобы перенести её на другой Mac.",
"faq.trial.q":"Есть пробный период?","faq.trial.a":"Пробного периода нет, но есть возврат в течение 14 дней. Если Islang не подошёл, <a href=\"mailto:r.oybek2001@gmail.com\">напишите нам</a>, и мы вернём деньги.",
"faq.data.q":"Вы собираете мои данные?","faq.data.a":"Нет. В приложении нет слежки, аналитики и рекламы. Музыка, календарь, буфер, заметки и уведомления не покидают ваш Mac. Islang выходит в сеть только за погодой, обновлениями, проверкой лицензии и, если вы этим пользуетесь, для обмена с друзьями. Читайте <a href=\"/privacy/\">политику конфиденциальности</a>.",
"faq.perm.q":"Какие разрешения просит Islang?","faq.perm.a":"Все разрешения необязательны. Включайте только нужное — всё остаётся на вашем Mac.",
"faq.macos.q":"Какая нужна macOS?","faq.macos.a":"macOS 14 Sonoma или новее, на Apple silicon или Intel.",
"perm.cal":"Календари и Напоминания","perm.cal.s":"Чтобы показывать события, добавлять новые и синхронизировать напоминания, если вы это включите.",
"perm.ax":"Универсальный доступ","perm.ax.s":"Чтобы вставлять копию туда, где вы были, и читать значки непрочитанного в Dock.",
"perm.scr":"Запись экрана","perm.scr.s":"Для скриншотов и текста с экрана. Текст распознаётся на вашем Mac.",
"perm.mic":"Микрофон и речь","perm.mic.s":"Только пока вы диктуете новое событие. Ничего не записывается.",
"perm.cam":"Камера","perm.cam.s":"Для зеркала перед звонком. Работает, только пока вы смотрите.",
"perm.loc":"Геопозиция","perm.loc.s":"Примерное место для погоды, дождя и времени в пути до встречи.",
"perm.not":"Уведомления","perm.not.s":"Чтобы напоминания, таймер и раунды фокуса доходили, даже когда остров закрыт.",
"perm.ae":"Автоматизация","perm.ae.s":"Чтобы управлять Музыкой или Spotify, читать Почту и печатать ответ ИИ-агенту в Терминале.",
"final.h":"Дайте вырезу дело.",
"foot.copy":"© 2026 Islang · Сделал Ойбек Рузиев","foot.changelog":"Изменения","foot.guide":"Гид","foot.privacy":"Конфиденциальность","foot.terms":"Условия","foot.refunds":"Возвраты","foot.contact":"Связаться","foot.lang":"Язык"
},
uz: {
"skip":"Asosiy qismga o‘tish",
"nav.features":"Imkoniyatlar","nav.companions":"Do‘stlar","nav.pricing":"Narx","nav.faq":"Savollar","nav.download":"Yuklab olish","nav.buy":"Sotib olish — $4.99",
"hero.h1":"Notchingiz jonlandi.",
"hero.p":"Islang MacBook kamerasi atrofidagi joyni musiqa, fokus, bufer, eslatmalar va AI agentlar uchun kichik orolga aylantiradi. Kerak bo‘lganda ochiladi, kerak bo‘lmaganda xalaqit bermaydi.",
"hero.p.s":"MacBook kamerasi atrofida musiqa, fokus, bufer, eslatmalar va AI agentlar uchun kichik orol.",
"cta.buy":"$4.99 ga sotib olish","cta.dl":"Yuklab olish",
"hero.meta":"Bir martalik xarid  ·  Umrbod yangilanishlar  ·  macOS 14 va yangisi","hero.meta.s":"Bir marta  ·  Umrbod yangilanish  ·  macOS 14+",
"demo.label":"Orolning jonli namunasi",
"demo.hint":"Namuna ma’lumotlar bilan jonli demo. Orolga kursorni olib boring yoki bosing, sahifalarni almashtiring, sinab ko‘ring.","demo.hint.s":"Orolni yoki sahifani bosing. Namuna ma’lumotlar.",
"chip.home":"Bosh sahifa","chip.media":"Musiqa","chip.focus":"Fokus","chip.clipboard":"Bufer","chip.reminders":"Eslatmalar","chip.ai":"Agentlar",
"bento.h":"Notchda nimalar yashaydi","bento.p":"O‘nta kichik sahifa, har biri bir bosishda. Birini bosing — demoda ochiladi.",
"b.music":"Musiqa","b.music.d":"Istalgan ilovada nima chalayotgani va qo‘shiq bilan birga harakatlanadigan yumshoq yorug‘lik. O‘chiq, yengil yoki yorqin.",
"b.focus":"Fokus","b.focus.d":"Pomodoro raundlari va bugungi vazifalar yonma-yon.",
"b.ai":"AI agentlar","b.ai.d":"Claude Code nima qilayotganini ko‘ring va rejalarni oroldan tasdiqlang.",
"b.messages":"Xabarlar","b.messages.d":"Kim nima yozgani, xabar kelgan ilova yoki sayt logotipi bilan.","b.messages.s":"Ilovaning o‘z logotipi bilan.",
"b.clipboard":"Bufer","b.clipboard.d":"Oxirgi nusxalar, javondagi fayllar va tezkor qaydlar.",
"b.companions":"Bu yerda kichik do‘st yashaydi","b.companions.d":"O‘nta piksel do‘st Dock bo‘ylab yuradi, oynalaringiz ustida o‘tiradi va nima qilayotganingizga javob beradi. Uchtagacha tanlang.",
"b.reminders":"Eslatmalar","b.reminders.d":"Og‘zaki qanday aytsangiz, shunday yozing. Taqvim va dunyo soatlari ham bor.","b.reminders.s":"Qanday aytsangiz, shunday yozing.",
"b.capture":"Suratga olish","b.capture.d":"Skrinshotlar, ekrandagi matn va telesuflyor.","b.capture.s":"Skrinshot va ekrandagi matn.",
"b.modes":"Rejimlar","b.modes.d":"Butun Mac’ni Ish, Uy, Uyqu yoki Fokus rejimiga o‘tkazing.","b.modes.s":"Ish, Uy, Uyqu yoki Fokus.",
"b.cleaner":"Tozalash","b.cleaner.d":"Nima joy egallayotganini ko‘ring va ko‘rib chiqqach tozalang.","b.cleaner.s":"Nima joy egallayotganini ko‘ring.",
"b.private":"Maxfiy","b.private.d":"Kuzatuv, analitika va reklama yo‘q. Ma’lumotlaringiz Mac’ingizda qoladi.","b.private.s":"Kuzatuv va reklama yo‘q.",
"price.h":"Bitta narx. Doim sizniki.","price.once":"bir marta",
"price.i1":"Hamma imkoniyatlar, hozir va keyin ham","price.i2":"Umrbod yangilanishlar","price.i3":"Bir vaqtda bitta Mac — xohlagan payt ko‘chiring","price.i4":"14 kun ichida pulni qaytarish, savolsiz","price.i3.s":"Bir vaqtda bitta Mac","price.i4.s":"14 kunlik qaytarish",
"price.note":"Polar orqali to‘lov. Litsenziya kaliti emailga keladi.",
"faq.h":"Savollar",
"faq.notch.q":"Notchsiz Mac’da ishlaydimi?","faq.notch.a":"Ha. iMac, tashqi monitor yoki eski MacBook’da orol ekranning yuqori chetiga yopishib turadi. Sozlamalarda suzuvchi uslubni yoki boshqa displeyni tanlash mumkin.",
"faq.activate.q":"Qanday faollashtiraman?","faq.activate.a":"Islang’ni oching va to‘lov qilgan emailingiz hamda litsenziya kalitini kiriting. Kalit Polar chek xatida va <a href=\"https://polar.sh/islang/portal\">xaridor kabinetida</a> bor. 2026-yil 3-dekabrdan oldin olganmisiz? Kalitingiz <a href=\"https://polar.sh/ruziev/portal\">avvalgi kabinetda</a> va ishlashda davom etadi.",
"faq.two.q":"Ikkita Mac’da ishlatsa bo‘ladimi?","faq.two.a":"Bitta litsenziya bir vaqtda bitta Mac’da ishlaydi. Boshqa Mac’ga ko‘chirish uchun Sozlamalar › Akkaunt’dan chiqing.",
"faq.trial.q":"Bepul sinov bormi?","faq.trial.a":"Sinov yo‘q, lekin 14 kun ichida pulni qaytarish bor. Islang sizga mos kelmasa, <a href=\"mailto:r.oybek2001@gmail.com\">bizga yozing</a> — pulingiz qaytariladi.",
"faq.data.q":"Ma’lumotlarimni yig‘asizmi?","faq.data.a":"Yo‘q. Ilovada kuzatuv, analitika va reklama yo‘q. Musiqa, taqvim, bufer, qaydlar va bildirishnomalar Mac’ingizdan chiqmaydi. Islang internetga faqat ob-havo, yangilanishlar, litsenziyani tekshirish va, agar ishlatsangiz, do‘stlar bilan ulashish uchun chiqadi. <a href=\"/privacy/\">Maxfiylik siyosatini</a> o‘qing.",
"faq.perm.q":"Islang qanday ruxsatlar so‘raydi?","faq.perm.a":"Hamma ruxsatlar ixtiyoriy. Faqat keraklisini yoqing — hammasi Mac’ingizda qoladi.",
"faq.macos.q":"Qaysi macOS kerak?","faq.macos.a":"macOS 14 Sonoma yoki yangisi, Apple silicon yoki Intel’da.",
"perm.cal":"Taqvim va Eslatmalar","perm.cal.s":"Keyingi voqealarni ko‘rsatish, yangilarini qo‘shish va siz yoqsangiz eslatmalarni sinxronlash uchun.",
"perm.ax":"Universal kirish","perm.ax.s":"Nusxani oldingi ilovaga joylash va Dock’dagi o‘qilmaganlar belgisini o‘qish uchun.",
"perm.scr":"Ekranni yozish","perm.scr.s":"Skrinshot va ekrandan matn uchun. Matn Mac’ingizda o‘qiladi.",
"perm.mic":"Mikrofon va nutq","perm.mic.s":"Faqat yangi voqeani aytayotganingizda. Hech narsa yozib olinmaydi.",
"perm.cam":"Kamera","perm.cam.s":"Qo‘ng‘iroq oldidan oyna uchun. Faqat siz qarab turganingizda ishlaydi.",
"perm.loc":"Joylashuv","perm.loc.s":"Ob-havo, yomg‘ir va uchrashuvgacha yo‘l vaqti uchun taxminiy joy.",
"perm.not":"Bildirishnomalar","perm.not.s":"Eslatmalar, taymer va fokus raundlari orol yopiq bo‘lsa ham yetib borishi uchun.",
"perm.ae":"Avtomatlashtirish","perm.ae.s":"Music yoki Spotify’ni boshqarish, Mail’ni o‘qish va AI agentga javobni Terminal’da yozish uchun.",
"final.h":"Notchingizga ish bering.",
"foot.copy":"© 2026 Islang · Muallif: Oybek Ruziev","foot.changelog":"O‘zgarishlar","foot.guide":"Qo‘llanma","foot.privacy":"Maxfiylik","foot.terms":"Shartlar","foot.refunds":"Pulni qaytarish","foot.contact":"Aloqa","foot.lang":"Til"
}
};
const nodes = [...document.querySelectorAll('[data-i18n],[data-i18n-html]')];
const en = new Map(nodes.map(n => [n, n.dataset.i18nHtml ? n.innerHTML : n.textContent]));
const sel = document.getElementById('lang');
function apply(l) {
  const d = T[l] || {};
  nodes.forEach(n => {
    const k = n.dataset.i18n || n.dataset.i18nHtml, v = d[k];
    if (n.dataset.i18nHtml) n.innerHTML = v || en.get(n); else n.textContent = v || en.get(n);
  });
  document.documentElement.lang = l;
  if (sel) sel.value = l;
}
let saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
const nav = (navigator.language || 'en').slice(0, 2);
const first = saved || (T[nav] ? nav : 'en');
if (first !== 'en') apply(first); else if (sel) sel.value = 'en';
if (sel) sel.addEventListener('change', () => { apply(sel.value); try { localStorage.setItem('lang', sel.value); } catch (e) {} });
})();
