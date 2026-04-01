import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_DURATION = 1.8; // Fast, premium duration as requested

export default function LoadingScreen({ onComplete }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, LOADING_DURATION * 1000 + 300); // 300ms buffer for exit

    const interval = setInterval(() => {
      setPercent(prev => {
        if (prev >= 100) return 100;
        return prev + 1;
      });
    }, (LOADING_DURATION * 1000) / 100);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        y: "-100%", 
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
      }}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#020617] overflow-hidden"
    >
      {/* Background Cinematic Bokeh Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ x: [-100, 100, -100], y: [-50, 50, -50], scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/5 blur-[160px] rounded-full" 
        />
        <motion.div 
          animate={{ x: [100, -100, 100], y: [50, -50, 50], scale: [1.2, 1, 1.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/5 blur-[140px] rounded-full" 
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-soft-light" />
      </div>

      <div className="relative flex flex-col items-center">
        
        {/* SVG Path Logo Reveal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mb-6"
        >
          <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="filter drop-shadow-[0_0_25px_rgba(34,211,238,0.5)]">
            <motion.rect 
              x="10" y="10" width="80" height="80" rx="15" 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              stroke="rgba(34, 211, 238, 0.3)"
              strokeWidth="2"
            />
            <motion.path 
              d="M35 70V30H55C63.2843 30 70 36.7157 70 45C70 53.2843 63.2843 60 55 60H35" 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut", delay: 0.2 }}
              stroke="white" 
              strokeWidth="5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
          </svg>
        </motion.div>

        {/* Minimalist Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col items-center gap-1"
        >
          <p className="text-[10px] md:text-xs font-bold tracking-[0.8em] text-cyan-500/80 uppercase">
            Portfolio <span className="text-white/20 ml-2">Edition 2025</span>
          </p>
        </motion.div>

        {/* 1px Weighted Progress Line (Full Screen Width) */}
        <div className="fixed bottom-0 left-0 w-full h-[1px] bg-white/[0.05]">
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            style={{ originX: 0 }}
            transition={{ duration: LOADING_DURATION, ease: "easeInOut" }}
            className="w-full h-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
          />
        </div>

        {/* Bottom Percentage Counter */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="fixed bottom-10 right-10 flex items-baseline gap-2 opacity-40 hover:opacity-100 transition-opacity"
        >
          <span className="text-4xl font-black text-white italic select-none leading-none">
            {percent}
          </span>
          <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-1">
            %
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}
