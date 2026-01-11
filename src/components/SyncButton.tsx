'use client'
import { useState } from 'react'
import { RefreshCcw } from 'lucide-react'

export default function SyncButton() {
  const [isSyncing, setIsSyncing] = useState(false)

  const handleSync = async () => {
    setIsSyncing(true)
    try {
      // Ejecutamos el escaneo en segundo plano
      await fetch('/api/scan?secret=sf_secret_9922_flow_scanner_xY2')
      
      // Forzamos la recarga de la página para que el Server Component
      // vuelva a leer de Supabase y muestre los nuevos datos
      window.location.reload()
    } catch (error) {
      console.error('Sync failed:', error)
      setIsSyncing(false)
    }
  }

  return (
    <button 
      onClick={handleSync}
      disabled={isSyncing}
      className="w-full md:w-auto bg-zinc-900 hover:bg-zinc-800 text-zinc-200 h-10 md:h-11 px-6 rounded-full text-xs font-semibold transition-all border border-zinc-800/50 flex items-center justify-center gap-2 disabled:opacity-50"
    >
      <RefreshCcw className={`w-3.5 h-3.5 text-indigo-400 ${isSyncing ? 'animate-spin' : ''}`} />
      {isSyncing ? 'Scanning Network...' : 'Sync Database'}
    </button>
  )
}