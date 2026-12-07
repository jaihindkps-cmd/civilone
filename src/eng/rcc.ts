/* IS 456:2000 Limit State Method — preliminary design helpers. Units: N, mm, MPa unless noted. */
import { interp } from './core';

export const xuMaxRatio = (fy: number) => (fy <= 250 ? 0.53 : fy <= 415 ? 0.48 : 0.46);
export const muLimK = (fy: number) => { const x = xuMaxRatio(fy); return 0.36 * x * (1 - 0.42 * x); };
export const barArea = (d: number) => (Math.PI * d * d) / 4;
export const STD_BARS = [6, 8, 10, 12, 16, 20, 25, 28, 32, 36, 40];

/** IS 456 Table 19 τc via SP-16 closed form. pt in %. */
export function tauC(fck: number, pt: number): number {
  const p = Math.min(Math.max(pt, 0.15), 3);
  const beta = Math.max(1, (0.8 * Math.min(fck, 40)) / (6.89 * p));
  return (0.85 * Math.sqrt(0.8 * Math.min(fck, 40)) * (Math.sqrt(1 + 5 * beta) - 1)) / (6 * beta);
}
/** IS 456 Table 20 */
export const tauCmax = (fck: number) => interp([[15, 2.5], [20, 2.8], [25, 3.1], [30, 3.5], [35, 3.7], [40, 4.0]], fck);
/** Design bond stress (deformed bars, tension) = 1.6 × plain-bar value (cl 26.2.1.1) */
export const tauBd = (fck: number) => 1.6 * interp([[20, 1.2], [25, 1.4], [30, 1.5], [35, 1.7], [40, 1.9]], fck);
export const devLength = (phi: number, fy: number, fck: number, compression = false) =>
  (phi * 0.87 * fy) / (4 * tauBd(fck) * (compression ? 1.25 : 1));
export const lapLength = (phi: number, fy: number, fck: number, compression = false) =>
  Math.max(devLength(phi, fy, fck, compression), (compression ? 24 : 30) * phi);

/** Ast for singly reinforced section given Mu (kN·m) */
export function astFor(Mu_kNm: number, b: number, d: number, fck: number, fy: number): number {
  const Mu = Mu_kNm * 1e6;
  const disc = 1 - (4.6 * Mu) / (fck * b * d * d);
  if (disc < 0) return NaN;
  return ((0.5 * fck) / fy) * (1 - Math.sqrt(disc)) * b * d;
}

/** fsc for doubly reinforced (SP-16 Table F) */
export function fsc(fy: number, dRatio: number): number {
  if (fy <= 250) return 0.87 * fy;
  const t: [number, number][] = fy <= 415 ? [[0.05, 355], [0.1, 353], [0.15, 342], [0.2, 329]] : [[0.05, 424], [0.1, 412], [0.15, 395], [0.2, 370]];
  return interp(t, dRatio);
}

export interface BeamDesign {
  Mu: number; MuLim: number; type: 'Singly' | 'Doubly'; Ast: number; Asc: number; AstMin: number; AstMax: number;
  xu: number; xuMax: number; notes: string[];
}
export function designBeam(Mu_kNm: number, b: number, D: number, cover: number, fck: number, fy: number, dTop = 50): BeamDesign {
  const d = D - cover;
  const MuLim = (muLimK(fy) * fck * b * d * d) / 1e6;
  const AstMin = (0.85 * b * d) / fy, AstMax = 0.04 * b * D;
  const xuMax = xuMaxRatio(fy) * d;
  const notes: string[] = [];
  if (Mu_kNm <= MuLim) {
    const Ast = Math.max(astFor(Mu_kNm, b, d, fck, fy), AstMin);
    const xu = (0.87 * fy * Ast) / (0.36 * fck * b);
    if (Ast === AstMin) notes.push('Minimum steel (0.85bd/fy) governs');
    if (Ast > AstMax) notes.push('Ast 4% से ज़्यादा: section बढ़ाएँ');
    return { Mu: Mu_kNm, MuLim, type: 'Singly', Ast, Asc: 0, AstMin, AstMax, xu, xuMax, notes };
  }
  const AstLim = (0.36 * fck * b * xuMax) / (0.87 * fy);
  const f_sc = fsc(fy, dTop / d);
  const Mu2 = (Mu_kNm - MuLim) * 1e6;
  const Asc = Mu2 / ((f_sc - 0.446 * fck) * (d - dTop));
  const Ast = AstLim + (Asc * (f_sc - 0.446 * fck)) / (0.87 * fy);
  notes.push(`Mu > Mu,lim: doubly reinforced (fsc ≈ ${f_sc.toFixed(0)} MPa)`);
  if (Ast + Asc > AstMax) notes.push('कुल steel 4% से ज़्यादा: depth बढ़ाना बेहतर');
  return { Mu: Mu_kNm, MuLim, type: 'Doubly', Ast, Asc, AstMin, AstMax, xu: xuMax, xuMax, notes };
}

export interface ShearDesign { tv: number; tc: number; tcmax: number; Vus: number; sv: number; svMax: number; ok: boolean; note: string }
/** Vu kN, Ast provided mm², legs × dia stirrups */
export function designShear(Vu_kN: number, b: number, d: number, Ast: number, fck: number, fy: number, legs = 2, dia = 8): ShearDesign {
  const Vu = Vu_kN * 1000, tv = Vu / (b * d), pt = (100 * Ast) / (b * d);
  const tc = tauC(fck, pt), tcmax = tauCmax(fck), Asv = legs * barArea(dia);
  const fyv = Math.min(fy, 415);
  const svMin = (0.87 * fyv * Asv) / (0.4 * b);
  const svMax = Math.min(0.75 * d, 300, svMin);
  if (tv > tcmax) return { tv, tc, tcmax, Vus: 0, sv: 0, svMax, ok: false, note: 'τv > τc,max: section बढ़ाएँ' };
  const Vus = Math.max(0, Vu - tc * b * d);
  const sv = Vus > 0 ? Math.min((0.87 * fyv * Asv * d) / Vus, svMax) : svMax;
  return { tv, tc, tcmax, Vus: Vus / 1000, sv: Math.floor(sv / 5) * 5, svMax, ok: true, note: Vus > 0 ? 'Design shear reinforcement' : 'Minimum shear reinforcement पर्याप्त' };
}

/** IS 456 Table 27: simply supported two-way slab, corners not held down */
const T27: [number, number, number][] = [[1.0, 0.062, 0.062], [1.1, 0.074, 0.061], [1.2, 0.084, 0.059], [1.3, 0.093, 0.055], [1.4, 0.099, 0.051], [1.5, 0.104, 0.046], [1.75, 0.113, 0.037], [2.0, 0.118, 0.029], [2.5, 0.122, 0.020], [3.0, 0.124, 0.014]];
export function twoWayCoeff(r: number) {
  return { ax: interp(T27.map(([a, b]) => [a, b]), r), ay: interp(T27.map(([a, , c]) => [a, c]), r) };
}

export interface SlabDesign { type: string; wu: number; Mx: number; My: number; Astx: number; Asty: number; spacingX: number; spacingY: number; AstMin: number; dReq: number; ok: boolean; notes: string[] }
/** lx, ly in m; D mm; LL, FF kN/m²; bar dia mm */
export function designSlab(lx: number, ly: number, D: number, LL: number, FF: number, fck: number, fy: number, bar = 10, cover = 20): SlabDesign {
  const d = D - cover - bar / 2, b = 1000;
  const wu = 1.5 * (25 * D / 1000 + LL + FF);
  const r = ly / lx, notes: string[] = [];
  let Mx: number, My: number, type: string;
  if (r > 2) { type = 'One-way'; Mx = wu * lx * lx / 8; My = 0; }
  else { type = 'Two-way (SS, Table 27)'; const c = twoWayCoeff(r); Mx = c.ax * wu * lx * lx; My = c.ay * wu * lx * lx; }
  const AstMin = (fy >= 415 ? 0.0012 : 0.0015) * b * D;
  const Astx = Math.max(astFor(Mx, b, d, fck, fy), AstMin);
  const Asty = type === 'One-way' ? AstMin : Math.max(astFor(My, b, d - bar, fck, fy), AstMin);
  const sp = (A: number, maxS: number) => Math.min(Math.floor(((1000 * barArea(bar)) / A) / 5) * 5, maxS);
  const dReq = Math.sqrt((Mx * 1e6) / (muLimK(fy) * fck * b));
  const ok = dReq <= d && Number.isFinite(Astx);
  if (!ok) notes.push('Depth कम है: D बढ़ाएँ');
  const ld = lx * 1000 / d, basic = 20 * 1.4; // SS, typical MF≈1.4 for lightly reinforced slabs
  if (ld > basic) notes.push(`L/d = ${ld.toFixed(1)} > ~${basic}: deflection check करें`);
  notes.push('Main steel ≤ min(3d, 300), distribution ≤ min(5d, 450) mm');
  return { type, wu, Mx, My, Astx, Asty, spacingX: sp(Astx, Math.min(3 * d, 300)), spacingY: sp(Asty, Math.min(type === 'One-way' ? 5 * d : 3 * d, type === 'One-way' ? 450 : 300)), AstMin, dReq, ok, notes };
}

export interface ColumnDesign { Pu: number; Ag: number; Asc: number; pt: number; ok: boolean; emin: number; tieDia: number; tiePitch: number; slender: boolean; notes: string[] }
/** Short axially loaded column (cl 39.3). Pu kN, b,D mm, Leff m */
export function designColumn(Pu_kN: number, b: number, D: number, Leff: number, fck: number, fy: number, mainBar = 16): ColumnDesign {
  const Ag = b * D, Pu = Pu_kN * 1000, notes: string[] = [];
  let Asc = (Pu - 0.4 * fck * Ag) / (0.67 * fy - 0.4 * fck);
  const AscMin = 0.008 * Ag, AscMax = 0.04 * Ag;
  if (Asc < AscMin) { Asc = AscMin; notes.push('Minimum 0.8% steel governs'); }
  const pt = (100 * Asc) / Ag;
  const ok = Asc <= AscMax;
  if (!ok) notes.push('Steel 4% (practical limit) से ज़्यादा: size बढ़ाएँ');
  const emin = Math.max((Leff * 1000) / 500 + Math.min(b, D) / 30, 20);
  if (emin > 0.05 * Math.min(b, D)) notes.push(`emin ${emin.toFixed(0)} mm > 0.05D: moment के साथ design करें (cl 39.3 लागू नहीं)`);
  const slender = (Leff * 1000) / Math.min(b, D) > 12;
  if (slender) notes.push('Leff/D > 12: slender column, additional moment जोड़ें (cl 39.7)');
  const tieDia = Math.max(6, Math.ceil(mainBar / 4 / 2) * 2);
  const tiePitch = Math.min(Math.min(b, D), 16 * mainBar, 300);
  return { Pu: Pu_kN, Ag, Asc, pt, ok, emin, tieDia, tiePitch, slender, notes };
}

export interface FootingDesign { B: number; D: number; d: number; pu: number; Mu: number; Ast: number; barSpacing: number; oneWay: [number, number]; punching: [number, number]; ok: boolean; notes: string[] }
/** Square isolated footing under square column. P service kN, SBC kN/m², col a mm */
export function designFooting(P: number, sbc: number, a: number, fck: number, fy: number, bar = 12, cover = 50): FootingDesign {
  const notes: string[] = [];
  const Areq = (1.1 * P) / sbc;                             // +10% self weight
  const B = Math.ceil(Math.sqrt(Areq) * 10) / 10;           // m, rounded up to 0.1
  const Bmm = B * 1000;
  const pu = (1.5 * P) / (B * B) / 1000;                     // N/mm²
  const cant = (Bmm - a) / 2;
  const Mu = (pu * Bmm * cant * cant) / 2;                   // N·mm
  let d = Math.max(Math.sqrt(Mu / (muLimK(fy) * fck * Bmm)), 150);
  d = Math.ceil(d / 10) * 10;
  let ow: [number, number] = [0, 0], pn: [number, number] = [0, 0], Ast = 0;
  for (let it = 0; it < 200; it++) {
    Ast = Math.max(astFor(Mu / 1e6, Bmm, d, fck, fy), 0.0012 * Bmm * (d + cover + bar / 2));
    const pt = (100 * Ast) / (Bmm * d);
    const Vu1 = pu * Bmm * Math.max(0, cant - d);
    ow = [Vu1 / (Bmm * d), tauC(fck, pt)];
    const bo = 4 * (a + d), Vp = pu * (Bmm * Bmm - (a + d) ** 2);
    pn = [Vp / (bo * d), 0.25 * Math.sqrt(fck)];
    if (ow[0] <= ow[1] && pn[0] <= pn[1]) break;
    d += 10;
  }
  const D = Math.ceil((d + cover + bar / 2) / 10) * 10;
  const spacing = Math.min(Math.floor(((Bmm * barArea(bar)) / Ast) / 5) * 5, 300);
  const ld = devLength(bar, fy, fck);
  if (ld > cant - cover) notes.push(`Ld ${ld.toFixed(0)} mm > available ${(cant - cover).toFixed(0)} mm: bend/hook दें`);
  notes.push('Bearing at column-footing interface (cl 34.4) और soil की net SBC अलग से जाँचें');
  return { B, D, d, pu: pu * 1000, Mu: Mu / 1e6, Ast, barSpacing: spacing, oneWay: ow, punching: pn, ok: true, notes };
}

/** Approx modification factor for tension steel (IS 456 Fig 4 fit). fs MPa, pt % */
export function mfTension(fs: number, pt: number): number {
  const v = 1 / (0.225 + 0.00322 * fs - 0.625 * Math.log10(1 / Math.max(pt, 0.1)));
  return Math.min(2, Math.max(0.5, v));
}
export function deflectionCheck(spanM: number, d: number, kind: 'cantilever' | 'ss' | 'continuous', fy: number, AstReq: number, AstProv: number, b: number) {
  const basic = kind === 'cantilever' ? 7 : kind === 'ss' ? 20 : 26;
  const fs = 0.58 * fy * (AstReq / Math.max(AstProv, 1));
  const pt = (100 * AstProv) / (b * d);
  const mf = mfTension(fs, pt);
  const allowed = basic * mf * (spanM > 10 && kind !== 'cantilever' ? 10 / spanM : 1);
  const actual = (spanM * 1000) / d;
  return { basic, mf, allowed, actual, ok: actual <= allowed };
}

/** Prestress loss quick estimate (post/pre-tensioned) */
export function prestressLoss(P0kN: number, Aps: number, Ep: number, Ec: number, fc: number, creepCoeff = 1.6, shrink = 0.0003, relaxPct = 3) {
  const fp = (P0kN * 1000) / Aps, m = Ep / Ec;
  const elastic = m * fc, creep = creepCoeff * m * fc, sh = shrink * Ep, rel = (relaxPct / 100) * fp;
  const total = elastic + creep + sh + rel;
  return { fp, elastic, creep, shrinkage: sh, relaxation: rel, total, pct: (100 * total) / fp };
}
