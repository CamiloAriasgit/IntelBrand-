import Link from 'next/link';
import { ChevronRight, Globe, Shield, Zap, ArrowRight, Activity } from 'lucide-react';

export default function LandingPage() {
  // Datos simulados para el feed inicial (estos vendrán de tu DB luego)
  const liveData = [
    { brand: "Vercel", source: "TLDR AI", time: "2m ago" },
    { brand: "PostHog", source: "TLDR Web Dev", time: "15m ago" },
    { brand: "Mistral", source: "TLDR AI", time: "1h ago" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-400 font-sans selection:bg-indigo-500/30">
      
      {/* NAVBAR */}
      <nav className="flex justify-between items-center p-6 md:px-12 max-w-7xl mx-auto border-b border-zinc-900/30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-zinc-900 border border-zinc-800/50 rounded-lg flex items-center justify-center">
            <Shield className="text-indigo-400 w-4 h-4" />
          </div>
          <span className="text-white font-semibold tracking-tight text-sm">SponsorFlow</span>
        </div>
        <Link 
          href="/auth/login" 
          className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition-colors border border-zinc-800/50 px-4 py-2 rounded-full"
        >
          Access Terminal
        </Link>
      </nav>

      <main className="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* COLUMNA IZQUIERDA: Hero Text */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/5 border border-indigo-500/10">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400/80">Network Scan Active</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-medium text-white tracking-tighter leading-[0.9]">
              Intelligence for <br />
              <span className="text-zinc-800">Elite Arbitrage.</span>
            </h1>

            <p className="text-lg text-zinc-500 leading-relaxed max-w-md">
              SponsorFlow intercepts and indexes sponsorship data across elite newsletters in real-time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                href="/auth/login" 
                className="bg-zinc-100 hover:bg-white text-zinc-900 px-8 py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 group shadow-xl shadow-indigo-500/5"
              >
                Initialize Connection
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* COLUMNA DERECHA: Live Intelligence Feed */}
          <div className="relative group">
            {/* Resplandor de fondo sutil */}
            <div className="absolute -inset-2 bg-indigo-500/5 rounded-[40px] blur-3xl group-hover:bg-indigo-500/10 transition-all duration-1000" />
            
            <div className="relative bg-[#0d0d0d] border border-zinc-800/40 rounded-[32px] overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-zinc-800/40 flex justify-between items-center bg-zinc-900/10">
                <div className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-indigo-500" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Live_Intel_Stream</span>
                </div>
                <div className="text-[9px] text-zinc-600 font-mono">SECURE_FEED_v4.2</div>
              </div>

              <div className="p-2 divide-y divide-zinc-800/30">
                {liveData.map((item, index) => (
                  <div 
                    key={index} 
                    className="p-5 flex justify-between items-center group/item hover:bg-zinc-800/20 transition-all duration-500"
                    style={{ opacity: 1 - index * 0.25 }} // Desvanecimiento gradual
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-zinc-200 uppercase tracking-tight group-hover/item:text-indigo-400 transition-colors">
                          {item.brand}
                        </span>
                        <span className="text-[8px] px-1.5 py-0.5 rounded border border-indigo-500/20 text-indigo-400/60 font-bold uppercase bg-indigo-500/5">
                          Detected
                        </span>
                      </div>
                      <div className="text-[10px] text-zinc-600 font-medium tracking-wide">
                        Via {item.source}
                      </div>
                    </div>
                    <div className="text-[10px] font-mono text-zinc-700">
                      {item.time}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-zinc-900/5 text-center">
                <p className="text-[9px] text-zinc-700 uppercase tracking-[0.3em] animate-pulse">
                  Intercepting Signal 24/7
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FEATURE GRID */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-40">
          {[
            { icon: <Globe />, title: "Automated Nodes", desc: "Our crawler cluster visits newsletter archives every hour on your behalf." },
            { icon: <Zap />, title: "Precision Extraction", desc: "Proprietary algorithms isolate brand entities from cluttered newsletter HTML." },
            { icon: <ArrowRight />, title: "Strategic Edge", desc: "Identify marketing trends and competitor moves before the general public." }
          ].map((f, i) => (
            <div key={i} className="space-y-4 p-8 bg-zinc-900/20 rounded-[32px] border border-zinc-900/10 hover:border-indigo-500/10 transition-all duration-500">
              <div className="w-10 h-10 bg-indigo-500/5 rounded-xl flex items-center justify-center text-indigo-400/70 border border-indigo-500/10">
                {f.icon}
              </div>
              <h3 className="text-zinc-200 font-medium tracking-tight">{f.title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="max-w-7xl mx-auto px-6 md:px-12 py-12 border-t border-zinc-900/30 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[9px] text-zinc-700 uppercase tracking-widest font-bold">
          © 2026 SponsorFlow Intelligence
        </p>
        <div className="flex gap-8 text-[9px] text-zinc-600 uppercase tracking-widest font-bold">
          <span className="hover:text-zinc-400 cursor-pointer transition-colors">Privacy</span>
          <span className="hover:text-zinc-400 cursor-pointer transition-colors">Terms</span>
        </div>
      </footer>
    </div>
  );
}