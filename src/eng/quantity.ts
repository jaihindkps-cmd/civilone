/* Quantity estimation & BBS. */
export const CEMENT_DENSITY = 1440, BAG = 50, M3_TO_CFT = 35.3147;
export const NOMINAL_MIX: Record<string, [number, number, number]> = {
  M5: [1, 5, 10], M7_5: [1, 4, 8], M10: [1, 3, 6], M15: [1, 2, 4], M20: [1, 1.5, 3], M25: [1, 1, 2],
};
export const steelKgPerM = (d: number) => (d * d) / 162;

export function concreteMaterials(vol: number, ratio: [number, number, number], dryFactor = 1.54, wc = 0.5, wastePct = 2) {
  const dry = vol * dryFactor * (1 + wastePct / 100), sum = ratio[0] + ratio[1] + ratio[2];
  const cementM3 = (dry * ratio[0]) / sum, sand = (dry * ratio[1]) / sum, agg = (dry * ratio[2]) / sum;
  const cementKg = cementM3 * CEMENT_DENSITY;
  return { cementKg, bags: cementKg / BAG, sand, agg, sandCft: sand * M3_TO_CFT, aggCft: agg * M3_TO_CFT, water: cementKg * wc };
}

/* ---------- IS 10262:2019 mix design (simplified, no admixture by default) ---------- */
export const EXPOSURE: Record<string, { wc: number; cement: number; grade: number }> = {
  Mild: { wc: 0.55, cement: 300, grade: 20 }, Moderate: { wc: 0.5, cement: 300, grade: 25 },
  Severe: { wc: 0.45, cement: 320, grade: 30 }, 'Very severe': { wc: 0.45, cement: 340, grade: 35 }, Extreme: { wc: 0.4, cement: 360, grade: 40 },
};
export function mixDesign(o: { fck: number; exposure: string; wc: number; maxAgg: 10 | 20 | 40; slump: number; zone: 1 | 2 | 3 | 4; admixPct?: number; waterReductionPct?: number; sgC?: number; sgFA?: number; sgCA?: number }) {
  const { fck, exposure, maxAgg, slump, zone } = o;
  const sgC = o.sgC ?? 3.15, sgFA = o.sgFA ?? 2.65, sgCA = o.sgCA ?? 2.74;
  const s = fck <= 15 ? 3.5 : fck <= 25 ? 4 : 5;
  const X = fck <= 15 ? 5 : fck <= 25 ? 5.5 : fck <= 60 ? 6.5 : 8;
  const target = Math.max(fck + 1.65 * s, fck + X);
  const exp = EXPOSURE[exposure] ?? EXPOSURE.Moderate;
  const wc = Math.min(o.wc, exp.wc);
  const baseWater = maxAgg === 10 ? 208 : maxAgg === 20 ? 186 : 165;
  let water = baseWater * (1 + (0.03 * (slump - 50)) / 25);
  if (o.waterReductionPct) water *= 1 - o.waterReductionPct / 100;
  let cement = water / wc;
  const notes: string[] = [];
  if (cement < exp.cement) { cement = exp.cement; notes.push(`Minimum cement ${exp.cement} kg/m³ (IS 456 Table 5) लागू`); }
  if (cement > 450) notes.push('Cement 450 kg/m³ से ज़्यादा: supplementary material/admixture सोचें');
  const caTable: Record<number, number[]> = { 10: [0.44, 0.46, 0.48, 0.50], 20: [0.60, 0.62, 0.64, 0.66], 40: [0.69, 0.71, 0.72, 0.73] };
  let caFrac = caTable[maxAgg][zone - 1] + ((0.5 - wc) / 0.05) * 0.01;
  const air = maxAgg === 10 ? 0.015 : maxAgg === 20 ? 0.01 : 0.008;
  const admix = ((o.admixPct ?? 0) / 100) * cement;
  const volC = cement / (sgC * 1000), volW = water / 1000, volAd = admix / (1.145 * 1000);
  const volAgg = 1 - air - volC - volW - volAd;
  const CA = volAgg * caFrac * sgCA * 1000, FA = volAgg * (1 - caFrac) * sgFA * 1000;
  return { target, wc, water, cement, FA, CA, admix, air, ratio: `1 : ${(FA / cement).toFixed(2)} : ${(CA / cement).toFixed(2)}`, notes };
}

export function brickwork(vol: number, brick: [number, number, number] = [190, 90, 90], joint = 10, mortarRatio = 6, wastePct = 5) {
  const [l, b, h] = brick.map((v) => v / 1000), j = joint / 1000;
  const n = 1 / ((l + j) * (b + j) * (h + j));
  const bricks = vol * n * (1 + wastePct / 100);
  const wet = vol * (1 - n * l * b * h);
  const dry = wet * 1.33;
  const cementKg = (dry / (1 + mortarRatio)) * CEMENT_DENSITY;
  return { perM3: n, bricks, mortarWet: wet, cementBags: cementKg / BAG, sand: (dry * mortarRatio) / (1 + mortarRatio) };
}
export function plaster(area: number, thkMm: number, ratio = 4) {
  const wet = area * (thkMm / 1000), dry = wet * 1.27 * 1.2; // +27% voids, +20% frog/joints & wastage
  const cementKg = (dry / (1 + ratio)) * CEMENT_DENSITY;
  return { wet, dry, cementBags: cementKg / BAG, sand: (dry * ratio) / (1 + ratio) };
}
export function tiles(area: number, tileMm: [number, number], wastePct = 7) {
  const a = (tileMm[0] / 1000) * (tileMm[1] / 1000);
  return Math.ceil((area / a) * (1 + wastePct / 100));
}
export const paintLitres = (area: number, coats = 2, coverage = 10) => (area * coats) / coverage;

/* ---------------------------- BBS ---------------------------- */
export type Shape = 'straight' | 'lbar' | 'ubar' | 'stirrup' | 'crank' | 'circular' | 'link';
export const SHAPES: Record<Shape, { label: string; dims: string[]; hint: string }> = {
  straight: { label: 'Straight (+ hooks)', dims: ['L (mm)', 'Hooks (0/1/2)'], hint: 'Hook = 9d each (180°)' },
  lbar: { label: 'L-bar (1 × 90°)', dims: ['A (mm)', 'B (mm)'], hint: 'A + B − 2d' },
  ubar: { label: 'U-bar (2 × 90°)', dims: ['A leg (mm)', 'B (mm)', 'C leg (mm)'], hint: 'A + B + C − 4d' },
  stirrup: { label: 'Rect. stirrup (135° hooks)', dims: ['Member b (mm)', 'Member D (mm)', 'Clear cover (mm)'], hint: '2(a+b) + 2×10d − 3×2d − 2×3d' },
  crank: { label: 'Crank / bent-up (45°)', dims: ['Clear span L (mm)', 'Crank height d′ (mm)', 'No. of cranks'], hint: 'L + 0.42d′ × n − 2 bends×1d' },
  circular: { label: 'Circular ring / helix turn', dims: ['Core dia (mm)', 'Lap (×d)'], hint: 'π×D + lap' },
  link: { label: 'Single link / tie', dims: ['Length between hooks (mm)'], hint: 'L + 2×10d − 2×3d' },
};
/** Cutting length (mm) of one bar */
export function cuttingLength(shape: Shape, d: number, v: number[]): number {
  const [a = 0, b = 0, c = 0] = v;
  switch (shape) {
    case 'straight': return a + Math.min(2, Math.max(0, Math.round(b))) * 9 * d;
    case 'lbar': return a + b - 2 * d;
    case 'ubar': return a + b + c - 4 * d;
    case 'stirrup': {
      const A = a - 2 * c - d, B = b - 2 * c - d;
      return 2 * (A + B) + 2 * 10 * d - 3 * 2 * d - 2 * 3 * d;
    }
    case 'crank': return a + 0.42 * b * Math.max(1, c) - 2 * Math.max(1, c) * d;
    case 'circular': return Math.PI * a + (b || 0) * d;
    case 'link': return a + 2 * 10 * d - 2 * 3 * d;
  }
}
export const barsBySpacing = (lengthMm: number, spacingMm: number) => (spacingMm > 0 ? Math.floor(lengthMm / spacingMm) + 1 : 0);

export interface BbsRow { id: string; member: string; mark: string; shape: Shape; dia: number; dims: number[]; nMembers: number; nBars: number }
export function bbsCompute(rows: BbsRow[]) {
  const out = rows.map((r) => {
    const cl = cuttingLength(r.shape, r.dia, r.dims);
    const totalM = (cl / 1000) * r.nBars * r.nMembers;
    return { ...r, cl, totalM, kg: totalM * steelKgPerM(r.dia) };
  });
  const byDia: Record<number, { m: number; kg: number }> = {};
  out.forEach((r) => { byDia[r.dia] = byDia[r.dia] ?? { m: 0, kg: 0 }; byDia[r.dia].m += r.totalM; byDia[r.dia].kg += r.kg; });
  const totalKg = out.reduce((s, r) => s + r.kg, 0);
  return { rows: out, byDia, totalKg, bars12m: Object.fromEntries(Object.entries(byDia).map(([k, v]) => [k, Math.ceil(v.m / 12)])) };
}
export function bbsCsv(rows: BbsRow[]): string {
  const r = bbsCompute(rows);
  const head = 'Member,Bar mark,Shape,Dia(mm),No. members,Bars/member,Cut length(mm),Total length(m),Weight(kg)';
  const body = r.rows.map((x) => [x.member, x.mark, SHAPES[x.shape].label, x.dia, x.nMembers, x.nBars, x.cl.toFixed(0), x.totalM.toFixed(2), x.kg.toFixed(2)].join(','));
  const sum = Object.entries(r.byDia).map(([d, v]) => `Summary,,,${d},,,,${v.m.toFixed(2)},${v.kg.toFixed(2)}`);
  return [head, ...body, ...sum, `Total,,,,,,,,${r.totalKg.toFixed(2)}`].join('\n');
}

/* ---------------------- Rate analysis ---------------------- */
export interface RateLine { id: string; kind: 'Material' | 'Labour' | 'Machinery'; name: string; qty: number; unit: string; rate: number }
export function rateAnalysis(lines: RateLine[], outputQty: number, opts = { tpPct: 1, waterPct: 1, ohpPct: 15, gstPct: 0 }) {
  const sum = (k: RateLine['kind']) => lines.filter((l) => l.kind === k).reduce((s, l) => s + l.qty * l.rate, 0);
  const mat = sum('Material'), lab = sum('Labour'), mach = sum('Machinery');
  const base = mat + lab + mach;
  const tp = (lab * opts.tpPct) / 100, water = (base * opts.waterPct) / 100;
  const sub = base + tp + water, ohp = (sub * opts.ohpPct) / 100, total = sub + ohp;
  const gst = (total * opts.gstPct) / 100;
  return { mat, lab, mach, tp, water, ohp, total: total + gst, perUnit: outputQty > 0 ? (total + gst) / outputQty : 0 };
}

/** Earthwork by average end area & prismoidal (needs odd number of sections for prismoidal) */
export function earthwork(areas: number[], h: number) {
  let endArea = 0;
  for (let k = 0; k < areas.length - 1; k++) endArea += ((areas[k] + areas[k + 1]) / 2) * h;
  let prism = NaN;
  if (areas.length >= 3 && areas.length % 2 === 1) {
    let s = areas[0] + areas[areas.length - 1];
    for (let k = 1; k < areas.length - 1; k++) s += (k % 2 ? 4 : 2) * areas[k];
    prism = (h / 3) * s;
  }
  return { endArea, prism };
}
/** Cross-section area of level-ground embankment/cutting: b formation width, h depth, n side slope n:1 */
export const levelSectionArea = (b: number, h: number, n: number) => (b + n * h) * h;
