'use client'
import { useState, ReactNode } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { LayoutDashboard, Siren, Watch, Radio, History, Activity, ShieldCheck, type LucideIcon } from 'lucide-react'
import { useSim, STATUS, EVENTS, STAFF, SENSORS, RES, tone, clock, where, dist } from '@/lib/store'
import AirportMap from '@/components/AirportMap'
import { Badge, Btn, Card, Table } from '@/components/ui'

const RealMap = dynamic(() => import('@/components/RealMap'), { ssr: false, loading: () => <div className="h-56 rounded-md border border-line bg-stone-100" /> })
const NAV: [string, LucideIcon][] = [['Overview', LayoutDashboard], ['Active Incidents', Siren], ['Bracelet Registry', Watch], ['Airport Sensors', Radio], ['Response History', History], ['System Status', Activity]]

export default function Ops() {
  const { step, go } = useSim()
  const [v, setV] = useState(0)
  const [real, setReal] = useState(false)
  const live = step > 0 && step < 6
  const busy = step >= 3 && step < 6
  const online = SENSORS.filter((s) => s.on).length
  const acts: [string, number, boolean][] = [
    ['Acknowledge incident', 2, step === 1], ['Dispatch Officer Karim', 3, step === 1 || step === 2],
    ['Mark child located', 4, step === 3], ['Verify parent-child identity', 5, step === 4], ['Complete reunion', 6, step === 5],
  ]
  const incident = (
    <Card title="Incident SL-2026-0142" right={<Badge t={tone(step)}>{STATUS[step]}</Badge>}>
      {!step ? <p className="text-sm text-char/70">No active incident. Open the <Link className="underline" href="/demo">demo controller</Link> to trigger a separation.</p> : <>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {[['Child', 'Adam Hassan, age 7'], ['Parent', 'Ahmed Hassan'], ['Flight', 'MS 985 · Cairo → London'], ['Bracelets', 'CH-2841 / PR-2840'],
            ['Last detected', `${where(1)} · 14:32:10`], ['Distance from parent', dist(step)], ['Nearest team', 'Officer Karim · 38 m'], ['Resolution time', step === 6 ? RES : 'In progress']]
            .map(([k, x]) => <div key={k}><dt className="text-[11px] uppercase tracking-wider text-char/60">{k}</dt><dd className="font-medium">{x}</dd></div>)}
        </dl>
        <div className="mt-3 flex flex-wrap gap-2">{acts.map(([l, n, ok]) => <Btn key={n} kind={n === 6 ? 'pri' : 'ghost'} disabled={!ok} onClick={() => go(n)}>{l}</Btn>)}</div>
        <ol className="mt-3 space-y-1 border-t border-line pt-3 font-mono text-xs">
          {EVENTS.filter((e) => e[0] <= step).map(([, t, m]) => <li key={t + m}><span className="text-char/60">{t}</span> {m}</li>)}
        </ol>
      </>}
    </Card>
  )
  const staff = (
    <Card title="Response team" right={<Badge t="gray">{STAFF.length - (busy ? 1 : 0)} available</Badge>}>
      {STAFF.map((s, i) => {
        const d = i === 0 && busy
        return (
          <div key={s.name} className="flex items-center justify-between border-b border-line/60 py-1.5 text-sm last:border-0">
            <div><div className="font-medium">{s.name}{i === 0 && live && !busy && <span className="ml-2"><Badge t="green">Nearest</Badge></span>}</div><div className="text-xs text-char/60">{d ? 'En route to Gate B12' : s.zone}</div></div>
            <div className="flex items-center gap-2">
              {i === 0 && (step === 1 || step === 2) && <Btn className="!px-2 !py-1 text-xs" onClick={() => go(3)}>Dispatch</Btn>}
              <Badge t={d ? 'amber' : 'green'}>{d ? 'Dispatched' : 'Available'}</Badge>
            </div>
          </div>
        )
      })}
    </Card>
  )
  const sensors = <Table head={['ID', 'Location', 'Status', 'Signal', 'Updated']} rows={SENSORS.map((s) => [s.id, s.zone, <Badge key={s.id} t={s.on ? 'green' : 'gray'}>{s.on ? 'Online' : 'Offline'}</Badge>, s.on ? `${s.sig}%` : '—', s.age])} />
  const stats: [string, ReactNode][] = [['Active incidents', <b key="a" className={live ? 'text-alert' : ''}>{live ? 1 : 0}</b>], ['Families registered', '1,284'], ['Staff available', STAFF.length - (busy ? 1 : 0)], ['Sensors online', `${online}/${SENSORS.length}`]]
  const views: ReactNode[] = [
    <div key="o" className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{stats.map(([k, x]) => <div key={k} className="rounded-lg border border-line bg-white p-3"><div className="text-[11px] uppercase tracking-wider text-char/60">{k}</div><div className="text-2xl font-semibold">{x}</div></div>)}</div>
      <div className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2"><Card title={real ? 'Live location · Terminal 3' : 'Terminal 3 · live map'} right={<div className="flex items-center gap-2"><Badge>Simulated</Badge><Btn kind="ghost" className="!px-2 !py-1 text-xs" onClick={() => setReal(!real)}>{real ? 'Terminal plan' : 'Real map'}</Btn></div>}>{real ? <RealMap /> : <AirportMap />}</Card><Card title="Sensor network">{sensors}</Card></div>
        <div className="space-y-4">{incident}{staff}</div>
      </div>
    </div>,
    <div key="i" className="grid max-w-5xl gap-4 lg:grid-cols-2">{incident}{staff}</div>,
    <Card key="r" title="Bracelet registry"><Table head={['Bracelet', 'Role', 'Wearer', 'Status']} rows={[
      ['PR-2840', 'Parent', 'Ahmed Hassan', <Badge key="1" t={live ? 'red' : 'green'}>{live ? 'Alerting' : 'Paired'}</Badge>],
      ['CH-2841', 'Child', 'Adam Hassan, 7', <Badge key="2" t={live ? 'red' : 'green'}>{live ? 'Alerting' : 'Paired'}</Badge>],
      ['PR-2712', 'Parent', 'Sara Nabil', <Badge key="3" t="green">Paired</Badge>], ['CH-2713', 'Child', 'Lina Nabil, 5', <Badge key="4" t="green">Paired</Badge>],
      ['PR-2655', 'Parent', 'Omar Fathy', <Badge key="5" t="green">Paired</Badge>], ['CH-2656', 'Child', 'Yara Fathy, 9', <Badge key="6" t="green">Paired</Badge>]]} /></Card>,
    <Card key="s" title="Airport sensors">{sensors}</Card>,
    <Card key="h" title="Response history"><Table head={['Incident', 'Location', 'Resolved in', 'Outcome']} rows={[
      ...(step === 6 ? [['SL-2026-0142', 'Gate B12', RES, <Badge key="n" t="green">Reunited</Badge>]] : []),
      ['SL-2026-0141', 'Food court', '4 min 05 s', <Badge key="a" t="green">Reunited</Badge>], ['SL-2026-0140', 'Gate A14', '2 min 48 s', <Badge key="b" t="green">Reunited</Badge>], ['SL-2026-0139', 'Check-in', '3 min 12 s', <Badge key="c" t="green">Reunited</Badge>]]} /></Card>,
    <Card key="y" title="System status"><Table head={['Subsystem', 'State']} rows={[['Bracelet mesh', <Badge key="1" t="green">Operational</Badge>], ['Sensor network', <Badge key="2" t="amber">{online}/{SENSORS.length} online</Badge>], ['Notification gateway', <Badge key="3" t="green">Operational</Badge>], ['Parent web page', <Badge key="4" t="green">Operational</Badge>], ['Kiosk link', <Badge key="5" t="green">Operational</Badge>]]} /></Card>,
  ]
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="w-full shrink-0 bg-ink p-3 text-white md:w-52">
        <div className="mb-3 flex items-center gap-2 font-bold"><ShieldCheck size={20} />SafeLink<span className="ml-auto rounded border border-white/30 px-1 text-[10px] font-semibold">SIM</span></div>
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {NAV.map(([n, Icon], i) => <button key={n} onClick={() => setV(i)} className={`flex items-center gap-2 whitespace-nowrap rounded px-2 py-1.5 text-sm ${v === i ? 'bg-white/15' : 'text-white/70 hover:bg-white/10'}`}><Icon size={15} />{n}{i === 1 && live && <span className="ml-auto h-2 w-2 rounded-full bg-red-400" />}</button>)}
        </nav>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-line bg-white px-4 py-2 text-sm">
          <b>Cairo International Airport – Terminal 3</b>
          <span className="font-mono">{clock(step)}</span><Badge>Simulated time</Badge>
          <span className="flex items-center gap-1.5 text-ok"><span className="h-2 w-2 rounded-full bg-ok" />All systems operational</span>
          <span className="ml-auto">Active incidents: <b className={live ? 'text-alert' : ''}>{live ? 1 : 0}</b></span>
          <span className="text-char/70">Nadia Farouk · Security Operator</span>
        </header>
        <main className="space-y-4 p-4">
          {step === 1 && <div className="animate-pulse rounded-lg bg-alert px-4 py-2 text-sm font-semibold text-white">New separation alert: Adam Hassan is 42 m from his parent at Gate B12. Awaiting response.</div>}
          {views[v]}
        </main>
      </div>
    </div>
  )
}
