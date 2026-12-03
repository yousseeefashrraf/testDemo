'use client'
import { useState } from 'react'
import { ShieldCheck, Watch } from 'lucide-react'
import StatusPanel from '@/components/StatusPanel'
import { Btn } from '@/components/ui'
export default function Kiosk() {
  const [p, setP] = useState<'idle' | 'scan' | 'done'>('idle')
  const scan = () => { setP('scan'); setTimeout(() => setP('done'), 1800) }
  return (
    <main className="min-h-screen bg-ink p-6 text-white md:p-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <span className="flex items-center gap-3 text-3xl font-bold"><ShieldCheck size={36} />SafeLink</span>
          <span className="rounded border border-white/30 px-3 py-1 text-sm">KIOSK 07 · SIMULATED</span>
        </div>
        {p === 'done' ? (
          <div className="rounded-2xl bg-paper p-8 text-ink">
            <StatusPanel big />
            <p className="mt-6 text-xl font-semibold">Stay near this kiosk or the designated area. A security officer will find you.</p>
            <Btn kind="ghost" className="mt-6 px-8 py-4 text-xl" onClick={() => setP('idle')}>Done</Btn>
          </div>
        ) : (
          <div className="text-center">
            <h1 className="text-5xl font-bold">Can&apos;t find your child?</h1>
            <p className="mt-3 text-2xl text-white/70">Hold the bracelet from your wrist up to the reader.</p>
            <div className="relative mx-auto mt-10 flex h-56 w-56 items-center justify-center overflow-hidden rounded-2xl border-4 border-white/40">
              <Watch size={90} />{p === 'scan' && <div className="scanline" />}
            </div>
            <button disabled={p === 'scan'} onClick={scan} className="mt-10 rounded-2xl bg-white px-12 py-6 text-3xl font-bold text-ink disabled:opacity-60">
              {p === 'scan' ? 'Reading bracelet…' : 'Scan Parent Bracelet'}
            </button>
            <p className="mt-4 text-sm text-white/60">SIMULATED: tap to run a bracelet scan</p>
          </div>
        )}
      </div>
    </main>
  )
}
