import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, Send, Github, Linkedin, User, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const formRef = useRef();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [isHovering, setIsHovering] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch("https://formsubmit.co/ajax/piyushbaghelafsagra@gmail.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`,
          _honey: "", // Honeypot spam protection
          _template: "table" // Premium clean layout
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="relative pt-32 pb-48 px-6 bg-transparent overflow-hidden transition-colors duration-700">
      
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ x: [0, -40, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-400/20 dark:bg-emerald-500/10 blur-[130px] rounded-full transition-colors duration-700" 
        />
        <motion.div 
          animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }} 
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-400/20 dark:bg-cyan-600/10 blur-[150px] rounded-full transition-colors duration-700" 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-24 space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-md transition-colors duration-700"
          >
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-bold tracking-[0.2em] text-emerald-700 dark:text-emerald-300 uppercase transition-colors duration-700">{t("contact.connect")}</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter transition-colors duration-700"
          >
            {t("contact.title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-400 dark:to-cyan-400">{t("contact.highlight")}</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-slate-600 dark:text-gray-400 text-lg md:text-xl font-light max-w-2xl leading-relaxed transition-colors duration-700"
          >
            {t("contact.p")}
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-8 items-stretch">
          
          {/* LEFT: Info Panel */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col h-full"
          >
            <div className="flex-1 bg-white/80 dark:bg-white/5 backdrop-blur-3xl border border-slate-200 dark:border-white/10 rounded-3xl p-8 lg:p-10 relative overflow-hidden group shadow-xl dark:shadow-none transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 dark:from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col h-full">
                
                {/* Status Badge */}
                <div className="inline-flex items-center self-start gap-3 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 mb-8 shadow-sm transition-colors duration-700">
                  <div className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600 dark:bg-emerald-500 transition-colors"></span>
                  </div>
                  <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300 transition-colors uppercase tracking-tight">Available for Opportunities</span>
                </div>

                <h3 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mb-6 tracking-tight transition-colors duration-700 leading-tight">{t("contact.building")}</h3>
                <p className="text-slate-600 dark:text-gray-400 leading-relaxed text-lg mb-12 transition-colors duration-700">
                  {t("contact.desc")}
                </p>

                <div className="space-y-6 mt-auto">
                  {/* Email Box */}
                  <a href="mailto:piyushbaghelafsagra@gmail.com" className="flex items-center gap-5 text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white transition-colors group/link p-4 rounded-2xl hover:bg-slate-100 dark:hover:bg-white/5 border border-transparent hover:border-slate-200 dark:hover:border-white/5 w-full duration-300">
                    <div className="flex items-center justify-center w-14 h-14 shrink-0 rounded-2xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 group-hover/link:bg-emerald-500/10 dark:group-hover/link:bg-emerald-500/20 group-hover/link:border-emerald-500/30 dark:group-hover/link:border-emerald-500/40 group-hover/link:shadow-lg transition-all duration-500">
                      <Mail className="w-6 h-6 group-hover/link:text-emerald-600 dark:group-hover/link:text-emerald-400 transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 dark:text-gray-500 uppercase tracking-[0.15em] mb-1">{t("contact.direct")}</p>
                      <p className="font-extrabold text-sm md:text-md lg:text-lg break-all">piyushbaghelafsagra@gmail.com</p>
                    </div>
                  </a>

                  {/* Social Network Bar */}
                  <div className="pt-6 mt-6 border-t border-slate-200 dark:border-white/10 flex gap-4 px-2">
                    <a href="https://github.com/iitspiyush" target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/10 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                      <Github className="w-5 h-5 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors" />
                    </a>
                    <a href="https://www.linkedin.com/in/piyushbaghel" target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 hover:bg-[#0A66C2]/10 dark:hover:bg-[#0A66C2]/20 hover:border-[#0A66C2]/30 dark:hover:border-[#0A66C2]/50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                      <Linkedin className="w-5 h-5 text-slate-600 dark:text-gray-400 hover:text-[#0A66C2]" />
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* RIGHT: Form Panel */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-3 h-full"
          >
            <div className="h-full bg-white/90 dark:bg-[#020617]/80 backdrop-blur-3xl border border-slate-200 dark:border-white/10 rounded-3xl p-8 lg:p-12 shadow-2xl relative transition-all duration-700 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-bl from-cyan-500/5 to-transparent rounded-3xl pointer-events-none" />
              
              <form ref={formRef} onSubmit={handleSubmit} className="relative z-10 flex flex-col h-full space-y-6">
                
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-gray-500 ml-1">{t("contact.name")}</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User className="w-5 h-5 text-slate-400 dark:text-gray-500 group-focus-within:text-cyan-600 dark:group-focus-within:text-cyan-400 transition-colors" />
                      </div>
                      <input
                        type="text"
                        name="from_name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl py-4 pl-12 pr-4 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-600 focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 focus:ring-1 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:bg-white dark:focus:bg-cyan-500/5 transition-all duration-300"
                        placeholder={t("contact.placeholder.name")}
                        required
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-gray-500 ml-1">{t("contact.email")}</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail className="w-5 h-5 text-slate-400 dark:text-gray-500 group-focus-within:text-cyan-600 dark:group-focus-within:text-cyan-400 transition-colors" />
                      </div>
                      <input
                        type="email"
                        name="reply_to"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl py-4 pl-12 pr-4 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-600 focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 focus:ring-1 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:bg-white dark:focus:bg-cyan-500/5 transition-all duration-300"
                        placeholder={t("contact.placeholder.email")}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Message Input */}
                <div className="space-y-2 flex-grow flex flex-col">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-gray-500 ml-1">{t("contact.message")}</label>
                  <div className="relative group flex-grow flex flex-col">
                    <div className="absolute top-4 left-4 pointer-events-none">
                      <MessageSquare className="w-5 h-5 text-slate-400 dark:text-gray-500 group-focus-within:text-cyan-600 dark:group-focus-within:text-cyan-400 transition-colors" />
                    </div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full flex-grow min-h-[160px] bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl py-4 pl-12 pr-4 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-600 focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 focus:ring-1 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:bg-white dark:focus:bg-cyan-500/5 transition-all duration-300 resize-y custom-scrollbar"
                      placeholder={t("contact.placeholder.msg")}
                      required
                    />
                  </div>
                </div>

                {/* Submit animated Interactive Button */}
                <button 
                  type="submit"
                  disabled={status === 'sending'}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className="w-full relative group h-16 rounded-xl overflow-hidden mt-2 shrink-0 border border-transparent hover:border-slate-200 dark:hover:border-white/10 transition-colors shadow-lg active:scale-[0.98] duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r transition-all duration-500 ${status === 'success' ? 'from-emerald-500 to-emerald-600' : status === 'error' ? 'from-red-500 to-red-600' : 'from-emerald-600 via-cyan-600 to-indigo-600'}`} />
                  
                  <div className="absolute inset-[2px] bg-white dark:bg-[#020617] rounded-[10px] z-10 transition-colors duration-300" />
                  
                  <div className="relative z-20 flex items-center justify-center gap-3 h-full">
                    <AnimatePresence mode="wait">
                      {status === 'idle' && (
                        <motion.div 
                          key="idle"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex items-center gap-3"
                        >
                          <span className="font-black text-slate-900 dark:text-white tracking-[0.2em] uppercase text-sm">{t("contact.submit")}</span>
                          <Send className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                        </motion.div>
                      )}
                      {status === 'sending' && (
                        <motion.div 
                          key="sending"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-3"
                        >
                          <div className="w-4 h-4 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                          <span className="font-black text-cyan-600 dark:text-cyan-400 tracking-[0.2em] uppercase text-sm">Transmitting...</span>
                        </motion.div>
                      )}
                      {status === 'success' && (
                        <motion.div 
                          key="success"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex items-center gap-3"
                        >
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          <span className="font-black text-emerald-500 tracking-[0.2em] uppercase text-sm">Direct Hit! Message Received</span>
                        </motion.div>
                      )}
                      {status === 'error' && (
                        <motion.div 
                          key="error"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex items-center gap-3"
                        >
                          <AlertCircle className="w-5 h-5 text-red-500" />
                          <span className="font-black text-red-500 tracking-[0.2em] uppercase text-sm">System Fault. Try Again.</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </button>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}