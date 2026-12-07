# CLAUDE.md — Gʻulomnazirov Muslimbek vizitka sayti

## Loyiha nima
- Shaxsiy vizitka sayt: Gʻulomnazirov Muslimbek, data analitik va metodolog (Statistika qoʻmitasi, investitsiyalar).
- Kim uchun: ish beruvchi va mijozlar — xizmatlarni koʻrib, telefon yoki Telegram orqali bogʻlanishi uchun.
- Bo'limlar: Hero (assets/rasm.jpeg), Xizmatlar (3 ta), Loyihalarim (3 karta), Aloqa, footer.
- Tillar: UZ (asosiy), RU, EN — matnlar script.js dagi tarjimalarda (`data-i18n`).

## Uslub qoidalari
- Ranglar: fon #f4efe8, karta #fdfbf7, matn #1c1712, aksent #9c4a26; hero foni #2a1611.
- Qorongʻi mavzu bor (`data-theme=dark`): har yangi rang ikkala mavzuda ham ishlasin.
- Shriftlar: sarlavhalar Source Serif 4, matn Inter. Ranglarni `:root` oʻzgaruvchilaridan ol.
- Ohang: qisqa, samimiy, ishonchli; oshirib yubormasdan, aniq foyda haqida.
- Oddiylik: koʻp boʻsh joy, oddiy SVG ikonkalar, ortiqcha bezaksiz; animatsiya faqat yengil va tez (scroll’da paydo boʻlish, hover, akkordeon, hero sarlavhasi).

## Texnik chegaralar
- Tuzilma: index.html, styles.css, script.js (tillar), theme.js (mavzu), assets/ (rasmlar). Yangi fayl qoʻshma.
- Kutubxona/framework yoʻq: sof HTML, CSS, JS. Tashqi resurs faqat Google Fonts.
- Mobil moslik (860px, 560px) va `prefers-reduced-motion` saqlanadi.
- Sayt Netlify'ga joylangan; `.netlify/` ga soʻramasdan tegma.

## Ish qoidalari
- Qurishdan oldin qisqa reja koʻrsat va tasdiq kut.
- Kichik qadamlar: bir vaqtda bitta boʻlim yoki bitta oʻzgarish.
- Matn oʻzgarsa, uchala tilda (UZ, RU, EN) ham yangila.
- Maʼlumotni oʻzingdan oʻylab topma: faqat saytda bor yoki men aytgan narsa.
- Parol, kalit yoki token hech qachon yozilmaydi.
- Commit izohi oʻzbekcha va tushunarli boʻlsin: sarlavhada nima va nima uchun oʻzgargani oddiy soʻzlar bilan yoziladi ("rasm almashdi" yoki "Revert ..." kabi qisqa, nomaʼlum nomlar emas). Kerak boʻlsa, ostida 1–2 qator izoh: qaysi fayl va nima maqsadda. Bir necha kundan keyin oʻqiganda ham tushunarli boʻlsin.
