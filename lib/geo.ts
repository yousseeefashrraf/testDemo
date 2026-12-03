// Simulated GPS fixes. Edit CENTER to relocate the whole scenario; everything else is metres from it.
type LL = [number, number]
export const CENTER: LL = [30.1125, 31.4]
const off = (n: number, e: number): LL => [CENTER[0] + n / 111320, CENTER[1] + e / 96300]
export const pos = (step: number) => ({
  live: step > 0 && step < 6,
  parent: step === 6 ? off(-13, 4.5) : off(20, -20),
  child: step === 0 ? off(19, -18.2) : off(-13.6, 5.2), // 42 m from parent while separated
  officer: step >= 3 ? off(-15, 7) : off(-30, 40), // 38 m from child before dispatch
})
export const OTHERS: [string, LL][] = [['M', off(8, -60)], ['O', off(40, -90)], ['L', off(55, -40)]]
