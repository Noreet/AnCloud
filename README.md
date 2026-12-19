# AnCloud

<div align="center">

**موقع سيرة ذاتية ومعرض مشاريع Frontend متعدد اللغات**

[العربية](#العربية) · [English](#english) · [Deutsch](#deutsch)

[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-181717?style=for-the-badge&logo=github)](https://noreet.github.io/AnCloud/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

</div>

---

## العربية

### نبذة

AnCloud هو موقع سيرة ذاتية احترافي، صُمم ليعرض معلومات عبد الله نصري المهنية والتعليمية، مع واجهة Frontend متجاوبة وثلاث لغات، ودعم للوضع الفاتح والداكن، وروابط لمشاريع متخصصة.

المشروع مبني بتقنيات الويب الأساسية ويعمل مباشرة على GitHub Pages دون الحاجة إلى إطار عمل أو عملية بناء.

### المعاينة

- **الموقع المباشر:** [noreet.github.io/AnCloud](https://noreet.github.io/AnCloud/)
- **الصفحة الرئيسية:** [main.html](https://noreet.github.io/AnCloud/main.html)
- **LinkedIn:** [linkedin.com/in/abdullah-nasri](https://linkedin.com/in/abdullah-nasri)

### المميزات

- واجهة متجاوبة تعمل على الشاشات الصغيرة والكبيرة
- دعم كامل للغات العربية والألمانية والإنجليزية
- وضعان للمظهر: فاتح وداكن
- عرض حالة الطقس في برلين عبر واجهة خارجية
- ساعة بتوقيت برلين
- قسم الخبرات، التعليم، المهارات والاهتمامات
- رسالة موافقة للكوكيز والتخزين الخارجي وإدارة الخصوصية
- تنزيل السيرة الذاتية بصيغة PDF
- نظام حماية بكلمة مرور لروابط ومعلومات محددة
- صفحات منفصلة للشروط القانونية، مثل الخصوصية والإشعار القانوني

### التقنيات المستخدمة

| التقنية | الاستخدام |
|---|---|
| HTML5 | هيكل الصفحات والمحتوى |
| CSS3 | التنسيق، التخطيط المتجاوب والثيمات |
| JavaScript | الترجمة، الثيمات، الساعات، التفاعلات والربط |
| Firebase | التحقق من البيانات المحمية |
| Firestore | جلب البيانات المقيدة بعد كلمة المرور |
| Open-Meteo | عرض حالة الطقس في برلين |
| Font Awesome | الأيقونات |
| GitHub Pages | الاستضافة والنشر |

### هيكل المشروع

```text
AnCloud/
├── main.html               # النسخة الأساسية للصفحة الرئيسية
├── Anmain.html             # نسخة موازية لواجهة السيرة الذاتية
├── style.css               # أنماط الموقع والمتغيرات والثيمات
├── app.js                  # الترجمة والوظائف والتكاملات
├── css/                    # ملفات Font Awesome المحلية
├── webfonts/               # خطوط وأصول Font Awesome
├── new/                    # ملفات المشاريع والسير الذاتية وصفحات الخصوصية
├── old/                    # النسخ والمواد القديمة
└── *.pdf                   # نسخ قابلة للتحميل من السيرة الذاتية
```

### تشغيل المشروع محليًا

لا توجد أي متطلبات تثبيت أو حزم:

```bash
git clone https://github.com/Noreet/AnCloud.git
cd AnCloud
git switch web

# افتح main.html في المتصفح مباشرة،
# أو شغّل خادمًا محليًا بسيطًا:
python3 -m http.server 8080
```

ثم افتح:

```text
http://localhost:8080/main.html
```

### الخصوصية والبيانات

- يتم استخدام Local Storage لحفظ الموافقة والتفضيلات الاختيارية.
- لا تتكرر بيانات الطقس أو حفظ التفضيلات إلا بعد الموافقة المناسبة.
- تتضمن الملفات صفحات منفصلة لسياسة الخصوصية والإشعار القانوني.
- يرجى مراجعة إعدادات Firebase والقيود الأمنية وقواعد Firestore قبل استخدام أي بيئة إنتاجية جديدة.

### المحتوى المهني

- مهندس تكامل أنظمة
- تجربة في تطوير Widgets وربط APIs
- Angular و TypeScript و JavaScript
- HTML و CSS و SQL
- Docker و Linux و Git
- MySQL و Postman و Jira
- دعم الناشرين والتكامل التقني للعملاء الدوليين

---

## English

### Overview

AnCloud is a professional CV and frontend portfolio website for Abdullah Nasri. It includes multilingual content, responsive layouts, light/dark themes, Berlin weather and clock widgets, protected project links, and downloadable CV documents.

The project is built with plain HTML, CSS, and JavaScript and can be hosted directly with GitHub Pages.

### Live Preview

- **Website:** [noreet.github.io/AnCloud](https://noreet.github.io/AnCloud/)
- **Main page:** [main.html](https://noreet.github.io/AnCloud/main.html)
- **LinkedIn:** [linkedin.com/in/abdullah-nasri](https://linkedin.com/in/abdullah-nasri)

### Key Features

- Responsive and print-friendly CV layout
- Arabic, English, and German translations
- Light and dark themes
- Berlin local time and live weather
- Password-protected personal details and project links
- Firebase/Firestore secured content
- Cookie and privacy consent management
- Separate privacy and legal notice pages
- Frontend project demos

### Local Development

```bash
git clone https://github.com/Noreet/AnCloud.git
cd AnCloud
git switch web
python3 -m http.server 8080
```

Open `http://localhost:8080/main.html`.

---

## Deutsch

### Überblick

AnCloud ist eine professionelle Lebenslauf- und Frontend-Portfoliowebsite für Abdullah Nasri. Die Website bietet mehrsprachige Inhalte, responsive Darstellung, helle und dunkle Designs, eine Berliner Uhr sowie Wetteranzeige und geschützte Projektlinks.

Die Anwendung verwendet HTML, CSS und JavaScript und wird direkt über GitHub Pages bereitgestellt.

### Vorschau

- **Website:** [noreet.github.io/AnCloud](https://noreet.github.io/AnCloud/)
- **Hauptseite:** [main.html](https://noreet.github.io/AnCloud/main.html)
- **LinkedIn:** [linkedin.com/in/abdullah-nasri](https://linkedin.com/in/abdullah-nasri)

### Funktionen

- Responsive und druckoptimierte Darstellung
- Deutsch, Englisch und Arabisch
- Light- und Dark-Mode
- Berliner Uhrzeit und Live-Wetter
- Passwortgeschützte persönliche Angaben und Projektlinks
- Firebase-/Firestore-Integration
- Datenschutz- und Cookie-Einstellungen
- Separate Seiten für Datenschutz und Impressum
- Frontend-Projektdemos

## Kontakt

- **E-Mail:** [nasri.abdullah1@outlook.com](mailto:nasri.abdullah1@outlook.com)
- **LinkedIn:** [linkedin.com/in/abdullah-nasri](https://linkedin.com/in/abdullah-nasri)
- **GitHub:** [github.com/Noreet](https://github.com/Noreet)
