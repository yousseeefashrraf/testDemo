'use client'
import Link from 'next/link'
import { useSim, STATUS, tone } from '@/lib/store'
import { Badge, Btn, Card } from '@/components/ui'
const C: [string, string, number][] = [
  ['Reset demo', 'Clear the incident and restore staff.', 0],
  ['Simulate normal travel', 'Both bracelets connected, parent and child nearby.', 0],
  ['Trigger child separation', 'Creates SL-2026-0142, alerts both bracelets, notifies security.', 1],
  ['Simulate security dispatch', 'Officer Karim heads to Gate B12.', 3],
  ['Simulate child located', 'Parent is notified on every screen.', 4],
  ['Confirm reunion', 'Resolves the incident and records the resolution time.', 6],
]
const Led = ({ on, label }: { on: boolean; label: string }) => (
  <div className="flex items-center gap-2 text-sm"><span className={`h-4 w-4 rounded-full ${on ? 'flash bg-alert' : 'bg-ok'}`} />{label}: {on ? 'flashing + vibrating' : 'connected'}</div>
)
export default function Demo() {
  const { step, go } = useSim()
  const alarm = step >= 1 && step <= 3
  return (
    <main className="mx-auto max-w-4xl space-y-4 p-4 md:p-8">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold">SafeLink demo controller</h1><Badge>Demo mode · simulated</Badge></div>
      <div className="grid gap-4 md:grid-cols-5">
        <div className="space-y-2 md:col-span-3">
          {C.map(([t, d, n], i) => {
            const on = i < 2 ? i === 1 && step === 0 : step === n
            const done = i >= 2 && step > n
            return (
              <button key={t} onClick={() => go(n)} className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition hover:bg-stone-50 ${on ? 'border-ink bg-white shadow-sm' : 'border-line bg-white/60'}`}>
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${done ? 'bg-ok text-white' : on ? 'bg-ink text-white' : 'bg-stone-200'}`}>{done ? '✓' : i + 1}</span>
                <span><span className="block font-semibold">{t}</span><span className="text-sm text-char/70">{d}</span></span>
              </button>
            )
          })}
        </div>
        <div className="space-y-4 md:col-span-2">
          <Card title="Live state" right={<Badge t={tone(step)}>{STATUS[step]}</Badge>}>
            <div className="space-y-2"><Led on={alarm} label="Parent bracelet PR-2840" /><Led on={alarm} label="Child bracelet CH-2841" /></div>
          </Card>
          <Card title="Open a screen">
            <div className="flex flex-wrap gap-2">
              {[['/', 'Operations'], ['/parent', 'Parent'], ['/kiosk', 'Kiosk']].map(([h, n]) => <Link key={h} href={h}><Btn kind="ghost">{n}</Btn></Link>)}
            </div>
            <p className="mt-3 text-xs text-char/70">State syncs across open tabs. Keep /parent on a phone-sized window while you drive this page.</p>
          </Card>
        </div>
      </div>
    </main>
  )
}
