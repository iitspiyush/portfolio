import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, Download, ArrowRight, Globe } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

const NAV_LINKS_KEYS = [
  { key: "nav.about", href: "#about" },
  { key: "nav.skills", href: "#skills" },
  { key: "nav.projects", href: "#projects" },
  { key: "nav.achievements", href: "#achievements" },
  { key: "nav.certifications", href: "#certifications" },
  { key: "nav.education", href: "#education" },
  { key: "nav.contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  const { isDarkMode, toggleTheme } = useTheme();
  const { language, changeLanguage, t } = useLanguage();
  
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const scrollPosition = window.scrollY + window.innerHeight / 2;
      let currentSection = "";

      for (const link of NAV_LINKS_KEYS) {
        const id = link.href.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentSection = id;
          }
        }
      }

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!mounted) return null;

  const languages = [
    { code: "en", symbol: "🇺🇸", label: "English" },
    { code: "de", symbol: "🇩🇪", label: "Deutsch" },
    { code: "es", symbol: "🇪🇸", label: "Español" },
    { code: "hi", symbol: "🇮🇳", label: "हिन्दी" },
    { code: "zh", symbol: "🇨🇳", label: "中文" }
  ];

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-[100] transition-all duration-700 ease-in-out px-4 md:px-8 ${
        isScrolled ? "mt-4" : "mt-0"
      }`}
    >
      <div
        className={`mx-auto max-w-[1440px] transition-all duration-700 ${
          isScrolled
            ? "rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-black/40 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] py-3 px-6"
            : "bg-transparent py-6 px-4"
        }`}
      >
        <div className="flex items-center justify-between">
          
          {/* LOGO - Minimalist & Luxury */}
          <a href="#" className="relative group shrink-0 hidden sm:block">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 transition-transform duration-500 group-hover:rotate-[360deg]">
                <span className="text-white font-black text-xl italic">P</span>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tighter text-slate-800 dark:text-white uppercase transition-colors">
                  Piyush <span className="text-cyan-500 dark:text-cyan-400">Portfolio</span>
                </span>
                <span className="text-[10px] text-slate-500 dark:text-gray-400 tracking-[0.2em] uppercase font-bold transition-colors">Creative Developer</span>
              </div>
            </div>
          </a>

          {/* CENTER LINKS - Floating Pill Design */}
          <div className="hidden xl:flex items-center gap-1 px-1.5 py-1.5 rounded-2xl bg-slate-200/50 dark:bg-white/5 border border-slate-300/50 dark:border-white/5 backdrop-blur-lg transition-colors" style={{ transform: "translateZ(0)" }}>
            {NAV_LINKS_KEYS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.key}
                  href={link.href}
                  className={`relative px-4 py-2 text-xs font-bold tracking-wider uppercase transition-colors duration-200 rounded-xl overflow-hidden group ${
                    isActive ? "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10" : "text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{t(link.key)}</span>
                  <div className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-cyan-500 dark:via-cyan-400 to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100 opacity-50" />
                </a>
              );
            })}
          </div>

          {/* ACTION BUTTONS & TOGGLES */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            
            {/* THEME TOGGLE */}
            <button
              onClick={toggleTheme}
              className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-slate-200/50 hover:bg-slate-300/50 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-white border border-slate-300/50 dark:border-white/10 transition-all duration-300"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* LANGUAGE TOGGLE DROPDOWN */}
            <div className="relative">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center justify-center gap-2 px-3 h-10 rounded-xl bg-slate-200/50 hover:bg-slate-300/50 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-white font-bold text-lg border border-slate-300/50 dark:border-white/10 transition-all duration-300"
              >
                <span>{languages.find(l => l.code === language)?.symbol}</span>
              </button>
              
              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-[#020617] border border-slate-200 dark:border-white/10 rounded-xl shadow-2xl py-2 flex flex-col z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        changeLanguage(lang.code);
                        setIsLangMenuOpen(false);
                      }}
                      className={`px-4 py-3 text-lg font-black transition-colors flex items-center gap-3 ${
                        language === lang.code 
                          ? "text-cyan-500 bg-cyan-500/5" 
                          : "text-slate-600 hover:bg-slate-50 dark:text-gray-300 dark:hover:bg-white/5"
                      }`}
                    >
                      <span className="text-xl">{lang.symbol}</span>
                      <span className="text-xs uppercase tracking-widest">{lang.label}</span>
                      {language === lang.code && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-500" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* RESUME BUTTON - Desktop */}
            <a
              href="/resume.pdf"
              download
              className="hidden md:flex items-center gap-2 bg-slate-800 hover:bg-slate-900 border-slate-700 dark:bg-white/5 dark:border-white/10 text-white px-5 py-2.5 rounded-xl font-medium text-sm dark:hover:bg-white/10 transition-all duration-300 shrink-0"
            >
              {t("nav.resume")}
              <Download size={16} />
            </a>

            {/* Mobile Menu Trigger moved into the same container for clean layout */}
            <button
              className="xl:hidden h-10 w-10 flex items-center justify-center rounded-xl border border-slate-300/50 dark:border-white/10 bg-slate-200/50 dark:bg-white/5 text-slate-700 dark:text-white shrink-0"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU - Full Screen Blur Overlay */}
      <div
        className={`fixed inset-0 xl:hidden transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-slate-50/90 dark:bg-black/80 backdrop-blur-2xl transition-colors duration-700" />
        <div className="relative h-full flex flex-col items-center justify-center gap-6 px-6">
          {NAV_LINKS_KEYS.map((link, i) => (
            <a
              key={link.key}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ transitionDelay: `${i * 100}ms` }}
              className={`text-4xl font-light tracking-tighter text-slate-800 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 transition-all duration-500 ${
                isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
              }`}
            >
              {t(link.key)}
            </a>
          ))}
          
          <div className={`mt-10 flex flex-col gap-4 w-full max-w-xs transition-all duration-700 delay-500 ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}>
             <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-slate-800 text-white dark:bg-white/5 border border-slate-700 dark:border-white/10 font-medium"
            >
              {t("nav.resume")} <Download size={18} />
            </a>
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center w-full py-4 rounded-2xl bg-cyan-500 text-white dark:text-black font-bold text-lg"
            >
              {t("nav.hireMe")}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}