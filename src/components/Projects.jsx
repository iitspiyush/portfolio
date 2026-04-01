import React, { useState } from "react";
import { Github, ExternalLink, Activity, Zap, Plane } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

const projects = [
  {
    title: "Flight Route Optimization",
    desc: "Interactive visualization engine predicting the most cost-effective & time-efficient flight routes using Dijkstra and A* Search graph traversal algorithms.",
    tech: ["C++", "DSA", "React", "Node.js", "Tailwind CSS"],
    category: "Graph Algorithms",
    icon: <Plane className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop", 
    github: "#",
    live: "#",
  },
  {
    title: "Air Quality Dashboard",
    desc: "Interactive ML dashboard analyzing air pollution trends across Indian cities. Implemented dynamic visualizations and models to predict real-time AQI levels.",
    tech: ["Python", "Pandas", "Streamlit", "Machine Learning"],
    category: "Data Science",
    icon: <Activity className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
    img: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?q=80&w=800&auto=format&fit=crop", 
    github: "#",
    live: "#",
  },
  {
    title: "EV Sales Dashboard",
    desc: "Analytical dashboard improving decision-making by visualizing core KPIs, revenue trends, and segment-wise customer growth in the Electric Vehicle market.",
    tech: ["Excel", "Pivot Tables", "Advanced Charts"],
    category: "Business Intelligence",
    icon: <Zap className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
    img: "/ev_sales_dashboard.png", 
    github: "#",
    live: "#",
  },
];

function ProjectCard({ project, index, t }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;
    setTilt({ x: x, y: -y });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="relative group perspective-1000 h-full"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{
          transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          transition: "transform 0.1s ease-out",
        }}
        className="relative h-full"
      >
        {/* Hover Ambient Glow Effect */}
        <div className="absolute -inset-1 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition duration-1000 blur-2xl pointer-events-none bg-gradient-to-r from-cyan-500/30 via-indigo-500/30 to-emerald-500/30" />

        {/* Main Glass Card */}
        <div className="relative h-full bg-white/80 dark:bg-[#020617]/80 backdrop-blur-3xl border border-slate-200 dark:border-white/5 group-hover:border-slate-300 dark:group-hover:border-white/20 rounded-[2rem] overflow-hidden flex flex-col shadow-[0_10px_30px_rgba(0,0,0,0.05)] dark:shadow-[0_0_40px_rgba(0,0,0,0.8)] transition-all duration-500">
          
          {/* Image Header wrapper */}
          <div className="relative h-56 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 dark:from-[#020617] dark:via-[#020617]/40 to-transparent z-10 transition-colors duration-500" />
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-full object-cover grayscale-0 dark:grayscale-[0.6] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
            />
            {/* Category Tag */}
            <span className="absolute top-5 left-5 z-20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/80 dark:bg-[#020617]/60 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-full text-slate-700 dark:text-gray-200 transition-colors duration-500">
              {project.category}
            </span>
          </div>

          {/* Content Body */}
          <div className="p-8 pt-4 flex-grow flex flex-col relative z-20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl shadow-inner group-hover:bg-slate-100 dark:group-hover:bg-white/10 transition-colors duration-500">
                {project.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-500">
                {project.title}
              </h3>
            </div>

            <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-8 flex-grow transition-colors duration-500">
              {project.desc}
            </p>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((t) => (
                <span key={t} className="text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-300 shadow-inner transition-colors duration-500">
                  {t}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-auto flex flex-col xl:flex-row items-stretch xl:items-center gap-4">
              <a
                href={project.github}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 transition-all duration-500 text-sm font-semibold text-slate-800 dark:text-white group/btn"
              >
                <Github size={16} className="group-hover/btn:scale-110 transition-transform" /> {t("projects.code")}
              </a>
              <a
                href={project.live}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 hover:bg-cyan-100 dark:hover:bg-cyan-500/20 border border-cyan-200 dark:border-cyan-500/20 transition-all duration-500 text-sm font-bold text-cyan-600 dark:text-cyan-400 group/btn"
              >
                {t("projects.live")} <ExternalLink size={16} className="group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="relative py-32 px-6 bg-transparent overflow-hidden transition-colors duration-700">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ y: [0, 20, 0], scale: [1, 1.1, 1] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-400/10 dark:bg-indigo-500/5 blur-[150px] rounded-full transition-colors duration-700" 
        />
        <motion.div 
          animate={{ y: [0, -20, 0], scale: [1, 1.2, 1] }} 
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-cyan-400/10 dark:bg-cyan-600/5 blur-[150px] rounded-full transition-colors duration-700" 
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
            <Github className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-700 dark:text-cyan-100 uppercase transition-colors duration-700">Portfolio</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-8 transition-colors duration-700"
          >
            {t("projects.title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-400 dark:to-indigo-400">{t("projects.highlight")}</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-slate-600 dark:text-gray-400 text-lg md:text-xl font-light max-w-3xl leading-relaxed transition-colors duration-700"
          >
            {t("projects.p")}
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}