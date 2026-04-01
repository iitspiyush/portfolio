import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Award, ShieldCheck, Star, Eye, Download, X, GraduationCap, Cloud, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const certifications = [
  {
    title: "Oracle Certified AI Foundations Associate",
    issuer: "Oracle University",
    date: "Nov 2025",
    icon: <Cloud className="w-8 h-8 text-red-500 dark:text-red-400" />,
    glow: "rgba(239, 68, 68, 0.15)",
    image: "/oracle.png",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=30A516FD720B4CE3E4008327C5669712FF312647881934AA3E75547709345986",
    desc: [
      "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate.",
      "Demonstrated foundational knowledge of artificial intelligence and machine learning concepts.",
      "Validated understanding of OCI AI services and their real-world applications."
    ]
  },
  {
    title: "Data Analytics with Python",
    issuer: "NPTEL & Skill India",
    date: "Jan-Apr 2025",
    icon: <Star className="w-8 h-8 text-blue-500 dark:text-blue-400" />,
    glow: "rgba(59, 130, 246, 0.15)",
    image: "/nptel.png",
    link: "https://drive.google.com/file/d/1GU2yktYT2WNgcXbNY8-mqKjMkuZ3tL3R/view",
    desc: [
      "Successfully completed a rigorous 12-week course funded by the MoE, Govt. of India.",
      "Gained hands-on expertise in python-based data manipulation, analysis, and visualization.",
      "Cleared the proctored examination demonstrating strong analytical competencies."
    ]
  },
  {
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Google (Coursera)",
    date: "Sep 2024",
    icon: <ShieldCheck className="w-8 h-8 text-blue-400 dark:text-blue-300" />,
    glow: "rgba(96, 165, 250, 0.15)",
    image: "/google_networking.png",
    link: "https://coursera.org/verify/679KRDTGILBW",
    desc: [
      "Authorized and designed by Google to provide foundational networking knowledge.",
      "Deep-dive into network protocols, the TCP/IP five-layer model, and standard services.",
      "Mastered functional concepts of cloud computing, routing, and troubleshooting network issues."
    ]
  },
  {
    title: "Fundamentals of Network Communication",
    issuer: "University of Colorado (Coursera)",
    date: "Sep 2024",
    icon: <GraduationCap className="w-8 h-8 text-yellow-500 dark:text-yellow-400" />,
    glow: "rgba(234, 179, 8, 0.15)",
    image: "/colorado_network.png",
    link: "https://coursera.org/verify/5R6BMQEYSED2",
    desc: [
      "Authorized by University of Colorado System covering core communication paradigms.",
      "Explored the fundamental theories of data transmission and network architecture.",
      "Validated ability to architect, analyze, and optimize network communication protocols."
    ]
  },
  {
    title: "The English Master Course",
    issuer: "Udemy",
    date: "Apr 2024",
    icon: <Award className="w-8 h-8 text-purple-500 dark:text-purple-400" />,
    glow: "rgba(168, 85, 247, 0.15)",
    image: "/udemy_english.png",
    link: "https://ude.my/UC-f72bb77b-b9f6-42f8-affb-9a390a01aae0",
    desc: [
      "Completed 43 hours of intensive training on English Grammar and Speaking.",
      "Mastered professional communication, advanced vocabulary, and fluent articulation.",
      "Developed high-level soft skills critical for cross-functional team collaboration."
    ]
  }
];

const ParallaxCertCard = ({ cert, idx, progress, totalCards, setSelectedCert }) => {
  const animationStartTrigger = (idx / totalCards) + 0.1;
  const targetScale = 1 - ((totalCards - idx) * 0.04);
  const targetY = `-${(totalCards - idx) * 2.5}%`;
  const targetOpacity = 0.3 + (idx * 0.1);

  const scale = useTransform(progress, [animationStartTrigger, 1], [1, targetScale]);
  const y = useTransform(progress, [animationStartTrigger, 1], ["0%", targetY]);
  const opacity = useTransform(progress, [animationStartTrigger, 1], [1, targetOpacity]);

  const topSpacings = ["top-[12vh]", "top-[14vh]", "top-[16vh]", "top-[18vh]", "top-[20vh]"];
  const dynamicTop = topSpacings[idx] || "top-[22vh]";
  const zLevel = 30 + idx;

  return (
    <div className={`sticky ${dynamicTop} w-full`} style={{ zIndex: zLevel }}>
      <motion.div 
        style={{ scale, y, opacity, transformOrigin: "top center" }} 
        className="w-full relative group shadow-[0_15px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_-15px_50px_rgba(0,0,0,0.6)] rounded-[2.5rem]"
      >
        <div 
          className="absolute -inset-1 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition duration-1000 blur-2xl pointer-events-none"
          style={{ backgroundColor: cert.glow }}
        />

        <div className="relative bg-white/90 dark:bg-[#020617] border border-slate-200/50 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15 backdrop-blur-3xl rounded-[2.5rem] p-8 md:p-12 transition-all duration-700 overflow-hidden w-full shadow-[0_10px_40px_rgba(0,0,0,0.05)] dark:shadow-none">
          
          <div 
            className="absolute inset-0 z-0 opacity-[0.05] dark:opacity-20 group-hover:opacity-[0.1] dark:group-hover:opacity-40 transition-opacity duration-500 mix-blend-multiply dark:mix-blend-screen"
            style={{ 
              backgroundImage: `url(${cert.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          
          <div className="absolute inset-0 z-0 bg-gradient-to-t from-white/95 via-white/80 to-white/40 dark:from-[#020617] dark:via-[#020617]/95 dark:to-[#020617]/70 pointer-events-none transition-colors duration-700" />

          <div className="absolute top-0 right-0 p-6 opacity-[0.02] dark:opacity-[0.03] group-hover:opacity-[0.04] dark:group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none scale-150 transform -translate-y-2 translate-x-2 z-0">
            {cert.icon}
          </div>

          <div className="flex items-center gap-5 mb-8 relative z-10 w-full bg-slate-50 dark:bg-[#020617] p-2 rounded-2xl shadow-sm dark:shadow-xl border border-slate-200/50 dark:border-white/5 transition-colors duration-700">
            <div className="flex items-center justify-center min-w-[4rem] h-16 rounded-xl bg-white dark:bg-white/5 border border-slate-200/50 dark:border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-500">
              {cert.icon}
            </div>
            <div>
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug transition-colors duration-700">
                {cert.title}
              </h4>
            </div>
          </div>
          
          <div className="flex items-center justify-between mb-8 relative z-10 flex-wrap gap-2">
            <span className="text-slate-600 dark:text-gray-300 font-medium text-base transition-colors duration-700">{cert.issuer}</span>
            <span className="inline-flex text-xs font-bold text-cyan-600 dark:text-cyan-300 tracking-widest uppercase bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 px-4 py-2 rounded-full transition-colors duration-700">
              {cert.date}
            </span>
          </div>

          <ul className="text-slate-600 dark:text-gray-400 text-base leading-relaxed space-y-4 relative z-10 mb-10 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar transition-colors duration-700">
            {cert.desc.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400/50 flex-shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 mt-auto pt-8 border-t border-slate-200/50 dark:border-white/5 relative z-10 transition-colors duration-700">
            <button 
              onClick={() => setSelectedCert(cert)}
              className="flex-1 flex items-center justify-center gap-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200/50 dark:border-white/10 text-slate-700 dark:text-white px-6 py-3.5 rounded-xl text-sm font-medium transition-colors cursor-pointer duration-700"
            >
              <Eye size={18} /> Quick Look
            </button>
            {cert.link && (
              <a 
                href={cert.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center w-14 h-14 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200/50 dark:border-white/10 text-slate-500 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white rounded-xl transition-colors duration-700"
                title="Verify Certificate"
              >
                <ExternalLink size={20} />
              </a>
            )}
            <a 
              href={cert.image} 
              download 
              className="flex items-center justify-center w-14 h-14 bg-cyan-50 dark:bg-cyan-500/10 hover:bg-cyan-100 dark:hover:bg-cyan-500/20 border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 rounded-xl transition-colors duration-700"
              title="Download Certificate"
            >
              <Download size={20} />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function Certifications() {
  const { t } = useLanguage();
  const [selectedCert, setSelectedCert] = useState(null);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  React.useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedCert]);

  return (
    <section id="certifications" ref={containerRef} className="relative pt-32 pb-48 px-6 bg-transparent overflow-visible transition-colors duration-700">
      
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }} 
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-red-500/5 dark:bg-red-500/5 blur-[150px] rounded-full transition-colors duration-700" 
        />
        <motion.div 
          animate={{ x: [0, -30, 0], y: [0, 20, 0], scale: [1, 1.2, 1] }} 
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] bg-blue-600/5 dark:bg-blue-600/5 blur-[150px] rounded-full transition-colors duration-700" 
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center text-center mb-32 w-full">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-6 backdrop-blur-md transition-colors duration-700"
          >
            <ShieldCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-700 dark:text-cyan-100 uppercase transition-colors duration-700">{t("cert.credentials")}</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 transition-colors duration-700"
          >
            {t("cert.title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-blue-400">{t("cert.highlight")}</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-slate-600 dark:text-gray-400 text-base md:text-lg font-light max-w-2xl leading-relaxed transition-colors duration-700"
          >
            {t("cert.subtitle")}
            <br /> <span className="text-cyan-600 dark:text-cyan-400 font-medium text-sm mt-2 block animate-pulse">{t("skills.scroll")}</span>
          </motion.p>
        </div>

        <div className="w-full flex flex-col gap-[75vh] pb-[30vh]">
          {certifications.map((cert, idx) => (
            <ParallaxCertCard 
              key={cert.title}
              cert={cert}
              idx={idx}
              totalCards={certifications.length}
              progress={scrollYProgress}
              setSelectedCert={setSelectedCert}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
          >
            <div 
              className="absolute inset-0 bg-black/80 dark:bg-black/90 backdrop-blur-xl"
              onClick={() => setSelectedCert(null)}
            />

            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-4xl bg-white dark:bg-[#020617] border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-slate-100 dark:bg-black/50 hover:bg-slate-200 dark:hover:bg-black/80 text-slate-800 dark:text-white rounded-full backdrop-blur-md transition-colors"
              >
                <X size={20} />
              </button>

              <div className="p-6 md:p-8 flex-1 overflow-y-auto custom-scrollbar">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl">
                      {selectedCert.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedCert.title}</h3>
                      <p className="text-slate-500 dark:text-gray-400">{selectedCert.issuer} • {selectedCert.date}</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
                    {selectedCert.link && (
                      <a 
                        href={selectedCert.link} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white px-6 py-3 rounded-xl text-sm font-medium transition-colors"
                      >
                        <ExternalLink size={18} /> Verify
                      </a>
                    )}
                    <a 
                      href={selectedCert.image} 
                      download 
                      className="flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white dark:text-black px-6 py-3 rounded-xl text-sm font-bold transition-colors"
                    >
                      <Download size={18} /> Download
                    </a>
                  </div>
                </div>

                <div className="relative rounded-xl overflow-hidden bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center min-h-[400px]">
                  <img 
                    src={selectedCert.image} 
                    alt={selectedCert.title} 
                    className="max-h-[65vh] object-contain w-full"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="absolute inset-0 hidden items-center justify-center flex-col text-slate-400 dark:text-gray-500 text-center p-6">
                    <GraduationCap size={48} className="mb-4 opacity-50" />
                    <p>Image not found.</p>
                    <p className="text-sm mt-2">Please ensure the certificate image is saved as <b>{selectedCert.image}</b> in your <b>public</b> folder.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
