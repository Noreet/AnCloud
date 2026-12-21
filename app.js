import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* =========================================================
   1. تهيئة Firebase مرة واحدة فقط في أعلى الملف
   ========================================================= */
const firebaseConfig = {
    apiKey: "AIzaSyBKsP-f0O6WBYSWses0IHprj3MOuWxLRHk",
    authDomain: "ancloud-na.firebaseapp.com",
    projectId: "ancloud-na",
    storageBucket: "ancloud-na.firebasestorage.app",
    messagingSenderId: "155494378936",
    appId: "1:155494378936:web:1ccc3df687b52b8fe4734d"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
window.cachedSecuredData = null;

/* =========================================================
   2. إدارة الخصوصية والكوكيز (PrivacyGate)
   ========================================================= */
const STORAGE_KEY = "ancloud_privacy_consent_v1";

function readConsent() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function saveConsent(consentObj) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(consentObj));
    } catch (e) {}
}

function saveUserPreference(key, value) {
    if (!window.__PRIVACY_ALLOWED__) return;
    try {
        localStorage.setItem(key, value);
    } catch (e) {}
}

function disableFeaturesAutomatically() {
    window.__PRIVACY_ALLOWED__ = false;

    try {
        Object.keys(localStorage).forEach((key) => {
            if (key !== STORAGE_KEY) {
                localStorage.removeItem(key);
            }
        });
        sessionStorage.clear();
    } catch (e) {}

    document.documentElement.removeAttribute("data-theme");
    document.documentElement.classList.remove("dark", "dark-mode");

    document.querySelectorAll("[data-privacy-src]").forEach((el) => {
        el.removeAttribute("src");
    });

    document.querySelectorAll("[data-privacy-weather]").forEach((el) => {
        el.textContent = "--°C (Deaktiviert)";
    });
}

function enableFeaturesAutomatically() {
    window.__PRIVACY_ALLOWED__ = true;

    document.querySelectorAll("[data-privacy-src]").forEach((el) => {
        const targetSrc = el.getAttribute("data-privacy-src");
        if (targetSrc && !el.getAttribute("src")) {
            el.setAttribute("src", targetSrc);
        }
    });

    // حفظ اللغة والثيم الحاليين في التخزين بعد الموافقة
    const currentLang = document.documentElement.getAttribute("lang") || "de";
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    saveUserPreference("preferredLang", currentLang);
    saveUserPreference("preferredTheme", currentTheme);

    // جلب الطقس فوراً
    window.fetchWeather();
    window.dispatchEvent(new Event("privacyConsentGranted"));
}

function showRejectedBanner() {
    const banner = document.getElementById("privacy-rejected-banner");
    if (banner) banner.style.display = "block";
}

function hideRejectedBanner() {
    const banner = document.getElementById("privacy-rejected-banner");
    if (banner) banner.style.display = "none";
}

function showModal() {
    const overlay = document.getElementById("privacy-modal-overlay");
    if (overlay) overlay.style.display = "flex";
}

function hideModal() {
    const overlay = document.getElementById("privacy-modal-overlay");
    if (overlay) overlay.style.display = "none";
}

window.PrivacyGate = {
    acceptAll() {
        saveConsent({
            decided: true,
            allowed: true,
            timestamp: new Date().toISOString()
        });
        hideModal();
        hideRejectedBanner();
        enableFeaturesAutomatically();
    },

    saveCustom() {
        const optCheckbox = document.getElementById("opt-features-checkbox");
        const isAllowed = !!(optCheckbox && optCheckbox.checked);

        saveConsent({
            decided: true,
            allowed: isAllowed,
            timestamp: new Date().toISOString()
        });
        hideModal();

        if (isAllowed) {
            hideRejectedBanner();
            enableFeaturesAutomatically();
        } else {
            disableFeaturesAutomatically();
            showRejectedBanner();
        }
    },

    rejectAll() {
        saveConsent({
            decided: true,
            allowed: false,
            timestamp: new Date().toISOString()
        });
        hideModal();
        disableFeaturesAutomatically();
        showRejectedBanner();
    },

    openSettings() {
        showModal();
    }
};

/* =========================================================
   3. الطقس (Berlin Weather) - يعمل قبل وبعد الموافقة
   ========================================================= */
window.fetchWeather = async function () {
    const weatherEl = document.getElementById("BerlinTemp");
    if (!weatherEl) return;

    // إذا رفض المستخدم صراحةً، نوقف التحديث
    const consent = readConsent();
    if (consent && consent.decided && !consent.allowed) {
        weatherEl.textContent = "--°C (Deaktiviert)";
        return;
    }

    weatherEl.textContent = "Laden...";

    const berlinLat = 52.52;
    const berlinLon = 13.405;

    try {
        const res = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${berlinLat}&longitude=${berlinLon}&current=temperature_2m`
        );
        if (!res.ok) throw new Error("Weather HTTP error");

        const data = await res.json();
        const temp = data?.current?.temperature_2m;

        if (typeof temp === "number") {
            weatherEl.textContent = `${Math.round(temp)}°C`;
        } else {
            weatherEl.textContent = "--°C";
        }
    } catch (err) {
        console.error("خطأ في جلب الطقس:", err);
        weatherEl.textContent = "--°C";
    }
};

/* =========================================================
   4. التحقق من كلمة المرور وجلب البيانات من Firebase
   ========================================================= */
window.showDetails = async function () {
    const passwordInput = document.getElementById("db-password");
    const errorMsg = document.getElementById("error-msg");
    const password = passwordInput ? passwordInput.value.trim() : "";

    if (!password) {
        if (errorMsg) errorMsg.style.display = "block";
        return;
    }

    try {
        // ملاحظة: تأكد من اسم المجموعة في Firestore (كانت لديك "2proeet " بمسافة في النهاية)
        const docRef = doc(db, "2proeet ", password);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            window.cachedSecuredData = docSnap.data();

            if (errorMsg) errorMsg.style.display = "none";
            document.getElementById("password-gate").style.display = "none";
            document.getElementById("pagesDropdown").style.display = "inline-block";

            const lockIcon = document.querySelector(".fa-lock");
            const unlockIcon = document.querySelector(".fa-lock-open");
            if (lockIcon) lockIcon.style.display = "none";
            if (unlockIcon) unlockIcon.style.display = "inline-block";

            // إذا أردت عرض البيانات الشخصية أيضاً عند وجودها في المستند:
            if (typeof window.renderSecuredData === "function") {
                window.renderSecuredData();
            }
        } else {
            if (errorMsg) errorMsg.style.display = "block";
        }
    } catch (error) {
        console.error("خطأ في الاتصال بقاعدة البيانات:", error);
        if (errorMsg) errorMsg.style.display = "block";
    }
};

/* =========================================================
   5. قاموس الترجمة وتغيير اللغة والثيم
   ========================================================= */
const translations = {
    de: {
        nav_about: "Über mich",
        nav_exp: "Werdegang",
        nav_edu: "Ausbildung",
        nav_lang: "Sprachen",
        name: "Abdullah Nasri",
        role: "Integrationsingenieur",
        personal_title: "Persönliche Angaben",
        sec_about: "Über mich & Kompetenzen",
        skill1_title: "Über mich",
        skill1_desc: "Ich bin ein engagierter und lösungsorientierter Profi, der schnell neue Konzepte erfasst, hoch motiviert und begeistert ist. Ich bin stets höflich, hilfsbereit und zielorientiert. Ich arbeite selbstständig und zuverlässig und habe einen starken Wissensdurst sowie Ausdauer.",
        skill2_title: "Berufliche Kompetenzen",
        skill2_desc: "Bei der plista GmbH habe ich Widgets entwickelt, APIs integriert und eng mit Teams zusammengearbeitet, um digitale Werbe- und Content-Empfehlungslösungen für internationale Kunden zu realisieren. Meine Erfahrung mit Webtechnologien, API-Integration, JavaScript, TypeScript, Angular, Node.js und relationalen Datenbanken bildet eine solide Basis für den Aufbau skalierbarer Systeme.",
        skill3_title: "Technische Fachkenntnisse",
        skill3_desc: "Physiker und Fachinformatiker für Anwendungsentwicklung, Fünf Jahre Erfahrung in der Softwareentwicklung.<br><strong>Technische Kenntnisse:</strong> Angular Material UI-Komponentenbibliothek, NgRx, MS Visual Studio Code, MySQL Server, Postman, GitLab, Docker, Linux, JavaScript, PHP.<br><strong>EDV-Kenntnisse:</strong> Docker, JIRA",
        skill4_title: "Soziale und organisatorische Fähigkeiten",
        skill4_desc: "Ich verfüge über ein tiefgehendes Verständnis für multikulturelle Arbeitsplätze. Organisation logistischer Abläufe. Effizientes Zeitmanagement.",
        skill5_title: "Persönliche Werte & Arbeitsweise",
        skill5_desc: "Ich lege großen Wert auf Respekt, Vertrauen, Wertschätzung und Zuverlässigkeit. Mein Arbeitsstil ist geprägt von Selbstständigkeit, Lösungsorientierung, Wissensbegierde und Durchhaltevermögen.",
        sec_exp: "Beruflicher Werdegang",
        exp1_date: "2023 – heute",
        exp1_company: "Verschiedene Unternehmen, Berlin",
        exp1_role: "Berufliche Orientierung",
        exp1_list: "<li>Weiterbildung zum Flugzeugabfertigung - TÜV Rheinland Akademie</li><li>Selbstgesteuertes Lernen im Bereich IT-Support und Systemintegration</li><li>Aktivitäten zur Bewerbung</li><li>Coaching für Bewerbungen</li>",
        exp2_role: "Junior Integrationsingenieur (VZ)",
        exp2_list: "<li>Erstellung und Anpassung von Widgets mit TypeScript, Angular, SQL, HTML, CSS und JavaScript innerhalb der Websites unserer Kunden</li><li>Technische Unterstützung für Publisher, inklusive Beratung und Fehlersuche bei der Widget-Integration</li><li>Enge Zusammenarbeit mit Technik-Account-Managern und Publisher Support mithilfe von Jira, um eine erfolgreiche Integration auf internationalen Märkten sicherzustellen</li><li>Teilnahme an Nebenprojekten mit Fokus auf Angular, Frontend- und Backend-Entwicklung, API-Integration, Docker, PHP, SQL und weitere Technologien</li>",
        exp3_company: "Universität Damaskus, Damaskus",
        exp3_role: "Physiklaborant",
        exp3_list: "<li>Entwerfen und Durchführung von Experimenten zur Überprüfung von Hypothesen und zur Gewinnung von Erkenntnissen</li><li>Systematisches Sammeln, Analysieren und Interpretieren von Daten, um fundierte Schlussfolgerungen zu ziehen</li>",
        exp4_company: "Verschiedene Unternehmen, Damaskus",
        exp4_role: "Berufliche Tätigkeiten und ehrenamtliches Engagement während des Studiums",
        exp4_list: "<li>Tischler und Elektrohelfer</li><li>Bürotätigkeiten</li><li>Lagertätigkeiten im Automobilhandel</li><li>Assistent eines Hemden-Schneiders</li>",
        sec_edu: "Aus-/Weiterbildung",
        edu1_role: "Abschluss – Weiterbildung zum Flugzeugabfertigung",
        edu1_list: "<li>Flughafenaufbau, Vorgabe IATA/ICAO</li><li>Flottenkunde</li><li>Zertifikat: Dangerous Goods Regulation PK H</li><li>Zuverlässigkeitsüberprüfung gem §7 Abs. 1 NR.1 LuftSiG</li><li>Ramp Safety, Arbeits- und Brandschutz</li><li>Labeling</li><li>Teilnahmebescheinigung: Erste Hilfe</li>",
        edu2_role: "Abschluss – Weiterbildung zum Webentwickler",
        edu2_list: "<li>Grundlagen des Web Developments (384 UE) - HTML, CSS, JavaScript, jQuery, AJAX</li><li>Vertiefte Kenntnisse im Web Development (768 UE) - TypeScript, React, WordPress, MongoDB, MySQL</li><li>Deutsch als Fremdsprache für Programmierer (288 UE)</li><li>Praktikum (480 UE)</li>",
        edu3_company: "Universität Damaskus, Damaskus",
        edu3_role: "Abschluss – Bachelor's degree in Physics (73,61% Good - 2,9 GPA)",
        edu3_list: "<li>Physikalische Grundlagen — Mechanik, Elektronik, Elektromagnetismus, Thermodynamik, Optik, Molekularphysik, Quantenmechanik, Festkörperphysik</li><li>Analytische Problemlösung und mathematische Modellierung</li><li>Experimentelle Physik — Durchführung von Experimenten, Messungen und Datenauswertung (Rechenphysik)</li>",
        edu4_company: "Alsaade-Schule, Damaskus",
        edu4_role: "Abschluss – allgemeine Hochschulreife (Abschlussnote 209/240 – 87,08% - 1,6 GPA)",
        sec_lang: "Sprachen",
        lang_list: "<li><strong>Deutsch:</strong> B2 gut</li><li><strong>Englisch:</strong> sehr gut</li><li><strong>Arabisch:</strong> Muttersprache</li>",
        sec_int: "Interessen",
        int_desc: "Freizeitsport (Rad fahren, Tischtennis), Die Zeitung lesen, E-Sport, Reisen, Kino",
        gate_msg: "Die persönlichen Angaben und Projektlinks in der Navigationsleiste sind passwortgeschützt. Bitte kontaktieren Sie mich, wenn Sie den Zugriff darauf freischalten möchten, oder verwenden Sie das Passwort, das Ihnen zusammen mit dem Bewerbungsschreiben zugesandt wurde.",
        gate_placeholder: "Passwort",
        gate_btn: "Anzeigen",
        gate_error: "Falsches Passwort!"
    },
    en: {
        nav_about: "About Me",
        nav_exp: "Experience",
        nav_edu: "Education",
        nav_lang: "Languages",
        name: "Abdullah Nasri",
        role: "Integration Engineer",
        personal_title: "Personal Details",
        sec_about: "About Me & Competencies",
        skill1_title: "About Me",
        skill1_desc: "I am a dedicated and solution-oriented professional who quickly grasps new concepts, highly motivated and enthusiastic. Always polite, helpful, and goal-oriented. I work independently and reliably with a strong thirst for knowledge and perseverance.",
        skill2_title: "Professional Competencies",
        skill2_desc: "At plista GmbH, I developed widgets, integrated APIs, and collaborated closely with teams to deliver digital advertising and content recommendation solutions for international clients. My experience with web technologies, API integration, JavaScript, TypeScript, Angular, Node.js, and relational databases forms a solid foundation for building scalable systems.",
        skill3_title: "Technical Expertise",
        skill3_desc: "Physicist and IT Specialist for Application Development with five years of experience in software development.<br><strong>Technical Skills:</strong> Angular Material UI Component Library, NgRx, MS Visual Studio Code, MySQL Server, Postman, GitLab, Docker, Linux, JavaScript, PHP.<br><strong>IT Tools:</strong> Docker, JIRA",
        skill4_title: "Social & Organizational Skills",
        skill4_desc: "Deep understanding of multicultural workplaces. Organization of logistical workflows. Efficient time management.",
        skill5_title: "Personal Values & Work Ethic",
        skill5_desc: "I place high value on respect, trust, appreciation, and reliability. My work style is characterized by independence, solution orientation, curiosity, and persistence.",
        sec_exp: "Professional Experience",
        exp1_date: "2023 – Present",
        exp1_company: "Various Companies, Berlin",
        exp1_role: "Career Orientation",
        exp1_list: "<li>Training in Aircraft Ground Handling - TÜV Rheinland Akademie</li><li>Self-directed learning in IT Support and System Integration</li><li>Job application activities and career coaching</li>",
        exp2_role: "Junior Integration Engineer (Full-time)",
        exp2_list: "<li>Creation and customization of widgets using TypeScript, Angular, SQL, HTML, CSS, and JavaScript on client websites</li><li>Technical support for publishers, including consulting and troubleshooting during widget integration</li><li>Close collaboration with Technical Account Managers and Publisher Support using Jira to ensure successful integration in international markets</li><li>Participation in side projects focusing on Angular, Frontend/Backend development, API integration, Docker, PHP, and SQL</li>",
        exp3_company: "Damascus University, Damascus",
        exp3_role: "Physics Lab Technician",
        exp3_list: "<li>Designing and conducting experiments to test hypotheses and gain scientific insights</li><li>Systematic collection, analysis, and interpretation of data to draw sound conclusions</li>",
        exp4_company: "Various Companies, Damascus",
        exp4_role: "Professional Activities & Volunteering during Studies",
        exp4_list: "<li>Carpenter and electrical assistant</li><li>Office administration</li><li>Warehouse operations in automotive trade</li><li>Assistant to a shirt tailor</li>",
        sec_edu: "Education & Training",
        edu1_role: "Certificate – Training in Aircraft Ground Handling",
        edu1_list: "<li>Airport structure, IATA/ICAO regulations</li><li>Aircraft fleet knowledge</li><li>Certificate: Dangerous Goods Regulation PK H</li><li>Background check according to §7 Para. 1 No. 1 LuftSiG</li><li>Ramp Safety, occupational and fire safety</li><li>Labeling & First Aid certificate</li>",
        edu2_role: "Certificate – Web Development Training",
        edu2_list: "<li>Fundamentals of Web Development (384 units) - HTML, CSS, JavaScript, jQuery, AJAX</li><li>Advanced Web Development (768 units) - TypeScript, React, WordPress, MongoDB, MySQL</li><li>German as a Foreign Language for Programmers (288 units)</li><li>Internship (480 units)</li>",
        edu3_company: "Damascus University, Damascus",
        edu3_role: "Bachelor's Degree in Physics (73.61% Good - 2.9 GPA)",
        edu3_list: "<li>Physics Fundamentals — Mechanics, Electronics, Electromagnetism, Thermodynamics, Optics, Molecular, Quantum, and Solid-State Physics</li><li>Analytical problem solving and mathematical modeling</li><li>Experimental Physics — Conducting experiments, measurements, and computational data evaluation</li>",
        edu4_company: "Alsaade School, Damascus",
        edu4_role: "General Higher Education Entrance Qualification (Grade 209/240 – 87.08% - 1.6 GPA)",
        sec_lang: "Languages",
        lang_list: "<li><strong>German:</strong> B2 (Good)</li><li><strong>English:</strong> Very Good</li><li><strong>Arabic:</strong> Native</li>",
        sec_int: "Interests",
        int_desc: "Recreational sports (cycling, table tennis), reading newspapers, E-Sports, traveling, cinema",
        gate_msg: "The personal information and project links in the navigation bar are password-protected. Please contact me if you would like to unlock them, or use the password that was sent to you along with the application letter.",
        gate_placeholder: "Password",
        gate_btn: "Show",
        gate_error: "Incorrect password!"
    },
    ar: {
        nav_about: "نبذة عني",
        nav_exp: "الخبرات العملية",
        nav_edu: "التعليم",
        nav_lang: "اللغات",
        name: "عبد الله نصري",
        role: "مهندس تكامل أنظمة (Integrationsingenieur)",
        personal_title: "البيانات الشخصية",
        sec_about: "نبذة عني والكفاءات",
        skill1_title: "نبذة عني",
        skill1_desc: "محترف ملتزم وموجه نحو إيجاد الحلول، أستوعب المفاهيم الجديدة بسرعة، وأتمتع بحماس ودافعية عالية. أتميز باللباقة، روح التعاون، والعمل باستقلالية وموثوقية مع شغف مستمر بالتعلم والمثابرة.",
        skill2_title: "الكفاءات المهنية",
        skill2_desc: "في شركة plista GmbH، قمت بتطوير الأدوات البرمجية (Widgets)، وربط واجهات برمجة التطبيقات (APIs)، والعمل عن كثب مع الفرق لتقديم حلول الإعلانات الرقمية وتوصيات المحتوى للعملاء الدوليين. خبرتي في تقنيات الويب، JavaScript, TypeScript, Angular, Node.js وقواعد البيانات العلائقية تشكل أساساً متيناً لبناء أنظمة قابلة للتوسع.",
        skill3_title: "المهارات التقنية التخصصية",
        skill3_desc: "فيزيائي ومطور برمجيات وتطبيقات بخبرة خمس سنوات في تطوير البرمجيات.<br><strong>المعرفة التقنية:</strong> مكتبة Angular Material، NgRx، MS Visual Studio Code، MySQL Server، Postman، GitLab، Docker، Linux، JavaScript، PHP.<br><strong>أدوات تكنولوجيا المعلومات:</strong> Docker، JIRA",
        skill4_title: "المهارات الاجتماعية والتنظيمية",
        skill4_desc: "فهم عميق لبيئات العمل متعددة الثقافات. تنظيم العمليات اللوجستية. إدارة الوقت بكفاءة عالية.",
        skill5_title: "القيم الشخصية وأسلوب العمل",
        skill5_desc: "أولي أهمية كبيرة للاحترام المتبادل، الثقة، التقدير، والموثوقية. يتميز أسلوب عملي بالاستقلالية، التركيز على الحلول، حب الاستطلاع، والمثابرة.",
        sec_exp: "المسار المهني والخبرات",
        exp1_date: "2023 – حتى الآن",
        exp1_company: "شركات متنوعة، برلين",
        exp1_role: "التوجيه المهني والتطوير الذاتي",
        exp1_list: "<li>تدريب مهني في مجال المناولة الأرضية للطائرات - أكاديمية TÜV Rheinland</li><li>تعلم ذاتي في مجال دعم تكنولوجيا المعلومات وتكامل الأنظمة</li><li>أنشطة التقديم الوظيفي والتدريب المهني</li>",
        exp2_role: "مهندس تكامل أنظمة مبتدئ (دوام كامل)",
        exp2_list: "<li>إنشاء وتخصيص الأدوات البرمجية (Widgets) باستخدام TypeScript و Angular و SQL و HTML و CSS و JavaScript ضمن مواقع العملاء</li><li>تقديم الدعم الفني للناشرين، بما في ذلك الاستشارات وحل المشكلات أثناء عمليات الربط</li><li>التعاون الوثيق مع مديري الحسابات التقنية وفريق الدعم باستخدام Jira لضمان نجاح التكامل في الأسواق الدولية</li><li>المشاركة في مشاريع جانبية تركز على Angular وتطوير الواجهات الأمامية والخلفية وربط APIs و Docker و PHP و SQL</li>",
        exp3_company: "جامعة دمشق، دمشق",
        exp3_role: "فني مختبر فيزياء",
        exp3_list: "<li>تصميم وإجراء التجارب العلمية لاختبار الفرضيات واستخلاص النتائج</li><li>جمع البيانات وتحليلها وتفسيرها بشكل منهجي للوصول إلى استنتاجات دقيقة</li>",
        exp4_company: "شركات متنوعة، دمشق",
        exp4_role: "أنشطة مهنية وأعمال تطوعية أثناء الدراسة الجامعية",
        exp4_list: "<li>نجار ومساعد كهربائي</li><li>أعمال مكتبية وإدارية</li><li>أعمال المستودعات في تجارة السيارات</li><li>مساعد خياط قمصان</li>",
        sec_edu: "التعليم والتدريب المهني",
        edu1_role: "شهادة إتمام – تدريب في المناولة الأرضية للطائرات",
        edu1_list: "<li>هيكلية المطارات ولوائح IATA/ICAO</li><li>معرفة أساطيل الطائرات</li><li>شهادة التعامل مع البضائع الخطرة (Dangerous Goods Regulation PK H)</li><li>التدقيق الأمني وفقاً لقانون أمن الطيران الألماني (§7 LuftSiG)</li><li>سلامة الساحة (Ramp Safety)، السلامة المهنية والوقاية من الحرائق</li><li>شهادة الإسعافات الأولية</li>",
        edu2_role: "شهادة إتمام – تدريب مطور ويب (Web Developer)",
        edu2_list: "<li>أساسيات تطوير الويب (384 ساعة دراسية) - HTML, CSS, JavaScript, jQuery, AJAX</li><li>معرفة متعمقة في تطوير الويب (768 ساعة دراسية) - TypeScript, React, WordPress, MongoDB, MySQL</li><li>اللغة الألمانية للمبرمجين (288 ساعة دراسية)</li><li>تدريب عملي (480 ساعة)</li>",
        edu3_company: "جامعة دمشق، دمشق",
        edu3_role: "درجة البكالوريوس في الفيزياء (73.61% جيد - معدل 2.9)",
        edu3_list: "<li>أساسيات الفيزياء — الميكانيكا، الإلكترونيات، الكهرومغناطيسية، الديناميكا الحرارية، البصريات، الفيزياء الجزيئية، ميكانيكا الكم، وفيزياء الحالة الصلبة</li><li>حل المشكلات التحليلي والنمذجة الرياضية</li><li>الفيزياء التجريبية — إجراء التجارب والقياسات وتحليل البيانات حاسوبياً</li>",
        edu4_company: "مدرسة السعادة، دمشق",
        edu4_role: "الشهادة الثانوية العامة (المجموع 209/240 – 87.08%)",
        sec_lang: "اللغات",
        lang_list: "<li><strong>الألمانية:</strong> مستوى B2 (جيد)</li><li><strong>الإنجليزية:</strong> جيد جداً</li><li><strong>العربية:</strong> اللغة الأم</li>",
        sec_int: "الاهتمامات والهوايات",
        int_desc: "الرياضات الترفيهية (ركوب الدراجات، تنس الطاولة)، قراءة الصحف، الرياضات الإلكترونية، السفر، السينما",
        gate_msg: "المعلومات الشخصية وروابط المشاريع الموجودة في شريط التنقل محمية بكلمة مرور. يرجى الاتصال بي إذا كنت ترغب في فتحها، أو استخدام كلمة المرور التي أُرسلت إليك مع خطاب التقديم.",
        gate_placeholder: "كلمة المرور",
        gate_btn: "عرض",
        gate_error: "كلمة المرور غير صحيحة!"
    }
};

window.setLanguage = function (lang) {
    const htmlEl = document.documentElement;
    htmlEl.setAttribute("lang", lang);
    htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    const langText = document.getElementById("currentLangText");
    if (langText) langText.textContent = lang.toUpperCase();

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (translations[lang] && translations[lang][key]) {
            el.setAttribute("placeholder", translations[lang][key]);
        }
    });

    saveUserPreference("preferredLang", lang);

    if (typeof window.renderSecuredData === "function") {
        window.renderSecuredData();
    }
};

window.changeTheme = function (theme) {
    document.documentElement.setAttribute("data-theme", theme);

    const themeText = document.getElementById("currentThemeText");
    if (themeText) {
        themeText.innerHTML =
            theme === "dark"
                ? '<i class="fas fa-sun"></i>'
                : '<i class="fas fa-moon"></i>';
    }

    saveUserPreference("preferredTheme", theme);
};

/* =========================================================
   6. القوائم المنسدلة، الساعة، والتمرير
   ========================================================= */
window.toggleDropdown = function (dropdownId, event) {
    event.stopPropagation();
    const dropdowns = document.querySelectorAll(".custom-dropdown");

    dropdowns.forEach((d) => {
        if (d.id === dropdownId) {
            if (dropdownId === "pagesDropdown" && !window.cachedSecuredData) {
                d.classList.remove("active");
            } else {
                d.classList.toggle("active");
            }
        } else {
            d.classList.remove("active");
        }
    });
};

window.closeAllDropdowns = function () {
    document.querySelectorAll(".custom-dropdown").forEach((d) => {
        d.classList.remove("active");
    });
};

window.addEventListener("click", () => {
    window.closeAllDropdowns();
});

function updateBerlinClock() {
    const clockEl = document.getElementById("BerlinClock");
    if (!clockEl) return;

    const now = new Date();
    const options = {
        timeZone: "Europe/Berlin",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    };
    clockEl.textContent = new Intl.DateTimeFormat([], options).format(now);
}

window.scrollToTop = function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

function revealSections() {
    const sections = document.querySelectorAll("section");
    const triggerBottom = window.innerHeight * 0.88;
    sections.forEach((sec) => {
        const top = sec.getBoundingClientRect().top;
        if (top < triggerBottom) {
            sec.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;

    const progressBar = document.getElementById("progressBar");
    if (progressBar) progressBar.style.width = scrolled + "%";

    const scrollBtn = document.getElementById("scrollTopBtn");
    if (scrollBtn) scrollBtn.style.display = winScroll > 300 ? "block" : "none";

    revealSections();
});

/* =========================================================
   7. تهيئة الصفحة عند التحميل (قبل الموافقة وبعدها)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    updateBerlinClock();
    setInterval(updateBerlinClock, 1000);

    const state = readConsent();

    if (!state || !state.decided) {
        // قبل الموافقة: إظهار نافذة الخصوصية، مع السماح بعمل الطقس و Firebase
        window.__PRIVACY_ALLOWED__ = false;
        window.setLanguage("de");
        window.changeTheme("light");
        window.fetchWeather();
        showModal();
    } else if (state.allowed) {
        // بعد الموافقة: تفعيل التخزين واستعادة اللغة والثيم وجلب الطقس
        hideModal();
        hideRejectedBanner();
        window.__PRIVACY_ALLOWED__ = true;

        const savedLang = localStorage.getItem("preferredLang") || "de";
        const savedTheme = localStorage.getItem("preferredTheme") || "light";
        window.setLanguage(savedLang);
        window.changeTheme(savedTheme);
        enableFeaturesAutomatically();
    } else {
        // عند الرفض الصريح: تعطيل التخزين والطقس وإظهار شريط التنبيه
        hideModal();
        disableFeaturesAutomatically();
        showRejectedBanner();
        window.setLanguage("de");
    }

    revealSections();
});
