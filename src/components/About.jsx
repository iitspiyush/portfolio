import { Sparkles, Terminal, Code2, Database } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center py-32 px-6 overflow-hidden bg-slate-50 dark:bg-[#020617] transition-colors duration-700">
      {/* Background Orbs */}
      <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-indigo-500/10 dark:bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none transition-colors duration-700" />
      <div className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-cyan-500/10 dark:bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none transition-colors duration-700" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        
        {/* Left Side: Content */}
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-md shadow-sm transition-all duration-700">
            <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span className="text-sm font-bold tracking-wide text-slate-600 dark:text-gray-300 uppercase">{t("about.discover")}</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 transition-colors duration-700">
            {t("about.title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-400 dark:to-indigo-500">{t("about.me")}</span>
          </h2>

          <div className="space-y-6 text-slate-600 dark:text-gray-400 text-lg md:text-xl font-light leading-relaxed transition-colors duration-700">
            <p>
              {t("about.p1")}
            </p>

            <p>
              {t("about.p2")}
            </p>

            <div className="p-6 mt-8 border-l-4 border-cyan-500 bg-white/40 dark:bg-white/[0.02] rounded-r-2xl backdrop-blur-sm shadow-sm transition-all duration-700">
              <p className="italic text-slate-700 dark:text-gray-300 font-medium transition-colors">
                "{t("about.quote")}"
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6">
            {/* Quick Stats/Tags */}
            {[
              { label: "about.role", value: "about.ds", icon: <Database className="w-5 h-5 text-cyan-600 dark:text-cyan-400" /> },
              { label: "about.languages", value: "Python, SQL", icon: <Code2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> },
              { label: "about.tools", value: "PowerBI, Pandas", icon: <Terminal className="w-5 h-5 text-purple-600 dark:text-purple-400" /> }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-2 p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 transition-all duration-300 shadow-sm">
                <div className="flex items-center gap-2">
                  {stat.icon}
                  <span className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-wider font-bold">{t(stat.label)}</span>
                </div>
                <span className="text-slate-900 dark:text-white font-bold transition-colors">{t(stat.value)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Code Window */}
        <div className="flex-1 w-full max-w-xl lg:max-w-none relative group perspective-1000">
          <div className="absolute -inset-1 bg-gradient-to-tr from-cyan-500/20 to-indigo-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-700 opacity-50 group-hover:opacity-100" />
          
          <div className="relative bg-white/90 dark:bg-[#020617]/80 backdrop-blur-2xl border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 hover:scale-[1.02]">
            {/* Top Bar Decoration */}
            <div className="flex items-center px-4 py-3 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 transition-colors duration-700">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-400 dark:bg-red-500/80 rounded-full" />
                <div className="w-3 h-3 bg-yellow-400 dark:bg-yellow-500/80 rounded-full" />
                <div className="w-3 h-3 bg-green-400 dark:bg-green-500/80 rounded-full" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-xs text-slate-400 dark:text-gray-500 font-mono tracking-wider">developer_profile.py</span>
              </div>
            </div>

            {/* Syntax Highlighted Code Area */}
            <div className="p-6 md:p-8 font-mono text-sm md:text-base leading-loose overflow-x-auto text-slate-800 dark:text-gray-300 transition-colors duration-700">
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-gray-600 select-none">01</span>
                <p><span className="text-pink-600 dark:text-pink-500">class</span> <span className="text-cyan-600 dark:text-cyan-400">Piyush</span>:</p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-gray-600 select-none">02</span>
                <p className="ml-4 md:ml-8"><span className="text-pink-600 dark:text-pink-500">def</span> <span className="text-indigo-600 dark:text-indigo-400">__init__</span>(<span className="text-orange-600 dark:text-orange-400">self</span>):</p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-gray-600 select-none">03</span>
                <p className="ml-8 md:ml-16"><span className="text-orange-600 dark:text-orange-400">self</span>.role = <span className="text-yellow-600 dark:text-yellow-300">"{t("about.ds")}"</span></p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-gray-600 select-none">04</span>
                <p className="ml-8 md:ml-16"><span className="text-orange-600 dark:text-orange-400">self</span>.status = <span className="text-yellow-600 dark:text-yellow-300">"Open to Opportunities"</span></p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-gray-600 select-none">05</span>
                <p></p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-gray-600 select-none">06</span>
                <p className="ml-4 md:ml-8"><span className="text-pink-600 dark:text-pink-500">def</span> <span className="text-indigo-600 dark:text-indigo-400">get_stack</span>(<span className="text-orange-600 dark:text-orange-400">self</span>):</p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-gray-600 select-none">07</span>
                <p className="ml-8 md:ml-16"><span className="text-pink-600 dark:text-pink-500">return</span> [</p>
              </div>
              {[
                "Python", "Pandas/NumPy", "Scikit-Learn", 
                "PowerBI", "SQL", "DBMS"
              ].map((skill, index) => (
                <div key={skill} className="flex gap-4">
                  <span className="text-slate-400 dark:text-gray-600 select-none">{String(index + 8).padStart(2, '0')}</span>
                  <p className="ml-12 md:ml-24 text-green-600 dark:text-green-400 transition-colors duration-700">"{skill}",</p>
                </div>
              ))}
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-gray-600 select-none">14</span>
                <p className="ml-8 md:ml-16">]</p>
              </div>
            </div>
            
            <div className="absolute inset-0 block pointer-events-none bg-gradient-to-tr from-cyan-500/5 via-transparent to-indigo-500/5" />
          </div>
        </div>

      </div>
    </section>
  );
}