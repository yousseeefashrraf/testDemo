'use client'
import { useSim, STATUS, RES, where, seen, tone } from '@/lib/store'
const HEAD = ['Your child is nearby.', 'Your child may be separated from you.', 'Security has acknowledged the alert.', 'An officer is on the way.', 'Your child has been located.', 'Confirming identity.', "You're reunited."]
const SUB = [
  'Both bracelets are connected.',
  'Airport security has been notified. Please stay in the designated area, near the Duty-free information desk, and follow security guidance.',
  'A security officer has seen the alert and is assigning a response.',
  'Officer Karim is heading to Gate B12 now. Please stay in the designated area.',
  'Officer Karim is with Adam. Security will bring you together shortly.',
  'Staff are confirming identity. Keep your bracelet and ID ready.',
  'Reunification confirmed by airport security. Incident resolved.',
]
const BOX: Record<string, string> = { green: 'border-ok bg-green-50', red: 'border-alert bg-red-50', amber: 'border-warn bg-amber-50' }
export default function StatusPanel({ big = false }: { big?: boolean }) {
  const { step } = useSim()
  const facts = [['Child', 'Adam Hassan · CH-2841'], ['Last detected', where(step)], ['Last update', seen(step)], ['Security response', STATUS[step]]]
  if (step === 6) facts.push(['Time to resolve', RES])
  return (
    <div className={`space-y-4 ${big ? 'text-xl' : 'text-sm'}`}>
      <div className={`rounded-lg border-l-4 p-4 ${BOX[tone(step)]}`}>
        <h1 className={`${big ? 'text-5xl' : 'text-2xl'} font-bold leading-tight`}>{HEAD[step]}</h1>
        <p className="mt-2">{SUB[step]}</p>
      </div>
      <dl className="grid grid-cols-2 gap-3">
        {facts.map(([k, v]) => <div key={k}><dt className="text-[11px] uppercase tracking-wider text-char/60">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
      </dl>
    </div>
  )
}
