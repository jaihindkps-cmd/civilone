import { solve } from './core';

/* ================= Continuous beam: direct stiffness method =================
 * Units: m, kN, kN·m. EI in kN·m². Downward loads positive in input.
 * Supports at nodes: fixed | pin | free. Sign: v up, θ CCW.                    */
export type Support = 'fixed' | 'pin' | 'free';
export interface PointLoad { P: number; a: number }          // a from span's left end
export interface Span { L: number; EI: number; w: number; points: PointLoad[] }
export interface BeamInput { supports: Support[]; spans: Span[] }   // supports.length = spans.length + 1
export interface BeamPoint { x: number; V: number; M: number; y: number }   // y in mm (down negative)
export interface BeamResult {
  ok: boolean; error?: string;
  reactions: { node: number; x: number; R: number; M: number }[];
  pts: BeamPoint[];
  maxM: BeamPoint; minM: BeamPoint; maxV: number; maxDefl: BeamPoint;
}

function fixedEndLoads(sp: Span): number[] {
  const { L, w } = sp;
  const F = [-w * L / 2, -w * L * L / 12, -w * L / 2, w * L * L / 12];
  for (const { P, a } of sp.points) {
    const b = L - a;
    F[0] += -P * b * b * (3 * a + b) / L ** 3;
    F[1] += -P * a * b * b / L ** 2;
    F[2] += -P * a * a * (a + 3 * b) / L ** 3;
    F[3] += P * a * a * b / L ** 2;
  }
  return F;
}
function kElem(L: number, EI: number): number[][] {
  const c = EI / L ** 3;
  return [
    [12 * c, 6 * L * c, -12 * c, 6 * L * c],
    [6 * L * c, 4 * L * L * c, -6 * L * c, 2 * L * L * c],
    [-12 * c, -6 * L * c, 12 * c, -6 * L * c],
    [6 * L * c, 2 * L * L * c, -6 * L * c, 4 * L * L * c],
  ];
}
/** fixed-fixed particular deflection (up +) */
function particular(sp: Span, x: number): number {
  const { L, w, EI } = sp;
  let v = -w * x * x * (L - x) ** 2 / (24 * EI);
  for (const { P, a } of sp.points) {
    const b = L - a;
    if (x <= a) v += -P * b * b * x * x * (3 * a * L - (3 * a + b) * x) / (6 * L ** 3 * EI);
    else { const xr = L - x; v += -P * a * a * xr * xr * (3 * b * L - (3 * b + a) * xr) / (6 * L ** 3 * EI); }
  }
  return v;
}

export function analyzeBeam(inp: BeamInput, perSpan = 40): BeamResult {
  const empty: BeamResult = { ok: false, reactions: [], pts: [], maxM: { x: 0, V: 0, M: 0, y: 0 }, minM: { x: 0, V: 0, M: 0, y: 0 }, maxV: 0, maxDefl: { x: 0, V: 0, M: 0, y: 0 } };
  const { spans, supports } = inp;
  if (!spans.length || supports.length !== spans.length + 1) return { ...empty, error: 'Spans/supports mismatch' };
  if (spans.some((s) => s.L <= 0 || s.EI <= 0)) return { ...empty, error: 'Span length और EI > 0 होने चाहिए' };
  if (spans.some((s) => s.points.some((p) => p.a < 0 || p.a > s.L))) return { ...empty, error: 'Point load span के बाहर है' };
  const nd = 2 * supports.length;
  const K = Array.from({ length: nd }, () => new Array(nd).fill(0));
  const F = new Array(nd).fill(0);
  spans.forEach((sp, e) => {
    const k = kElem(sp.L, sp.EI), fe = fixedEndLoads(sp), dof = [2 * e, 2 * e + 1, 2 * e + 2, 2 * e + 3];
    for (let i = 0; i < 4; i++) { F[dof[i]] += fe[i]; for (let j = 0; j < 4; j++) K[dof[i]][dof[j]] += k[i][j]; }
  });
  const fixed = new Set<number>();
  supports.forEach((s, n) => { if (s === 'fixed') { fixed.add(2 * n); fixed.add(2 * n + 1); } if (s === 'pin') fixed.add(2 * n); });
  const free = [...Array(nd).keys()].filter((i) => !fixed.has(i));
  const d = new Array(nd).fill(0);
  if (free.length) {
    const sol = solve(free.map((i) => free.map((j) => K[i][j])), free.map((i) => F[i]));
    if (!sol) return { ...empty, error: 'Structure unstable (mechanism) है: supports बढ़ाएँ' };
    free.forEach((i, k) => (d[i] = sol[k]));
  }
  // reactions R = K d - F at constrained dofs
  const xs: number[] = [0];
  spans.forEach((s) => xs.push(xs[xs.length - 1] + s.L));
  const reactions = supports.map((s, n) => {
    const r = (i: number) => K[i].reduce((a, kij, j) => a + kij * d[j], 0) - F[i];
    return { node: n, x: xs[n], R: s !== 'free' ? r(2 * n) : 0, M: s === 'fixed' ? r(2 * n + 1) : 0 };
  }).filter((r) => supports[r.node] !== 'free');

  const pts: BeamPoint[] = [];
  spans.forEach((sp, e) => {
    const k = kElem(sp.L, sp.EI), fe = fixedEndLoads(sp);
    const de = [d[2 * e], d[2 * e + 1], d[2 * e + 2], d[2 * e + 3]];
    const end = k.map((row, i) => row.reduce((a, v, j) => a + v * de[j], 0) - fe[i]);
    const V1 = end[0], M1 = end[1];
    const L = sp.L;
    const xsLocal = new Set<number>();
    for (let i = 0; i <= perSpan; i++) xsLocal.add((L * i) / perSpan);
    sp.points.forEach((p) => { xsLocal.add(Math.max(0, p.a - 1e-9)); xsLocal.add(Math.min(L, p.a + 1e-9)); });
    [...xsLocal].sort((a, b) => a - b).forEach((x) => {
      let V = V1 - sp.w * x, M = V1 * x - M1 - (sp.w * x * x) / 2;
      sp.points.forEach(({ P, a }) => { if (x > a) { V -= P; M -= P * (x - a); } });
      const xi = x / L;
      const N = [1 - 3 * xi ** 2 + 2 * xi ** 3, L * (xi - 2 * xi ** 2 + xi ** 3), 3 * xi ** 2 - 2 * xi ** 3, L * (-(xi ** 2) + xi ** 3)];
      const y = (N[0] * de[0] + N[1] * de[1] + N[2] * de[2] + N[3] * de[3] + particular(sp, x)) * 1000;
      pts.push({ x: xs[e] + x, V, M, y });
    });
  });
  const by = (fn: (a: BeamPoint, b: BeamPoint) => boolean) => pts.reduce((a, b) => (fn(b, a) ? b : a), pts[0]);
  return {
    ok: true, reactions, pts,
    maxM: by((a, b) => a.M > b.M), minM: by((a, b) => a.M < b.M),
    maxV: Math.max(...pts.map((p) => Math.abs(p.V))),
    maxDefl: by((a, b) => Math.abs(a.y) > Math.abs(b.y)),
  };
}

/* ================= Plane truss: direct stiffness ================= */
export type TSupport = 'pin' | 'rollerX' | 'rollerY' | 'none';   // rollerX: free in x (vertical reaction only)
export interface TNode { x: number; y: number; sup: TSupport; Fx: number; Fy: number }
export interface TMember { i: number; j: number }
export interface TrussResult { ok: boolean; error?: string; forces: number[]; reactions: { node: number; Rx: number; Ry: number }[]; disp: number[] }

export function analyzeTruss(nodes: TNode[], members: TMember[], EA = 2e5 * 1000 /* kN */): TrussResult {
  const n = nodes.length, nd = 2 * n;
  const bad = { ok: false, forces: [], reactions: [], disp: [] };
  if (members.some((m) => m.i === m.j || m.i < 0 || m.j < 0 || m.i >= n || m.j >= n)) return { ...bad, error: 'Member में गलत node नंबर' };
  const K = Array.from({ length: nd }, () => new Array(nd).fill(0));
  const geo = members.map(({ i, j }) => {
    const dx = nodes[j].x - nodes[i].x, dy = nodes[j].y - nodes[i].y, L = Math.hypot(dx, dy);
    return { L, c: dx / L, s: dy / L };
  });
  if (geo.some((g) => !(g.L > 0))) return { ...bad, error: 'Zero length member' };
  members.forEach(({ i, j }, e) => {
    const { L, c, s } = geo[e], k = EA / L;
    const t = [c * c, c * s, s * s];
    const local = [[t[0], t[1], -t[0], -t[1]], [t[1], t[2], -t[1], -t[2]], [-t[0], -t[1], t[0], t[1]], [-t[1], -t[2], t[1], t[2]]];
    const dof = [2 * i, 2 * i + 1, 2 * j, 2 * j + 1];
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) K[dof[a]][dof[b]] += k * local[a][b];
  });
  const F = nodes.flatMap((nd_) => [nd_.Fx, nd_.Fy]);
  const fixed = new Set<number>();
  nodes.forEach((nd_, k) => {
    if (nd_.sup === 'pin') { fixed.add(2 * k); fixed.add(2 * k + 1); }
    if (nd_.sup === 'rollerX') fixed.add(2 * k + 1);
    if (nd_.sup === 'rollerY') fixed.add(2 * k);
  });
  const free = [...Array(nd).keys()].filter((i) => !fixed.has(i));
  const sol = solve(free.map((i) => free.map((j) => K[i][j])), free.map((i) => F[i]));
  if (!sol) return { ...bad, error: 'Truss unstable है (members/supports कम हैं या mechanism बन रहा है)' };
  const d = new Array(nd).fill(0);
  free.forEach((i, k) => (d[i] = sol[k]));
  const forces = members.map(({ i, j }, e) => {
    const { L, c, s } = geo[e];
    return (EA / L) * (c * (d[2 * j] - d[2 * i]) + s * (d[2 * j + 1] - d[2 * i + 1]));
  });
  const R = (i: number) => K[i].reduce((a, v, j) => a + v * d[j], 0) - F[i];
  const reactions = nodes.map((nd_, k) => ({ node: k, Rx: fixed.has(2 * k) ? R(2 * k) : 0, Ry: fixed.has(2 * k + 1) ? R(2 * k + 1) : 0 }))
    .filter((r) => nodes[r.node].sup !== 'none');
  return { ok: true, forces, reactions, disp: d };
}

/** Pratt truss preset: n panels of width p, height h, unit load P at bottom interior joints */
export function prattPreset(nPanels = 4, p = 3, h = 3, P = 10): { nodes: TNode[]; members: TMember[] } {
  const nodes: TNode[] = [];
  for (let k = 0; k <= nPanels; k++) nodes.push({ x: k * p, y: 0, sup: k === 0 ? 'pin' : k === nPanels ? 'rollerX' : 'none', Fx: 0, Fy: k === 0 || k === nPanels ? 0 : -P });
  for (let k = 1; k < nPanels; k++) nodes.push({ x: k * p, y: h, sup: 'none', Fx: 0, Fy: 0 });
  const top = (k: number) => nPanels + k; // top node above bottom k (1..n-1)
  const members: TMember[] = [];
  for (let k = 0; k < nPanels; k++) members.push({ i: k, j: k + 1 });            // bottom chord
  for (let k = 1; k < nPanels - 1; k++) members.push({ i: top(k), j: top(k + 1) }); // top chord
  members.push({ i: 0, j: top(1) }, { i: nPanels, j: top(nPanels - 1) });         // end posts
  for (let k = 1; k < nPanels; k++) members.push({ i: k, j: top(k) });              // verticals
  const mid = nPanels / 2;
  for (let k = 1; k < nPanels - 1; k++) {                                            // diagonals toward centre
    if (k < mid) members.push({ i: top(k), j: k + 1 }); else members.push({ i: top(k + 1), j: k });
  }
  return { nodes, members };
}

/* ================= Section properties ================= */
export interface Section { A: number; yb: number; I: number; Zt: number; Zb: number; r: number; Zp?: number }
export function rectSec(b: number, d: number): Section {
  const I = b * d ** 3 / 12;
  return { A: b * d, yb: d / 2, I, Zt: I / (d / 2), Zb: I / (d / 2), r: Math.sqrt(I / (b * d)), Zp: b * d * d / 4 };
}
export function circSec(D: number, Di = 0): Section {
  const A = Math.PI * (D * D - Di * Di) / 4, I = Math.PI * (D ** 4 - Di ** 4) / 64;
  return { A, yb: D / 2, I, Zt: I / (D / 2), Zb: I / (D / 2), r: Math.sqrt(I / A), Zp: (D ** 3 - Di ** 3) / 6 };
}
/** Composite of rectangles stacked: each {b,h} from bottom up. Covers I, T, inverted T, channel-like (symmetric). */
export function stackSec(parts: { b: number; h: number }[]): Section {
  let y = 0, A = 0, Ay = 0;
  const cs = parts.map((p) => { const c = { ...p, yc: y + p.h / 2 }; y += p.h; A += p.b * p.h; Ay += p.b * p.h * c.yc; return c; });
  const yb = Ay / A, H = y;
  const I = cs.reduce((s, p) => s + p.b * p.h ** 3 / 12 + p.b * p.h * (p.yc - yb) ** 2, 0);
  // plastic neutral axis (equal area)
  let acc = 0, pna = 0;
  for (const p of cs) { const a = p.b * p.h; if (acc + a >= A / 2) { pna = p.yc - p.h / 2 + (A / 2 - acc) / p.b; break; } acc += a; }
  const Zp = cs.reduce((s, p) => {
    const lo = p.yc - p.h / 2, hi = p.yc + p.h / 2;
    const below = Math.max(0, Math.min(hi, pna) - lo), above = Math.max(0, hi - Math.max(lo, pna));
    return s + p.b * below * (pna - (lo + Math.min(hi, pna)) / 2) + p.b * above * ((Math.max(lo, pna) + hi) / 2 - pna);
  }, 0);
  return { A, yb, I, Zt: I / (H - yb), Zb: I / yb, r: Math.sqrt(I / A), Zp };
}
export const iSec = (bf: number, tf: number, hw: number, tw: number) => stackSec([{ b: bf, h: tf }, { b: tw, h: hw }, { b: bf, h: tf }]);
export const tSec = (bf: number, tf: number, hw: number, tw: number) => stackSec([{ b: tw, h: hw }, { b: bf, h: tf }]);

/** Euler buckling load (kN) for E (MPa), I (mm4), effective length (m) */
export const euler = (E: number, I: number, Le: number) => (Math.PI ** 2 * E * I) / (Le * 1000) ** 2 / 1000;

/* ===== Standard single-span formulas (quick reference) ===== */
export const STD_BEAMS: { k: string; label: string; M: (w: number, P: number, L: number) => number; V: (w: number, P: number, L: number) => number; d: (w: number, P: number, L: number, EI: number) => number }[] = [
  { k: 'ss_udl', label: 'SS + UDL', M: (w, _P, L) => w * L * L / 8, V: (w, _P, L) => w * L / 2, d: (w, _P, L, EI) => 5 * w * L ** 4 / (384 * EI) },
  { k: 'ss_pc', label: 'SS + केंद्र पर P', M: (_w, P, L) => P * L / 4, V: (_w, P) => P / 2, d: (_w, P, L, EI) => P * L ** 3 / (48 * EI) },
  { k: 'cant_udl', label: 'Cantilever + UDL', M: (w, _P, L) => w * L * L / 2, V: (w, _P, L) => w * L, d: (w, _P, L, EI) => w * L ** 4 / (8 * EI) },
  { k: 'cant_p', label: 'Cantilever + सिरे पर P', M: (_w, P, L) => P * L, V: (_w, P) => P, d: (_w, P, L, EI) => P * L ** 3 / (3 * EI) },
  { k: 'ff_udl', label: 'Fixed-Fixed + UDL', M: (w, _P, L) => w * L * L / 12, V: (w, _P, L) => w * L / 2, d: (w, _P, L, EI) => w * L ** 4 / (384 * EI) },
  { k: 'ff_pc', label: 'Fixed-Fixed + केंद्र P', M: (_w, P, L) => P * L / 8, V: (_w, P) => P / 2, d: (_w, P, L, EI) => P * L ** 3 / (192 * EI) },
  { k: 'prop_udl', label: 'Propped cantilever + UDL', M: (w, _P, L) => w * L * L / 8, V: (w, _P, L) => 5 * w * L / 8, d: (w, _P, L, EI) => w * L ** 4 / (185 * EI) },
];
