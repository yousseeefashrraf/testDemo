import './globals.css'
import type { Metadata } from 'next'
import { SimProvider } from '@/lib/store'
import Switcher from '@/components/Switcher'
export const metadata: Metadata = { title: 'SafeLink · Airport Child Safety', description: 'Simulated hackathon prototype' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="bg-paper font-sans text-ink antialiased"><SimProvider>{children}<Switcher /><div className="h-14" /></SimProvider></body></html>
}
