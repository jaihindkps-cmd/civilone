import { G, bisect } from './core';

export const reynolds = (V: number, D: number, nu = 1.004e-6) => (V * D) / nu;
export function frictionFactor(Re: number, eps: number, D: number) {
  if (Re < 2000) return 64 / Re;
  return 0.25 / Math.log10(eps / (3.7 * D) + 5.74 / Re ** 0.9) ** 2;
}
export function pipeFlow(Q: number, D: number, L: number, epsMm = 0.15, nu = 1.004e-6) {
  const A = (Math.PI * D * D) / 4, V = Q / A, Re = reynolds(V, D, nu);
  const fr = frictionFactor(Re, epsMm / 1000, D);
  const hf = (fr * L * V * V) / (2 * G * D);
  return { V, Re, regime: Re < 2000 ? 'Laminar' : Re < 4000 ? 'Transition' : 'Turbulent', f: fr, hf };
}
export const hazenHf = (Q: number, D: number, L: number, C = 130) => (10.67 * L * Q ** 1.852) / (C ** 1.852 * D ** 4.87);

export function channel(b: number, z: number, y: number, n: number, S: number) {
  const A = (b + z * y) * y, P = b + 2 * y * Math.sqrt(1 + z * z), R = A / P, T = b + 2 * z * y;
  const V = (1 / n) * R ** (2 / 3) * Math.sqrt(S), Q = V * A, Fr = V / Math.sqrt((G * A) / T);
  return { A, P, R, T, V, Q, Fr, state: Fr < 1 ? 'Subcritical' : Fr > 1 ? 'Supercritical' : 'Critical' };
}
export function normalDepth(Q: number, b: number, z: number, n: number, S: number) {
  return bisect((y) => channel(b, z, y, n, S).Q - Q, 1e-4, 50);
}
export function criticalDepth(Q: number, b: number, z: number) {
  return bisect((y) => { const A = (b + z * y) * y, T = b + 2 * z * y; return (Q * Q * T) / (G * A ** 3) - 1; }, 1e-4, 50);
}
export const specificEnergy = (y: number, V: number) => y + (V * V) / (2 * G);
export function hydraulicJump(y1: number, V1: number) {
  const Fr1 = V1 / Math.sqrt(G * y1), y2 = (y1 / 2) * (-1 + Math.sqrt(1 + 8 * Fr1 * Fr1));
  return { Fr1, y2, loss: (y2 - y1) ** 3 / (4 * y1 * y2), length: 6 * (y2 - y1) };
}
export const rectWeir = (L: number, H: number, Cd = 0.62, nEnd = 0) => (2 / 3) * Cd * Math.sqrt(2 * G) * (L - 0.1 * nEnd * H) * H ** 1.5;
export const vNotch = (thetaDeg: number, H: number, Cd = 0.58) => (8 / 15) * Cd * Math.sqrt(2 * G) * Math.tan((thetaDeg * Math.PI) / 360) * H ** 2.5;
export const orifice = (a: number, H: number, Cd = 0.62) => Cd * a * Math.sqrt(2 * G * H);
export const pumpPowerKW = (Q: number, H: number, eff = 0.75, rho = 1000) => (rho * G * Q * H) / eff / 1000;
/** Vertical rectangular plane: width b, top at depth h1, bottom h2 */
export function hydrostaticPlane(b: number, h1: number, h2: number, rho = 1000) {
  const d = h2 - h1, A = b * d, hbar = h1 + d / 2, I = (b * d ** 3) / 12;
  return { F: (rho * G * A * hbar) / 1000, hcp: hbar + I / (A * hbar) };
}
/** Specific speed of pump Ns = N√Q / H^(3/4) */
export const specificSpeed = (N: number, Q: number, H: number) => (N * Math.sqrt(Q)) / H ** 0.75;
/** Water hammer pressure rise (rapid closure) Δp = ρ c V */
export const waterHammer = (V: number, c = 1200, rho = 1000) => (rho * c * V) / 1000; // kPa
