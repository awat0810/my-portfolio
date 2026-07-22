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
        subtitle: "Web Developer & Backend Developer",
        description:
          "I build modern, responsive and user-friendly web applications using React, Laravel and modern technologies.",
        hire: "Hire Me",
        projects: "View Projects"
      },
      about: {
        title: "About Me",
        text:
          "I am an Information Systems Engineering graduate passionate about frontend development, backend systems and data engineering. I enjoy creating clean, scalable and user-focused applications.",
        education:
          "BSc Information Systems Engineering - Erbil Polytechnic University",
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
            items: ["PHP", "Laravel", "REST API", "MVC Architecture"]
          },
          {
            title: "Database",
            items: ["MySQL", "MariaDB", "SQL", "Database Design"]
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
            items: ["Git", "GitHub", "VS Code", "Postman"]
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
  subtitle: "Building modern applications using clean code, modern technologies and user-focused design.",
  github: "GitHub",
  demo: "Live Demo",
  list: [
    {
      name: "Hospital Management Dashboard",
      desc: "A responsive hospital dashboard interface built with React for managing different user roles and medical workflows.",
      technologies: ["React", "CSS", "API"],
      github: "https://github.com/awat0810/hospitalp-management",
      demo: "#"
    },
    {
      name: "Rasul Medical System",
      desc: "A medical management system built with Laravel and MySQL for handling patients, doctors and hospital operations.",
      technologies: ["PHP", "MySQL"],
      github: "",
      demo: "#"
    },
    {
      name: "University Information Website",
      desc: "A Laravel-based website providing university information and structured content management.",
      technologies: ["Laravel", "MySQL"],
      github: "https://github.com/awat0810/university-information-platform",
      demo: "#"
    }
  ]
},
      contact: {
        title: "Contact Me",
        description:
          "I am open to frontend development, backend projects and data engineering opportunities.",
        emailTitle: "Email",
        name: "Your Name",
        email: "Email Address",
        message: "Your Message",
        send: "Send Message"
      },
      footer: {
        description:
          "Frontend Developer creating modern, responsive and user-friendly web applications.",
        links: "Quick Links",
        social: "Follow Me",
        rights: "All rights reserved."
      }
    }
  },

  /* =========================
        KURDISH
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
        hire: "سیڤی",
        projects: "بینینی پڕۆژەکان"
      },
      about: {
        title: "دەربارەی من",
        text:
          "سڵاو من ئەندازیارم لە سیستەمی زانیاری کە خولیایەکی زۆرم بۆ پەرەپێدانی سیستەم و وێبسایت هەیە کە دەتوانن ئاسانکاری بۆ ژیانی ڕۆژانەی خەڵکانیتر بکەن",
        education:
          "بەکالۆریۆس لە ئەندازیاریی سیستەمی زانیاری - زانکۆی پۆلیتەکنیکی هەولێر",
        location: "هەولێر، هەرێمی کوردستان، عێراق"
      },
      experience: {
        title: "ئەزموونی کارکردن",
        items: [
          "گەشەپێدانی فڕۆنتێند بە React.js و JavaScript",
          "گەشەپێدانی باکێند بە PHP و Laravel",
          "بنیاتنانی داتابەیس بە MySQL",
          "کارکردن لەگەڵ REST APIs",
          "بەکارهێنانی Git و GitHub"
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
              "Bootstrap"
            ]
          },
          {
            title: "باکێند",
            items: ["PHP", "Laravel", "REST API", "MVC"]
          },
          {
            title: "داتابەیس",
            items: ["MySQL", "MariaDB", "SQL"]
          },
          {
            title: "ئامرازەکان",
            items: ["Git", "GitHub", "VS Code", "Postman"]
          }
        ]
      },
      services: {
        title: "خزمەتگوزارییەکان",
        list: [
          "گەشەپێدانی فڕۆنتێند",
          "دیزاینی وێبسایت",
          "بەستنەوەی API"
        ]
      },
      projects: {
  title: "پڕۆژەکانم",
  subtitle: "دروستکردنی ئەپلیکەیشنی مۆدێرن بە کۆدی پاک و تەکنەلۆژی نوێ و دیزاینی بەکارهێنەر-سەنتەر.",
  github: "گیتهاب",
  demo: "بینینی پڕۆژە",
  list: [
    {
      name: "داشبۆردی نەخۆشخانە",
      desc: "ڕووکارێکی بەڕێوەبردنی نەخۆشخانەیە کە بە React دروستکراوە بۆ بەڕێوەبردنی بەکارهێنەران و کارە پزیشکییەکان.",
      technologies: ["React", "CSS", "API"],
      github: "https://github.com/awat0810/hospitalp-management",
      demo: "#"
    },
    {
      name: "سیستەمی پزیشکی ڕەسوڵ",
      desc: "سیستەمێکی بەڕێوەبردنی پزیشکی دروستکراو بە Laravel و MySQL بۆ بەڕێوەبردنی نەخۆش و پزیشکەکان.",
      technologies: [ "PHP", "MySQL"],
      github: "",
      demo: "#"
    },
    {
      name: "ماڵپەڕی زانیاری زانکۆکان",
      desc: "ماڵپەڕێک بە Laravel دروستکراوە کە زانیاری لەسەر زانکۆکان پێشکەش دەکات.",
      technologies: ["Laravel", "MySQL"],
      github: "https://github.com/awat0810/university-information-platform",
      demo: "#"
    }
  ]
},
      contact: {
        title: "پەیوەندی",
        description: "ئامادەم بۆ هەر دەرفەتێک",
        emailTitle: "ئیمەیڵ",
        name: "ناو",
        email: "ئیمەیڵ",
        message: "پەیام",
        send: "ناردن"
      },
      footer: {
        description: "گەشەپێدەری فڕۆنتێند",
        links: "بەستەرەکان",
        social: "سۆشیاڵ",
        rights: "هەموو مافەکان پارێزراون"
      }
    }
  },

  /* =========================
        ARABIC
  ========================== */
  ar: {
    translation: {
      navbar: {
        home: "الرئيسية",
        about: "من أنا",
        skills: "المهارات",
        projects: "المشاريع",
        contact: "التواصل",
        language: "اللغة"
      },
      hero: {
        title: "مرحباً، أنا آوات حامد",
        subtitle: "مطور ويب وأنظمة",
        description: "أقوم ببناء",
        hire: "السيرة الذاتية",
        projects: "عرض المشاريع"
      },
      about: {
        title: "من أنا",
        text:
          "أنا مهندسة نظم معلومات ولدي شغف كبير بتطوير الأنظمة والمواقع التي تسهل حياة الناس اليومية.",
        education:
          "بكالوريوس هندسة نظم المعلومات - جامعة أربيل التقنية",
        location: "أربيل، إقليم كردستان، العراق"
      },
      experience: {
        title: "الخبرة",
        items: [
          "تطوير الواجهات باستخدام React.js و JavaScript",
          "تطوير الخلفية باستخدام PHP و Laravel",
          "بناء قواعد البيانات باستخدام MySQL",
          "العمل مع REST APIs",
          "استخدام Git و GitHub"
        ]
      },
      skills: {
        title: "المهارات التقنية",
        groups: [
          {
            title: "الواجهة الأمامية",
            items: ["React.js", "JavaScript", "HTML5", "CSS3"]
          },
          {
            title: "الخلفية",
            items: ["PHP", "Laravel", "REST API"]
          },
          {
            title: "قواعد البيانات",
            items: ["MySQL", "SQL"]
          },
          {
            title: "الأدوات",
            items: ["Git", "GitHub", "VS Code"]
          }
        ]
      },
      services: {
        title: "الخدمات",
        list: [
          "تطوير الواجهات",
          "تصميم المواقع",
          "ربط API"
        ]
      },
      projects: {
  title: "مشاريعي",
  subtitle: "بناء تطبيقات حديثة باستخدام كود نظيف وتقنيات متطورة وتصميم يركز على المستخدم.",
  github: "جيت هاب",
  demo: "عرض المشروع",
  list: [
    {
      name: "لوحة تحكم المستشفى",
      desc: "واجهة إدارة مستشفى متجاوبة مبنية باستخدام React لإدارة المستخدمين والعمليات الطبية.",
      technologies: ["React", "CSS", "API"],
      github: "https://github.com/awat0810/hospitalp-management",
      demo: "#"
    },
    {
      name: "نظام رسول الطبي",
      desc: "نظام إدارة طبية مبني باستخدام Laravel و MySQL لإدارة المرضى والأطباء وعمليات المستشفى.",
      technologies: [ "PHP", "MySQL"],
      github: "",
      demo: "#"
    },
    {
      name: "موقع معلومات الجامعات",
      desc: "موقع مبني باستخدام Laravel يقدم معلومات عن الجامعات مع إدارة محتوى منظمة.",
      technologies: ["Laravel", "MySQL"],
      github: "https://github.com/awat0810/university-information-platform",
      demo: "#"
    }
  ]
},
      contact: {
        title: "تواصل معي",
        description: "أنا متاحة لأي فرصة مناسبة",
        emailTitle: "البريد الإلكتروني",
        name: "الاسم",
        email: "البريد الإلكتروني",
        message: "رسالتك",
        send: "إرسال"
      },
      footer: {
        description: "مطورة واجهات حديثة",
        links: "روابط سريعة",
        social: "وسائل التواصل",
        rights: "جميع الحقوق محفوظة"
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;