// Page language: English is written in the HTML; Russian and Uzbek come from here.
(() => {
const MD = '<img class="miso-d" src="/img/p/miso-happy.webp" alt="" width="90" height="77">';
const MM = '<img class="miso-m" src="/img/p/miso-happy.webp" alt="" width="67" height="58">';
const T = {
ru: {
"skip":"Перейти к содержимому",
"nav.changelog":"Изменения","nav.faq":"Вопросы","nav.download":"Скачать",
"hero.h1":"Dynamic Island для <span class=\"perch\">Mac," + MM + MD + "</span><br class=\"d\"> с крошечным другом.",
"hero.p":"Музыка, фокус, буфер обмена, напоминания и ИИ-агенты — прямо в вырезе MacBook, стоит только навести курсор. И пиксельный друг рядом.",
"cta.buy":"Купить за $4.99","cta.dl":"Скачать для Mac",
"meta.os":"macOS 14 или новее","meta.once":"Разовая покупка","meta.one":"Одна лицензия — один Mac",
"demo.cap":"Попробуйте: наведите курсор на вырез и покликайте. Это настоящий остров с примерами данных.","demo.capm":"Нажмите на остров и покликайте.",
"b.a":"Друг в вашем вырезе","b.a.d":"Десять пиксельных питомцев. Спят, пока вы отдыхаете, танцуют под музыку и радуются, когда раунд фокуса закончен.","b.a.s":"Десять пиксельных питомцев. Спят, танцуют под музыку и радуются концу раунда.",
"b.music":"Музыка","b.music.d":"Пауза, следующий трек и перемотка, не отрываясь от дела.",
"b.focus":"Фокус","b.focus.d":"Таймер помидоро над вашей работой, с задачами и сериями.",
"b.ai":"Ваши ИИ-агенты","b.ai.d":"Видно, когда Claude Code или Codex ждут вас, — отвечайте прямо из выреза.",
"b.clip":"Буфер и полка","b.clip.d":"Всё, что вы копировали, и полка, куда можно бросить файлы.",
"b.rem":"Напоминания и часы",
"b.cap":"Снимки","b.cap.d":"Скриншоты, запись экрана и текст с любого места на экране.",
"b.price.d":"Один раз — и навсегда ваш.\nОдна лицензия — один Mac.","b.price.btn":"Купить Islang",
"final.h":"Подарите вырезу<br class=\"m\"> друга.","final.p":"Заплатите один раз — и Islang ваш на этом Mac.",
"foot.faq":"Вопросы","foot.guide":"Гид","foot.changelog":"Изменения","foot.terms":"Условия","foot.privacy":"Конфиденциальность","foot.refunds":"Возвраты","foot.portal":"Управление лицензией","foot.lang":"Язык"
},
uz: {
"skip":"Asosiy qismga o‘tish",
"nav.changelog":"O‘zgarishlar","nav.faq":"Savollar","nav.download":"Yuklab olish",
"hero.h1":"Mac uchun Dynamic <span class=\"perch\">Island," + MM + MD + "</span><br class=\"d\"> ichida kichkina do‘st bilan.",
"hero.p":"Musiqa, fokus, bufer, eslatmalar va AI agentlar MacBook notchida — sichqonchani olib borsangiz bas. Yoningizda esa piksel do‘st.",
"cta.buy":"$4.99 ga sotib olish","cta.dl":"Mac uchun yuklab olish",
"meta.os":"macOS 14 yoki yangisi","meta.once":"Bir martalik to‘lov","meta.one":"Bitta litsenziya — bitta Mac",
"demo.cap":"Sinab ko‘ring: notchga olib boring va bosib ko‘ring. Bu namunaviy ma’lumotli haqiqiy orol.","demo.capm":"Orolga bosing va sinab ko‘ring.",
"b.a":"Notchingizdagi do‘st","b.a.d":"O‘nta piksel do‘st. Dam olganingizda uxlaydi, musiqangizga raqs tushadi va fokus raundi tugaganda quvonadi.","b.a.s":"O‘nta piksel do‘st. Uxlaydi, musiqaga raqs tushadi va raund tugaganda quvonadi.",
"b.music":"Musiqa","b.music.d":"Ishingizdan chalg‘imay to‘xtating, keyingisiga o‘ting va o‘rang.",
"b.focus":"Fokus","b.focus.d":"Ishingiz ustidagi pomodoro taymer, vazifalar va ketma-ket kunlar bilan.",
"b.ai":"AI agentlaringiz","b.ai.d":"Claude Code yoki Codex sizni kutayotganini ko‘ring va notchdan javob bering.",
"b.clip":"Bufer va javon","b.clip.d":"Nusxalagan hamma narsangiz va fayllarni tashlab qo‘yish uchun javon.",
"b.rem":"Eslatmalar va soatlar",
"b.cap":"Suratga olish","b.cap.d":"Skrinshot, ekran yozuvi va ekrandagi istalgan matn.",
"b.price.d":"Bir marta to‘lang — sizniki bo‘ladi.\nBitta litsenziya — bitta Mac.","b.price.btn":"Islang’ni olish",
"final.h":"Notchingizga<br class=\"m\"> do‘st sovg‘a qiling.","final.p":"Bir marta to‘lang — Islang shu Mac’da sizniki.",
"foot.faq":"Savollar","foot.guide":"Qo‘llanmalar","foot.changelog":"O‘zgarishlar","foot.terms":"Shartlar","foot.privacy":"Maxfiylik","foot.refunds":"Pulni qaytarish","foot.portal":"Litsenziyani boshqarish","foot.lang":"Til"
}
};
const X = window.ISLANG_EXTRA || {};
for (const l in X) T[l] = Object.assign(T[l] || {}, X[l]);
window.ISLANG_I18N = T;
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
const q = new URLSearchParams(location.search).get('lang');
const nav = (navigator.language || 'en').slice(0, 2);
const first = (q && (T[q] || q === 'en')) ? q : (saved || (T[nav] ? nav : 'en'));
if (first !== 'en') apply(first); else if (sel) sel.value = 'en';
if (sel) sel.addEventListener('change', () => { apply(sel.value); try { localStorage.setItem('lang', sel.value); } catch (e) {} });
})();
