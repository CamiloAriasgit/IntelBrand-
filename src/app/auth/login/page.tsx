'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Lock, Loader2, ChevronRight } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg(null)
    
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setErrorMsg(error.message)
      setLoading(false)
    } else {
      window.location.href = '/dashboard'
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center font-sans p-6 selection:bg-indigo-500/30">
      <div className="w-full max-w-[380px] space-y-10">
        
        <header className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-900 border border-zinc-800/50 rounded-xl flex items-center justify-center">
              <Lock className="text-indigo-400/80 w-5 h-5" />
            </div>
            <div>
              <h2 className="text-zinc-100 text-lg font-medium tracking-tight">SponsorFlow</h2>
              <p className="text-zinc-500 text-[10px] uppercase tracking-widest font-semibold">Security Protocol</p>
            </div>
          </div>
        </header>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-3">
            {/* Input Email */}
            <div className="group space-y-1.5">
              <input
                type="email"
                name="email"
                value={email}
                placeholder="User Identifier"
                autoComplete="email"
                className="w-full bg-zinc-900/30 border border-zinc-800/40 rounded-xl p-4 text-zinc-200 text-sm placeholder:text-zinc-600 focus:bg-zinc-900/60 focus:border-indigo-500/30 transition-all outline-none autofill:shadow-[inset_0_0_0px_1000px_#121214] autofill:text-zinc-200"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            {/* Input Password */}
            <div className="group space-y-1.5">
              <input
                type="password"
                name="password"
                value={password}
                placeholder="Security Key"
                autoComplete="current-password"
                className="w-full bg-zinc-900/30 border border-zinc-900/40 rounded-xl p-4 text-zinc-200 text-sm placeholder:text-zinc-600 focus:bg-zinc-900/60 focus:border-indigo-500/30 transition-all outline-none autofill:shadow-[inset_0_0_0px_1000px_#121214] autofill:text-zinc-200"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-500/5 border border-red-500/10">
              <p className="text-[10px] text-red-400/80 font-medium text-center uppercase tracking-tight">
                {errorMsg}
              </p>
            </div>
          )}

          <button
            disabled={loading}
            className="w-full bg-zinc-100 hover:bg-white text-zinc-900 h-12 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex justify-center items-center gap-2 group shadow-lg shadow-black/20 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                Access Grid
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </>
            )}
          </button>
        </form>

        <footer className="pt-4 border-t border-zinc-900/50">
          <p className="text-[10px] text-zinc-600 font-medium flex items-center gap-2">
            <span className="w-1 h-1 bg-indigo-500 rounded-full animate-pulse" />
            System Status: Nominal
          </p>
        </footer>
      </div>
    </div>
  )
}