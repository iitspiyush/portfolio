"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Mail, Sparkles, Github, Linkedin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function LuxuryHero() {
  const { t } = useLanguage();
  const [text, setText] = useState("");
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  // Spring animations for mouse parallax
  const mouseXOffset = useSpring(0, { stiffness: 50, damping: 20 });
  const mouseYOffset = useSpring(0, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseXOffset.set((clientX - innerWidth / 2) / 25);
    mouseYOffset.set((clientY - innerHeight / 2) / 25);
  };

  // Typewriter State
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const words = ["Piyush Baghel", t("about.ds")]; // Dynamically translated role

  // Typing Effect
  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout;

    if (isDeleting) {
      timeout = setTimeout(() => {
        setText(currentWord.substring(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }, 40); 
    } else {
      timeout = setTimeout(() => {
        setText(currentWord.substring(0, text.length + 1));
        if (text.length === currentWord.length) {
          timeout = setTimeout(() => setIsDeleting(true), 2000); 
        }
      }, 90); 
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, t]);

  // Canvas Nodes Network Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasDimensions();

    let particlesArray = [];
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.2 + 0.2;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0; else if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0; else if (this.y < 0) this.y = canvas.height;
      }
      draw() {
        ctx.fillStyle = "rgba(103, 232, 249, 0.3)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function init() {
      particlesArray = [];
      for (let i = 0; i < 80; i++) particlesArray.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesArray.forEach((p, i) => {
        p.update();
        p.draw();
        for (let j = i; j < particlesArray.length; j++) {
          const dx = p.x - particlesArray[j].x;
          const dy = p.y - particlesArray[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(103, 232, 249, ${(1 - dist / 150) * 0.15})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
            ctx.stroke();
          }
        }
      });
      animationFrameId = requestAnimationFrame(animate);
    }

    init();
    animate();
    window.addEventListener("resize", () => { setCanvasDimensions(); init(); });
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-white px-6 py-20 transition-colors duration-700"
    >
      {/* Background Layering */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-40 dark:opacity-60 invert dark:invert-0 transition-all duration-700" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 dark:opacity-20 mix-blend-overlay pointer-events-none transition-opacity duration-700" />
      
      {/* Animated Ambient Orbs */}
      <motion.div 
        style={{ x: mouseXOffset, y: mouseYOffset }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-400/30 dark:bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none transition-colors duration-700" 
      />
      <motion.div 
        style={{ x: useTransform(mouseXOffset, (v) => -v), y: useTransform(mouseYOffset, (v) => -v) }}
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-400/30 dark:bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none transition-colors duration-700" 
      />

      <div className="relative z-10 w-full max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-200/50 dark:bg-white/5 border border-slate-300 dark:border-white/10 backdrop-blur-xl transition-colors duration-700">
            <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400 fill-cyan-500/20 dark:fill-cyan-400/20" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-800 dark:text-cyan-100 uppercase">
              {t("hero.available")}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white transition-colors duration-700">
            {t("hero.greeting")} <br />
            <span className="relative inline-block mt-2 min-h-[1.2em]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-300 dark:to-indigo-300">
                {text}
              </span>
              <motion.span 
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block text-cyan-600 dark:text-cyan-400 mx-1"
              >
                |
              </motion.span>
            </span>
          </h1>

          <p className="text-slate-600 dark:text-gray-400 text-lg md:text-xl font-light max-w-xl leading-relaxed transition-colors duration-700">
            {t("hero.subtitle")} <span className="text-slate-900 dark:text-white font-medium">{t("hero.highlight")}</span> {t("hero.commitment")}
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <motion.a 
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-black font-bold rounded-2xl overflow-hidden transition-all duration-700 shadow-xl dark:shadow-none inline-flex items-center"
            >
              <div className="absolute inset-0 bg-cyan-600 dark:bg-cyan-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 flex items-center gap-2 group-hover:text-white dark:group-hover:text-black transition-colors duration-300">
                {t("hero.explore")} <ArrowRight className="w-5 h-5" />
              </span>
            </motion.a>

            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-slate-300 dark:border-white/10 rounded-2xl font-medium text-slate-700 dark:text-white backdrop-blur-md transition-colors duration-700 flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-white/5"
            >
              {t("hero.touch")} <Mail className="w-5 h-5 opacity-60" />
            </motion.a>

            <div className="flex gap-4 items-center">
              <motion.a 
                href="https://github.com/iitspiyush"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, translateY: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover:border-cyan-500/50"
                title="GitHub"
              >
                <Github className="w-6 h-6" />
              </motion.a>
              
              <motion.a 
                href="https://www.linkedin.com/in/piyushbaghel"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, translateY: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover:border-[#0A66C2]/50"
                title="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Right Content - Parallax Profile */}
        <motion.div 
          className="relative flex justify-center perspective-1000 lg:mt-0 mt-16"
        >
          <div className="relative w-80 h-80 md:w-[420px] md:h-[420px] group transition-transform duration-700">
            {/* Multi-layered Glass Frames */}
            <div className="absolute inset-0 rounded-full border border-slate-200 dark:border-white/10 bg-gradient-to-br from-slate-200/50 dark:from-white/5 to-transparent transition-transform duration-1000 group-hover:scale-105 group-hover:bg-cyan-500/10 pointer-events-none" />
            <div className="absolute -inset-4 md:-inset-6 rounded-full border border-slate-200/50 dark:border-white/5 bg-gradient-to-tr from-cyan-500/10 dark:from-cyan-500/5 to-transparent transition-transform duration-1000 group-hover:scale-110 pointer-events-none" />

            {/* Orbiting Ring */}
            <div className="absolute -inset-14 md:-inset-24 border border-slate-200 dark:border-white/[0.05] rounded-full pointer-events-none z-0 [animation:spin_40s_linear_infinite] transition-colors duration-700">
              {[
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg",
                "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
                "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg"
              ].map((icon, i, arr) => {
                const angle = i * (360 / arr.length);
                const x = 50 + 50 * Math.sin(angle * Math.PI / 180);
                const y = 50 - 50 * Math.cos(angle * Math.PI / 180);
                return (
                  <div 
                    key={i}
                    className="absolute w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-[0_5px_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_20px_rgba(34,211,238,0.1)] flex items-center justify-center [animation:spin_40s_linear_infinite_reverse] transition-all duration-700"
                    style={{
                      top: `${y}%`,
                      left: `${x}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <img src={icon} className="w-6 h-6 md:w-8 md:h-8 object-contain drop-shadow-lg" alt="Skill" />
                  </div>
                );
              })}
            </div>
            
            <div className="relative h-full w-full rounded-full overflow-hidden border-2 border-slate-200 dark:border-white/10 z-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-700 hover:scale-[1.03]">
              <div className="absolute inset-0 bg-slate-100 dark:bg-slate-900 transition-colors duration-700" />
              <img
                src="/profile.jpg"
                alt="Profile"
                className="relative z-10 w-full h-full object-cover object-[center_5%] grayscale-0 dark:grayscale dark:brightness-90 dark:contrast-110 group-hover:grayscale-0 transition-all duration-1000 scale-[0.98] group-hover:scale-105"
              />
              {/* Internal Shadow for depth */}
              <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] pointer-events-none transition-shadow duration-700 z-20" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}