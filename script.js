// Vizitka sayti uchun JavaScript: tillar, footer yili, rasm, menyu.
// Mavzu (yorugʻ/qorongʻi) kodi theme.js da.
'use strict';

const root = document.documentElement;
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* fayl rejimida bloklangan boʻlishi mumkin */ } },
};

// ---------- Tarjimalar (UZ / RU / EN) ----------
// Matnni oʻzgartirish uchun shu yerdagi qatorlarni tahrirlang.
const I18N = {
  uz: {
    'meta.title': 'Gʻulomnazirov Muslimbek — Data analitik',
    'meta.desc': 'Gʻulomnazirov Muslimbek: data analitik, investitsiya mutaxassisi va metodolog.',
    'lang.label': 'Til',
    'theme.toDark': 'Qorongʻi mavzuga oʻtish',
    'theme.toLight': 'Yorugʻ mavzuga oʻtish',
    'theme.title': 'Mavzuni almashtirish',
    'brand': 'Gʻulomnazirov',
    'name': 'Gʻulomnazirov Muslimbek',
    'nav.services': 'Xizmatlar',
    'nav.projects': 'Loyihalarim',
    'nav.contact': 'Aloqa',
    'hero.badge': 'Statistika qoʻmitasi · Investitsiyalar boʻyicha mutaxassis',
    'hero.title': 'Maʼlumotlardan aniq qarorlargacha.',
    'hero.lead': 'Men — <b>Gʻulomnazirov Muslimbek</b>, data analitik va metodologman. Statistik va investitsion maʼlumotlarni tahlil qilib, ish jarayonlarini avtomatlashtiraman.',
    'hero.cta': 'Bogʻlanish',
    'hero.tools': 'Ishlaydigan vositalarim',
    'svc.eyebrow': 'Xizmatlar',
    'svc.title': 'Nima bilan shugʻullanaman',
    's1.title': 'Ish jarayonlari uchun dasturlar',
    's1.text': 'Takrorlanadigan qoʻl mehnatini avtomatlashtiraman: hisobotlarni yigʻish, maʼlumotlarni tozalash va jadvallarni yangilash uchun dasturlar yarataman.',
    's2.title': 'Maʼlumotlar tahlili',
    's2.text': 'Katta hajmdagi statistik va investitsion maʼlumotlarni tahlil qilib, qaror qabul qilish uchun aniq xulosa va vizualizatsiyalar tayyorlayman.',
    's3.title': 'Statistik hisobotlar monitoringi',
    's3.text': 'Hisobotlarning oʻz vaqtida va toʻgʻri topshirilishini kuzataman, metodologik talablarga mosligini tekshiraman.',
    'tag.excel': 'Excel avtomatlashtirish',
    'tag.method': 'Metodologiya',
    'tag.quality': 'Sifat nazorati',
    'tag.monitoring': 'Monitoring',
    'tag.stats': 'Statistika',
    'tag.viz': 'Vizualizatsiya',
    'proj.eyebrow': 'Portfolio',
    'proj.title': 'Loyihalarim',
    'p1.tag': 'Dashboard',
    'p1.title': 'Investitsiyalar monitoringi dashboardi',
    'p1.text': 'Hududlar kesimida investitsiyalar oʻzlashtirilishini kuzatuvchi interaktiv Power BI paneli.',
    'p2.tag': 'Avtomatlashtirish',
    'p2.title': 'Hisobotlarni avtomatik yigʻish',
    'p2.text': 'Excel fayllaridan maʼlumotlarni yigʻib, tekshirib, yagona bazaga yuklaydigan Python skripti.',
    'p3.tag': 'Tahlil',
    'p3.title': 'Statistik koʻrsatkichlar tahlili',
    'p3.text': 'Asosiy makroiqtisodiy koʻrsatkichlar dinamikasi boʻyicha tahliliy hisobot va vizualizatsiyalar.',
    'contact.eyebrow': 'Aloqa',
    'contact.title': 'Birgalikda ishlaymizmi?',
    'contact.note': 'Savolingiz bormi — yozing, javob beraman.',
    'nav.reviews': 'Fikrlar',
    'nav.faq': 'Savol-javob',
    'p.img': '[rasm]',
    'rev.eyebrow': 'Fikrlar',
    'rev.title': 'Men haqimda fikrlar',
    'r.text': '[Fikr matni]',
    'r.name': '[Ism Familiya]',
    'r.role': '[Lavozim, tashkilot]',
    'faq.eyebrow': 'Savol-javob',
    'faq.title': 'Koʻp beriladigan savollar',
    'q1.q': 'Qanday xizmatlar koʻrsatasiz?',
    'q1.a': 'Uchta yoʻnalishda ishlayman: ish jarayonlarini avtomatlashtiruvchi dasturlar, maʼlumotlar tahlili va statistik hisobotlar monitoringi.',
    'q2.q': 'Qaysi vositalarda ishlaysiz?',
    'q2.a': 'Asosan Python, SQL, Power BI va Excel bilan ishlayman.',
    'q3.q': 'Qanday bogʻlanish mumkin?',
    'q3.a': 'Qoʻngʻiroq qiling yoki Telegramda yozing: kontaktlar pastdagi Aloqa boʻlimida.',
    'q4.q': 'Ish narxi va muddati qancha?',
    'q4.a': '[Javob matni]',
  },
  ru: {
    'meta.title': 'Гуломназиров Муслимбек — дата-аналитик',
    'meta.desc': 'Гуломназиров Муслимбек: дата-аналитик, специалист по инвестициям и методолог.',
    'lang.label': 'Язык',
    'theme.toDark': 'Включить тёмную тему',
    'theme.toLight': 'Включить светлую тему',
    'theme.title': 'Сменить тему',
    'brand': 'Гуломназиров',
    'name': 'Гуломназиров Муслимбек',
    'nav.services': 'Услуги',
    'nav.projects': 'Проекты',
    'nav.contact': 'Контакты',
    'hero.badge': 'Комитет по статистике · Специалист по инвестициям',
    'hero.title': 'От данных — к точным решениям.',
    'hero.lead': 'Я — <b>Гуломназиров Муслимбек</b>, дата-аналитик и методолог. Анализирую статистические и инвестиционные данные и автоматизирую рабочие процессы.',
    'hero.cta': 'Связаться',
    'hero.tools': 'Мои инструменты',
    'svc.eyebrow': 'Услуги',
    'svc.title': 'Чем я занимаюсь',
    's1.title': 'Программы для рабочих процессов',
    's1.text': 'Автоматизирую повторяющийся ручной труд: создаю программы для сбора отчётов, очистки данных и обновления таблиц.',
    's2.title': 'Анализ данных',
    's2.text': 'Анализирую большие объёмы статистических и инвестиционных данных и готовлю чёткие выводы и визуализации для принятия решений.',
    's3.title': 'Мониторинг статистической отчётности',
    's3.text': 'Слежу за тем, чтобы отчёты сдавались вовремя и без ошибок, и проверяю их соответствие методологическим требованиям.',
    'tag.excel': 'Автоматизация Excel',
    'tag.method': 'Методология',
    'tag.quality': 'Контроль качества',
    'tag.monitoring': 'Мониторинг',
    'tag.stats': 'Статистика',
    'tag.viz': 'Визуализация',
    'proj.eyebrow': 'Портфолио',
    'proj.title': 'Мои проекты',
    'p1.tag': 'Дашборд',
    'p1.title': 'Дашборд мониторинга инвестиций',
    'p1.text': 'Интерактивная панель Power BI для отслеживания освоения инвестиций в разрезе регионов.',
    'p2.tag': 'Автоматизация',
    'p2.title': 'Автоматический сбор отчётов',
    'p2.text': 'Скрипт на Python, который собирает данные из файлов Excel, проверяет их и загружает в единую базу.',
    'p3.tag': 'Анализ',
    'p3.title': 'Анализ статистических показателей',
    'p3.text': 'Аналитический отчёт и визуализации динамики основных макроэкономических показателей.',
    'contact.eyebrow': 'Контакты',
    'contact.title': 'Поработаем вместе?',
    'contact.note': 'Есть вопрос? Напишите — я отвечу.',
    'nav.reviews': 'Отзывы',
    'nav.faq': 'Вопросы',
    'p.img': '[фото]',
    'rev.eyebrow': 'Отзывы',
    'rev.title': 'Отзывы обо мне',
    'r.text': '[Текст отзыва]',
    'r.name': '[Имя Фамилия]',
    'r.role': '[Должность, организация]',
    'faq.eyebrow': 'Вопросы и ответы',
    'faq.title': 'Частые вопросы',
    'q1.q': 'Какие услуги вы оказываете?',
    'q1.a': 'Работаю в трёх направлениях: программы для автоматизации рабочих процессов, анализ данных и мониторинг статистической отчётности.',
    'q2.q': 'С какими инструментами вы работаете?',
    'q2.a': 'В основном с Python, SQL, Power BI и Excel.',
    'q3.q': 'Как с вами связаться?',
    'q3.a': 'Позвоните или напишите в Telegram: контакты в разделе «Контакты» ниже.',
    'q4.q': 'Сколько стоит работа и какие сроки?',
    'q4.a': '[Текст ответа]',
  },
  en: {
    'meta.title': 'Muslimbek Gulomnazirov — Data Analyst',
    'meta.desc': 'Muslimbek Gulomnazirov: data analyst, investment specialist and methodologist.',
    'lang.label': 'Language',
    'theme.toDark': 'Switch to dark theme',
    'theme.toLight': 'Switch to light theme',
    'theme.title': 'Change theme',
    'brand': 'Gulomnazirov',
    'name': 'Muslimbek Gulomnazirov',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'hero.badge': 'Statistics Committee · Investment specialist',
    'hero.title': 'From data to clear decisions.',
    'hero.lead': 'I’m <b>Muslimbek Gulomnazirov</b>, a data analyst and methodologist. I analyse statistical and investment data and automate everyday workflows.',
    'hero.cta': 'Get in touch',
    'hero.tools': 'Tools I use',
    'svc.eyebrow': 'Services',
    'svc.title': 'What I do',
    's1.title': 'Workflow automation tools',
    's1.text': 'I automate repetitive manual work, building tools that collect reports, clean data and keep spreadsheets up to date.',
    's2.title': 'Data analysis',
    's2.text': 'I analyse large volumes of statistical and investment data and turn them into clear findings and visualisations for decision-making.',
    's3.title': 'Statistical reporting monitoring',
    's3.text': 'I make sure reports are submitted on time and without errors, and check that they meet methodological requirements.',
    'tag.excel': 'Excel automation',
    'tag.method': 'Methodology',
    'tag.quality': 'Quality control',
    'tag.monitoring': 'Monitoring',
    'tag.stats': 'Statistics',
    'tag.viz': 'Visualisation',
    'proj.eyebrow': 'Portfolio',
    'proj.title': 'My projects',
    'p1.tag': 'Dashboard',
    'p1.title': 'Investment monitoring dashboard',
    'p1.text': 'An interactive Power BI dashboard that tracks investment progress by region.',
    'p2.tag': 'Automation',
    'p2.title': 'Automated report collection',
    'p2.text': 'A Python script that collects data from Excel files, validates it and loads it into a single database.',
    'p3.tag': 'Analysis',
    'p3.title': 'Statistical indicators analysis',
    'p3.text': 'An analytical report with visualisations of trends in key macroeconomic indicators.',
    'contact.eyebrow': 'Contact',
    'contact.title': 'Shall we work together?',
    'contact.note': 'Have a question? Write to me and I’ll reply.',
    'nav.reviews': 'Reviews',
    'nav.faq': 'FAQ',
    'p.img': '[image]',
    'rev.eyebrow': 'Reviews',
    'rev.title': 'What people say about me',
    'r.text': '[Review text]',
    'r.name': '[Full name]',
    'r.role': '[Position, organisation]',
    'faq.eyebrow': 'FAQ',
    'faq.title': 'Frequently asked questions',
    'q1.q': 'What services do you offer?',
    'q1.a': 'I work in three areas: workflow automation tools, data analysis and statistical reporting monitoring.',
    'q2.q': 'Which tools do you use?',
    'q2.a': 'Mainly Python, SQL, Power BI and Excel.',
    'q3.q': 'How can I contact you?',
    'q3.a': 'Call me or message me on Telegram: the details are in the Contact section below.',
    'q4.q': 'What are your rates and timelines?',
    'q4.a': '[Answer text]',
  },
};

const LANG_KEY = 'vizitka-lang';
let lang = I18N[store.get(LANG_KEY)] ? store.get(LANG_KEY) : 'uz';
const t = (k) => I18N[lang][k] ?? I18N.uz[k] ?? '';

// Sahifa chizilishidan oldin: til
root.lang = lang;

function applyLang() {
  root.lang = lang;
  document.title = t('meta.title');
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = t('meta.desc');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  document.querySelectorAll('.lang [data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  if (window.siteTheme) window.siteTheme.sync(t);
}

document.addEventListener('DOMContentLoaded', () => {
  applyLang();

  // Til tugmalari
  document.querySelectorAll('.lang [data-lang]').forEach((b) => {
    b.addEventListener('click', () => {
      lang = b.dataset.lang;
      store.set(LANG_KEY, lang);
      applyLang();
    });
  });

  // Joriy yilni footerga yozish
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Rasm topilmasa, bosh harflar (GM) koʻrsatiladi
  const photo = document.querySelector('.hero-photo');
  const img = photo && photo.querySelector('img');
  if (img) {
    const fail = () => photo.classList.add('no-img');
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener('error', fail);
  }

  // Scroll qilinganda menyu ostiga chiziq
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Scroll qilganda boʻlimlar yumshoq paydo boʻladi (bir marta)
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('main .eyebrow, main h2, .service, .grid, .faq-list, .contact .btns, .note')
      .forEach((el) => { el.classList.add('reveal'); io.observe(el); });
  }
});
