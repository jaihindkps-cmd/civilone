import { rad } from './core';

export function phase(Gs: number, e: number, w: number, gw = 9.81) {
  const n = e / (1 + e), S = Math.min(1, (w * Gs) / e);
  return { n, S, gd: (Gs * gw) / (1 + e), gsat: ((Gs + e) * gw) / (1 + e), gb: ((Gs - 1) * gw) / (1 + e), g: ((Gs + S * e) * gw) / (1 + e) };
}
export function bcFactors(phiDeg: number) {
  const p = rad(phiDeg);
  const Nq = Math.exp(Math.PI * Math.tan(p)) * Math.tan(Math.PI / 4 + p / 2) ** 2;
  const Nc = phiDeg < 0.01 ? 5.14 : (Nq - 1) / Math.tan(p);
  const Ng = 2 * (Nq + 1) * Math.tan(p);
  return { Nc, Nq, Ng };
}
export type FootShape = 'strip' | 'square' | 'circle' | 'rect';
/** IS 6403 general shear. B,L,Df m; c kPa; γ kN/m³; Wp water table factor (0.5–1) */
export function bearing(o: { shape: FootShape; B: number; L?: number; Df: number; c: number; phi: number; gamma: number; Wp?: number; FS?: number }) {
  const { shape, B, Df, c, phi, gamma } = o, L = o.L ?? B, Wp = o.Wp ?? 1, FS = o.FS ?? 3;
  const { Nc, Nq, Ng } = bcFactors(phi);
  const sh = shape === 'strip' ? [1, 1, 1] : shape === 'square' ? [1.3, 1.2, 0.8] : shape === 'circle' ? [1.3, 1.2, 0.6] : [1 + 0.2 * B / L, 1 + 0.2 * B / L, 1 - 0.4 * B / L];
  const Nphi = Math.tan(rad(45 + phi / 2)) ** 2;
  const dc = 1 + 0.2 * (Df / B) * Math.sqrt(Nphi), dq = phi < 10 ? 1 : 1 + 0.1 * (Df / B) * Math.sqrt(Nphi);
  const q = gamma * Df;
  const qnu = c * Nc * sh[0] * dc + q * (Nq - 1) * sh[1] * dq + 0.5 * gamma * B * Ng * sh[2] * dq * Wp;
  const qns = qnu / FS;
  return { Nc, Nq, Ng, qnu, qns, qsafe: qns + q };
}
export function rankine(phiDeg: number, c: number, gamma: number, H: number, q = 0) {
  const s = Math.sin(rad(phiDeg)), Ka = (1 - s) / (1 + s), Kp = 1 / Ka;
  const zc = c > 0 ? (2 * c) / (gamma * Math.sqrt(Ka)) : 0;
  const Pa = Math.max(0, 0.5 * Ka * gamma * H * H - 2 * c * Math.sqrt(Ka) * H + (c > 0 ? (2 * c * c) / gamma : 0)) + Ka * q * H;
  const Pp = 0.5 * Kp * gamma * H * H + 2 * c * Math.sqrt(Kp) * H + Kp * q * H;
  return { Ka, Kp, K0: 1 - s, zc, Pa, Pp };
}
export const consolidation = (Cc: number, H: number, e0: number, s0: number, ds: number) => ((Cc * H) / (1 + e0)) * Math.log10((s0 + ds) / s0);
export function tv(Upct: number) { return Upct < 60 ? (Math.PI / 4) * (Upct / 100) ** 2 : 1.781 - 0.933 * Math.log10(100 - Upct); }
export const consolidationTime = (Upct: number, drainPath: number, cv: number) => (tv(Upct) * drainPath * drainPath) / cv;
export const boussinesq = (Q: number, z: number, r: number) => ((3 * Q) / (2 * Math.PI * z * z)) * (1 / (1 + (r / z) ** 2)) ** 2.5;
export const flowNet = (k: number, H: number, Nf: number, Nd: number) => k * H * (Nf / Nd);
/** Pile in clay (α-method). D, L m; cu kPa */
export function pileClay(D: number, L: number, cuTip: number, cuAvg: number, alpha = 0.5, FS = 2.5) {
  const Ab = (Math.PI * D * D) / 4, As = Math.PI * D * L;
  const Qb = 9 * cuTip * Ab, Qs = alpha * cuAvg * As;
  return { Qb, Qs, Qu: Qb + Qs, Qsafe: (Qb + Qs) / FS };
}
/** Pile in sand: Qb = q Nq Ab (q capped at 20D), Qs = K σv' tanδ As */
export function pileSand(D: number, L: number, gamma: number, phi: number, K = 1.5, FS = 2.5) {
  const Ab = (Math.PI * D * D) / 4, Lc = Math.min(L, 20 * D);
  const qTip = gamma * Lc, { Nq } = bcFactors(phi);
  const Qb = qTip * Nq * Ab;
  const avgSv = L <= Lc ? gamma * L / 2 : (gamma * Lc * Lc / 2 + gamma * Lc * (L - Lc)) / L;
  const Qs = K * avgSv * Math.tan(rad(0.75 * phi)) * Math.PI * D * L;
  return { Qb, Qs, Qu: Qb + Qs, Qsafe: (Qb + Qs) / FS };
}
/** Infinite slope FS (dry / seepage parallel) */
export function infiniteSlope(c: number, phi: number, gamma: number, z: number, beta: number, seepage = false, gw = 9.81) {
  const b = rad(beta), p = rad(phi);
  const gEff = seepage ? gamma - gw : gamma;
  return (c + gEff * z * Math.cos(b) ** 2 * Math.tan(p)) / (gamma * z * Math.sin(b) * Math.cos(b));
}
/** IS soil classification quick: liquid limit & plasticity index → group (A-line PI = 0.73(LL-20)) */
export function plasticityClass(LL: number, PI: number) {
  const aLine = 0.73 * (LL - 20);
  const above = PI > aLine;
  const lvl = LL < 35 ? 'L' : LL <= 50 ? 'I' : 'H';
  return (above ? 'C' : 'M') + lvl;
}
