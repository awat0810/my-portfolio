import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  /* =========================
        ENGLISH
  ========================== */
  en: {
    translation: {
      navbar: {
        home: "Home",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        contact: "Contact",
        language: "Language"
      },
      hero: {
        title: "Hi, I'm Awat Hamed",
        subtitle: "Web Develper and backend Developer",
        description: "I build modern, responsive and user-friendly web applications using React, Laravel and modern technologies.",
        hire: "Hire Me",
        projects: "View Projects"
      },
      about: {
        title: "About Me",
        text: "I am an Information Systems Engineering graduate passionate about frontend development, backend systems and data engineering. I enjoy creating clean, scalable and user-focused applications.",
        education: "BSc Information Systems Engineering - Erbil Polytechnic University",
        location: "Erbil, Kurdistan Region, Iraq"
      },
      experience: {
        title: "Experience",
        items: [
          "Frontend development using React.js and modern JavaScript",
          "Backend development using PHP and Laravel",
          "Building database systems using MySQL",
          "Working with REST APIs and backend integration",
          "Using Git and GitHub for version control",
          "Data engineering fundamentals including SQL and ETL"
        ]
      },
      skills: {
        title: "Technical Skills",
        groups: [
          {
            title: "Frontend",
            items: [
              "React.js",
              "JavaScript",
              "HTML5",
              "CSS3",
              "Bootstrap",
              "Responsive Design"
            ]
          },
          {
            title: "Backend",
            items: [
              "PHP",
              "Laravel",
              "REST API",
              "MVC Architecture"
            ]
          },
          {
            title: "Database",
            items: [
              "MySQL",
              "MariaDB",
              "SQL",
              "Database Design"
            ]
          },
          {
            title: "Data Engineering",
            items: [
              "Python",
              "SQL",
              "ETL",
              "Data Cleaning",
              "Data Analysis"
            ]
          },
          {
            title: "Tools",
            items: [
              "Git",
              "GitHub",
              "VS Code",
              "Postman"
            ]
          }
        ]
      },
      services: {
        title: "Services",
        list: [
          "Frontend Development",
          "Responsive Website Design",
          "UI/UX Implementation",
          "Backend API Integration"
        ]
      },
      projects: {
        title: "My Projects",
        list: [
          {
            name: "Hospital Management Dashboard",
            desc: "A responsive hospital dashboard interface built with React for managing different user roles and medical workflows."
          },
          {
            name: "Rasul Medical System",
            desc: "A medical management system built with Laravel and MySQL for handling patients, doctors and hospital operations."
          },
          {
            name: "University Information Website",
            desc: "A Laravel-based website providing university information and structured content management."
          }
        ]
      },
      contact: {
        title: "Contact Me",
        description: "I am open to frontend development, backend projects and data engineering opportunities.",
        emailTitle: "Email",
        name: "Your Name",
        email: "Email Address",
        message: "Your Message",
        send: "Send Message"
      },
      footer: {
        description: "Frontend Developer creating modern, responsive and user-friendly web applications.",
        links: "Quick Links",
        social: "Follow Me",
        rights: "All rights reserved."
      }
    }
  },

  /* =========================
        KURDISH (SORANI) - Native Dev Tone
  ========================== */
  ku: {
    translation: {
      navbar: {
        home: "سەرەتا",
        about: "دەربارەی من",
        skills: "شارەزاییەکان",
        projects: "پڕۆژەکان",
        contact: "پەیوەندی",
        language: "زمان"
      },
      hero: {
        title: "سڵاو، من ئاوات حەمید",
        subtitle: "گەشەپێدەری وێبسایت و سیستەم",
        description: "دروستکردنی",
        hire: "دامزرێنە",
        projects: "بینینی پڕۆژەکان"
      },
      about: {
        title: "دەربارەی من",
        text: "دەرچووی ئەندازیاریی سیستەمەکانی زانیاریم. حەز و خولیایەکی قووڵم بۆ گەشەپێدانی فڕۆنتێند، سیستەمەکانی باکێند و ئەندازیاریی داتا هەیە. هەمیشە هەوڵ دەدەم کۆدی خاوێن، سیستەمی قەبارەگەورە (Scalable) و پڕۆژەی سەرنجڕاکێش بۆ بەکارهێنەر بنیاد بنێم.",
        education: "بەکالۆریۆس لە ئەندازیاریی سیستەمەکانی زانیاری - زانکۆی پۆلیتەکنیکی هەولێر",
        location: "هەولێر، هەرێمی کوردستان، عێراق"
      },
      experience: {
        title: "ئەزموونی کارکردن",
        items: [
          "گەشەپێدانی فڕۆنتێند بە React.js و جاڤااسکریپتی مۆدێرن",
          "گەشەپێدانی باکێند بە PHP و Laravel",
          "بنیاتنانی بنکەدراوە بە MySQL",
          "کارکردن لەگەڵ REST APIs و بەستنەوەی ڕووکار بە باکێندەوە",
          "بەکارهێنانی Git و GitHub بۆ بەڕێوەبردنی کۆد و وەشاندن",
          "بنەماکانی ئەندازیاریی داتا و پرۆسەکانی ETL"
        ]
      },
      skills: {
        title: "شارەزاییە تەکنیکییەکان",
        groups: [
          {
            title: "فڕۆنتێند",
            items: [
              "React.js",
              "JavaScript",
              "HTML5",
              "CSS3",
              "Bootstrap",
              "دیزاینی وەڵامدەرەوە (Responsive Design)"
            ]
          },
          {
            title: "باکێند",
            items: [
              "PHP",
              "Laravel",
              "REST API",
              "ستراکچەری MVC"
            ]
          },
          {
            title: "بنکەدراوە",
            items: [
              "MySQL",
              "MariaDB",
              "SQL",
              "دیزاینی بنکەدراوە"
            ]
          },
          {
            title: "ئەندازیاریی داتا",
            items: [
              "Python",
              "SQL",
              "ETL",
              "پاککردنەوەی داتا",
              "شیکارکردنی داتا"
            ]
          },
          {
            title: "ئامرازەکان",
            items: [
              "Git",
              "GitHub",
              "VS Code",
              "Postman"
            ]
          }
        ]
      },
      services: {
        title: "خزمەتگوزارییەکان",
        list: [
          "گەشەپێدانی فڕۆنتێند",
          "دیزاینی وێبسایتی وەڵامدەرەوە",
          "جێبەجێکردنی دیزاینی UI/UX",
          "بەستنەوە و تێکەڵکردنی باکێند API"
        ]
      },
      projects: {
        title: "پڕۆژەکانم",
        list: [
          {
            name: "داشبۆردی بەڕێوەبردنی نەخۆشخانە",
            desc: "ڕووکارێکی وەڵامدەرەوەی داشبۆردی نەخۆشخانە کە بە React دروستکراوە بۆ بەڕێوەبردنی دەسەڵاتەکان و کارە پزیشکییەکان."
          },
          {
            name: "سیستەمی پزیشکیی ڕەسوڵ (Rasul)",
            desc: "سیستەمێکی بەڕێوەبردنی پزیشکی کە بە Laravel و MySQL پەرەی پێدراوە بۆ ڕایی کردنی کاروباری نەخۆش، پزیشک و کارەکانی نەخۆشخانە."
          },
          {
            name: "ماڵپەڕی زانیاریی زانکۆ",
            desc: "ماڵپەڕێک لەسەر بنەمای لاراڤێڵ بۆ پێشکەشکردنی زانیارییەکانی زانکۆ و بەڕێوەبردنی ناوەڕۆک بە شێوازێکی ڕێکخراو."
          }
        ]
      },
      contact: {
        title: "پەیوەندیم پێوە بکە",
        description: "ئامادەم بۆ قبوڵکردنی هەلی کاری نوێ لە بوارەکانی گەشەپێدانی فڕۆنتێند، باکێند و ئەندازیاریی داتادا.",
        emailTitle: "پۆستی ئەلیکترۆنی",
        name: "ناوی تۆ",
        email: "ناونیشانی ئیمەیڵ",
        message: "نامەکەت",
        send: "ناردنی نامە"
      },
      footer: {
        description: "گەشەپێدەری فڕۆنتێند کە ئەپلیکەیشنی وێبی مۆدێرن، خێرا و کارا دروست دەکەم.",
        links: "بەستەرە خێراکان",
        social: "تۆڕە کۆمەڵایەتییەکان",
        rights: "هەموو مافەکان پارێزراون."
      }
    }
  },

  /* =========================
        ARABIC - Native Dev Tone
  ========================== */
  ar: {
    translation: {
      navbar: {
        home: "الرئيسية",
        about: "من أنا",
        skills: "المهارات",
        projects: "المشاريع",
        contact: "اتصل بي",
        language: "اللغة"
      },
      hero: {
        title: "مرحباً، أنا آوات حامد",
        subtitle: "مطور واجهات أمامية وشغوف بهندسة البيانات",
        description: "أقوم ببناء تطبيقات ويب حديثة، متجاوبة وذات أداء عالي باستخدام React وLaravel وأحدث التقنيات.",
        hire: "التوظيف",
        projects: "استعراض المشاريع"
      },
      about: {
        title: "نبذة عني",
        text: "خريج هندسة نظم المعلومات ولدي شغف كبير بتطوير الواجهات الأمامية، الأنظمة الخلفية وهندسة البيانات. أستمتع بكتابة كود نظيف، بناء أنظمة قابلة للتوسع (Scalable)، والتركيز على تجربة مستخدم مثالية.",
        education: "بكالوريوس هندسة نظم المعلومات - جامعة أربيل التقنية",
        location: "أربيل، إقليم كردستان، العراق"
      },
      experience: {
        title: "الخبرات العملية",
        items: [
          "تطوير الواجهات الأمامية باستخدام React.js وجافا سكربت الحديثة",
          "تطوير الأنظمة الخلفية باستخدام PHP وإطار العمل Laravel",
          "بناء وهندسة قواعد البيانات باستخدام MySQL",
          "التعامل مع واجهات REST APIs وربط الخدمات الخلفية",
          "استخدام Git وGitHub لإدارة النسخ وتطوير المشاريع الجماعية",
          "أساسيات هندسة البيانات بما في ذلك SQL وعمليات ETL"
        ]
      },
      skills: {
        title: "المهارات التقنية",
        groups: [
          {
            title: "الواجهات الأمامية",
            items: [
              "React.js",
              "JavaScript",
              "HTML5",
              "CSS3",
              "Bootstrap",
              "التصميم المتجاوب (Responsive Design)"
            ]
          },
          {
            title: "الأنظمة الخلفية",
            items: [
              "PHP",
              "Laravel",
              "REST API",
              "معمارية MVC"
            ]
          },
          {
            title: "قواعد البيانات",
            items: [
              "MySQL",
              "MariaDB",
              "SQL",
              "تصميم وهندسة قواعد البيانات"
            ]
          },
          {
            title: "هندسة البيانات",
            items: [
              "Python",
              "SQL",
              "ETL",
              "تنظيف البيانات",
              "تحليل البيانات"
            ]
          },
          {
            title: "أدوات التطوير",
            items: [
              "Git",
              "GitHub",
              "VS Code",
              "Postman"
            ]
          }
        ]
      },
      services: {
        title: "الخدمات",
        list: [
          "تطوير الواجهات الأمامية",
          "تصميم وتطوير مواقع ويب متجاوبة",
          "تحويل وتطبيق تصاميم UI/UX",
          "ربط وتطوير واجهات برمجة التطبيقات (APIs)"
        ]
      },
      projects: {
        title: "المشاريع البرمجية",
        list: [
          {
            name: "لوحة تحكم إدارة المستشفى",
            desc: "واجهة لوحة تحكم متجاوبة للمستشفيات مبنية باستخدام React لإدارة الصلاحيات وسير العمل الطبي بكفاءة."
          },
          {
            name: "نظام رسول الطبي (Rasul)",
            desc: "نظام إدارة طبي متكامل مبني باستخدام Laravel وMySQL لإدارة بيانات المرضى والأطباء والعمليات اليومية بالمستشفى."
          },
          {
            name: "موقع معلومات الجامعات",
            desc: "موقع إلكتروني مبني باستخدام Laravel يوفر دليلاً شاملاً لمعلومات الجامعات مع نظام منظم لإدارة المحتوى."
          }
        ]
      },
      contact: {
        title: "تواصل معي",
        description: "متاح لمشاريع وبرامج تطوير الواجهات الأمامية، الأنظمة الخلفية، وفرص العمل في مجال هندسة البيانات.",
        emailTitle: "البريد الإلكتروني",
        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        message: "نص الرسالة",
        send: "إرسال الرسالة"
      },
      footer: {
        description: "مطور واجهات أمامية أنشئ تطبيقات ويب حديثة، متجاوبة وذات واجهات سلسة للمستخدم.",
        links: "روابط سريعة",
        social: "شبكات التواصل",
        rights: "جميع الحقوق محفوظة."
      }
    }
  }
};

i18n
.use(initReactI18next)
.init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

// RTL / LTR Handling
i18n.on("languageChanged", (language) => {
  const rtlLanguages = ["ku", "ar"];
  document.documentElement.dir = rtlLanguages.includes(language) ? "rtl" : "ltr";
  document.documentElement.lang = language;
});

export default i18n;