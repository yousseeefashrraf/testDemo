'use client'
import { useEffect, useRef, useState } from 'react'
import * as L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useSim } from '@/lib/store'
import { CENTER, OTHERS, pos } from '@/lib/geo'

type LL = [number, number]
const icon = (bg: string, t: string) => L.divIcon({
  className: '', iconSize: [26, 26], iconAnchor: [13, 13],
  html: `<div style="background:${bg};color:#fff;width:26px;height:26px;border-radius:${t === 'K' ? '5px' : '50%'};border:2px solid #fff;box-shadow:0 1px 5px #0007;display:flex;align-items:center;justify-content:center;font:700 12px sans-serif">${t}</div>`,
})
const STREET = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
const SAT = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
type G = { map: L.Map; parent: L.Marker; child: L.Marker; officer: L.Marker; line: L.Polyline; zone: L.Circle; tiles: L.TileLayer; raf: number }

export default function RealMap({ mini = false }: { mini?: boolean }) {
  const { step } = useSim()
  const box = useRef<HTMLDivElement>(null)
  const g = useRef<G | null>(null)
  const [sat, setSat] = useState(true)
  const p = pos(step)

  useEffect(() => {
    const map = L.map(box.current!, { center: CENTER, zoom: 18, maxZoom: 19, zoomControl: !mini, scrollWheelZoom: !mini })
    const tiles = L.tileLayer(SAT, { maxZoom: 19, attribution: '© Esri · © OpenStreetMap contributors' }).addTo(map)
    const q = pos(0)
    const mk = (ll: LL, bg: string, t: string, tip: string) => L.marker(ll, { icon: icon(bg, t) }).addTo(map).bindTooltip(tip)
    const zone = L.circle(q.child, { radius: 16, color: '#C62828', weight: 2, dashArray: '6 4', fillColor: '#C62828', fillOpacity: 0, opacity: 0 }).addTo(map)
    const line = L.polyline([q.parent, q.child], { color: '#C62828', weight: 2, dashArray: '6 5', opacity: 0 }).addTo(map)
    if (!mini) OTHERS.forEach(([t, ll]) => mk(ll, '#6B7280', t, `Officer ${t}`))
    const s: G = { map, tiles, zone, line, raf: 0, parent: mk(q.parent, '#14213D', 'P', 'Parent PR-2840'), child: mk(q.child, '#2E7D32', 'C', 'Child CH-2841'), officer: mk(q.officer, '#B26A00', 'K', 'Officer Karim') }
    g.current = s
    return () => { cancelAnimationFrame(s.raf); map.remove(); g.current = null }
  }, [mini])

  useEffect(() => {
    const s = g.current
    if (!s) return
    cancelAnimationFrame(s.raf)
    const from = { parent: s.parent.getLatLng(), child: s.child.getLatLng(), officer: s.officer.getLatLng() }
    const t0 = performance.now()
    const mix = (a: L.LatLng, b: LL, k: number): LL => [a.lat + (b[0] - a.lat) * k, a.lng + (b[1] - a.lng) * k]
    s.zone.setLatLng(p.child)
    s.zone.setStyle({ opacity: p.live ? 1 : 0, fillOpacity: p.live ? 0.15 : 0 })
    s.line.setStyle({ opacity: p.live ? 1 : 0 })
    s.child.setIcon(icon(p.live ? '#C62828' : '#2E7D32', 'C'))
    const f = (t: number) => {
      const k = Math.min((t - t0) / 2500, 1)
      const a = mix(from.parent, p.parent, k)
      const b = mix(from.child, p.child, k)
      s.parent.setLatLng(a); s.child.setLatLng(b); s.officer.setLatLng(mix(from.officer, p.officer, k)); s.line.setLatLngs([a, b])
      if (k < 1) s.raf = requestAnimationFrame(f)
    }
    s.raf = requestAnimationFrame(f)
  }, [step, mini])

  useEffect(() => { g.current?.tiles.setUrl(sat ? SAT : STREET) }, [sat])

  const f = (a: LL) => `${a[0].toFixed(5)}, ${a[1].toFixed(5)}`
  return (
    <div>
      <div className="relative isolate overflow-hidden rounded-md border border-line">
        <div ref={box} className={mini ? 'h-56' : 'h-[420px]'} />
        <span className="absolute bottom-2 left-2 z-[500] rounded bg-ink px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">Simulated GPS</span>
        {!mini && <button onClick={() => setSat(!sat)} className="absolute right-2 top-2 z-[500] rounded bg-white px-2 py-1 text-xs font-semibold shadow">{sat ? 'Street' : 'Satellite'}</button>}
      </div>
      {!mini && <p className="mt-2 font-mono text-xs text-char/70">Child CH-2841 {f(p.child)} · Parent PR-2840 {f(p.parent)} · ±3 m · simulated fixes</p>}
    </div>
  )
}
