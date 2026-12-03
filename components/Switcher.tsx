'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
const L = [['/', 'Operations'], ['/parent', 'Parent'], ['/kiosk', 'Kiosk'], ['/demo', 'Demo']]
export default function Switcher() {
  const p = usePathname()
  return <nav className="fixed bottom-3 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full border border-line bg-white/95 p-1 text-xs font-semibold shadow-md">
    {L.map(([h, n]) => <Link key={h} href={h} className={`rounded-full px-3 py-1.5 ${p === h ? 'bg-ink text-white' : 'text-char hover:bg-stone-100'}`}>{n}</Link>)}
  </nav>
}
