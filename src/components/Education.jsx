import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Landmark, BookKey } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const educationData = [
  {
    institution: "Lovely Professional University",
    degree: "Bachelor of Technology - Computer Science and Engineering",
    location: "Phagwara, India",
    date: "Aug 2023 – Present",
    score: "CGPA: 7.0",
    color: "from-cyan-500/20 to-blue-500/20",
    glow: "rgba(34,211,238,0.15)",
    icon: <Landmark className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
  },
  {
    institution: "Air Force School",
    degree: "Intermediate (Class XII)",
    location: "Agra, Uttar Pradesh",
    date: "Apr 2020 – Jul 2022",
    score: "Percentage: 78.2%",
    color: "from-indigo-500/20 to-purple-500/20",
    glow: "rgba(99,102,241,0.15)",
    icon: <BookKey className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
  },
  {
    institution: "Air Force School",
    degree: "Matriculation (Class X)",
    location: "Agra, Uttar Pradesh",
    date: "Apr 2019 – Jul 2020",
    score: "Percentage: 77.0%",
    color: "from-purple-500/20 to-pink-500/20",
    glow: "rgba(168,85,247,0.15)",
    icon: <GraduationCap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
  }
];

export default function Education() {
  const { t } = useLanguage();

  return (
    <section id="education" className="relative py-32 px-6 bg-transparent overflow-hidden transition-colors duration-700">
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-400/10 dark:bg-cyan-500/5 blur-[120px] rounded-full transition-colors duration-700" 
        />
        <motion.div 
          animate={{ y: [0, 20, 0], scale: [1, 1.1, 1] }} 
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-400/10 dark:bg-indigo-600/5 blur-[150px] rounded-full transition-colors duration-700" 
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-6 backdrop-blur-md transition-colors duration-700"
          >
            <GraduationCap className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-700 dark:text-cyan-100 uppercase transition-colors duration-700">{t("education.journey")}</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-8 transition-colors duration-700"
          >
            {t("education.title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-400 dark:to-indigo-400">{t("education.highlight")}</span>
          </motion.h2>
        </div>

        {/* Straight Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main Timeline Line */}
          <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-indigo-500/20 to-transparent dark:from-cyan-400/40 dark:via-indigo-400/10 dark:to-transparent" />

          <div className="space-y-12 pb-10">
            {educationData.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative pl-20 md:pl-32 group"
              >
                {/* Timeline Interactive Node */}
                <div className="absolute left-8 md:left-12 top-12 -translate-x-1/2 -translate-y-1/2 w-10 md:w-12 h-10 md:h-12 rounded-full bg-white dark:bg-[#020617] border border-slate-200 dark:border-white/20 group-hover:border-cyan-500 dark:group-hover:border-cyan-400 flex items-center justify-center z-10 shadow-lg dark:shadow-xl transition-all duration-500">
                  <div className="w-3 h-3 rounded-full bg-slate-200 dark:bg-white/30 group-hover:bg-cyan-500 dark:group-hover:bg-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.8)] transition-all duration-500" />
                </div>

                {/* Timeline Glass Card */}
                <div className="relative group/card">
                  {/* Outer Ambient Glow Effect */}
                  <div 
                    className="absolute -inset-1 rounded-[2.5rem] opacity-0 group-hover/card:opacity-100 transition duration-1000 blur-2xl pointer-events-none"
                    style={{ backgroundColor: item.glow }}
                  />

                  <div className="relative p-6 md:p-10 rounded-[2rem] bg-white/80 dark:bg-[#020617]/80 backdrop-blur-xl border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15 transition-all duration-700 overflow-hidden shadow-xl dark:shadow-2xl">
                    {/* Faint Watermark Background Icon */}
                    <div className="absolute -top-4 -right-4 p-8 opacity-[0.02] dark:opacity-[0.03] scale-[2.5] pointer-events-none group-hover/card:scale-[2.8] transition-transform duration-700">
                      {item.icon}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-6 relative z-10">
                      <div className="flex items-center gap-5">
                        <div className="p-4 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl shadow-inner group-hover/card:bg-slate-200 dark:group-hover/card:bg-white/10 transition-colors">
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-700">
                            {item.institution}
                          </h3>
                        </div>
                      </div>
                      <div className="inline-flex self-start sm:self-auto uppercase tracking-widest text-[10px] md:text-xs font-bold text-slate-500 dark:text-gray-400 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-4 py-2 rounded-full whitespace-nowrap transition-colors duration-700">
                        {item.date}
                      </div>
                    </div>

                    <div className="mb-6 pl-0 md:pl-[5.5rem] relative z-10">
                      <h4 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-600 to-slate-400 dark:from-gray-200 dark:to-gray-400 mb-2 transition-colors duration-700">
                        {item.degree}
                      </h4>
                      <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-gray-500 font-bold transition-colors duration-700">
                        <MapPin className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                        {item.location}
                      </p>
                    </div>

                    {/* Footer Stats / Grades */}
                    <div className="pl-0 md:pl-[5.5rem] pt-6 border-t border-slate-200 dark:border-white/5 relative z-10 transition-colors duration-700">
                      <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-cyan-100 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 transition-colors duration-700">
                        <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                        <span className="text-sm font-bold text-cyan-600 dark:text-cyan-300 tracking-wide transition-colors duration-700">
                          {item.score}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
