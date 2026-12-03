'use client'
import { useState } from 'react'
import dynamic from 'next/dynamic'
import { Phone, ShieldCheck } from 'lucide-react'
import StatusPanel from '@/components/StatusPanel'
import AirportMap from '@/components/AirportMap'
import { Badge, Btn } from '@/components/ui'
const RealMap = dynamic(() => import('@/components/RealMap'), { ssr: false, loading: () => <div className="h-56 rounded-md border border-line bg-stone-100" /> })
export default function Parent() {
  const [call, setCall] = useState(false)
  return (
    <main className="min-h-screen bg-stone-200 sm:py-6">
      <div className="mx-auto min-h-screen max-w-sm space-y-4 bg-paper p-5 sm:min-h-0 sm:rounded-3xl sm:border sm:border-line sm:shadow-sm">
        <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-bold"><ShieldCheck size={18} />SafeLink</span><Badge>Demo mode</Badge></div>
        <StatusPanel />
        <AirportMap mini />
        <RealMap mini />
        <Btn kind="danger" className="w-full py-3" onClick={() => setCall(!call)}><Phone size={16} className="mr-2 inline" />Contact Airport Security</Btn>
        {call && <p className="rounded-md border border-line bg-white p-3 text-sm">Connecting to the Terminal 3 security desk, ext. 3100. (Simulated call)</p>}
      </div>
    </main>
  )
}
