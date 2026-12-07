/* IS 800:2007 LSM helpers. Units: N, mm, MPa. */
export const GM0 = 1.1, GM1 = 1.25, GMB = 1.25;
export const ALPHA: Record<string, number> = { a: 0.21, b: 0.34, c: 0.49, d: 0.76 };

export function tension(Ag: number, An: number, fy: number, fu: number) {
  const Tdg = (Ag * fy) / GM0, Tdn = (0.9 * An * fu) / GM1;
  return { Tdg: Tdg / 1000, Tdn: Tdn / 1000, Td: Math.min(Tdg, Tdn) / 1000, mode: Tdg <= Tdn ? 'Gross yielding' : 'Net rupture' };
}
/** Compression: KL mm, r mm, curve a-d */
export function compression(A: number, KL: number, r: number, fy: number, curve: keyof typeof ALPHA = 'c', E = 2e5) {
  const lam = KL / r, fcc = (Math.PI ** 2 * E) / (lam * lam), ln = Math.sqrt(fy / fcc);
  const phi = 0.5 * (1 + ALPHA[curve] * (ln - 0.2) + ln * ln);
  const fcd = Math.min((fy / GM0) / (phi + Math.sqrt(phi * phi - ln * ln)), fy / GM0);
  return { lambda: lam, lambdaN: ln, phi, fcd, Pd: (fcd * A) / 1000, ok: lam <= 180 };
}
/** Bearing bolt (cl 10.3). d bolt dia, t thinnest plate, e,p edge/pitch, nn threads in shear planes, ns shank planes */
export function boltValue(d: number, fub: number, fu: number, t: number, e: number, p: number, nn = 1, ns = 0) {
  const d0 = d + (d <= 14 ? 1 : d <= 24 ? 2 : 3);
  const Asb = (Math.PI * d * d) / 4, Anb = 0.78 * Asb;
  const Vdsb = (fub / Math.sqrt(3)) * (nn * Anb + ns * Asb) / GMB;
  const kb = Math.min(e / (3 * d0), p / (3 * d0) - 0.25, fub / fu, 1);
  const Vdpb = (2.5 * kb * d * t * fu) / GMB;
  return { d0, Vdsb: Vdsb / 1000, Vdpb: Vdpb / 1000, kb, value: Math.min(Vdsb, Vdpb) / 1000 };
}
/** Fillet weld: size s, effective length lw, shop/field */
export function filletWeld(s: number, lw: number, fu: number, field = false) {
  const tt = 0.7 * s, gmw = field ? 1.5 : 1.25;
  const fwd = fu / (Math.sqrt(3) * gmw);
  return { tt, fwd, capacity: (fwd * tt * lw) / 1000 };
}
/** Laterally supported beam, plastic/compact section (cl 8.2.1.2) */
export function beamMoment(Zp: number, Ze: number, fy: number, plastic = true) {
  const beta = plastic ? 1 : Ze / Zp;
  const Md = Math.min((beta * Zp * fy) / GM0, (1.2 * Ze * fy) / GM0);
  return { Md: Md / 1e6 };
}
export const shearCapacity = (h: number, tw: number, fy: number) => (h * tw * fy) / (Math.sqrt(3) * GM0) / 1000;

/** A few ISMB sections (SP 6(1) values, approx): depth, bf, tf, tw, A mm², Ixx mm4, Zxx mm³, Zp mm³, rmin mm, kg/m */
export const ISMB: Record<string, { D: number; bf: number; tf: number; tw: number; A: number; Ix: number; Zx: number; Zp: number; ry: number; w: number }> = {
  'ISMB 150': { D: 150, bf: 80, tf: 7.6, tw: 4.8, A: 1900, Ix: 7.26e6, Zx: 96.9e3, Zp: 110.5e3, ry: 16.5, w: 14.9 },
  'ISMB 200': { D: 200, bf: 100, tf: 10.8, tw: 5.7, A: 3233, Ix: 22.35e6, Zx: 223.5e3, Zp: 253.9e3, ry: 21.5, w: 25.4 },
  'ISMB 250': { D: 250, bf: 125, tf: 12.5, tw: 6.9, A: 4755, Ix: 51.32e6, Zx: 410.5e3, Zp: 465.7e3, ry: 26.5, w: 37.3 },
  'ISMB 300': { D: 300, bf: 140, tf: 12.4, tw: 7.5, A: 5626, Ix: 86.04e6, Zx: 573.6e3, Zp: 651.7e3, ry: 28.4, w: 44.2 },
  'ISMB 350': { D: 350, bf: 140, tf: 14.2, tw: 8.1, A: 6671, Ix: 136.3e6, Zx: 778.9e3, Zp: 889.6e3, ry: 28.4, w: 52.4 },
  'ISMB 400': { D: 400, bf: 140, tf: 16.0, tw: 8.9, A: 7846, Ix: 204.6e6, Zx: 1022.9e3, Zp: 1176.2e3, ry: 28.2, w: 61.6 },
  'ISMB 450': { D: 450, bf: 150, tf: 17.4, tw: 9.4, A: 9227, Ix: 303.9e6, Zx: 1350.7e3, Zp: 1533.4e3, ry: 30.1, w: 72.4 },
  'ISMB 500': { D: 500, bf: 180, tf: 17.2, tw: 10.2, A: 11074, Ix: 452.2e6, Zx: 1808.7e3, Zp: 2074.7e3, ry: 35.2, w: 86.9 },
  'ISMB 600': { D: 600, bf: 210, tf: 20.8, tw: 12.0, A: 15621, Ix: 918.1e6, Zx: 3060.4e3, Zp: 3510.6e3, ry: 41.2, w: 122.6 },
};
