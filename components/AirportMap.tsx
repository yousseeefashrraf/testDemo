'use client'
import { useState } from 'react'
import { useSim, SENSORS } from '@/lib/store'

const Z: [string, number, number, number, number][] = [
  ['Check-in', 20, 20, 140, 110], ['Security checkpoint', 20, 140, 140, 80], ['Departure hall', 180, 140, 260, 120],
  ['Duty-free', 180, 20, 150, 100], ['Food court', 340, 20, 100, 100], ['Restrooms', 180, 270, 100, 60],
  ['Gate A12', 470, 20, 130, 70], ['Gate A14', 610, 20, 130, 70], ['Gate B12', 470, 300, 130, 80], ['Gate B14', 610, 300, 130, 80],
]
const mv = (p: number[]) => ({ transform: `translate(${p[0]}px,${p[1]}px)`, transition: 'transform 2.5s ease-in-out' })

export default function AirportMap({ mini = false }: { mini?: boolean }) {
  const { step } = useSim()
  const [sel, setSel] = useState('')
  const live = step > 0 && step < 6
  const pick = (s: string) => () => { if (!mini) setSel(s) }
  const child = step ? [535, 342] : [270, 80]
  const parent = step === 6 ? [515, 340] : [255, 70]
  const officer = step >= 3 ? [548, 322] : [600, 255]
  const r = mini ? 16 : 9
  const fs = mini ? 20 : 11
  return (
    <div>
      <svg viewBox="0 0 760 400" className="w-full rounded-md border border-line bg-[#FBF9F4]" role="img" aria-label="Terminal 3 map">
        <rect x="460" y="100" width="290" height="190" fill="#EFEBE0" />
        {!mini && <text x="605" y="200" textAnchor="middle" fontSize="11" className="fill-char/40 uppercase">Boarding concourse</text>}
        {Z.map(([n, x, y, w, h]) => (
          <g key={n}>
            <rect x={x} y={y} width={w} height={h} rx="3" fill="#fff" stroke="#D9D3C3" />
            {(!mini || n === 'Duty-free' || n === 'Gate B12') && <text x={x + 8} y={y + fs + 4} fontSize={fs} fontWeight="600" className="fill-char">{n}</text>}
          </g>
        ))}
        {live && <rect x="470" y="300" width="130" height="80" rx="3" className="animate-pulse" fill="#C62828" fillOpacity=".13" stroke="#C62828" strokeWidth="2" strokeDasharray="6 4" />}
        {live && <>
          <line x1={parent[0]} y1={parent[1]} x2={child[0]} y2={child[1]} stroke="#C62828" strokeWidth="2" strokeDasharray="6 5" />
          <text x="395" y="208" fontSize={mini ? 24 : 13} fontWeight="700" fill="#C62828" stroke="#fff" strokeWidth="4" paintOrder="stroke">42 m</text>
        </>}
        {!mini && SENSORS.map((s) => (
          <circle key={s.id} cx={s.x} cy={s.y} r="5" fill={s.on ? '#2E7D32' : '#9CA3AF'} stroke="#fff" strokeWidth="1.5" className="cursor-pointer"
            onClick={pick(`${s.id} · ${s.zone} · ${s.on ? `online, ${s.sig}% signal` : 'offline'}`)} />
        ))}
        <g style={mv(parent)} className="cursor-pointer" onClick={pick('Parent bracelet PR-2840 · Ahmed Hassan · last detected at Duty-free')}>
          <circle r={r} fill="#14213D" /><text y={r / 2.4} textAnchor="middle" fontSize={r} fontWeight="700" fill="#fff">P</text>
        </g>
        <g style={mv(child)} className="cursor-pointer" onClick={pick('Child bracelet CH-2841 · Adam Hassan · Gate B12 seating area')}>
          <circle r={r} fill={live ? '#C62828' : '#2E7D32'} /><text y={r / 2.4} textAnchor="middle" fontSize={r} fontWeight="700" fill="#fff">C</text>
        </g>
        <g style={mv(officer)} className="cursor-pointer" onClick={pick(step >= 3 && step < 6 ? 'Officer Karim · en route to Gate B12' : 'Officer Karim · nearest response team')}>
          <rect x={-r} y={-r} width={r * 2} height={r * 2} rx="3" fill="#B26A00" /><text y={r / 2.4} textAnchor="middle" fontSize={r} fontWeight="700" fill="#fff">K</text>
        </g>
      </svg>
      {!mini && <p className="mt-2 text-xs text-char/70">{sel || 'Click a sensor or marker for details. P parent, C child, K nearest officer.'}</p>}
    </div>
  )
}
