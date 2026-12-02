// Page language: English is written in the HTML; Russian and Uzbek come from here.
(()=>{
const T={
ru:{"nav.features":"Возможности","nav.new":"Новое","nav.pets":"Питомцы","nav.pricing":"Цена","nav.faq":"Вопросы",
"hero.h1":"Ваш вырез,<br><em>наконец живой.</em>","hero.lead":"Islang превращает чёрную полоску вверху Mac в живой остров. Музыка, встречи, фокус и AirPods — прямо там, куда вы и так смотрите.",
"hero.fine":"Один раз $4.99. Apple silicon и Intel. macOS 14 и новее, с вырезом и без.",
"fact.price":"один раз, без подписки","fact.size":"загрузка","fact.track":"трекеров и рекламы","fact.langs":"языков",
"feat.h":"Что живёт в вырезе","tag.updated":"Обновлено",
"new.h":"Новое в 0.32","new.p":"Фоны для открытого острова и плеер, в котором остались только работающие кнопки. Каждая картинка ниже — настоящий скриншот приложения.","new.bg":"Фоны","new.bg.s":"Семь рисунков, симметричных относительно выреза, или ваше фото. Карточки становятся тёмным стеклом, и текст легко читать.","new.pl":"Плеер только с рабочими кнопками","new.pl.s":"Перемешивание и повтор для Apple Music и Spotify, «избранное» для Apple Music. Кнопки, которыми плеер не управляется, скрыты, а включённые подсвечены.","new.prev":"А ещё с версии 0.31",
"new.world":"Часы мира","new.world.s":"До восьми городов. Наведите на полоску — увидите время в каждом городе.",
"new.timer":"Таймер, который звенит","new.timer.s":"От 5 до 60 минут. В конце под вырезом звенит маленький будильник.",
"new.mark":"Пометки на скриншотах","new.mark.s":"Стрелки, рамки, текст, обрезка и сплошной чёрный, чтобы скрыть лишнее.",
"new.cal":"События обычными словами","new.cal.s":"Напишите или скажите «завтра в 15:00 звонок с Анной». Делитесь свободным временем текстом или картинкой.",
"new.keys":"Свои сочетания клавиш","new.keys.s":"Назначьте клавиши любому инструменту: текст с экрана, таймер, заметки, пипетка и другие.",
"new.sys":"Mac как на ладони","new.sys.s":"Каждое ядро процессора, нагрузка на память и скорость сети.",
"also.1":"Копируйте текст с любой части экрана","also.2":"Телесуфлёр под камерой, невидимый при показе экрана","also.3":"План утром, итоги вечером","also.4":"Предупреждения о дожде и °C/°F","also.5":"Синхронизация с Напоминаниями Apple","also.6":"Лимиты тарифов Codex и Claude","also.7":"Непрочитанное из Dock","also.8":"Узбекский, немецкий, испанский и японский",
"who.h":"Для того, как вы работаете","who.dev":"Разработчики","who.dev.s":"Видно, когда Claude Code или Codex ждут вас. Отвечайте прямо из выреза и следите за лимитами.",
"who.des":"Дизайнеры","who.des.s":"Пипетка, образцы hex-цветов, пометки на скриншотах и текст из любой картинки.",
"who.stu":"Студенты","who.stu.s":"Помодоро, звенящий таймер, фоновые звуки и мягкое напоминание, если чат отвлекает.",
"who.rem":"Удалённые команды","who.rem.s":"Входите на звонки вовремя, проверяйте камеру и видите рабочие часы коллег.",
"buy.h":"Три шага, около минуты","buy.1":"Купите","buy.1s":"Один раз $4.99 картой или Apple Pay через Polar.","buy.2":"Получите ключ","buy.2s":"Он придёт на почту за минуту. Его также видно в портале Polar.","buy.3":"Вставьте в Islang","buy.3s":"Настройки → Аккаунт: почта и ключ. Готово.","seen":"О нас писали",
"perm.h":"Что просит Islang и зачем","perm.p":"Все разрешения необязательны. Включайте только нужное — всё остаётся на вашем Mac.",
"perm.cal":"Календари и Напоминания","perm.cal.s":"Чтобы показывать события, добавлять новые и синхронизировать напоминания, если вы это включите.",
"perm.ax":"Универсальный доступ","perm.ax.s":"Чтобы вставлять копию туда, где вы были, и читать значки непрочитанного в Dock.",
"perm.scr":"Запись экрана","perm.scr.s":"Для скриншотов и текста с экрана. Текст распознаётся на вашем Mac.",
"perm.mic":"Микрофон и речь","perm.mic.s":"Только пока вы диктуете новое событие. Ничего не записывается.",
"perm.cam":"Камера","perm.cam.s":"Для зеркала перед звонком. Работает, только пока вы смотрите.",
"perm.loc":"Геопозиция","perm.loc.s":"Примерное место для погоды, дождя и времени в пути до встречи.",
"perm.not":"Уведомления","perm.not.s":"Чтобы напоминания, таймер и раунды фокуса доходили, даже когда остров закрыт.","perm.ae":"Автоматизация","perm.ae.s":"Чтобы управлять Музыкой или Spotify, читать Почту и печатать ответ ИИ-агенту в Терминале."},
uz:{"nav.features":"Imkoniyatlar","nav.new":"Yangi","nav.pets":"Uy hayvonlari","nav.pricing":"Narx","nav.faq":"Savollar",
"hero.h1":"Notchingiz<br><em>nihoyat jonlandi.</em>","hero.lead":"Islang Mac tepasidagi qora chiziqni jonli orolga aylantiradi. Musiqa, uchrashuvlar, fokus va AirPods — ko‘zingiz tushadigan joyda.",
"hero.fine":"Bir marta $4.99. Apple silicon va Intel. macOS 14 va undan yangi, notchli va notchsiz.",
"fact.price":"bir marta, obunasiz","fact.size":"yuklab olish","fact.track":"kuzatuv va reklama","fact.langs":"til",
"feat.h":"Notchda nimalar yashaydi","tag.updated":"Yangilandi",
"new.h":"0.32 dagi yangiliklar","new.p":"Ochiq orol uchun fonlar va faqat ishlaydigan tugmalarni ko‘rsatadigan pleer. Pastdagi har bir rasm — ilovaning haqiqiy skrinshoti.","new.bg":"Fonlar","new.bg.s":"Notch atrofida simmetrik yettita rasm yoki o‘zingizning suratingiz. Kartalar to‘q shishaga aylanadi, matn oson o‘qiladi.","new.pl":"Faqat ishlaydigan tugmalari bor pleer","new.pl.s":"Apple Music va Spotify uchun aralashtirish va takrorlash, Apple Music uchun sevimli. Pleer boshqara olmaydigan tugmalar yashiriladi, yoqilganlari esa ajralib turadi.","new.prev":"0.31 dan beri yana",
"new.world":"Dunyo soatlari","new.world.s":"Sakkiztagacha shahar. Chiziq ustiga olib boring — har bir shahardagi vaqt ko‘rinadi.",
"new.timer":"Jiringlaydigan taymer","new.timer.s":"5 dan 60 daqiqagacha. Tugaganda notch ostida kichik soat jiringlaydi.",
"new.mark":"Skrinshotga belgilar","new.mark.s":"Strelka, ramka, matn, kesish va keraksiz joyni to‘liq qora bilan yashirish.",
"new.cal":"Voqealar oddiy so‘z bilan","new.cal.s":"“ertaga soat 15:00 da Anna bilan qo‘ng‘iroq” deb yozing yoki ayting. Bo‘sh vaqtingizni matn yoki rasm qilib ulashing.",
"new.keys":"O‘zingizning tugmalaringiz","new.keys.s":"Har bir asbobga tugma yozing: ekrandan matn, taymer, eslatmalar, rang olish va boshqalar.",
"new.sys":"Mac kaftingizda","new.sys.s":"Har bir protsessor yadrosi, xotira bosimi va tarmoq tezligi.",
"also.1":"Ekranning istalgan joyidan matn nusxalash","also.2":"Kamera ostida teleprompter, ekran ulashganda ko‘rinmaydi","also.3":"Ertalab reja, kechqurun xulosa","also.4":"Yomg‘ir ogohlantirishi va °C/°F","also.5":"Apple Reminders bilan sinxron","also.6":"Codex va Claude tarif limitlari","also.7":"Dock’dagi o‘qilmaganlar","also.8":"O‘zbek, nemis, ispan va yapon tillari",
"who.h":"Siz qanday ishlasangiz, shunga mos","who.dev":"Dasturchilar","who.dev.s":"Claude Code yoki Codex sizni kutayotganini ko‘rasiz, notchdan javob berasiz va limitlarni kuzatasiz.",
"who.des":"Dizaynerlar","who.des.s":"Rang olish, hex namunalar, skrinshotga belgilar va istalgan rasmdan matn.",
"who.stu":"Talabalar","who.stu.s":"Pomodoro, jiringlaydigan taymer, fon tovushlari va chat chalg‘itganda yumshoq eslatma.",
"who.rem":"Masofaviy jamoalar","who.rem.s":"Qo‘ng‘iroqlarga o‘z vaqtida kiring, avval kamerani tekshiring va hamkasblarning ish soatlarini ko‘ring.",
"buy.h":"Uch qadam, bir daqiqacha","buy.1":"Sotib oling","buy.1s":"Polar orqali karta yoki Apple Pay bilan bir marta $4.99.","buy.2":"Kalitni oling","buy.2s":"Bir daqiqada emailga keladi. Polar portalida ham bor.","buy.3":"Islang’ga joylang","buy.3s":"Sozlamalar → Hisob: email va kalit. Tamom.","seen":"Biz haqimizda",
"perm.h":"Islang nima so‘raydi va nima uchun","perm.p":"Hamma ruxsatlar ixtiyoriy. Faqat keraklisini yoqing — hammasi Mac’ingizda qoladi.",
"perm.cal":"Taqvim va Eslatmalar","perm.cal.s":"Keyingi voqealarni ko‘rsatish, yangilarini qo‘shish va siz yoqsangiz eslatmalarni sinxronlash uchun.",
"perm.ax":"Universal kirish","perm.ax.s":"Nusxani oldingi ilovaga joylash va Dock’dagi o‘qilmaganlar belgisini o‘qish uchun.",
"perm.scr":"Ekranni yozish","perm.scr.s":"Skrinshot va ekrandan matn uchun. Matn Mac’ingizda o‘qiladi.",
"perm.mic":"Mikrofon va nutq","perm.mic.s":"Faqat yangi voqeani aytayotganingizda. Hech narsa yozib olinmaydi.",
"perm.cam":"Kamera","perm.cam.s":"Qo‘ng‘iroq oldidan oyna uchun. Faqat siz qarab turganingizda ishlaydi.",
"perm.loc":"Joylashuv","perm.loc.s":"Ob-havo, yomg‘ir va uchrashuvgacha yo‘l vaqti uchun taxminiy joy.",
"perm.not":"Bildirishnomalar","perm.not.s":"Eslatmalar, taymer va fokus raundlari orol yopiq bo‘lsa ham yetib borishi uchun.","perm.ae":"Avtomatlashtirish","perm.ae.s":"Music yoki Spotify’ni boshqarish, Mail’ni o‘qish va AI agentga javobni Terminal’da yozish uchun."}
};
const nodes=[...document.querySelectorAll('[data-i18n],[data-i18n-html]')];
const en=new Map(nodes.map(n=>[n,n.dataset.i18nHtml?n.innerHTML:n.textContent]));
function apply(l){
  const d=T[l]||{};
  nodes.forEach(n=>{const k=n.dataset.i18n||n.dataset.i18nHtml,v=d[k];
    if(n.dataset.i18nHtml)n.innerHTML=v||en.get(n);else n.textContent=v||en.get(n);});
  document.documentElement.lang=l;
  document.querySelectorAll('.langs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));
}
let saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
const nav=(navigator.language||'en').slice(0,2);
const first=saved||(T[nav]?nav:'en');
if(first!=='en')apply(first);
document.querySelectorAll('.langs button').forEach(b=>b.addEventListener('click',()=>{apply(b.dataset.lang);try{localStorage.setItem('lang',b.dataset.lang)}catch(e){}}));
})();
