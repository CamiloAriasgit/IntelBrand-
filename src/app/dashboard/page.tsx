import { createClient } from '@/lib/supabase/server';
import { Globe, ArrowUpRight, Zap, ShieldCheck, Fingerprint, Activity, Database, Box } from 'lucide-react';
import SyncButton from '@/components/SyncButton';

export default async function DashboardPage() {
  const supabase = await createClient();
  
  const { data: records } = await supabase
    .from('trademarks')
    .select('*')
    .order('detected_at', { ascending: false });

  return (
    <div className="min-h-screen bg-neutral-950 text-zinc-500 font-sans selection:bg-indigo-500/30">
      <div className="relative p-6 md:p-16 max-w-7xl mx-auto">
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12 md:mb-20">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_12px_rgba(99,102,241,0.8)]" />
              <h1 className="text-white text-base md:text-lg font-medium tracking-tight">
                IntelBrand <span className="text-zinc-700 font-light ml-1 uppercase tracking-[0.2em] text-[9px]">OSINT</span>
              </h1>
            </div>
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-800">
              Intelligence Stream 01
            </p>
          </div>

          <SyncButton />
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
          
          {/* MÉTRICAS COMPACTAS CON TRANSPARENCIAS */}
          <aside className="lg:col-span-3">
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 md:gap-4">
              
              <div className="bg-white/[0.03] p-4 md:p-6 rounded-xl flex flex-col gap-1">
                <span className="text-[8px] uppercase font-bold tracking-[0.2em] text-zinc-600">Assets</span>
                <p className="text-xl md:text-2xl font-light text-zinc-200 tracking-tighter">
                  {records?.length || 0}
                </p>
              </div>

              <div className="bg-white/[0.03] p-4 md:p-6 rounded-xl flex flex-col gap-1">
                <span className="text-[8px] uppercase font-bold tracking-[0.2em] text-zinc-600">Status</span>
                <div className="flex items-center gap-1.5">
                  <Activity className="w-2.5 h-2.5 text-indigo-900" />
                  <p className="text-[10px] font-medium text-zinc-400">Live</p>
                </div>
              </div>

              <div className="bg-white/[0.03] p-4 md:p-6 rounded-xl flex flex-col gap-1">
                <span className="text-[8px] uppercase font-bold tracking-[0.2em] text-zinc-600">Health</span>
                <div className="flex items-center gap-1.5">
                  <Database className="w-2.5 h-2.5 text-zinc-800" />
                  <p className="text-[10px] font-medium text-zinc-400">99.8%</p>
                </div>
              </div>

            </div>
          </aside>

          {/* LISTADO PRINCIPAL */}
          <section className="lg:col-span-9">
            <div className="bg-white/[0.02] rounded-2xl overflow-hidden">
              
              {/* TABLE - DESKTOP */}
              <div className="hidden md:block overflow-x-auto px-4">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr>
                      <th className="px-4 py-6 text-[8px] uppercase tracking-[0.3em] text-zinc-700 font-bold">Trademark Entity</th>
                      <th className="px-4 py-6 text-[8px] uppercase tracking-[0.3em] text-zinc-700 font-bold text-center">Class</th>
                      <th className="px-4 py-6 text-[8px] uppercase tracking-[0.3em] text-zinc-700 font-bold text-right">ISO</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.02]">
                    {records?.map((r) => (
                      <tr key={r.id} className="group hover:bg-white/[0.01] transition-all duration-300">
                        <td className="px-4 py-6">
                          <div className="space-y-1">
                            <p className="text-[13px] font-medium text-zinc-300 group-hover:text-white transition-colors uppercase tracking-wide">
                              {r.brand_name}
                            </p>
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-tighter">{r.owner || 'N/A'}</span>
                              <span className="w-0.5 h-0.5 bg-zinc-800 rounded-full" />
                              <span className="text-[8px] text-zinc-700 font-mono">
                                {new Date(r.filing_date).toLocaleDateString('en-US', { month: '2-digit', year: '2-digit' })}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-6 text-center">
                          <span className="text-[9px] font-mono text-zinc-700">
                            {r.class_codes || '--'}
                          </span>
                        </td>
                        <td className="px-4 py-6 text-right">
                          <span className="text-[9px] text-zinc-500 font-bold tracking-widest bg-white/[0.03] px-1.5 py-0.5 rounded">
                            {r.country_code || 'US'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* CARDS - MOBILE */}
              <div className="md:hidden divide-y divide-white/[0.02]">
                {records && records.length > 0 ? (
                  records.map((r) => (
                    <div key={r.id} className="p-6 flex justify-between items-center">
                      <div className="space-y-1">
                        <h4 className="text-[12px] font-medium text-zinc-300 uppercase tracking-wide">{r.brand_name}</h4>
                        <p className="text-[9px] text-zinc-700 font-bold uppercase tracking-tighter">{r.owner}</p>
                      </div>
                      <span className="text-[9px] text-zinc-600 font-mono">{r.country_code}</span>
                    </div>
                  ))
                ) : (
                  <div className="py-24 text-center">
                    <Box className="w-5 h-5 text-zinc-900 mx-auto mb-3" />
                    <p className="text-[8px] text-zinc-800 uppercase tracking-[0.4em] font-bold">Buffer Empty</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}