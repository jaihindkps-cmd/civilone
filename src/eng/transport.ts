export const ssd = (V: number, t = 2.5, f = 0.35, G = 0) => 0.278 * V * t + (V * V) / (254 * (f + G));
export function osd(V: number, Vb = V - 16, a = 0.67, t = 2) {
  const vb = Vb / 3.6, s = 0.2 * Vb + 6, T = Math.sqrt((4 * s) / a);
  const d1 = vb * t, d2 = vb * T + 2 * s, d3 = (V / 3.6) * T;
  return { d1, d2, d3, osd: d1 + d2 + d3, twoWay: d1 + d2 + 2 * d3 };
}
export const minRadius = (V: number, e = 0.07, f = 0.15) => (V * V) / (127 * (e + f));
export function superelevation(V: number, R: number, emax = 0.07) {
  const e = Math.min((0.75 * V) ** 2 / (127 * R), emax);
  const f = (V * V) / (127 * R) - e;
  return { e, f, ok: f <= 0.15, Vallow: Math.sqrt(127 * R * (emax + 0.15)) };
}
export const extraWidening = (n: number, l: number, V: number, R: number) => ({ mech: (n * l * l) / (2 * R), psych: V / (9.5 * Math.sqrt(R)), total: (n * l * l) / (2 * R) + V / (9.5 * Math.sqrt(R)) });
export function transitionLength(V: number, R: number, terrain: 'plain' | 'hilly' = 'plain') {
  const C = Math.min(0.8, Math.max(0.5, 80 / (75 + V)));
  const byC = (0.0215 * V ** 3) / (C * R);
  const emp = terrain === 'plain' ? (2.7 * V * V) / R : (V * V) / R;
  return { C, byC, empirical: emp, Ls: Math.max(byC, emp) };
}
/** IRC 37:2018 cumulative standard axles (msa) */
export function msa(cvpd: number, r: number, x: number, n: number, D = 0.5, F = 2.5) {
  const A = cvpd * (1 + r) ** x;
  return (365 * A * ((1 + r) ** n - 1) / r) * D * F / 1e6;
}
export const subgradeMr = (cbr: number) => (cbr <= 5 ? 10 * cbr : 17.6 * cbr ** 0.64);
/** Webster optimum cycle */
export function webster(L: number, y: number[]) {
  const Y = y.reduce((a, b) => a + b, 0);
  if (Y >= 1) return { C0: NaN, greens: [], Y };
  const C0 = (1.5 * L + 5) / (1 - Y);
  return { C0, Y, greens: y.map((yi) => ((C0 - L) * yi) / Y) };
}
export const pcuFlow = (counts: Record<string, number>, pcu: Record<string, number>) => Object.entries(counts).reduce((s, [k, v]) => s + v * (pcu[k] ?? 1), 0);
export const IRC_PCU: Record<string, number> = { 'Car': 1, '2-Wheeler': 0.5, 'Auto': 1.2, 'Bus/Truck': 3.7, 'LCV': 1.4, 'Cycle': 0.4 };
/** Westergaard interior load stress (kg/cm² units classic): P kg, h cm, k kg/cm³, a cm, E kg/cm², mu */
export function westergaardInterior(P: number, h: number, k: number, a: number, E = 3e5, mu = 0.15) {
  const l = ((E * h ** 3) / (12 * (1 - mu * mu) * k)) ** 0.25;
  const b = a < 1.724 * h ? Math.sqrt(1.6 * a * a + h * h) - 0.675 * h : a;
  return { l, b, S: ((0.316 * P) / (h * h)) * (4 * Math.log10(l / b) + 1.069) };
}
