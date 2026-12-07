import { rad, deg } from './core';

export type Reading = { kind: 'BS' | 'IS' | 'FS'; v: number };
/** Rise & fall method. Sequence: BS first; FS followed by BS at change points (enter consecutive FS then BS). */
export function riseFall(readings: Reading[], rl0: number) {
  const rows: { i: number; kind: string; v: number; rise: number; fall: number; rl: number }[] = [];
  let prev: number | null = null, rl = rl0, sBS = 0, sFS = 0, sR = 0, sF = 0;
  readings.forEach((r, i) => {
    if (r.kind === 'BS') sBS += r.v; if (r.kind === 'FS') sFS += r.v;
    let rise = 0, fall = 0;
    if (prev !== null && r.kind !== 'BS') {
      const d = prev - r.v;
      if (d >= 0) rise = d; else fall = -d;
      rl += d; sR += rise; sF += fall;
    }
    if (r.kind === 'BS' && prev !== null) {
      rows.push({ i, kind: 'BS (CP)', v: r.v, rise: 0, fall: 0, rl });
    } else rows.push({ i, kind: r.kind, v: r.v, rise, fall, rl });
    prev = r.v;
  });
  return { rows, sBS, sFS, sR, sF, check: [sBS - sFS, sR - sF, rl - rl0] };
}
export function simpleCurve(R: number, deltaDeg: number, piChainage: number, peg = 20) {
  const d = rad(deltaDeg);
  const T = R * Math.tan(d / 2), L = R * d, LC = 2 * R * Math.sin(d / 2), E = R * (1 / Math.cos(d / 2) - 1), M = R * (1 - Math.cos(d / 2));
  const pc = piChainage - T, pt = pc + L;
  const first = Math.ceil(pc / peg) * peg - pc;
  const chords: number[] = [];
  if (first > 1e-6) chords.push(first);
  let acc = first;
  while (acc + peg < L - 1e-6) { chords.push(peg); acc += peg; }
  chords.push(L - acc);
  let total = 0;
  const pegs = chords.map((c) => { const dm = (1718.9 * c) / R; total += dm; return { c, defMin: dm, totalDeg: total / 60 }; });
  return { T, L, LC, E, M, pc, pt, pegs };
}
export function tacheometry(s: number, thetaDeg: number, k = 100, C = 0) {
  const t = rad(thetaDeg);
  return { D: k * s * Math.cos(t) ** 2 + C * Math.cos(t), V: (k * s * Math.sin(2 * t)) / 2 + C * Math.sin(t) };
}
export function areaOffsets(offsets: number[], h: number) {
  const n = offsets.length;
  let trap = (offsets[0] + offsets[n - 1]) / 2;
  for (let i = 1; i < n - 1; i++) trap += offsets[i];
  trap *= h;
  let simp = NaN;
  if (n >= 3 && n % 2 === 1) {
    let s = offsets[0] + offsets[n - 1];
    for (let i = 1; i < n - 1; i++) s += (i % 2 ? 4 : 2) * offsets[i];
    simp = (h / 3) * s;
  }
  return { trap, simp };
}
export const curvRefr = (dKm: number) => ({ curvature: 0.0785 * dKm * dKm, refraction: 0.0112 * dKm * dKm, combined: 0.0673 * dKm * dKm });
export function wcbToQb(wcb: number) {
  const b = ((wcb % 360) + 360) % 360;
  if (b <= 90) return `N ${b.toFixed(2)}° E`;
  if (b <= 180) return `S ${(180 - b).toFixed(2)}° E`;
  if (b <= 270) return `S ${(b - 180).toFixed(2)}° W`;
  return `N ${(360 - b).toFixed(2)}° W`;
}
/** Closed traverse: legs [length, WCB°] → closing error & Bowditch-corrected coordinates */
export function traverse(legs: [number, number][], x0 = 0, y0 = 0) {
  const lat = legs.map(([l, b]) => l * Math.cos(rad(b))), dep = legs.map(([l, b]) => l * Math.sin(rad(b)));
  const sL = lat.reduce((a, b) => a + b, 0), sD = dep.reduce((a, b) => a + b, 0), per = legs.reduce((a, [l]) => a + l, 0);
  const err = Math.hypot(sL, sD);
  const pts: { x: number; y: number }[] = [{ x: x0, y: y0 }];
  legs.forEach(([l], i) => {
    const cl = lat[i] - (sL * l) / per, cd = dep[i] - (sD * l) / per;
    const p = pts[pts.length - 1];
    pts.push({ x: p.x + cd, y: p.y + cl });
  });
  return { sumLat: sL, sumDep: sD, err, precision: err > 0 ? per / err : Infinity, dirDeg: (deg(Math.atan2(sD, sL)) + 360) % 360, pts };
}
/** Trigonometric levelling (base accessible) */
export const trigHeight = (D: number, alphaDeg: number, hi: number) => D * Math.tan(rad(alphaDeg)) + hi;
