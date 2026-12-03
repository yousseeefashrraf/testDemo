# SafeLink · Airport Child Safety & Response

Simulated frontend prototype for the GEM Hackathon. No backend, no real Bluetooth/GPS/QR hardware. All data is hardcoded and deterministic. Screens are labelled SIMULATED / DEMO MODE.

**Prevent separation when possible. Coordinate the response when it happens. Reunite families faster.**

## Screens
- `/` Security operations dashboard: SVG terminal map, incident SL-2026-0142, response team, sensor network, registry, history, system status
- `/parent` Mobile parent page (the QR target): normal, separated, located, reunited states
- `/kiosk` Touchscreen backup with simulated bracelet scan
- `/demo` Controller: reset, normal travel, trigger separation, dispatch, located, confirm reunion

All four read one shared state (React Context, persisted in localStorage). Open `/parent` in a second window and drive it from `/demo`; it syncs without refresh.

## Run
```bash
npm install
npm run dev   # http://localhost:3000
```

## Deploy (Vercel)
Push to GitHub, import the repo at vercel.com/new, accept the defaults. No environment variables needed. Or `npx vercel --prod`.

## Demo script
1. `/demo` → Reset. 2. Trigger child separation. 3. Open `/` and acknowledge or dispatch. 4. Open `/parent` and `/kiosk` (Scan Parent Bracelet). 5. Child located, then Confirm reunion.

Stack: Next.js 14 (App Router), TypeScript, Tailwind CSS 3, lucide-react.

## Real map
The dashboard has a "Real map" toggle and `/parent` shows a live-location map (Leaflet, OpenStreetMap and Esri imagery tiles, no API key). Positions are simulated GPS fixes defined in `lib/geo.ts`; change `CENTER` to relocate the scenario. Tiles need internet access.
