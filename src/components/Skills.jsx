import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Cpu, Code, Layers, Database, Terminal } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code className="w-6 h-6 text-cyan-500 dark:text-cyan-400" />,
    glow: "rgba(34,211,238,0.2)",
    skills: [
      { name: "C++", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
      { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "Java", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
      { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "SQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg" },
      { name: "C", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" }
    ]
  },
  {
    title: "Frameworks & Web",
    icon: <Layers className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />,
    glow: "rgba(99,102,241,0.2)",
    skills: [
      { name: "HTML & CSS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "Node.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Streamlit", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg" }
    ]
  },
  {
    title: "Data Science & ML",
    icon: <Database className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />,
    glow: "rgba(16,185,129,0.2)",
    skills: [
      { name: "Pandas", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" },
      { name: "NumPy", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg" },
      { name: "Scikit-Learn", img: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
      { name: "Seaborn", img: "https://seaborn.pydata.org/_images/logo-mark-lightbg.svg" },
      { name: "Matplotlib", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg" },
      { name: "Power BI", img: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg" }
    ]
  },
  {
    title: "Tools & Platforms",
    icon: <Terminal className="w-6 h-6 text-purple-500 dark:text-purple-400" />,
    glow: "rgba(168,85,247,0.2)",
    skills: [
      { name: "Jupyter", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg" },
      { name: "Google Colab", img: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg" },
      { name: "VS Code", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
      { name: "MongoDB", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
      { name: "MySQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" }
    ]
  }
];

const ParallaxSkillCard = ({ category, idx, progress, totalCards }) => {
  const animationStartTrigger = (idx / totalCards) + 0.1;
  const targetScale = 1 - ((totalCards - idx) * 0.05);
  const targetY = `-${(totalCards - idx) * 3}%`;
  const targetOpacity = 0.3 + (idx * 0.1); 

  const scale = useTransform(progress, [animationStartTrigger, 1], [1, targetScale]);
  const y = useTransform(progress, [animationStartTrigger, 1], ["0%", targetY]);
  const opacity = useTransform(progress, [animationStartTrigger, 1], [1, targetOpacity]);

  const topSpacings = ["top-[15vh]", "top-[17vh]", "top-[19vh]", "top-[21vh]"];
  const dynamicTop = topSpacings[idx] || "top-[25vh]";
  const zLevel = 20 + idx;

  return (
    <div className={`sticky ${dynamicTop} w-full`} style={{ zIndex: zLevel }}>
      <motion.div 
        style={{ scale, y, opacity, transformOrigin: "top center" }} 
        className="relative group w-full shadow-[0_15px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_-15px_50px_rgba(0,0,0,0.6)] rounded-[2.5rem]"
      >
        <div 
          className="absolute -inset-0.5 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition duration-1000 blur-2xl pointer-events-none"
          style={{ backgroundColor: category.glow }}
        />
        
        <div className="relative rounded-[2rem] bg-white/80 dark:bg-[#020617] backdrop-blur-3xl border border-slate-200 dark:border-white/5 group-hover:border-slate-300 dark:group-hover:border-white/10 transition-colors duration-700 p-8 md:p-12 overflow-hidden w-full">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50/90 via-slate-50/90 to-slate-100/90 dark:from-[#020617] dark:via-[#020617] dark:to-[#01040f] z-0 transition-colors duration-700" />

          <div className="absolute -top-10 -right-10 p-8 opacity-5 dark:opacity-5 group-hover:opacity-10 transition-opacity transform scale-[4] pointer-events-none z-0">
            {category.icon}
          </div>

          <div className="flex items-center gap-5 mb-10 relative z-10 w-full bg-white dark:bg-[#020617] p-2 rounded-2xl shadow-sm dark:shadow-xl border border-slate-200 dark:border-white/5 transition-colors duration-700">
            <div className="flex items-center justify-center min-w-[3.5rem] h-14 rounded-xl bg-gradient-to-br from-slate-100 to-slate-50 dark:from-white/10 dark:to-white/5 border border-slate-200 dark:border-white/10 shadow-inner backdrop-blur-md transition-colors duration-700">
              {category.icon}
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-700">{category.title}</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 relative z-10">
            {category.skills.map((skill) => (
              <div
                key={skill.name}
                className="relative flex flex-col items-center p-6 rounded-2xl bg-slate-50 dark:bg-black/40 border border-slate-200/60 dark:border-white/[0.05] hover:bg-white dark:hover:bg-black/80 hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300 group/item backdrop-blur-sm hover:-translate-y-2 hover:scale-105 shadow-sm hover:shadow-md dark:shadow-none"
              >
                <div className="relative w-14 h-14 mb-4">
                  <img 
                    src={skill.img} 
                    alt={skill.name}
                    className="w-full h-full object-contain filter grayscale opacity-70 group-hover/item:grayscale-0 group-hover/item:opacity-100 transition-all duration-500 drop-shadow-lg"
                  />
                  <div 
                    className="absolute inset-0 blur-xl opacity-0 group-hover/item:opacity-70 transition-opacity duration-500" 
                    style={{ backgroundColor: category.glow }}
                  />
                </div>
                <span className="text-xs font-bold text-slate-500 dark:text-gray-400 group-hover/item:text-slate-900 dark:group-hover/item:text-gray-100 tracking-wider uppercase transition-colors text-center duration-300">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function LuxurySkills() {
  const { t } = useLanguage();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section id="skills" ref={containerRef} className="relative pt-32 pb-48 px-6 bg-transparent overflow-visible transition-colors duration-700">
      
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }} 
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-1/4 w-[400px] h-[400px] bg-cyan-400/20 dark:bg-cyan-500/10 blur-[130px] rounded-full transition-colors duration-700" 
        />
        <motion.div 
          animate={{ y: [0, 20, 0], scale: [1, 1.1, 1] }} 
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[10%] right-1/4 w-[500px] h-[500px] bg-indigo-400/20 dark:bg-indigo-600/10 blur-[150px] rounded-full transition-colors duration-700" 
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] dark:opacity-[0.03] mix-blend-overlay transition-opacity duration-700" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center text-center mb-32 w-full">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 mb-6 backdrop-blur-md transition-colors duration-700"
          >
            <Cpu className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-700 dark:text-cyan-300 uppercase">Expertise</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 transition-colors duration-700"
          >
            {t("skills.title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 dark:from-cyan-400 dark:via-indigo-400 dark:to-purple-500">{t("skills.mastery")}</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-slate-600 dark:text-gray-400 text-lg md:text-xl font-light max-w-2xl leading-relaxed transition-colors duration-700"
          >
            {t("skills.subtitle")}
            <br /> <span className="text-cyan-500 dark:text-cyan-400 font-bold text-sm mt-2 block animate-pulse">{t("skills.scroll")}</span>
          </motion.p>
        </div>

        <div className="w-full flex flex-col gap-[80vh] pb-[30vh]">
          {skillCategories.map((category, idx) => (
            <ParallaxSkillCard 
              key={category.title} 
              category={category} 
              idx={idx} 
              totalCards={skillCategories.length} 
              progress={scrollYProgress} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}