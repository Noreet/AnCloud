# AnCloud

<div align="center">

**A professional multilingual CV and frontend portfolio website**

[English](#english) · [Deutsch](#deutsch) · [العربية](#العربية)

[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-181717?style=for-the-badge&logo=github)](https://noreet.github.io/AnCloud/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

</div>

---

## English

### Overview

AnCloud is a professional CV and frontend portfolio website for **Abdullah Nasri**, an Integration Engineer and IT application development specialist. It presents professional experience, education, technical skills, languages, interests, and downloadable CV documents in a responsive and accessible interface.

The project is built with plain HTML, CSS, and JavaScript. It does not require a framework or build process and can be hosted directly with GitHub Pages.

### Live Preview

- **Website:** [noreet.github.io/AnCloud](https://noreet.github.io/AnCloud/)
- **Main page:** [main.html](https://noreet.github.io/AnCloud/Anmain.html)
- **LinkedIn:** [linkedin.com/in/abdullah-nasri](https://linkedin.com/in/abdullah-nasri)
- **GitHub:** [github.com/Noreet](https://github.com/Noreet)

### Project Features

- Responsive CV layout for desktop, tablet, and mobile devices
- Arabic, English, and German content
- Light and dark interface themes
- Berlin local time and live weather widgets
- Password-protected personal information and project links
- Firebase and Firestore integration for secured content
- Privacy-consent and local-storage preference management
- Separate privacy policy and legal notice pages
- Print-friendly layout and downloadable PDF CV files
- Frontend project demos and external professional links

### Professional Profile

- Integration and application development
- Widget creation and customization
- REST API integration and technical support
- Angular and TypeScript development
- JavaScript, HTML, and CSS
- PHP and Node.js
- MySQL and relational database concepts
- Docker, Linux, Git, Jira, Postman, and GitLab
- Collaboration with technical account managers and international publishers
- Physics background with analytical and experimental problem-solving skills

### Languages

| Language | Level |
|---|---|
| Arabic | Native |
| German | B2 – Good |
| English | Very good |

### Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and semantic CV content |
| CSS3 | Responsive layout, components, themes, and print styling |
| JavaScript | Translations, navigation, clock, widgets, and interactions |
| Firebase | Authentication of access to secured content |
| Firestore | Retrieval of password-protected data |
| Open-Meteo | Live Berlin temperature information |
| Font Awesome | Interface and navigation icons |
| GitHub Pages | Hosting and deployment |

### Project Structure

```text
AnCloud/
├── main.html               # Main portfolio and CV page
├── Anmain.html             # Parallel main-page implementation
├── style.css               # Layout, components, themes, and responsive styles
├── app.js                  # Translations and application integrations
├── css/                    # Local Font Awesome stylesheets
├── webfonts/               # Local Font Awesome font assets
├── new/                    # Project demos, CV PDFs, and legal pages
├── old/                    # Previous versions and archived material
└── *.pdf                   # Downloadable CV documents
```

### Main Content

- **About:** Professional summary, competencies, working values, and interests
- **Experience:** Integration engineering, technical support, physics laboratory work, and other professional activities
- **Education:** Web development training, physics degree, school education, and professional certificates
- **Languages:** Arabic, German, and English
- **Projects:** Demonstrations protected through the project password gate
- **Legal:** Impressum, Datenschutz, and cookie information

### Local Development

No package installation or build step is required:

```bash
git clone https://github.com/Noreet/AnCloud.git
cd AnCloud
git switch web
python3 -m http.server 8080
```

Open `http://localhost:8080/Anmain.html`.

To keep the application in a static-only setup, you may open `main.html` directly in a browser. A local server is recommended for the most reliable loading behavior.

### Privacy and Data

- Local Storage is used for the optional language and theme preferences.
- Personal consent is recorded before optional features are enabled.
- The weather widget uses an external Open-Meteo request.
- Firebase and Firestore settings are included in the client-side code.
- Review Firebase security rules, API restrictions, and Firestore access rules before production use.
- Protected content must not be considered secure only from client-side password checks.

### Deployment

The repository is configured for GitHub Pages. The `web` branch contains the website files and the project README.

To update the published website:

1. Modify or add files in the `web` branch.
2. Commit the changes.
3. Push the branch to `origin/web`.
4. Use the repository's Pages settings to publish the correct branch and directory.

### Contact

- **Email:** [nasri.abdullah1@outlook.com](mailto:nasri.abdullah1@outlook.com)
- **LinkedIn:** [linkedin.com/in/abdullah-nasri](https://linkedin.com/in/abdullah-nasri)
- **GitHub:** [github.com/Noreet](https://github.com/Noreet)

---

## Deutsch

### Überblick

AnCloud ist eine professionelle Lebenslauf- und Frontend-Portfoliowebsite für **Abdullah Nasri**, Integrationsingenieur und Fachinformatiker für Anwendungsentwicklung. Die Website präsentiert beruflichen Werdegang, Ausbildung, technische Kompetenzen, Sprachkenntnisse, Interessen und herunterladbare Lebenslaufdokumente in einer responsiven und zugänglichen Oberfläche.

Das Projekt wird mit reinem HTML, CSS und JavaScript erstellt. Es benötigt kein Framework und keinen Build-Prozess und kann direkt über GitHub Pages bereitgestellt werden.

### Vorschau

- **Website:** [noreet.github.io/AnCloud](https://noreet.github.io/AnCloud/)
- **Hauptseite:** [main.html](https://noreet.github.io/AnCloud/Anmain.html)
- **LinkedIn:** [linkedin.com/in/abdullah-nasri](https://linkedin.com/in/abdullah-nasri)
- **GitHub:** [github.com/Noreet](https://github.com/Noreet)

### Projektfunktionen

- Responsive Lebenslaufdarstellung für Desktop, Tablet und Mobilgeräte
- Inhalte auf Arabisch, Englisch und Deutsch
- Helles und dunkles Farbschema
- Berliner Uhrzeit und aktuelle Wetteranzeige
- Passwortgeschützte persönliche Angaben und Projektlinks
- Firebase- und Firestore-Integration für geschützte Inhalte
- Verwaltung von Datenschutz-Einwilligungen und lokalen Präferenzen
- Separate Seiten für Datenschutz und Impressum
- Druckoptimierte Darstellung und herunterladbare PDF-Lebensläufe
- Frontend-Projektdemos und externe berufliche Links

### Berufliches Profil

- Integrations- und Anwendungsentwicklung
- Erstellung und Anpassung von Widgets
- REST-API-Integration und technischer Support
- Entwicklung mit Angular und TypeScript
- JavaScript, HTML und CSS
- PHP und Node.js
- MySQL und Grundlagen relationaler Datenbanken
- Docker, Linux, Git, Jira, Postman und GitLab
- Zusammenarbeit mit Technical Account Managern und internationalen Publishern
- Physik-Ausbildung mit analytischen und experimentellen Problemlösungsfähigkeiten

### Sprachen

| Sprache | Niveau |
|---|---|
| Arabisch | Muttersprache |
| Deutsch | B2 – gut |
| Englisch | sehr gut |

### Verwendete Technologien

| Technologie | Verwendung |
|---|---|
| HTML5 | Seitenstruktur und semantische Lebenslauf-Inhalte |
| CSS3 | Responsive Layout, Komponenten, Themes und Druckdarstellung |
| JavaScript | Übersetzungen, Navigation, Uhr, Widgets und Interaktionen |
| Firebase | Zugriffskontrolle für geschützte Inhalte |
| Firestore | Abruf passwortgeschützter Daten |
| Open-Meteo | Aktuelle Temperaturinformationen für Berlin |
| Font Awesome | Navigations- und Interface-Symbole |
| GitHub Pages | Hosting und Bereitstellung |

### Projektstruktur

```text
AnCloud/
├── main.html               # Hauptseite mit Portfolio und Lebenslauf
├── Anmain.html             # Parallel implementierte Hauptseite
├── style.css               # Layout, Komponenten, Themes und Responsive Styles
├── app.js                  # Übersetzungen und Integrationen
├── css/                    # Lokale Font-Awesome-Stylesheets
├── webfonts/               # Lokale Font-Awesome-Schriftassets
├── new/                    # Projektdemos, Lebenslauf-PDFs und Rechtstexte
├── old/                    # Frühere Versionen und archiviertes Material
└── *.pdf                   # Herunterladbare Lebenslaufdokumente
```

### Hauptinhalte

- **Über mich:** Berufliches Profil, Kompetenzen, Arbeitswerte und Interessen
- **Werdegang:** Integrationsengineering, technischer Support, Physiklaborarbeit und weitere Tätigkeiten
- **Ausbildung:** Webentwicklung, Physikabschluss, Schulbildung und berufliche Zertifikate
- **Sprachen:** Arabisch, Deutsch und Englisch
- **Projekte:** Demonstrationen hinter einer Passwortabfrage
- **Rechtliches:** Impressum, Datenschutz und Cookie-Hinweise

### Lokale Entwicklung

Es ist keine Paketinstallation oder kein Build-Schritt erforderlich:

```bash
git clone https://github.com/Noreet/AnCloud.git
cd AnCloud
git switch web
python3 -m http.server 8080
```

Danach ist die Seite unter `http://localhost:8080/Anmain.html` erreichbar.

Für eine rein statische Einrichtung kann `main.html` direkt im Browser geöffnet werden. Für zuverlässiges Laden wird dennoch ein lokaler Webserver empfohlen.

### Datenschutz und Daten

- Local Storage speichert optionale Sprach- und Theme-Einstellungen.
- Persönliche Einwilligungen werden erfasst, bevor zusätzliche Funktionen aktiviert werden.
- Das Wetter-Widget ruft externe Daten von Open-Meteo ab.
- Firebase- und Firestore-Einstellungen sind im clientseitigen Code enthalten.
- Vor dem Produktionseinsatz müssen Firebase-Sicherheitsregeln, API-Einschränkungen und Firestore-Zugriffskonfiguration geprüft werden.
- Passwortschutz ausschließlich auf Clientseite ist nicht als sichere Schutzmaßnahme zu betrachten.

### Bereitstellung

Das Repository ist für GitHub Pages vorgesehen. Der Branch `web` enthält die Website-Dateien und die Projekt-README.

So wird die veröffentlichte Website aktualisiert:

1. Dateien im Branch `web` ändern oder ergänzen.
2. Änderungen committen.
3. Den Branch zu `origin/web` pushen.
4. Im Repository unter GitHub Pages den richtigen Branch und das richtige Verzeichnis auswählen.

### Kontakt

- **E-Mail:** [nasri.abdullah1@outlook.com](mailto:nasri.abdullah1@outlook.com)
- **LinkedIn:** [linkedin.com/in/abdullah-nasri](https://linkedin.com/in/abdullah-nasri)
- **GitHub:** [github.com/Noreet](https://github.com/Noreet)

---

## العربية

### نبذة عامة

AnCloud هو موقع احترافي للسيرة الذاتية ومحفظة أعمال Frontend مخصص لـ**عبد الله نصري**، مهندس تكامل ومتخصص في تطوير تطبيقات تقنية المعلومات. يعرض الموقع الخبرات المهنية، التعليم، المهارات التقنية، اللغات، الاهتمامات ونماذج السير الذاتية القابلة للتنزيل ضمن واجهة متجاوبة وسهلة الاستخدام.

المشروع مبني بتقنيات الويب الأساسية: HTML وCSS وJavaScript. لا يعتمد على إطار عمل ولا يتطلب عملية بناء، ويمكن استضافته مباشرة عبر GitHub Pages.

### المعاينة المباشرة

- **الموقع:** [noreet.github.io/AnCloud](https://noreet.github.io/AnCloud/)
- **الصفحة الرئيسية:** [main.html](https://noreet.github.io/AnCloud/Anmain.html)
- **LinkedIn:** [linkedin.com/in/abdullah-nasri](https://linkedin.com/in/abdullah-nasri)
- **GitHub:** [github.com/Noreet](https://github.com/Noreet)

### مميزات المشروع

- تصميم متجاوب للسيرة الذاتية على أجهزة الحاسوب والأجهزة اللوحية والهواتف
- محتوى بالعربية والألمانية والإنجليزية
- وضع مظهر فاتح وآخر داكن
- عرض ساعة برلين وحالة الطقس الحالية
- حماية البيانات الشخصية وروابط المشاريع بكلمة مرور
- تكامل Firebase وFirestore لعرض المحتوى المقيد
- إدارة موافقة الخصوصية وتفضيلات التخزين المحلي
- صفحات منفصلة لسياسة الخصوصية والإشعار القانوني
- تصميم مناسب للطباعة وتحميل سيرة ذاتية بصيغة PDF
- عروض للمشاريع الأمامية وروابط خارجية مهنية

### الملف المهني

- هندسة التكامل وتطوير التطبيقات
- إنشاء وتخصيص الأدوات البرمجية (Widgets)
- تكامل واجهات برمجة التطبيقات REST ودعم النشر
- تطوير Angular وTypeScript
- JavaScript وHTML وCSS
- PHP وNode.js
- MySQL ومفاهيم قواعد البيانات العلائقية
- Docker وLinux وGit وJira وPostman وGitLab
- العمل مع مديري الحسابات التقنية والناشرين الدوليين
- خلفية في الفيزياء تدعم التحليل وحل المشكلات العلمية والتجريبية

### اللغات

| اللغة | المستوى |
|---|---|
| العربية | اللغة الأم |
| الألمانية | B2 — جيد |
| الإنجليزية | جيد جدًا |

### التقنيات المستخدمة

| التقنية | الغرض |
|---|---|
| HTML5 | هيكل الصفحات ومحتوى السيرة الذاتية |
| CSS3 | التخطيط المتجاوب والمكونات والثيمات والطباعة |
| JavaScript | الترجمة والتنقل والساعة والواجهات والتفاعلات |
| Firebase | التحكم في الوصول إلى المحتوى المحمي |
| Firestore | جلب البيانات المحمية بكلمة المرور |
| Open-Meteo | بيانات درجة الحرارة الحية لبرلين |
| Font Awesome | أيقونات الواجهة والتنقل |
| GitHub Pages | الاستضافة والنشر |

### هيكل المشروع

```text
AnCloud/
├── main.html               # الصفحة الرئيسية للسيرة الذاتية ومحفظة الأعمال
├── Anmain.html             # نسخة موازية للصفحة الرئيسية
├── style.css               # التخطيط والمكونات والثيمات والتنسيقات المتجاوبة
├── app.js                  # الترجمات والتكاملات والوظائف
├── css/                    # ملفات Font Awesome المحلية
├── webfonts/               # أصول خطوط Font Awesome المحلية
├── new/                    # عروض المشاريع وملفات PDF والصفحات القانونية
├── old/                    # النسخ السابقة والمواد المؤرشفة
└── *.pdf                   # نسخ قابلة للتنزيل من السيرة الذاتية
```

### الأقسام الرئيسية

- **نبذة عني:** الملخص المهني والكفاءات والقيم وأسلوب العمل والاهتمامات
- **الخبرات:** هندسة التكامل والدعم الفني والعمل في مختبر الفيزياء والأنشطة المهنية الأخرى
- **التعليم:** تدريب تطوير الويب، شهادة الفيزياء، التعليم المدرسي والشهادات المهنية
- **اللغات:** العربية والألمانية والإنجليزية
- **المشاريع:** عروض محمية بواسطة بوابة كلمة المرور
- **القوانين والخصوصية:** الإشعار القانوني وسياسة الخصوصية ومعلومات الكوكيز

### التشغيل المحلي

لا توجد متطلبات تثبيت أو عملية بناء:

```bash
git clone https://github.com/Noreet/AnCloud.git
cd AnCloud
git switch web
python3 -m http.server 8080
```

افتح الصفحة عبر الرابط: `http://localhost:8080/Anmain.html`.

يمكن فتح `Anmain.html` مباشرة في المتصفح لإعداد ثابت خالص، لكن خادم ويب محلي يوفر سلوك تحميل أكثر موثوقية.

### الخصوصية والبيانات

- يستخدم Local Storage لحفظ تفضيلات اللغة والمظهر الاختيارية.
- تُسجل موافقة المستخدم قبل تفعيل الميزات الاختيارية.
- يستخدم ويدجت الطقس طلبًا خارجيًا إلى Open-Meteo.
- إعدادات Firebase وFirestore مضمنة في كود الواجهة الأمامية.
- يجب مراجعة قواعد أمان Firebase، قيود مفاتيح API، وقواعد الوصول إلى Firestore قبل النشر الإنتاجي.
- الحماية بكلمة مرور في المتصفح وحده لا تُعد أمانًا حقيقيًا للمحتوى السري.

### النشر

المستودع مخصص للاستضافة عبر GitHub Pages. يحتوي فرع `web` على ملفات الموقع وملف README للمشروع.

لتحديث الموقع المنشور:

1. عدّل الملفات أو أضف ملفات جديدة إلى فرع `web`.
2. أنشئ Commit للتغييرات.
3. ارفع الفرع إلى `origin/web`.
4. اختر الفرع والمجلد الصحيحين من إعدادات GitHub Pages للمستودع.

### التواصل

- **البريد الإلكتروني:** [nasri.abdullah1@outlook.com](mailto:nasri.abdullah1@outlook.com)
- **LinkedIn:** [linkedin.com/in/abdullah-nasri](https://linkedin.com/in/abdullah-nasri)
- **GitHub:** [github.com/Noreet](https://github.com/Noreet)
<<<<<<< HEAD
 
=======
>>>>>>> web
