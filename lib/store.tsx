'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export const STATUS = ['No active incident', 'Awaiting response', 'Acknowledged', 'Officer en route', 'Child located', 'Identity verified', 'Resolved']
export const RES = '5 min 35 s'
export const EVENTS: [number, string, string][] = [
  [1, '14:32:10', 'Bracelet separation threshold exceeded (42 m)'],
  [1, '14:32:14', 'Parent bracelet PR-2840 alert activated'],
  [1, '14:32:15', 'Child bracelet CH-2841 alert activated'],
  [1, '14:32:17', 'Security team notified'],
  [2, '14:33:02', 'Operator Nadia Farouk acknowledged incident'],
  [3, '14:33:40', 'Officer Karim dispatched to Gate B12'],
  [4, '14:35:06', 'Child located by Officer Karim'],
  [5, '14:36:12', 'Parent-child identity verified'],
  [6, '14:37:45', 'Reunion confirmed, incident resolved'],
]
export const STAFF = [
  { name: 'Officer Karim', zone: 'Near Gate B12' },
  { name: 'Officer Mariam', zone: 'Departure Hall' },
  { name: 'Officer Omar', zone: 'Security Checkpoint' },
  { name: 'Officer Layla', zone: 'Check-in Hall' },
]
export const SENSORS = [
  { id: 'S-01', zone: 'Check-in', x: 90, y: 45, on: true, sig: 94, age: '2s' },
  { id: 'S-02', zone: 'Security checkpoint', x: 90, y: 180, on: true, sig: 88, age: '1s' },
  { id: 'S-03', zone: 'Departure hall (west)', x: 230, y: 170, on: true, sig: 91, age: '2s' },
  { id: 'S-04', zone: 'Departure hall (east)', x: 400, y: 170, on: true, sig: 85, age: '3s' },
  { id: 'S-05', zone: 'Duty-free', x: 255, y: 50, on: true, sig: 96, age: '1s' },
  { id: 'S-06', zone: 'Food court', x: 390, y: 60, on: true, sig: 79, age: '2s' },
  { id: 'S-07', zone: 'Restrooms', x: 230, y: 300, on: false, sig: 0, age: '4m 12s' },
  { id: 'S-08', zone: 'Boarding concourse', x: 530, y: 190, on: true, sig: 90, age: '1s' },
  { id: 'S-09', zone: 'Gate A12', x: 535, y: 55, on: true, sig: 87, age: '2s' },
  { id: 'S-10', zone: 'Gate A14', x: 675, y: 55, on: true, sig: 83, age: '2s' },
  { id: 'S-11', zone: 'Gate B12', x: 500, y: 335, on: true, sig: 89, age: '1s' },
  { id: 'S-12', zone: 'Gate B14', x: 675, y: 335, on: true, sig: 92, age: '3s' },
]
export const tone = (s: number) => (s === 0 || s === 6 ? 'green' : s === 1 ? 'red' : 'amber')
export const clock = (s: number) => (s ? EVENTS.filter((e) => e[0] <= s).pop()![1] : '14:31:42')
export const where = (s: number) => (s ? 'Gate B12 seating area' : 'Duty-free, with parent')
export const seen = (s: number) => (s ? '14:32:10' : '14:31:40')
export const dist = (s: number) => (s === 0 ? '2 m' : s === 6 ? '0 m' : '42 m')

type Ctx = { step: number; go: (n: number) => void }
const C = createContext<Ctx>({ step: 0, go: () => {} })
export const useSim = () => useContext(C)

export function SimProvider({ children }: { children: ReactNode }) {
  const [step, set] = useState(0)
  useEffect(() => {
    const read = () => set(Number(localStorage.getItem('safelink-step') || 0))
    read()
    window.addEventListener('storage', read)
    return () => window.removeEventListener('storage', read)
  }, [])
  const go = (n: number) => { set(n); localStorage.setItem('safelink-step', String(n)) }
  return <C.Provider value={{ step, go }}>{children}</C.Provider>
}
