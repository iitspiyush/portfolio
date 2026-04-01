import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, BookOpen, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const achievements = [
  {
    title: "DSA Supreme 4.0 Training",
    org: "Code Help",
    date: "Jul 2025 – Oct 2025",
    icon: <BookOpen className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />,
    glow: "rgba(16,185,129,0.15)",
    desc: [
      "Completed an intensive, highly-structured training program focused on mastering Data Structures and Algorithms using C++.",
      "Gained deep expertise in advanced algorithmic techniques including recursion, sorting, searching, greedy methods, and dynamic programming.",
      "Developed a robust architectural foundation in graph algorithms and competitive problem-solving design patterns.",
      "Solved highly complex, industry-oriented problem sets focusing on high-performance clean coding, modular logic, and O(n) computing limits."
    ]
  },
  {
    title: "Community Teaching Volunteer",
    org: "Ek Pahel BR Memorial NGO",
    date: "Jun 2024 – Jul 2024",
    icon: <Heart className="w-8 h-8 text-pink-600 dark:text-pink-400" />,
    glow: "rgba(244,114,182,0.15)",
    desc: [
      "Dedicated extensive time to active community teaching, driving social outreach programs for underprivileged students.",
      "Provided foundational mentorship in core academic subjects, fostering a passion for continuous learning and technological curiosity.",
      "Developed highly adaptable leadership and communication skills by tailoring complex concepts for diverse learning curves.",
      "Contributed directly to building a supportive ecosystem that improved the community's access to vital educational resources."
    ]
  }
];

export default function Achievements() {
  const { t } = useLanguage();

  return (
    <section id="achievements" className="relative py-32 px-6 bg-transparent overflow-hidden transition-colors duration-700">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ y: [0, 20, 0], scale: [1, 1.1, 1] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-pink-500/5 dark:bg-pink-600/5 blur-[150px] rounded-full transition-colors duration-700" 
        />
        <motion.div 
          animate={{ y: [0, -20, 0], scale: [1, 1.2, 1] }} 
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-emerald-600/5 dark:bg-emerald-600/5 blur-[150px] rounded-full transition-colors duration-700" 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-6 backdrop-blur-md transition-colors duration-700"
          >
            <Trophy className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
            <span className="text-xs font-bold tracking-[0.2em] text-slate-600 dark:text-gray-300 uppercase transition-colors duration-700">{t("achieve.milestones")}</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-8 transition-colors duration-700"
          >
            {t("achieve.title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-pink-600 dark:from-emerald-400 dark:to-pink-400">{t("achieve.highlight")}</span>
          </motion.h2>
        </div>

        {/* Full Width Grid for Achievements */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {achievements.map((act, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative group h-full"
            >
              {/* Hover Ambient Glow */}
              <div 
                className="absolute -inset-1 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition duration-1000 blur-2xl pointer-events-none"
                style={{ backgroundColor: act.glow }}
              />

              <div className="relative h-full bg-white/80 dark:bg-[#020617]/80 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15 backdrop-blur-xl rounded-[2rem] p-8 md:p-10 transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.05)] dark:shadow-none flex flex-col">
                
                {/* Watermark Icon */}
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] dark:opacity-[0.04] group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none scale-150 transform -translate-y-4 translate-x-4">
                  {act.icon}
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 relative z-10">
                  <div className="flex items-center gap-5">
                    <div className="flex items-center justify-center min-w-[4rem] h-16 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-500">
                      {act.icon}
                    </div>
                    <div>
                      <h4 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-700">
                        {act.title}
                      </h4>
                      <p className="text-slate-500 dark:text-gray-400 font-medium text-sm mt-1 transition-colors duration-700">{act.org}</p>
                    </div>
                  </div>
                </div>
                
                <span className="self-start inline-flex text-xs font-bold text-slate-600 dark:text-gray-300 tracking-wider uppercase bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-4 py-1.5 rounded-full mb-6 relative z-10 transition-colors duration-700">
                  {act.date}
                </span>

                <ul className="text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed flex-1 space-y-4 mt-2 relative z-10 transition-colors duration-700">
                  {act.desc.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400/50 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
