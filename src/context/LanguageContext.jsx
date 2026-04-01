import React, { createContext, useContext, useState, useEffect } from "react";

const translations = {
  en: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.achievements": "Achievements",
    "nav.certifications": "Certifications",
    "nav.education": "Education",
    "nav.contact": "Contact Me",
    "nav.resume": "Resume",
    "nav.letsTalk": "Let's Talk",
    "nav.hireMe": "Hire Me",
    
    "hero.available": "Available for New Projects",
    "hero.greeting": "Hello, I'm",
    "hero.subtitle": "Computer Science undergraduate specializing in turning complex datasets into meaningful stories.",
    "hero.highlight": "Driven by data, inspired by problem-solving,",
    "hero.commitment": "and committed to building impactful analytical solutions.",
    "hero.explore": "Explore Work",
    "hero.touch": "Get in Touch",
    
    "about.discover": "Discover My Journey",
    "about.title": "About",
    "about.me": "Me",
    "about.p1": "I am a Computer Science undergraduate at Lovely Professional University with a strong interest in Data Science and Analytics. I specialize in turning complex datasets into meaningful stories using Python and modern analytical frameworks.",
    "about.p2": "My toolkit includes Pandas, NumPy, and scikit-learn for heavy lifting, paired with Power BI and Seaborn for high-impact visualization.",
    "about.quote": "Driven by data, inspired by problem-solving, and committed to building impactful, data-driven solutions.",
    "about.role": "Role",
    "about.languages": "Languages",
    "about.tools": "Tools",
    "about.ds": "Data Scientist",
    
    "skills.title": "Technical",
    "skills.mastery": "Mastery",
    "skills.subtitle": "A high-performance toolkit used to architect precision logic and data narratives.",
    "skills.scroll": "Scroll slowly to stack →",
    "skills.expertise": "Expertise",
    
    "projects.title": "Featured",
    "projects.highlight": "Projects",
    "projects.p": "Turning complex datasets into actionable intelligence through machine learning, interactive storytelling, and robust software engineering.",
    "projects.code": "Code",
    "projects.live": "Live Demo",
    
    "education.title": "My",
    "education.highlight": "Education",
    "education.journey": "Academic Journey",
    
    "cert.credentials": "Credentials",
    "cert.title": "Professional",
    "cert.highlight": "Certifications",
    "cert.subtitle": "Validating capabilities across leading cloud, data, and networking domains.",
    "cert.look": "Quick Look",
    
    "achieve.milestones": "Milestones",
    "achieve.title": "Training &",
    "achieve.highlight": "Achievements",
    
    "contact.connect": "Connect",
    "contact.title": "Get In",
    "contact.highlight": "Touch",
    "contact.p": "Have a project idea or an exciting opportunity? Let’s architect something extraordinary together.",
    "contact.building": "Let's build the future globally.",
    "contact.desc": "I'm actively looking for new roles and exciting projects where I can leverage my expertise in full-stack software development and data science logic architecture.",
    "contact.direct": "Direct Email",
    "contact.send": "Send me a message",
    "contact.name": "Full Name",
    "contact.email": "Email Address",
    "contact.message": "Your Message",
    "contact.placeholder.name": "John Doe",
    "contact.placeholder.email": "john@example.com",
    "contact.placeholder.msg": "Tell me about your vision...",
    "contact.submit": "Transmit Payload"
  },
  de: {
    "nav.about": "Über mich",
    "nav.skills": "Fähigkeiten",
    "nav.projects": "Projekte",
    "nav.achievements": "Erfolge",
    "nav.certifications": "Zertifikate",
    "nav.education": "Bildung",
    "nav.contact": "Kontakt",
    "nav.resume": "Lebenslauf",
    "nav.letsTalk": "Lass uns reden",
    "nav.hireMe": "Engagieren Sie mich",
    
    "hero.available": "Verfügbar für neue Projekte",
    "hero.greeting": "Hallo, ich bin",
    "hero.subtitle": "Informatik-Student, spezialisiert darauf, komplexe Datensätze in aussagekräftige Geschichten zu verwandeln.",
    "hero.highlight": "Angetrieben von Daten, inspiriert von Problemlösungen,",
    "hero.commitment": "und engagiert beim Aufbau wirkungsvoller analytischer Lösungen.",
    "hero.explore": "Arbeit erkunden",
    "hero.touch": "Kontakt aufnehmen",
    
    "about.discover": "Entdecke meine Reise",
    "about.title": "Über",
    "about.me": "mich",
    "about.p1": "Ich bin ein Informatik-Student an der Lovely Professional University mit einem starken Interesse an Data Science und Analytics. Ich spezialisiere mich darauf, komplexe Datensätze mit Python und modernen analytischen Frameworks in aussagekräftige Geschichten zu verwandeln.",
    "about.p2": "Mein Toolkit umfasst Pandas, NumPy und scikit-learn für schwere Aufgaben, kombiniert mit Power BI und Seaborn für hochwirksame Visualisierungen.",
    "about.quote": "Angetrieben von Daten, inspiriert von Problemlösungen und dem Ziel, wirkungsvolle, datengesteuerte Lösungen zu entwickeln.",
    "about.role": "Rolle",
    "about.languages": "Sprachen",
    "about.tools": "Werkzeuge",
    "about.ds": "Datenwissenschaftler",
    
    "skills.title": "Technische",
    "skills.mastery": "Meisterschaft",
    "skills.subtitle": "Ein Hochleistungs-Toolkit zum Entwerfen präziser Logik- und Datenerzählungen.",
    "skills.scroll": "Langsam scrollen zum Stapeln →",
    "skills.expertise": "Fachwissen",
    
    "projects.title": "Besondere",
    "projects.highlight": "Projekte",
    "projects.p": "Komplexe Datensätze durch maschinelles Lernen, interaktives Storytelling und robustes Software-Engineering in verwertbare Informationen verwandeln.",
    "projects.code": "Code",
    "projects.live": "Live-Demo",
    
    "education.title": "Meine",
    "education.highlight": "Bildung",
    "education.journey": "Akademischer Werdegang",
    
    "cert.credentials": "Referenzen",
    "cert.title": "Professionelle",
    "cert.highlight": "Zertifikate",
    "cert.subtitle": "Validierung von Fähigkeiten in führenden Cloud-, Daten- und Netzwerkdomänen.",
    "cert.look": "Schnellansicht",
    
    "achieve.milestones": "Meilensteine",
    "achieve.title": "Training &",
    "achieve.highlight": "Erfolge",
    
    "contact.connect": "Verbinden",
    "contact.title": "Kontakt",
    "contact.highlight": "aufnehmen",
    "contact.p": "Haben Sie eine Projektidee oder eine spannende Gelegenheit? Lassen Sie uns gemeinsam etwas Außergewöhnliches schaffen.",
    "contact.building": "Lassen Sie uns die Zukunft global gestalten.",
    "contact.desc": "Ich suche aktiv nach neuen Rollen und spannenden Projekten, bei denen ich meine Expertise in der Full-Stack-Softwareentwicklung und der Logik-Architektur für Data Science einbringen kann.",
    "contact.direct": "Direkte E-Mail",
    "contact.send": "Schreib mir eine Nachricht",
    "contact.name": "Vollständiger Name",
    "contact.email": "E-Mail-Adresse",
    "contact.message": "Ihre Nachricht",
    "contact.placeholder.name": "Max Mustermann",
    "contact.placeholder.email": "max@beispiel.de",
    "contact.placeholder.msg": "Erzählen Sie mir von Ihrer Vision...",
    "contact.submit": "Nutzlast übertragen"
  },
  es: {
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.projects": "Proyectos",
    "nav.achievements": "Logros",
    "nav.certifications": "Certificaciones",
    "nav.education": "Educación",
    "nav.contact": "Contacto",
    "nav.resume": "Currículum",
    "nav.letsTalk": "Hablemos",
    "nav.hireMe": "Contrátame",
    
    "hero.available": "Disponible para nuevos proyectos",
    "hero.greeting": "Hola, soy",
    "hero.subtitle": "Estudiante de Ciencias de la Computación especializado en convertir conjuntos de datos complejos en historias significativas.",
    "hero.highlight": "Impulsado por los datos, inspirado por la resolución de problemas,",
    "hero.commitment": "y comprometido con la creación de soluciones analíticas de alto impacto.",
    "hero.explore": "Explorar trabajo",
    "hero.touch": "Ponerse en contacto",
    
    "about.discover": "Descubre mi trayectoria",
    "about.title": "Sobre",
    "about.me": "mí",
    "about.p1": "Soy un estudiante de Ciencias de la Computación en la Lovely Professional University con un gran interés en Ciencia de Datos y Analítica. Me especializo en convertir conjuntos de datos complejos en historias significativas utilizando Python y marcos analíticos modernos.",
    "about.p2": "Mi conjunto de herramientas incluye Pandas, NumPy y scikit-learn para el trabajo pesado, junto con Power BI y Seaborn para visualizaciones de alto impacto.",
    "about.quote": "Impulsado por los datos, inspirado por la resolución de problemas y comprometido con la creación de soluciones impactantes basadas en datos.",
    "about.role": "Rol",
    "about.languages": "Idiomas",
    "about.tools": "Herramientas",
    "about.ds": "Científico de Datos",
    
    "skills.title": "Maestría",
    "skills.mastery": "Técnica",
    "skills.subtitle": "Un conjunto de herramientas de alto rendimiento utilizado para diseñar lógica de precisión y narrativas de datos.",
    "skills.scroll": "Desplácese lentamente para apilar →",
    "skills.expertise": "Experiencia",
    
    "projects.title": "Proyectos",
    "projects.highlight": "Destacados",
    "projects.p": "Convirtiendo conjuntos de datos complejos en inteligencia procesable a través del aprendizaje automático, la narración interactiva y la ingeniería de software robusta.",
    "projects.code": "Código",
    "projects.live": "Demo en vivo",
    
    "education.title": "Mi",
    "education.highlight": "Educación",
    "education.journey": "Trayectoria Académica",
    
    "cert.credentials": "Credenciales",
    "cert.title": "Certificaciones",
    "cert.highlight": "Profesionales",
    "cert.subtitle": "Validación de capacidades en dominios líderes de nube, datos y redes.",
    "cert.look": "Vista rápida",
    
    "achieve.milestones": "Hitos",
    "achieve.title": "Entrenamiento &",
    "achieve.highlight": "Logros",
    
    "contact.connect": "Conectar",
    "contact.title": "Ponte en",
    "contact.highlight": "Contacto",
    "contact.p": "¿Tienes una idea de proyecto o una oportunidad emocionante? Construyamos algo extraordinario juntos.",
    "contact.building": "Construyamos el futuro globalmente.",
    "contact.desc": "Busco activamente nuevos roles y proyectos emocionantes donde pueda aprovechar mi experiencia en desarrollo de software full-stack y arquitectura de lógica de ciencia de datos.",
    "contact.direct": "Email Directo",
    "contact.send": "Envíame un mensaje",
    "contact.name": "Nombre Completo",
    "contact.email": "Correo Electrónico",
    "contact.message": "Tu Mensaje",
    "contact.placeholder.name": "Juan Pérez",
    "contact.placeholder.email": "juan@ejemplo.com",
    "contact.placeholder.msg": "Cuéntame tu visión...",
    "contact.submit": "Transmitir Datos"
  },
  hi: {
    "nav.about": "मेरे बारे में",
    "nav.skills": "कौशल",
    "nav.projects": "परियोजनाएँ",
    "nav.achievements": "उपलब्धियां",
    "nav.certifications": "प्रमाणपत्र",
    "nav.education": "शिक्षा",
    "nav.contact": "संपर्क करें",
    "nav.resume": "बायोडाटा",
    "nav.letsTalk": "बात करें",
    "nav.hireMe": "हायर करें",
    
    "hero.available": "नई परियोजनाओं के लिए उपलब्ध",
    "hero.greeting": "नमस्ते, मैं हूँ",
    "hero.subtitle": "कंप्यूटर साइंस स्नातक, जो जटिल डेटासेट को सार्थक कहानियों में बदलने में विशेषज्ञता रखते हैं।",
    "hero.highlight": "डेटा से प्रेरित, समस्या-समाधान से उत्साहित,",
    "hero.commitment": "और प्रभावशाली विश्लेषणात्मक समाधान बनाने के लिए प्रतिबद्ध।",
    "hero.explore": "काम देखें",
    "hero.touch": "संपर्क करें",
    
    "about.discover": "मेरी यात्रा जानें",
    "about.title": "मेरे",
    "about.me": "बारे में",
    "about.p1": "मैं लवली प्रोफेशनल यूनिवर्सिटी में कंप्यूटर साइंस का छात्र हूँ और डेटा साइंस और एनालिटिक्स में मेरी गहरी रुचि है। मैं पायथन और आधुनिक विश्लेषणात्मक रूपरेखाओं का उपयोग करके जटिल डेटासेट को सार्थक कहानियों में बदलने में माहिर हूँ।",
    "about.p2": "मेरे टूलकिट में पांडा, नम्पी और स्कािकिट-लर्न जैसी लाइब्रेरी शामिल हैं, साथ ही साथ उच्च प्रभाव वाले विज़ुअलाइज़ेशन के लिए पावर बीआई और सीबोर्न का भी उपयोग करता हूँ।",
    "about.quote": "डेटा द्वारा संचालित, समस्या-समाधान द्वारा प्रेरित, और प्रभावशाली, डेटा-संचालित समाधान बनाने के लिए प्रतिबद्ध।",
    "about.role": "भूमिका",
    "about.languages": "भाषाएं",
    "about.tools": "उपकरण",
    "about.ds": "डेटा वैज्ञानिक",
    
    "skills.title": "तकनीकी",
    "skills.mastery": "महारत",
    "skills.subtitle": "सटीक तर्क और डेटा कहानियों को तैयार करने के लिए उपयोग किया जाने वाला एक उच्च-प्रदर्शन टूलकिट।",
    "skills.scroll": "स्टैक करने के लिए धीरे-धीरे स्क्रॉल करें →",
    "skills.expertise": "विशेषज्ञता",
    
    "projects.title": "विशेष",
    "projects.highlight": "परियोजनाएं",
    "projects.p": "मशीन लर्निंग, इंटरैक्टिव स्टोरीटेलिंग और मजबूत सॉफ्टवेयर इंजीनियरिंग के माध्यम से जटिल डेटासेट को कार्रवाई योग्य बुद्धिमत्ता में बदलना।",
    "projects.code": "कोड",
    "projects.live": "लाइव डेमो",
    
    "education.title": "मेरी",
    "education.highlight": "शिक्षा",
    "education.journey": "शैक्षणिक यात्रा",
    
    "cert.credentials": "साख",
    "cert.title": "व्यावसायिक",
    "cert.highlight": "प्रमाणपत्र",
    "cert.subtitle": "अग्रणी क्लाउड, डेटा और नेटवर्किंग डोमेन में क्षमताओं का सत्यापन।",
    "cert.look": "त्वरित नज़र",
    
    "achieve.milestones": "मील के पत्थर",
    "achieve.title": "प्रशिक्षण एवं",
    "achieve.highlight": "उपलब्धियां",
    
    "contact.connect": "जुड़ें",
    "contact.title": "संपर्क",
    "contact.highlight": "करें",
    "contact.p": "क्या आपके पास कोई प्रोजेक्ट विचार या रोमांचक अवसर है? आइए मिलकर कुछ असाधारण बनाएं।",
    "contact.building": "आइए वैश्विक स्तर पर भविष्य का निर्माण करें।",
    "contact.desc": "मैं सक्रिय रूप से नई भूमिकाओं और रोमांचक परियोजनाओं की तलाश कर रहा हूं जहां मैं फुल-स्टैक सॉफ्टवेयर डेवलपमेंट और डेटा साइंस लॉजिक आर्किटेक्चर में अपनी विशेषज्ञता का लाभ उठा सकूं।",
    "contact.direct": "सीधा ईमेल",
    "contact.send": "मुझे संदेश भेजें",
    "contact.name": "पूरा नाम",
    "contact.email": "ईमेल पता",
    "contact.message": "आपका संदेश",
    "contact.placeholder.name": "पियूष",
    "contact.placeholder.email": "piyush@example.com",
    "contact.placeholder.msg": "मुझे अपनी दृष्टि बताएं...",
    "contact.submit": "पेलोड भेजें"
  },
  zh: {
    "nav.about": "关于",
    "nav.skills": "技能",
    "nav.projects": "项目",
    "nav.achievements": "成就",
    "nav.certifications": "认证",
    "nav.education": "教育",
    "nav.contact": "联系我",
    "nav.resume": "简历",
    "nav.letsTalk": "谈谈吧",
    "nav.hireMe": "录用我",
    
    "hero.available": "可承接新项目",
    "hero.greeting": "你好，我是",
    "hero.subtitle": "计算机科学本科生，专注于将复杂数据集转化为有意义的故事。",
    "hero.highlight": "以数据为驱动，受问题解决启发，",
    "hero.commitment": "并致力于构建具有影响力的分析解决方案。",
    "hero.explore": "探索作品",
    "hero.touch": "联系我",
    
    "about.discover": "探索我的历程",
    "about.title": "关于",
    "about.me": "我",
    "about.p1": "我是 Lovely Professional University 的一名计算机科学本科生，对数据科学和分析有着浓厚的兴趣。我专注于使用 Python 和现代分析框架将复杂数据集转化为有意义的故事。",
    "about.p2": "我的工具箱包括用于重型工作的 Pandas、NumPy 和 scikit-learn，以及用于高效可视化的 Power BI 和 Seaborn。",
    "about.quote": "以数据为驱动，受问题解决启发，并致力于构建具有影响力的、数据驱动的解决方案。",
    "about.role": "角色",
    "about.languages": "语言",
    "about.tools": "工具",
    "about.ds": "数据科学家",
    
    "skills.title": "技术",
    "skills.mastery": "精通",
    "skills.subtitle": "用于构建精密逻辑和数据叙事的高性能工具箱。",
    "skills.scroll": "缓慢滚动以堆叠 →",
    "skills.expertise": "领域专家",
    
    "projects.title": "特色",
    "projects.highlight": "项目",
    "projects.p": "通过机器学习、交互式叙事和强大的软件工程，将复杂的数据集转化为可操作的智能。",
    "projects.code": "代码",
    "projects.live": "在线演示",
    
    "education.title": "我的",
    "education.highlight": "教育",
    "education.journey": "学术历程",
    
    "cert.credentials": "证书凭据",
    "cert.title": "专业",
    "cert.highlight": "认证",
    "cert.subtitle": "在领先的云、数据和网络领域验证能力。",
    "cert.look": "快速查看",
    
    "achieve.milestones": "里程碑",
    "achieve.title": "培训与",
    "achieve.highlight": "成就",
    
    "contact.connect": "联系",
    "contact.title": "取得",
    "contact.highlight": "联系",
    "contact.p": "有项目想法或令人兴奋的机会吗？让我们一起构建非凡的东西。",
    "contact.building": "让我们在全球范围内构建未来。",
    "contact.desc": "我正在积极寻找新的职位和令人兴奋的项目，我可以在其中利用我在全栈软件开发和数据科学逻辑架构方面的专业知识。",
    "contact.direct": "直接邮件",
    "contact.send": "给我发消息",
    "contact.name": "全名",
    "contact.email": "电子邮件地址",
    "contact.message": "您的消息",
    "contact.placeholder.name": "张三",
    "contact.placeholder.email": "zhangsan@example.com",
    "contact.placeholder.msg": "告诉我您的愿景...",
    "contact.submit": "发送负载"
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const savedLang = localStorage.getItem("portfolio_lang");
    if (savedLang && translations[savedLang]) {
      setLanguage(savedLang);
    }
  }, []);

  const changeLanguage = (langCode) => {
    if (translations[langCode]) {
      setLanguage(langCode);
      localStorage.setItem("portfolio_lang", langCode);
    }
  };

  const t = (key) => {
    return translations[language][key] || translations["en"][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
