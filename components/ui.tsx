import { ReactNode, ButtonHTMLAttributes } from 'react'
const T: Record<string, string> = { red: 'bg-red-50 text-alert border-red-200', green: 'bg-green-50 text-ok border-green-200', amber: 'bg-amber-50 text-warn border-amber-200', gray: 'bg-stone-100 text-char border-line' }
export const Badge = ({ t = 'gray', children }: { t?: string; children: ReactNode }) => (
  <span className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${T[t]}`}>{children}</span>
)
export const Card = ({ title, right, children }: { title?: string; right?: ReactNode; children: ReactNode }) => (
  <section className="rounded-lg border border-line bg-white shadow-sm">
    {title && <header className="flex items-center justify-between border-b border-line px-3 py-2"><h2 className="text-xs font-semibold uppercase tracking-wider text-char">{title}</h2>{right}</header>}
    <div className="p-3">{children}</div>
  </section>
)
export const Btn = ({ kind = 'pri', className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { kind?: 'pri' | 'ghost' | 'danger' }) => (
  <button {...p} className={`rounded-md px-3 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${kind === 'pri' ? 'bg-ink text-white hover:bg-ink/90' : kind === 'danger' ? 'bg-alert text-white hover:bg-alert/90' : 'border border-line bg-white text-ink hover:bg-stone-50'} ${className}`} />
)
export const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="overflow-x-auto"><table className="w-full text-left text-sm">
    <thead><tr className="border-b border-line text-[11px] uppercase tracking-wider text-char/60">{head.map((h) => <th key={h} className="py-1.5 pr-3 font-semibold">{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i} className="border-b border-line/60 last:border-0">{r.map((c, j) => <td key={j} className="py-1.5 pr-3">{c}</td>)}</tr>)}</tbody>
  </table></div>
)
