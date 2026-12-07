import { f, inr, num, Rows } from './eng/core';
import * as Q from './eng/quantity';
import * as RC from './eng/rcc';
import * as ST from './eng/steel';
import * as SA from './eng/structural';
import * as FL from './eng/fluids';
import * as GT from './eng/geotech';
import * as SV from './eng/survey';
import * as TR from './eng/transport';
import * as EN from './eng/env';
import * as WK from './eng/works';

export interface In { k: string; label: string; def: string | number; opts?: string[]; text?: boolean }
export interface Out { rows: Rows; notes?: string[]; ok?: boolean }
export interface CalcDef { id: string; cat: string; title: string; desc?: string; inputs: In[]; run: (v: Record<string, string>) => Out }
export const CATS: { id: string; name: string; icon: string }[] = [
  { id: 'qty', name: 'Quantity & Estimation', icon: '🧮' },
  { id: 'rcc', name: 'RCC Design (IS 456)', icon: '🏢' },
  { id: 'steel', name: 'Steel Design (IS 800)', icon: '🔩' },
  { id: 'str', name: 'Structural Analysis', icon: '🏗️' },
  { id: 'fluid', name: 'Fluid Mechanics & Hydraulics', icon: '💧' },
  { id: 'geo', name: 'Geotechnical', icon: '⛰️' },
  { id: 'sur', name: 'Surveying', icon: '📐' },
  { id: 'tr', name: 'Transportation', icon: '🛣️' },
  { id: 'env', name: 'Environmental', icon: '♻️' },
  { id: 'pm', name: 'Contract & Planning', icon: '📊' },
  { id: 'util', name: 'Unit converter', icon: '🔁' },
];
/** Custom (non-form) tools, rendered by dedicated screens */
export const CUSTOM: { id: string; cat: string; title: string; desc: string }[] = [
  { id: 'bbs', cat: 'qty', title: 'Bar Bending Schedule (BBS)', desc: 'Members, shapes, cutting length, dia-wise weight, CSV export' },
  { id: 'rate', cat: 'qty', title: 'Rate Analysis builder', desc: 'Material + labour + machinery + overheads → per unit rate' },
  { id: 'beam', cat: 'str', title: 'Continuous beam solver', desc: 'Stiffness method: reactions, SFD, BMD, deflection (multi-span)' },
  { id: 'truss', cat: 'str', title: 'Plane truss solver', desc: 'Member forces (T/C), reactions, diagram' },
  { id: 'cpm', cat: 'pm', title: 'CPM network', desc: 'ES/EF/LS/LF, floats, critical path' },
];

const n = num;
const opt = (v: string, o: string[]) => (o.includes(v) ? v : o[0]);
const list = (s: string) => s.split(/[,\s]+/).map((x) => x.trim()).filter(Boolean).map(Number).filter(Number.isFinite);

export const CALCS: CalcDef[] = [
  /* ------------------------------ Quantity ------------------------------ */
  {
    id: 'concrete', cat: 'qty', title: 'Concrete materials (nominal mix)', desc: 'Cement bags, sand, aggregate, water',
    inputs: [{ k: 'vol', label: 'Wet volume (m³)', def: 10 }, { k: 'grade', label: 'Grade', def: 'M20', opts: Object.keys(Q.NOMINAL_MIX) }, { k: 'dry', label: 'Dry volume factor', def: 1.54 }, { k: 'wc', label: 'w/c ratio', def: 0.5 }, { k: 'waste', label: 'Wastage %', def: 2 }],
    run: (v) => {
      const r = Q.concreteMaterials(n(v.vol), Q.NOMINAL_MIX[opt(v.grade, Object.keys(Q.NOMINAL_MIX))], n(v.dry), n(v.wc), n(v.waste));
      return { rows: [['Cement', `${f(r.bags, 1)} bags (${f(r.cementKg, 0)} kg)`], ['Sand', `${f(r.sand)} m³ (${f(r.sandCft, 0)} cft)`], ['Aggregate', `${f(r.agg)} m³ (${f(r.aggCft, 0)} cft)`], ['Water', `${f(r.water, 0)} L`]], notes: ['M20 से ऊपर nominal mix IS 456 में मान्य नहीं: design mix (IS 10262) उपयोग करें'] };
    },
  },
  {
    id: 'mix', cat: 'qty', title: 'Concrete mix design (IS 10262:2019)', desc: 'Target strength, water, cement, FA, CA per m³',
    inputs: [{ k: 'fck', label: 'fck (MPa)', def: 25 }, { k: 'exp', label: 'Exposure', def: 'Moderate', opts: Object.keys(Q.EXPOSURE) }, { k: 'wc', label: 'Chosen w/c', def: 0.45 }, { k: 'agg', label: 'Max aggregate (mm)', def: '20', opts: ['10', '20', '40'] }, { k: 'slump', label: 'Slump (mm)', def: 75 }, { k: 'zone', label: 'Fine aggregate zone', def: '2', opts: ['1', '2', '3', '4'] }, { k: 'ad', label: 'Admixture % of cement', def: 0 }, { k: 'wr', label: 'Water reduction by admixture %', def: 0 }],
    run: (v) => {
      const r = Q.mixDesign({ fck: n(v.fck), exposure: v.exp, wc: n(v.wc), maxAgg: Number(v.agg) as 10 | 20 | 40, slump: n(v.slump), zone: Number(v.zone) as 1 | 2 | 3 | 4, admixPct: n(v.ad), waterReductionPct: n(v.wr) });
      return { rows: [['Target mean strength', `${f(r.target, 1)} MPa`], ['w/c adopted', f(r.wc)], ['Water', `${f(r.water, 0)} kg/m³`], ['Cement', `${f(r.cement, 0)} kg/m³ (${f(r.cement / 50, 1)} bags)`], ['Fine aggregate (SSD)', `${f(r.FA, 0)} kg/m³`], ['Coarse aggregate (SSD)', `${f(r.CA, 0)} kg/m³`], ['Admixture', `${f(r.admix, 2)} kg/m³`], ['Ratio C:FA:CA', r.ratio]], notes: [...r.notes, 'Trial mixes से strength और workability पुष्टि ज़रूरी; moisture/absorption correction अलग से'] };
    },
  },
  {
    id: 'brick', cat: 'qty', title: 'Brickwork', desc: 'Bricks, mortar, cement, sand',
    inputs: [{ k: 'vol', label: 'Brickwork volume (m³)', def: 10 }, { k: 'l', label: 'Brick L (mm)', def: 190 }, { k: 'b', label: 'Brick B (mm)', def: 90 }, { k: 'h', label: 'Brick H (mm)', def: 90 }, { k: 'j', label: 'Joint (mm)', def: 10 }, { k: 'mr', label: 'Mortar 1 : ?', def: 6 }],
    run: (v) => { const r = Q.brickwork(n(v.vol), [n(v.l), n(v.b), n(v.h)], n(v.j), n(v.mr)); return { rows: [['Bricks / m³', f(r.perM3, 0)], ['Total bricks (+5%)', f(r.bricks, 0)], ['Wet mortar', `${f(r.mortarWet)} m³`], ['Cement', `${f(r.cementBags, 1)} bags`], ['Sand', `${f(r.sand)} m³`]] }; },
  },
  {
    id: 'plaster', cat: 'qty', title: 'Plaster', inputs: [{ k: 'a', label: 'Area (m²)', def: 100 }, { k: 't', label: 'Thickness (mm)', def: 12 }, { k: 'r', label: 'Mortar 1 : ?', def: 4 }],
    run: (v) => { const r = Q.plaster(n(v.a), n(v.t), n(v.r)); return { rows: [['Dry mortar', `${f(r.dry, 3)} m³`], ['Cement', `${f(r.cementBags, 1)} bags`], ['Sand', `${f(r.sand, 2)} m³`]] }; },
  },
  {
    id: 'steelwt', cat: 'qty', title: 'Steel weight & bars', inputs: [{ k: 'd', label: 'Bar dia (mm)', def: 12 }, { k: 'L', label: 'Total length (m)', def: 120 }],
    run: (v) => { const w = Q.steelKgPerM(n(v.d)); return { rows: [['Unit weight', `${f(w, 3)} kg/m`], ['Total weight', `${f(w * n(v.L), 1)} kg`], ['12 m bars', f(Math.ceil(n(v.L) / 12), 0)], ['Area of 1 bar', `${f(RC.barArea(n(v.d)), 1)} mm²`]] }; },
  },
  {
    id: 'earth', cat: 'qty', title: 'Earthwork (end-area & prismoidal)', inputs: [{ k: 'areas', label: 'Cross-section areas m² (comma)', def: '12.5, 18.2, 22, 15.4, 10', text: true }, { k: 'h', label: 'Interval (m)', def: 20 }],
    run: (v) => { const a = list(v.areas); const r = Q.earthwork(a, n(v.h)); return { rows: [['Sections', String(a.length)], ['Average end area', `${f(r.endArea, 1)} m³`], ['Prismoidal', Number.isFinite(r.prism) ? `${f(r.prism, 1)} m³` : 'odd sections चाहिए']] }; },
  },
  {
    id: 'embank', cat: 'qty', title: 'Embankment section area', inputs: [{ k: 'b', label: 'Formation width (m)', def: 12 }, { k: 'h', label: 'Height (m)', def: 2 }, { k: 'n', label: 'Side slope n:1', def: 2 }, { k: 'L', label: 'Length (m)', def: 100 }],
    run: (v) => { const A = Q.levelSectionArea(n(v.b), n(v.h), n(v.n)); return { rows: [['Area', `${f(A)} m²`], ['Volume', `${f(A * n(v.L), 1)} m³`], ['Base width', `${f(n(v.b) + 2 * n(v.n) * n(v.h))} m`]] }; },
  },
  {
    id: 'tiles', cat: 'qty', title: 'Tiles & paint', inputs: [{ k: 'a', label: 'Area (m²)', def: 50 }, { k: 'tl', label: 'Tile L (mm)', def: 600 }, { k: 'tb', label: 'Tile B (mm)', def: 600 }, { k: 'coats', label: 'Paint coats', def: 2 }, { k: 'cov', label: 'Coverage m²/L/coat', def: 10 }],
    run: (v) => ({ rows: [['Tiles (+7%)', String(Q.tiles(n(v.a), [n(v.tl), n(v.tb)]))], ['Paint', `${f(Q.paintLitres(n(v.a), n(v.coats), n(v.cov)), 1)} L`]] }),
  },
  /* ------------------------------ RCC ------------------------------ */
  {
    id: 'rccbeam', cat: 'rcc', title: 'Beam flexure (singly/doubly)', desc: 'Mu → Ast, Asc',
    inputs: [{ k: 'Mu', label: 'Mu (kN·m)', def: 180 }, { k: 'b', label: 'b (mm)', def: 300 }, { k: 'D', label: 'D overall (mm)', def: 500 }, { k: 'c', label: 'Effective cover (mm)', def: 50 }, { k: 'fck', label: 'fck', def: 25 }, { k: 'fy', label: 'fy', def: '500', opts: ['250', '415', '500'] }],
    run: (v) => {
      const r = RC.designBeam(n(v.Mu), n(v.b), n(v.D), n(v.c), n(v.fck), n(v.fy));
      const bars = (A: number) => [12, 16, 20, 25].map((d) => `${Math.ceil(A / RC.barArea(d))}-${d}φ`).join(' / ');
      return { rows: [['Mu,lim', `${f(r.MuLim, 1)} kN·m`], ['Type', r.type], ['Ast', `${f(r.Ast, 0)} mm²`], ['Bars (Ast)', bars(r.Ast)], ['Asc', r.Asc ? `${f(r.Asc, 0)} mm² (${bars(r.Asc)})` : '—'], ['Ast,min / max', `${f(r.AstMin, 0)} / ${f(r.AstMax, 0)} mm²`]], notes: r.notes };
    },
  },
  {
    id: 'rccshear', cat: 'rcc', title: 'Beam shear (stirrups)',
    inputs: [{ k: 'Vu', label: 'Vu (kN)', def: 150 }, { k: 'b', label: 'b (mm)', def: 230 }, { k: 'd', label: 'd (mm)', def: 450 }, { k: 'Ast', label: 'Tension steel provided (mm²)', def: 942 }, { k: 'fck', label: 'fck', def: 25 }, { k: 'fy', label: 'fy stirrup', def: 415 }, { k: 'legs', label: 'Legs', def: 2 }, { k: 'dia', label: 'Stirrup dia', def: 8 }],
    run: (v) => { const r = RC.designShear(n(v.Vu), n(v.b), n(v.d), n(v.Ast), n(v.fck), n(v.fy), n(v.legs), n(v.dia)); return { ok: r.ok, rows: [['τv', `${f(r.tv, 3)} MPa`], ['τc (Table 19)', `${f(r.tc, 3)} MPa`], ['τc,max', `${f(r.tcmax, 2)} MPa`], ['Vus', `${f(r.Vus, 1)} kN`], ['Spacing', r.ok ? `${v.legs}L-${v.dia}φ @ ${r.sv} mm c/c` : '—'], ['Max spacing', `${f(r.svMax, 0)} mm`]], notes: [r.note] }; },
  },
  {
    id: 'rccslab', cat: 'rcc', title: 'Slab design (one-way / two-way SS)',
    inputs: [{ k: 'lx', label: 'Short span lx (m)', def: 4 }, { k: 'ly', label: 'Long span ly (m)', def: 5 }, { k: 'D', label: 'Thickness D (mm)', def: 150 }, { k: 'LL', label: 'Live load (kN/m²)', def: 3 }, { k: 'FF', label: 'Floor finish (kN/m²)', def: 1 }, { k: 'fck', label: 'fck', def: 20 }, { k: 'fy', label: 'fy', def: '500', opts: ['415', '500'] }, { k: 'bar', label: 'Bar dia', def: 10 }],
    run: (v) => { const r = RC.designSlab(n(v.lx), n(v.ly), n(v.D), n(v.LL), n(v.FF), n(v.fck), n(v.fy), n(v.bar)); return { ok: r.ok, rows: [['Type', r.type], ['wu', `${f(r.wu)} kN/m²`], ['Mx / My', `${f(r.Mx)} / ${f(r.My)} kN·m/m`], ['Short span steel', `${v.bar}φ @ ${r.spacingX} c/c (${f(r.Astx, 0)} mm²/m)`], ['Long span / distribution', `${v.bar}φ @ ${r.spacingY} c/c (${f(r.Asty, 0)} mm²/m)`], ['d required', `${f(r.dReq, 0)} mm`]], notes: r.notes }; },
  },
  {
    id: 'rcccol', cat: 'rcc', title: 'Short column (axial)',
    inputs: [{ k: 'Pu', label: 'Pu (kN)', def: 1500 }, { k: 'b', label: 'b (mm)', def: 300 }, { k: 'D', label: 'D (mm)', def: 450 }, { k: 'L', label: 'Leff (m)', def: 3 }, { k: 'fck', label: 'fck', def: 25 }, { k: 'fy', label: 'fy', def: '500', opts: ['415', '500'] }, { k: 'bar', label: 'Main bar dia', def: 16 }],
    run: (v) => { const r = RC.designColumn(n(v.Pu), n(v.b), n(v.D), n(v.L), n(v.fck), n(v.fy), n(v.bar)); const nb = Math.max(4, Math.ceil(r.Asc / RC.barArea(n(v.bar)))); return { ok: r.ok, rows: [['Asc', `${f(r.Asc, 0)} mm² (${f(r.pt)}%)`], ['Bars', `${nb + (nb % 2)}-${v.bar}φ`], ['emin', `${f(r.emin, 0)} mm`], ['Ties', `${r.tieDia}φ @ ${r.tiePitch} mm`], ['Slender?', r.slender ? 'हाँ' : 'नहीं']], notes: r.notes }; },
  },
  {
    id: 'rccfoot', cat: 'rcc', title: 'Isolated square footing',
    inputs: [{ k: 'P', label: 'Service load P (kN)', def: 800 }, { k: 'sbc', label: 'Net SBC (kN/m²)', def: 200 }, { k: 'a', label: 'Square column (mm)', def: 400 }, { k: 'fck', label: 'fck', def: 25 }, { k: 'fy', label: 'fy', def: '500', opts: ['415', '500'] }, { k: 'bar', label: 'Bar dia', def: 12 }],
    run: (v) => { const r = RC.designFooting(n(v.P), n(v.sbc), n(v.a), n(v.fck), n(v.fy), n(v.bar)); return { rows: [['Size', `${f(r.B, 1)} m × ${f(r.B, 1)} m`], ['Overall depth D', `${r.D} mm (d = ${r.d})`], ['Mu at column face', `${f(r.Mu, 1)} kN·m`], ['Steel each way', `${f(r.Ast, 0)} mm² → ${v.bar}φ @ ${r.barSpacing} c/c`], ['One-way shear τv/τc', `${f(r.oneWay[0], 3)} / ${f(r.oneWay[1], 3)}`], ['Punching τv/τc', `${f(r.punching[0], 3)} / ${f(r.punching[1], 3)}`]], notes: r.notes }; },
  },
  {
    id: 'ld', cat: 'rcc', title: 'Development & lap length', inputs: [{ k: 'phi', label: 'Bar dia (mm)', def: 16 }, { k: 'fy', label: 'fy', def: 500 }, { k: 'fck', label: 'fck', def: 25 }],
    run: (v) => ({ rows: [['τbd (deformed)', `${f(RC.tauBd(n(v.fck)))} MPa`], ['Ld tension', `${f(RC.devLength(n(v.phi), n(v.fy), n(v.fck)), 0)} mm (${f(RC.devLength(n(v.phi), n(v.fy), n(v.fck)) / n(v.phi), 1)}φ)`], ['Ld compression', `${f(RC.devLength(n(v.phi), n(v.fy), n(v.fck), true), 0)} mm`], ['Lap tension', `${f(RC.lapLength(n(v.phi), n(v.fy), n(v.fck)), 0)} mm`], ['Lap compression', `${f(RC.lapLength(n(v.phi), n(v.fy), n(v.fck), true), 0)} mm`]] }),
  },
  {
    id: 'defl', cat: 'rcc', title: 'Deflection (span/depth) check',
    inputs: [{ k: 'L', label: 'Span (m)', def: 5 }, { k: 'd', label: 'd (mm)', def: 450 }, { k: 'kind', label: 'Support', def: 'ss', opts: ['cantilever', 'ss', 'continuous'] }, { k: 'fy', label: 'fy', def: 500 }, { k: 'req', label: 'Ast required', def: 800 }, { k: 'prov', label: 'Ast provided', def: 942 }, { k: 'b', label: 'b (mm)', def: 230 }],
    run: (v) => { const r = RC.deflectionCheck(n(v.L), n(v.d), v.kind as 'ss', n(v.fy), n(v.req), n(v.prov), n(v.b)); return { ok: r.ok, rows: [['Basic L/d', String(r.basic)], ['MF (tension, approx)', f(r.mf)], ['Allowed L/d', f(r.allowed, 1)], ['Actual L/d', f(r.actual, 1)], ['Result', r.ok ? 'OK' : 'Fail: depth बढ़ाएँ']] }; },
  },
  {
    id: 'ps', cat: 'rcc', title: 'Prestress losses (estimate)',
    inputs: [{ k: 'P', label: 'Initial prestress P0 (kN)', def: 1000 }, { k: 'A', label: 'Tendon area (mm²)', def: 800 }, { k: 'Ep', label: 'Ep (MPa)', def: 195000 }, { k: 'Ec', label: 'Ec (MPa)', def: 33000 }, { k: 'fc', label: 'Concrete stress at tendon level (MPa)', def: 8 }, { k: 'cr', label: 'Creep coefficient', def: 1.6 }],
    run: (v) => { const r = RC.prestressLoss(n(v.P), n(v.A), n(v.Ep), n(v.Ec), n(v.fc), n(v.cr)); return { rows: [['Initial stress', `${f(r.fp, 0)} MPa`], ['Elastic shortening', `${f(r.elastic, 0)} MPa`], ['Creep', `${f(r.creep, 0)} MPa`], ['Shrinkage', `${f(r.shrinkage, 0)} MPa`], ['Relaxation', `${f(r.relaxation, 0)} MPa`], ['Total', `${f(r.total, 0)} MPa (${f(r.pct, 1)}%)`]], notes: ['Friction और anchorage slip (post-tensioning) अलग से जोड़ें; IS 1343 के मान देखें'] }; },
  },
  /* ------------------------------ Steel ------------------------------ */
  {
    id: 'stcomp', cat: 'steel', title: 'Compression member (IS 800 cl 7.1)',
    inputs: [{ k: 'A', label: 'Area (mm²)', def: 5626 }, { k: 'KL', label: 'KL (mm)', def: 3000 }, { k: 'r', label: 'r min (mm)', def: 28.4 }, { k: 'fy', label: 'fy', def: 250 }, { k: 'cv', label: 'Buckling curve', def: 'b', opts: ['a', 'b', 'c', 'd'] }],
    run: (v) => { const r = ST.compression(n(v.A), n(v.KL), n(v.r), n(v.fy), v.cv as 'b'); return { ok: r.ok, rows: [['λ = KL/r', f(r.lambda, 1)], ['λn', f(r.lambdaN, 3)], ['fcd', `${f(r.fcd, 1)} MPa`], ['Pd', `${f(r.Pd, 1)} kN`]], notes: r.ok ? [] : ['λ > 180: DL+LL compression member के लिए मान्य नहीं'] }; },
  },
  {
    id: 'sttens', cat: 'steel', title: 'Tension member', inputs: [{ k: 'Ag', label: 'Gross area (mm²)', def: 1500 }, { k: 'An', label: 'Net area (mm²)', def: 1250 }, { k: 'fy', label: 'fy', def: 250 }, { k: 'fu', label: 'fu', def: 410 }],
    run: (v) => { const r = ST.tension(n(v.Ag), n(v.An), n(v.fy), n(v.fu)); return { rows: [['Tdg (yield)', `${f(r.Tdg, 1)} kN`], ['Tdn (rupture)', `${f(r.Tdn, 1)} kN`], ['Td', `${f(r.Td, 1)} kN (${r.mode})`]], notes: ['Block shear (cl 6.4) भी जाँचें'] }; },
  },
  {
    id: 'stbolt', cat: 'steel', title: 'Bolt value (bearing type)',
    inputs: [{ k: 'd', label: 'Bolt dia (mm)', def: 20 }, { k: 'fub', label: 'fub (4.6 = 400)', def: 400 }, { k: 'fu', label: 'Plate fu', def: 410 }, { k: 't', label: 'Thinner plate t (mm)', def: 10 }, { k: 'e', label: 'Edge distance (mm)', def: 40 }, { k: 'p', label: 'Pitch (mm)', def: 60 }, { k: 'nn', label: 'Shear planes (threads)', def: 1 }, { k: 'ns', label: 'Shear planes (shank)', def: 0 }, { k: 'P', label: 'Design force (kN)', def: 300 }],
    run: (v) => { const r = ST.boltValue(n(v.d), n(v.fub), n(v.fu), n(v.t), n(v.e), n(v.p), n(v.nn), n(v.ns)); return { rows: [['Hole d0', `${r.d0} mm`], ['Shear capacity', `${f(r.Vdsb, 1)} kN`], ['kb', f(r.kb, 3)], ['Bearing capacity', `${f(r.Vdpb, 1)} kN`], ['Bolt value', `${f(r.value, 1)} kN`], ['Bolts required', String(Math.ceil(n(v.P) / r.value))]], notes: ['Min pitch 2.5d, min edge ~1.5d0'] }; },
  },
  {
    id: 'stweld', cat: 'steel', title: 'Fillet weld', inputs: [{ k: 's', label: 'Weld size (mm)', def: 6 }, { k: 'lw', label: 'Effective length (mm)', def: 200 }, { k: 'fu', label: 'fu', def: 410 }, { k: 'fld', label: 'Weld type', def: 'Shop', opts: ['Shop', 'Field'] }],
    run: (v) => { const r = ST.filletWeld(n(v.s), n(v.lw), n(v.fu), v.fld === 'Field'); return { rows: [['Throat', `${f(r.tt, 1)} mm`], ['fwd', `${f(r.fwd, 1)} MPa`], ['Capacity', `${f(r.capacity, 1)} kN`]] }; },
  },
  {
    id: 'stbeam', cat: 'steel', title: 'Steel beam (ISMB, laterally supported)',
    inputs: [{ k: 'sec', label: 'Section', def: 'ISMB 300', opts: Object.keys(ST.ISMB) }, { k: 'fy', label: 'fy', def: 250 }, { k: 'Mu', label: 'Design moment (kN·m)', def: 120 }, { k: 'Vu', label: 'Design shear (kN)', def: 150 }],
    run: (v) => { const s = ST.ISMB[opt(v.sec, Object.keys(ST.ISMB))]; const Md = ST.beamMoment(s.Zp, s.Zx, n(v.fy)).Md; const Vd = ST.shearCapacity(s.D, s.tw, n(v.fy)); return { ok: Md >= n(v.Mu) && Vd >= n(v.Vu), rows: [['Md', `${f(Md, 1)} kN·m`], ['Vd', `${f(Vd, 1)} kN`], ['Moment utilisation', `${f((n(v.Mu) / Md) * 100, 0)}%`], ['Shear utilisation', `${f((n(v.Vu) / Vd) * 100, 0)}%`], ['Weight', `${s.w} kg/m`]], notes: ['Vu > 0.6Vd हो तो moment capacity घटाएँ (cl 9.2); deflection और LTB अलग से'] }; },
  },
  /* ------------------------------ Structural ------------------------------ */
  {
    id: 'stdbeam', cat: 'str', title: 'Standard beam cases', desc: 'Max M, V, deflection',
    inputs: [{ k: 'case', label: 'Case', def: SA.STD_BEAMS[0].label, opts: SA.STD_BEAMS.map((b) => b.label) }, { k: 'w', label: 'UDL w (kN/m)', def: 20 }, { k: 'P', label: 'Point load P (kN)', def: 50 }, { k: 'L', label: 'Span (m)', def: 6 }, { k: 'EI', label: 'EI (kN·m²)', def: 50000 }],
    run: (v) => { const b = SA.STD_BEAMS.find((x) => x.label === v.case) ?? SA.STD_BEAMS[0]; const [w, P, L, EI] = [n(v.w), n(v.P), n(v.L), n(v.EI)]; return { rows: [['Max |M|', `${f(b.M(w, P, L), 2)} kN·m`], ['Max |V|', `${f(b.V(w, P, L), 2)} kN`], ['Max deflection', `${f(b.d(w, P, L, EI) * 1000, 2)} mm`], ['L/δ', f(L / b.d(w, P, L, EI), 0)]] }; },
  },
  {
    id: 'section', cat: 'str', title: 'Section properties',
    inputs: [{ k: 'shape', label: 'Shape', def: 'Rectangle', opts: ['Rectangle', 'Circle/Tube', 'I-section', 'T-section'] }, { k: 'a', label: 'b / D / bf (mm)', def: 300 }, { k: 'b', label: 'd / Di / tf (mm)', def: 500 }, { k: 'c', label: 'hw (I/T) mm', def: 400 }, { k: 'd', label: 'tw (I/T) mm', def: 10 }],
    run: (v) => {
      const s = v.shape === 'Circle/Tube' ? SA.circSec(n(v.a), n(v.b) < n(v.a) ? n(v.b) : 0) : v.shape === 'I-section' ? SA.iSec(n(v.a), n(v.b), n(v.c), n(v.d)) : v.shape === 'T-section' ? SA.tSec(n(v.a), n(v.b), n(v.c), n(v.d)) : SA.rectSec(n(v.a), n(v.b));
      return { rows: [['Area', `${f(s.A, 0)} mm²`], ['ȳ from bottom', `${f(s.yb, 1)} mm`], ['Ixx', `${(s.I / 1e6).toFixed(2)} ×10⁶ mm⁴`], ['Z top / bottom', `${(s.Zt / 1e3).toFixed(1)} / ${(s.Zb / 1e3).toFixed(1)} ×10³ mm³`], ['Zp (plastic)', s.Zp ? `${(s.Zp / 1e3).toFixed(1)} ×10³ mm³` : '—'], ['Shape factor', s.Zp ? f(s.Zp / Math.min(s.Zt, s.Zb), 3) : '—'], ['r', `${f(s.r, 1)} mm`]] };
    },
  },
  {
    id: 'euler', cat: 'str', title: 'Euler buckling', inputs: [{ k: 'E', label: 'E (MPa)', def: 200000 }, { k: 'I', label: 'I (mm⁴)', def: 8.6e7 }, { k: 'L', label: 'Length (m)', def: 4 }, { k: 'end', label: 'End condition', def: 'Pinned-Pinned', opts: ['Pinned-Pinned', 'Fixed-Fixed', 'Fixed-Pinned', 'Fixed-Free'] }],
    run: (v) => { const k = { 'Pinned-Pinned': 1, 'Fixed-Fixed': 0.5, 'Fixed-Pinned': 0.7071, 'Fixed-Free': 2 }[v.end] ?? 1; return { rows: [['Effective length', `${f(k * n(v.L))} m`], ['Pcr', `${f(SA.euler(n(v.E), n(v.I), k * n(v.L)), 1)} kN`]] }; },
  },
  /* ------------------------------ Fluids ------------------------------ */
  { id: 'pipe', cat: 'fluid', title: 'Pipe flow (Darcy–Weisbach)', inputs: [{ k: 'Q', label: 'Q (m³/s)', def: 0.05 }, { k: 'D', label: 'D (m)', def: 0.2 }, { k: 'L', label: 'Length (m)', def: 500 }, { k: 'e', label: 'Roughness ε (mm)', def: 0.15 }, { k: 'C', label: 'Hazen C', def: 130 }],
    run: (v) => { const r = FL.pipeFlow(n(v.Q), n(v.D), n(v.L), n(v.e)); return { rows: [['Velocity', `${f(r.V)} m/s`], ['Reynolds', f(r.Re, 0)], ['Regime', r.regime], ['f (Swamee-Jain)', f(r.f, 4)], ['hf (Darcy)', `${f(r.hf)} m`], ['hf (Hazen-Williams)', `${f(FL.hazenHf(n(v.Q), n(v.D), n(v.L), n(v.C)))} m`]] }; } },
  { id: 'channel', cat: 'fluid', title: 'Open channel (Manning)', inputs: [{ k: 'b', label: 'Bed width b (m)', def: 4 }, { k: 'z', label: 'Side slope z (H:1V)', def: 1.5 }, { k: 'y', label: 'Depth y (m)', def: 1.2 }, { k: 'n', label: 'Manning n', def: 0.018 }, { k: 'S', label: 'Bed slope', def: 0.0005 }, { k: 'Q', label: 'Design Q for normal depth (m³/s)', def: 8 }],
    run: (v) => { const r = FL.channel(n(v.b), n(v.z), n(v.y), n(v.n), n(v.S)); return { rows: [['Area', `${f(r.A)} m²`], ['R', `${f(r.R, 3)} m`], ['V', `${f(r.V)} m/s`], ['Q at y', `${f(r.Q, 3)} m³/s`], ['Froude', `${f(r.Fr, 3)} (${r.state})`], ['Normal depth for Q', `${f(FL.normalDepth(n(v.Q), n(v.b), n(v.z), n(v.n), n(v.S)), 3)} m`], ['Critical depth for Q', `${f(FL.criticalDepth(n(v.Q), n(v.b), n(v.z)), 3)} m`]] }; } },
  { id: 'jump', cat: 'fluid', title: 'Hydraulic jump', inputs: [{ k: 'y1', label: 'y1 (m)', def: 0.5 }, { k: 'V1', label: 'V1 (m/s)', def: 6 }],
    run: (v) => { const r = FL.hydraulicJump(n(v.y1), n(v.V1)); return { rows: [['Fr1', f(r.Fr1)], ['Sequent depth y2', `${f(r.y2, 3)} m`], ['Energy loss', `${f(r.loss, 3)} m`], ['Length ≈ 6(y2−y1)', `${f(r.length)} m`]] }; } },
  { id: 'weir', cat: 'fluid', title: 'Weirs, notches, orifice', inputs: [{ k: 'L', label: 'Weir length (m)', def: 2 }, { k: 'H', label: 'Head (m)', def: 0.3 }, { k: 'ne', label: 'End contractions', def: 2 }, { k: 'th', label: 'V-notch angle (°)', def: 90 }, { k: 'a', label: 'Orifice area (m²)', def: 0.01 }],
    run: (v) => ({ rows: [['Rectangular weir Q', `${f(FL.rectWeir(n(v.L), n(v.H), 0.62, n(v.ne)), 4)} m³/s`], ['V-notch Q', `${f(FL.vNotch(n(v.th), n(v.H)), 4)} m³/s`], ['Orifice Q', `${f(FL.orifice(n(v.a), n(v.H)), 4)} m³/s`]] }) },
  { id: 'pump', cat: 'fluid', title: 'Pump power & specific speed', inputs: [{ k: 'Q', label: 'Q (m³/s)', def: 0.05 }, { k: 'H', label: 'Head (m)', def: 40 }, { k: 'eta', label: 'Efficiency', def: 0.75 }, { k: 'N', label: 'Speed (rpm)', def: 1450 }],
    run: (v) => { const P = FL.pumpPowerKW(n(v.Q), n(v.H), n(v.eta)); return { rows: [['Shaft power', `${f(P)} kW (${f(P / 0.746, 1)} HP)`], ['Specific speed Ns', f(FL.specificSpeed(n(v.N), n(v.Q), n(v.H)), 1)]] }; } },
  { id: 'hydro', cat: 'fluid', title: 'Hydrostatic force (vertical gate)', inputs: [{ k: 'b', label: 'Width (m)', def: 3 }, { k: 'h1', label: 'Top depth (m)', def: 1 }, { k: 'h2', label: 'Bottom depth (m)', def: 4 }],
    run: (v) => { const r = FL.hydrostaticPlane(n(v.b), n(v.h1), n(v.h2)); return { rows: [['Total force', `${f(r.F, 1)} kN`], ['Centre of pressure depth', `${f(r.hcp, 3)} m`]] }; } },
  { id: 'rational', cat: 'fluid', title: 'Storm drain (Rational + Manning pipe)', inputs: [{ k: 'C', label: 'Runoff C', def: 0.8 }, { k: 'i', label: 'Intensity (mm/h)', def: 100 }, { k: 'A', label: 'Area (ha)', def: 2 }, { k: 'S', label: 'Pipe slope', def: 0.005 }, { k: 'n', label: 'Manning n', def: 0.013 }],
    run: (v) => {
      const Qd = (n(v.C) * n(v.i) * n(v.A)) / 360;
      const D = Math.pow((Qd * n(v.n) * Math.pow(4, 5 / 3)) / (Math.PI * Math.sqrt(n(v.S))), 3 / 8);
      const std = [0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.4, 1.6, 1.8, 2.0].find((x) => x >= D) ?? Math.ceil(D * 10) / 10;
      return { rows: [['Design Q', `${f(Qd, 3)} m³/s`], ['Required dia (full flow)', `${f(D * 1000, 0)} mm`], ['Adopt (NP pipe)', `${f(std * 1000, 0)} mm`], ['Velocity full', `${f(Qd / (Math.PI * D * D / 4))} m/s`]], notes: ['Self-cleansing और max velocity limits CPHEEO के अनुसार जाँचें'] };
    } },
  /* ------------------------------ Geotech ------------------------------ */
  { id: 'bearing', cat: 'geo', title: 'Bearing capacity (IS 6403)', inputs: [{ k: 'shape', label: 'Shape', def: 'square', opts: ['strip', 'square', 'circle', 'rect'] }, { k: 'B', label: 'B (m)', def: 2 }, { k: 'L', label: 'L (m, rect)', def: 3 }, { k: 'Df', label: 'Df (m)', def: 1.5 }, { k: 'c', label: 'c (kPa)', def: 0 }, { k: 'phi', label: 'φ (°)', def: 30 }, { k: 'g', label: 'γ (kN/m³)', def: 18 }, { k: 'W', label: 'Water table factor W′', def: 1 }, { k: 'FS', label: 'Factor of safety', def: 3 }],
    run: (v) => { const r = GT.bearing({ shape: v.shape as 'square', B: n(v.B), L: n(v.L), Df: n(v.Df), c: n(v.c), phi: n(v.phi), gamma: n(v.g), Wp: n(v.W), FS: n(v.FS) }); return { rows: [['Nc / Nq / Nγ', `${f(r.Nc, 1)} / ${f(r.Nq, 1)} / ${f(r.Ng, 1)}`], ['Net ultimate qnu', `${f(r.qnu, 0)} kPa`], ['Net safe qns', `${f(r.qns, 0)} kPa`], ['Gross safe', `${f(r.qsafe, 0)} kPa`]], notes: ['Settlement criterion (IS 8009) से allowable pressure अलग निकालें; कम वाला लें'] }; } },
  { id: 'earthp', cat: 'geo', title: 'Earth pressure (Rankine)', inputs: [{ k: 'phi', label: 'φ (°)', def: 30 }, { k: 'c', label: 'c (kPa)', def: 0 }, { k: 'g', label: 'γ (kN/m³)', def: 18 }, { k: 'H', label: 'Wall height (m)', def: 5 }, { k: 'q', label: 'Surcharge (kPa)', def: 10 }],
    run: (v) => { const r = GT.rankine(n(v.phi), n(v.c), n(v.g), n(v.H), n(v.q)); return { rows: [['Ka / Kp / K0', `${f(r.Ka, 3)} / ${f(r.Kp, 3)} / ${f(r.K0, 3)}`], ['Tension crack depth', `${f(r.zc)} m`], ['Active thrust Pa', `${f(r.Pa, 1)} kN/m`], ['Passive Pp', `${f(r.Pp, 1)} kN/m`]] }; } },
  { id: 'consol', cat: 'geo', title: 'Consolidation settlement & time', inputs: [{ k: 'Cc', label: 'Cc', def: 0.3 }, { k: 'H', label: 'Clay thickness (m)', def: 4 }, { k: 'e0', label: 'e0', def: 0.9 }, { k: 's0', label: 'σ′0 (kPa)', def: 100 }, { k: 'ds', label: 'Δσ (kPa)', def: 50 }, { k: 'U', label: 'Degree U %', def: 90 }, { k: 'dr', label: 'Drainage', def: 'Double', opts: ['Double', 'Single'] }, { k: 'cv', label: 'cv (m²/year)', def: 2 }],
    run: (v) => { const Sc = GT.consolidation(n(v.Cc), n(v.H), n(v.e0), n(v.s0), n(v.ds)); const dp = v.dr === 'Double' ? n(v.H) / 2 : n(v.H); return { rows: [['Final settlement', `${f(Sc * 1000, 0)} mm`], ['Tv', f(GT.tv(n(v.U)), 3)], [`Time for ${v.U}%`, `${f(GT.consolidationTime(n(v.U), dp, n(v.cv)), 2)} years`]] }; } },
  { id: 'phase', cat: 'geo', title: 'Phase relations', inputs: [{ k: 'G', label: 'G', def: 2.7 }, { k: 'e', label: 'e', def: 0.6 }, { k: 'w', label: 'w (fraction)', def: 0.15 }],
    run: (v) => { const r = GT.phase(n(v.G), n(v.e), n(v.w)); return { rows: [['Porosity n', f(r.n, 3)], ['Saturation S', `${f(r.S * 100, 1)}%`], ['γd', `${f(r.gd)} kN/m³`], ['γ (bulk)', `${f(r.g)} kN/m³`], ['γsat', `${f(r.gsat)} kN/m³`], ['γ′', `${f(r.gb)} kN/m³`], ['Critical gradient', f((n(v.G) - 1) / (1 + n(v.e)), 3)]] }; } },
  { id: 'pile', cat: 'geo', title: 'Pile capacity (single)', inputs: [{ k: 'soil', label: 'Soil', def: 'Clay', opts: ['Clay', 'Sand'] }, { k: 'D', label: 'Dia (m)', def: 0.5 }, { k: 'L', label: 'Length (m)', def: 15 }, { k: 'cu', label: 'cu tip (kPa, clay)', def: 60 }, { k: 'cua', label: 'cu average (kPa, clay)', def: 40 }, { k: 'al', label: 'α (clay)', def: 0.6 }, { k: 'g', label: 'γ′ (kN/m³, sand)', def: 9 }, { k: 'phi', label: 'φ (°, sand)', def: 32 }],
    run: (v) => { const r = v.soil === 'Sand' ? GT.pileSand(n(v.D), n(v.L), n(v.g), n(v.phi)) : GT.pileClay(n(v.D), n(v.L), n(v.cu), n(v.cua), n(v.al)); return { rows: [['End bearing', `${f(r.Qb, 0)} kN`], ['Skin friction', `${f(r.Qs, 0)} kN`], ['Ultimate', `${f(r.Qu, 0)} kN`], ['Safe (FS 2.5)', `${f(r.Qsafe, 0)} kN`]], notes: ['IS 2911 Part 1 के अनुसार और pile load test से पुष्टि करें'] }; } },
  { id: 'slope', cat: 'geo', title: 'Infinite slope FS', inputs: [{ k: 'c', label: 'c′ (kPa)', def: 5 }, { k: 'phi', label: 'φ′ (°)', def: 30 }, { k: 'g', label: 'γ (kN/m³)', def: 19 }, { k: 'z', label: 'Depth z (m)', def: 3 }, { k: 'b', label: 'Slope β (°)', def: 25 }, { k: 'sp', label: 'Seepage parallel', def: 'No', opts: ['No', 'Yes'] }],
    run: (v) => { const F = GT.infiniteSlope(n(v.c), n(v.phi), n(v.g), n(v.z), n(v.b), v.sp === 'Yes'); return { ok: F >= 1.5, rows: [['Factor of safety', f(F, 3)]] }; } },
  { id: 'classify', cat: 'geo', title: 'Fine soil classification (IS 1498)', inputs: [{ k: 'LL', label: 'Liquid limit %', def: 45 }, { k: 'PL', label: 'Plastic limit %', def: 22 }, { k: 'w', label: 'Natural w %', def: 30 }],
    run: (v) => { const PI = n(v.LL) - n(v.PL); return { rows: [['PI', f(PI, 1)], ['Group', GT.plasticityClass(n(v.LL), PI)], ['A-line PI', f(0.73 * (n(v.LL) - 20), 1)], ['Liquidity index', f((n(v.w) - n(v.PL)) / PI, 2)], ['Consistency index', f((n(v.LL) - n(v.w)) / PI, 2)]] }; } },
  { id: 'stress', cat: 'geo', title: 'Boussinesq stress & flow net', inputs: [{ k: 'Q', label: 'Point load (kN)', def: 500 }, { k: 'z', label: 'Depth z (m)', def: 3 }, { k: 'r', label: 'Radial dist r (m)', def: 1 }, { k: 'k', label: 'k (m/s)', def: 1e-5 }, { k: 'H', label: 'Head loss H (m)', def: 6 }, { k: 'Nf', label: 'Flow channels Nf', def: 4 }, { k: 'Nd', label: 'Potential drops Nd', def: 12 }],
    run: (v) => ({ rows: [['σz', `${f(GT.boussinesq(n(v.Q), n(v.z), n(v.r)), 2)} kPa`], ['Seepage q', `${(GT.flowNet(n(v.k), n(v.H), n(v.Nf), n(v.Nd)) * 86400).toFixed(3)} m³/day per m`]] }) },
  /* ------------------------------ Survey ------------------------------ */
  { id: 'level', cat: 'sur', title: 'Levelling (rise & fall)', desc: 'Format: BS 1.5, IS 1.2, FS 0.9, BS 1.8, FS 2.1',
    inputs: [{ k: 'r', label: 'Readings', def: 'BS 1.525, IS 1.210, IS 0.985, FS 0.875, BS 1.840, IS 2.015, FS 2.130', text: true }, { k: 'rl', label: 'First RL (m)', def: 100 }],
    run: (v) => {
      const toks = v.r.split(',').map((t) => t.trim().split(/\s+/)).filter((t) => t.length === 2 && ['BS', 'IS', 'FS'].includes(t[0].toUpperCase()));
      const r = SV.riseFall(toks.map(([k, x]) => ({ kind: k.toUpperCase() as 'BS', v: Number(x) })), n(v.rl));
      const ok = Math.abs(r.check[0] - r.check[1]) < 1e-6 && Math.abs(r.check[1] - r.check[2]) < 1e-6;
      return { ok, rows: [...r.rows.map((x, i) => [`${i + 1}. ${x.kind} ${x.v}`, `RL ${x.rl.toFixed(3)}${x.rise ? `  ↑${x.rise.toFixed(3)}` : ''}${x.fall ? `  ↓${x.fall.toFixed(3)}` : ''}`] as [string, string]), ['ΣBS − ΣFS', r.check[0].toFixed(3)], ['ΣRise − ΣFall', r.check[1].toFixed(3)], ['Last − First RL', r.check[2].toFixed(3)]], notes: [ok ? 'Arithmetic check OK ✓' : 'Check fail: readings जाँचें'] };
    } },
  { id: 'curve', cat: 'sur', title: 'Simple circular curve', inputs: [{ k: 'R', label: 'Radius (m)', def: 300 }, { k: 'D', label: 'Deflection Δ (°)', def: 40 }, { k: 'pi', label: 'Chainage of PI (m)', def: 1000 }, { k: 'peg', label: 'Peg interval (m)', def: 20 }],
    run: (v) => { const r = SV.simpleCurve(n(v.R), n(v.D), n(v.pi), n(v.peg)); return { rows: [['Tangent length', `${f(r.T)} m`], ['Curve length', `${f(r.L)} m`], ['Long chord', `${f(r.LC)} m`], ['External', `${f(r.E, 3)} m`], ['Mid-ordinate', `${f(r.M, 3)} m`], ['PC / PT chainage', `${f(r.pc)} / ${f(r.pt)} m`], ...r.pegs.slice(0, 15).map((p, i) => [`Peg ${i + 1} (chord ${f(p.c)})`, `δ ${f(p.defMin, 2)}′, total ${f(p.totalDeg, 4)}°`] as [string, string])] }; } },
  { id: 'traverse', cat: 'sur', title: 'Traverse closure (Bowditch)', desc: 'Format: length@WCB, …',
    inputs: [{ k: 't', label: 'Legs', def: '120.5@30, 95.2@115, 130.0@200, 102.8@300', text: true }],
    run: (v) => { const legs = v.t.split(',').map((s) => s.split('@').map(Number)).filter((x) => x.length === 2 && x.every(Number.isFinite)) as [number, number][]; const r = SV.traverse(legs); return { rows: [['ΣLatitude', f(r.sumLat, 3)], ['ΣDeparture', f(r.sumDep, 3)], ['Closing error', `${f(r.err, 3)} m`], ['Direction', `${f(r.dirDeg, 2)}° (${SV.wcbToQb(r.dirDeg)})`], ['Precision', `1 in ${Number.isFinite(r.precision) ? f(r.precision, 0) : '∞'}`], ...r.pts.map((p, i) => [`Station ${i + 1} (E, N)`, `${f(p.x, 2)}, ${f(p.y, 2)}`] as [string, string])] }; } },
  { id: 'tach', cat: 'sur', title: 'Tacheometry & trig levelling', inputs: [{ k: 's', label: 'Staff intercept s (m)', def: 1.25 }, { k: 't', label: 'Vertical angle θ (°)', def: 5 }, { k: 'k', label: 'k', def: 100 }, { k: 'C', label: 'C', def: 0 }, { k: 'hi', label: 'Instrument height (m)', def: 1.4 }],
    run: (v) => { const r = SV.tacheometry(n(v.s), n(v.t), n(v.k), n(v.C)); return { rows: [['Horizontal distance', `${f(r.D, 3)} m`], ['Vertical component', `${f(r.V, 3)} m`], ['Trig height (D tanθ + hi)', `${f(SV.trigHeight(r.D, n(v.t), n(v.hi)), 3)} m`]] }; } },
  { id: 'area', cat: 'sur', title: 'Area from offsets', inputs: [{ k: 'o', label: 'Offsets (m, comma)', def: '0, 2.5, 3.5, 5, 4.6, 3.2, 0', text: true }, { k: 'h', label: 'Interval (m)', def: 10 }, { k: 'd', label: 'Sight distance for correction (km)', def: 1 }],
    run: (v) => { const r = SV.areaOffsets(list(v.o), n(v.h)); const c = SV.curvRefr(n(v.d)); return { rows: [['Trapezoidal', `${f(r.trap)} m²`], ['Simpson ⅓', Number.isFinite(r.simp) ? `${f(r.simp)} m²` : 'odd offsets चाहिए'], ['Curvature corr.', `${f(c.curvature, 4)} m`], ['Refraction corr.', `${f(c.refraction, 4)} m`], ['Combined', `${f(c.combined, 4)} m`]] }; } },
  /* ------------------------------ Transport ------------------------------ */
  { id: 'sight', cat: 'tr', title: 'SSD / OSD', inputs: [{ k: 'V', label: 'Design speed (km/h)', def: 80 }, { k: 't', label: 'Reaction time (s)', def: 2.5 }, { k: 'f', label: 'Longitudinal f', def: 0.35 }, { k: 'G', label: 'Gradient (+up, fraction)', def: 0 }, { k: 'Vb', label: 'Overtaken vehicle speed (km/h)', def: 64 }, { k: 'a', label: 'Acceleration (m/s²)', def: 0.67 }],
    run: (v) => { const o = TR.osd(n(v.V), n(v.Vb), n(v.a)); return { rows: [['SSD', `${f(TR.ssd(n(v.V), n(v.t), n(v.f), n(v.G)), 1)} m`], ['ISD (2×SSD)', `${f(2 * TR.ssd(n(v.V), n(v.t), n(v.f), n(v.G)), 1)} m`], ['OSD (one-way)', `${f(o.osd, 0)} m`], ['OSD (two-way)', `${f(o.twoWay, 0)} m`]], notes: ['IRC: f speed के साथ घटता है (0.35–0.40); tables से मिलान करें'] }; } },
  { id: 'hcurve', cat: 'tr', title: 'Horizontal curve design', inputs: [{ k: 'V', label: 'Speed (km/h)', def: 80 }, { k: 'R', label: 'Radius (m)', def: 250 }, { k: 'n', label: 'Lanes', def: 2 }, { k: 'l', label: 'Wheel base (m)', def: 6.1 }, { k: 'ter', label: 'Terrain', def: 'plain', opts: ['plain', 'hilly'] }],
    run: (v) => { const s = TR.superelevation(n(v.V), n(v.R)); const w = TR.extraWidening(n(v.n), n(v.l), n(v.V), n(v.R)); const t = TR.transitionLength(n(v.V), n(v.R), v.ter as 'plain'); return { ok: s.ok, rows: [['Min radius (e 7%, f 0.15)', `${f(TR.minRadius(n(v.V)), 0)} m`], ['Superelevation', `${f(s.e * 100, 2)}%`], ['Friction needed', f(s.f, 3)], ['Safe speed', `${f(s.Vallow, 0)} km/h`], ['Extra widening', `${f(w.total, 2)} m`], ['Transition length', `${f(t.Ls, 0)} m (C = ${f(t.C, 2)})`]] }; } },
  { id: 'msa', cat: 'tr', title: 'Pavement traffic (IRC 37 msa)', inputs: [{ k: 'cv', label: 'CVPD (latest count)', def: 2000 }, { k: 'r', label: 'Growth rate (fraction)', def: 0.05 }, { k: 'x', label: 'Years until opening', def: 2 }, { k: 'n', label: 'Design life (years)', def: 15 }, { k: 'D', label: 'Lane distribution D', def: 0.5 }, { k: 'F', label: 'VDF F', def: 2.5 }, { k: 'cbr', label: 'Subgrade CBR %', def: 8 }],
    run: (v) => ({ rows: [['Design traffic', `${f(TR.msa(n(v.cv), n(v.r), n(v.x), n(v.n), n(v.D), n(v.F)), 1)} msa`], ['Subgrade MR', `${f(TR.subgradeMr(n(v.cbr)), 1)} MPa`]], notes: ['Layer thickness IRC 37:2018 के catalogue/IITPAVE से'] }) },
  { id: 'signal', cat: 'tr', title: 'Signal timing (Webster)', inputs: [{ k: 'L', label: 'Lost time per cycle (s)', def: 12 }, { k: 'y', label: 'Critical flow ratios y (comma)', def: '0.25, 0.20, 0.15', text: true }],
    run: (v) => { const r = TR.webster(n(v.L), list(v.y)); return { ok: Number.isFinite(r.C0), rows: [['ΣY', f(r.Y, 3)], ['Optimum cycle', Number.isFinite(r.C0) ? `${f(r.C0, 0)} s` : 'Y ≥ 1: oversaturated'], ...r.greens.map((g, i) => [`Phase ${i + 1} green`, `${f(g, 0)} s`] as [string, string])] }; } },
  { id: 'rigid', cat: 'tr', title: 'Rigid pavement (Westergaard interior)', inputs: [{ k: 'P', label: 'Wheel load (kg)', def: 5100 }, { k: 'h', label: 'Slab thickness (cm)', def: 25 }, { k: 'k', label: 'Modulus of subgrade k (kg/cm³)', def: 8 }, { k: 'a', label: 'Contact radius (cm)', def: 15 }],
    run: (v) => { const r = TR.westergaardInterior(n(v.P), n(v.h), n(v.k), n(v.a)); return { rows: [['Radius of relative stiffness l', `${f(r.l, 1)} cm`], ['Equivalent radius b', `${f(r.b, 2)} cm`], ['Interior stress', `${f(r.S, 2)} kg/cm²`]] }; } },
  /* ------------------------------ Environment ------------------------------ */
  { id: 'pop', cat: 'env', title: 'Population forecast & water demand', inputs: [{ k: 'c', label: 'Census populations (decadal, oldest first)', def: '58000, 72000, 91000, 112000', text: true }, { k: 'm', label: 'Decades ahead', def: 3 }, { k: 'lpcd', label: 'Rate (lpcd)', def: 135 }],
    run: (v) => { const r = EN.populationForecast(list(v.c), n(v.m)); const d = EN.waterDemand(r.geometric, n(v.lpcd)); return { rows: [['Arithmetic', f(r.arithmetic, 0)], ['Geometric', f(r.geometric, 0)], ['Incremental increase', f(r.incremental, 0)], ['Decadal growth', `${f(r.growthPct, 1)}%`], ['Avg demand (geometric pop.)', `${f(d.avg, 2)} MLD`], ['Max daily / peak hourly', `${f(d.maxDaily, 2)} / ${f(d.peakHourly, 2)} MLD`], ['Fire demand', `${f(d.fire, 3)} MLD`]] }; } },
  { id: 'bod', cat: 'env', title: 'BOD & kinetics', inputs: [{ k: 'L0', label: 'Ultimate BOD L0 (mg/L)', def: 250 }, { k: 'k', label: 'k20 (base 10, /day)', def: 0.1 }, { k: 'T', label: 'Temperature (°C)', def: 27 }, { k: 't', label: 'Days', def: 3 }, { k: 'DOi', label: 'Test DO initial', def: 8.5 }, { k: 'DOf', label: 'Test DO final', def: 4.1 }, { k: 'P', label: 'Dilution fraction P', def: 0.02 }],
    run: (v) => { const kT = EN.kTemp(n(v.k), n(v.T)); return { rows: [['kT', f(kT, 4)], [`BOD${v.t} at T`, `${f(EN.bodT(n(v.L0), kT, n(v.t)), 1)} mg/L`], ['BOD from test', `${f(EN.bodFromTest(n(v.DOi), n(v.DOf), n(v.P)), 1)} mg/L`]] }; } },
  { id: 'sed', cat: 'env', title: 'Sedimentation tank & Stokes', inputs: [{ k: 'Q', label: 'Flow (MLD)', def: 10 }, { k: 'sor', label: 'Surface overflow rate (m³/m²/d)', def: 30 }, { k: 'dep', label: 'Depth (m)', def: 3 }, { k: 'r', label: 'L : B', def: 4 }, { k: 'd', label: 'Particle dia (mm)', def: 0.05 }],
    run: (v) => { const r = EN.sedimentationTank(n(v.Q), n(v.sor), n(v.dep), n(v.r)); return { rows: [['Surface area', `${f(r.A, 0)} m²`], ['L × B', `${f(r.L, 1)} × ${f(r.B, 1)} m`], ['Detention time', `${f(r.detentionHr, 2)} h`], ['Stokes settling velocity', `${(EN.stokes(n(v.d) / 1000) * 1000).toFixed(3)} mm/s`]] }; } },
  { id: 'rwh', cat: 'env', title: 'Rainwater harvesting & septic tank', inputs: [{ k: 'A', label: 'Roof area (m²)', def: 200 }, { k: 'R', label: 'Annual rainfall (mm)', def: 900 }, { k: 'C', label: 'Runoff coefficient', def: 0.8 }, { k: 'u', label: 'Users (septic)', def: 20 }],
    run: (v) => { const s = EN.septicTank(n(v.u)); return { rows: [['Harvestable water', `${f(EN.rainHarvest(n(v.A), n(v.R), n(v.C)) / 1000, 1)} m³/year`], ['Septic tank (rough)', `${f(s.L, 2)} × ${f(s.B, 2)} × ${s.depth} m liquid`]], notes: ['Septic tank का अंतिम sizing IS 2470 / CPHEEO tables से'] }; } },
  /* ------------------------------ Contract & planning ------------------------------ */
  { id: 'pert', cat: 'pm', title: 'PERT probability', inputs: [{ k: 'Te', label: 'Expected project time Te (days)', def: 120 }, { k: 'var', label: 'Σ variance on critical path', def: 36 }, { k: 'T', label: 'Scheduled time T', def: 128 }],
    run: (v) => { const z = (n(v.T) - n(v.Te)) / Math.sqrt(n(v.var)); return { rows: [['Z', f(z, 3)], ['Probability', `${f(WK.normCdf(z) * 100, 1)}%`]] }; } },
  { id: 'deprec', cat: 'pm', title: 'Depreciation & sinking fund', inputs: [{ k: 'C', label: 'Cost', def: 1000000 }, { k: 'S', label: 'Salvage', def: 100000 }, { k: 'n', label: 'Life (years)', def: 10 }, { k: 'i', label: 'Interest rate (fraction)', def: 0.08 }],
    run: (v) => { const [C, S, N, i] = [n(v.C), n(v.S), n(v.n), n(v.i)]; return { rows: [['Straight line / yr', inr((C - S) / N)], ['Declining balance rate', `${f((1 - Math.pow(S / C, 1 / N)) * 100, 2)}%`], ['Sinking fund / yr', inr(((C - S) * i) / (Math.pow(1 + i, N) - 1))], ['Capital recovery / yr', inr((C * i * Math.pow(1 + i, N)) / (Math.pow(1 + i, N) - 1))]] }; } },
  { id: 'emi', cat: 'pm', title: 'Equipment: own vs hire', inputs: [{ k: 'cost', label: 'Machine cost', def: 3500000 }, { k: 'life', label: 'Life (hours)', def: 10000 }, { k: 'sal', label: 'Salvage %', def: 10 }, { k: 'fuel', label: 'Fuel + operator /hr', def: 1500 }, { k: 'rm', label: 'Repair % of depreciation', def: 60 }, { k: 'hire', label: 'Hire rate /hr', def: 2800 }],
    run: (v) => { const dep = (n(v.cost) * (1 - n(v.sal) / 100)) / n(v.life); const own = dep * (1 + n(v.rm) / 100) + n(v.fuel); return { rows: [['Depreciation /hr', inr(dep)], ['Owning + operating /hr', inr(own)], ['Hire /hr', inr(n(v.hire))], ['Better option', own < n(v.hire) ? 'Own (ज़्यादा उपयोग पर)' : 'Hire']] }; } },
  /* ------------------------------ Units ------------------------------ */
  { id: 'units', cat: 'util', title: 'Unit converter', inputs: [{ k: 'x', label: 'Value', def: 1 }, { k: 'u', label: 'Convert', def: 'kgf/cm² → MPa', opts: ['kgf/cm² → MPa', 'MPa → kgf/cm²', 'kN → kgf', 'kN/m² → t/m²', 'psi → MPa', 'm³ → cft', 'cft → m³', 'acre → hectare', 'hectare → bigha (UP/Bihar ≈)', 'sq ft → m²', 'm² → sq ft', 'cumec → cusec', 'MLD → L/s', 'inch → mm'] }],
    run: (v) => {
      const x = n(v.x); const t: Record<string, [number, string]> = { 'kgf/cm² → MPa': [0.0980665, 'MPa'], 'MPa → kgf/cm²': [10.1972, 'kgf/cm²'], 'kN → kgf': [101.972, 'kgf'], 'kN/m² → t/m²': [0.101972, 't/m²'], 'psi → MPa': [0.00689476, 'MPa'], 'm³ → cft': [35.3147, 'cft'], 'cft → m³': [0.0283168, 'm³'], 'acre → hectare': [0.404686, 'ha'], 'hectare → bigha (UP/Bihar ≈)': [3.95, 'bigha (local unit varies)'], 'sq ft → m²': [0.092903, 'm²'], 'm² → sq ft': [10.7639, 'sq ft'], 'cumec → cusec': [35.3147, 'cusec'], 'MLD → L/s': [11.5741, 'L/s'], 'inch → mm': [25.4, 'mm'] };
      const [k, u] = t[v.u] ?? [1, '']; return { rows: [['Result', `${(x * k).toPrecision(6)} ${u}`]] };
    } },
];
export const CALC = Object.fromEntries(CALCS.map((c) => [c.id, c]));
