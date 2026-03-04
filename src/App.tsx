import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Terminal, Shield, Zap, LayoutPanelLeft, Mic } from "lucide-react";
import { useState } from "react";
import { AdminTerminal } from "./components/AdminTerminal";
import { VoiceAssistant } from "./components/VoiceAssistant";
import { cn } from "./utils";

function App() {
  const [showTerminal, setShowTerminal] = useState(false);
  const [showVoice, setShowVoice] = useState(false);

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col lg:flex-row selection:bg-blue-500/30 overflow-hidden font-sans">
      {/* Side Status Rail (Desktop) */}
      <aside className="hidden lg:flex w-20 flex-col items-center justify-between py-12 border-r border-white/5 bg-zinc-900/20 backdrop-blur-xl relative overflow-hidden">
        <div className="flex flex-col items-center space-y-12 relative z-10">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          >
            <Shield className="w-6 h-6 text-white" />
          </motion.div>
          <div className="writing-mode-vertical-rl rotate-180 text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600">
            System_Protocol_v2.6
          </div>
        </div>
        <div className="flex flex-col items-center space-y-8 relative z-10">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[8px] font-mono text-zinc-700 uppercase tracking-widest">Active</span>
          </div>
          <div className="w-px h-12 bg-zinc-800" />
          <div className="text-[10px] font-mono text-zinc-700">01</div>
        </div>
        
        {/* Subtle Scanning Line in Rail */}
        <motion.div 
          animate={{ y: ['-100%', '1000%'] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent pointer-events-none"
        />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col overflow-y-auto">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        
        {/* Header (Mobile & Desktop) */}
        <header className="p-8 lg:p-12 flex items-center justify-between relative z-10">
          <div className="flex items-center space-x-4">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="lg:hidden w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]"
            >
              <Shield className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500">Administrative_Interface</h2>
              <div className="text-[10px] font-mono text-zinc-700 uppercase tracking-widest mt-1">Node_01_UK // Triad_Verified</div>
            </div>
          </div>
          <div className="hidden sm:flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-1 h-1 rounded-full bg-emerald-500" />
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Secure_Link</span>
            </div>
            <div className="text-[9px] font-mono text-zinc-700">2026.03.04_06:36</div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="flex-1 flex flex-col items-center justify-center px-8 py-12 lg:px-24 relative z-10">
          <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Left: Branding */}
            <div className="lg:col-span-8 space-y-12 text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center space-x-4 mb-8">
                  <div className="h-px w-8 bg-blue-500" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Operational_Intelligence</span>
                </div>
                
                <h1 className="text-8xl sm:text-9xl lg:text-[11rem] font-display font-bold tracking-[-0.04em] leading-[0.85] mb-10">
                  dbug<span className="text-blue-500">.</span>
                </h1>
                
                <p className="text-zinc-500 text-xl sm:text-2xl font-light max-w-2xl leading-tight tracking-tight">
                  The definitive administrative interface for <span className="text-white italic">modern operations</span>. 
                  Precision engineered. Beautifully executed.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-6"
              >
                <button
                  onClick={() => setShowTerminal(true)}
                  className="group relative overflow-hidden rounded-full bg-white px-10 py-5 transition-all active:scale-95"
                >
                  <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative flex items-center space-x-4 text-black group-hover:text-white transition-colors duration-500">
                    <LayoutPanelLeft className="w-5 h-5" />
                    <span className="text-xs font-black uppercase tracking-[0.2em]">Initialize_Terminal</span>
                  </div>
                </button>

                <button
                  onClick={() => setShowVoice(true)}
                  className="group relative overflow-hidden rounded-full bg-transparent border border-white/20 px-10 py-5 transition-all active:scale-95"
                >
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative flex items-center space-x-4 text-zinc-400 group-hover:text-white transition-colors duration-500">
                    <Mic className="w-5 h-5" />
                    <span className="text-xs font-black uppercase tracking-[0.2em]">Voice_Briefing</span>
                  </div>
                </button>
              </motion.div>
            </div>

            {/* Right: Technical Specs / Bento */}
            <div className="lg:col-span-4 space-y-4">
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-700 mb-6">System_Specifications</div>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: Zap, label: "Precision", desc: "Triad Verified", color: "text-blue-400" },
                  { icon: Terminal, label: "Core_Link", desc: "v2.6.0209", color: "text-emerald-400" },
                  { icon: Sparkles, label: "Neural", desc: "Design_System", color: "text-indigo-400" }
                ].map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className="p-6 rounded-2xl bg-zinc-900/20 border border-white/5 backdrop-blur-xl hover:border-white/10 transition-all group flex items-center space-x-6"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <item.icon className={cn("w-5 h-5", item.color)} />
                    </div>
                    <div>
                      <div className="font-black text-zinc-200 text-[10px] uppercase tracking-[0.2em] mb-0.5">{item.label}</div>
                      <div className="text-[9px] text-zinc-600 font-mono uppercase tracking-widest">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer Marquee */}
        <footer className="border-t border-white/5 bg-zinc-900/20 backdrop-blur-sm py-4 relative z-10">
          <div className="overflow-hidden">
            <motion.div 
              animate={{ x: [0, -800] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="flex space-x-12 whitespace-nowrap text-[8px] font-mono uppercase tracking-[0.4em] text-zinc-700"
            >
              <span>[SYS_LOG] Node_01: Active</span>
              <span>[SEC_LINK] Triad: Verified</span>
              <span>[DATA_LINK] Spec v2.6</span>
              <span>[MEM_SYNC] 100%</span>
              <span>[NET_LINK] 12ms</span>
              <span>[SYS_LOG] Node_01: Active</span>
              <span>[SEC_LINK] Triad: Verified</span>
              <span>[DATA_LINK] Spec v2.6</span>
              <span>[MEM_SYNC] 100%</span>
              <span>[NET_LINK] 12ms</span>
            </motion.div>
          </div>
        </footer>
      </main>

      <AnimatePresence>
        {showTerminal && (
          <AdminTerminal onClose={() => setShowTerminal(false)} />
        )}
        {showVoice && (
          <VoiceAssistant onClose={() => setShowVoice(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
