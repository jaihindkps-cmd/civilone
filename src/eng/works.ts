import { parseYmd } from './core';
/* Contract / tender finance: bid capacity, eligibility, RA bills, escalation, LD, EVM. */

export interface EVM { pv: number; ev: number; ac: number; spi: number; cpi: number; eac: number; etc: number; vac: number; tcpi: number }
export function evm(budget: number, plannedPct: number, actualPct: number, spent: number): EVM {
  const pv = (budget * plannedPct) / 100, ev = (budget * actualPct) / 100, ac = spent;
  const spi = pv > 0 ? ev / pv : 1, cpi = ac > 0 ? ev / ac : 1;
  const eac = cpi > 0 ? budget / cpi : budget;
  const tcpi = budget - ac > 0 ? (budget - ev) / (budget - ac) : NaN;
  return { pv, ev, ac, spi, cpi, eac, etc: eac - ac, vac: budget - eac, tcpi };
}
export function plannedPct(start: string, end: string, today = new Date()): number {
  const s = parseYmd(start), e = parseYmd(end);
  if (!Number.isFinite(s) || !Number.isFinite(e) || e <= s) return 0;
  return Math.min(100, Math.max(0, ((today.getTime() - s) / (e - s)) * 100));
}
/** S-curve planned % (cumulative normal-ish logistic) — more realistic than linear */
export function plannedPctS(start: string, end: string, today = new Date()): number {
  const lin = plannedPct(start, end, today) / 100;
  if (lin <= 0 || lin >= 1) return lin * 100;
  const k = 8, sig = (t: number) => 1 / (1 + Math.exp(-k * (t - 0.5)));
  return ((sig(lin) - sig(0)) / (sig(1) - sig(0))) * 100;
}
export const daysLeft = (date: string, today = new Date()) => {
  const d = parseYmd(date);
  return Number.isFinite(d) ? Math.ceil((d - today.getTime()) / 86400000) : NaN;
};
export const daysBetween = (a: string, b: string) => {
  const x = parseYmd(a), y = parseYmd(b);
  return Number.isFinite(x) && Number.isFinite(y) ? Math.round((y - x) / 86400000) : NaN;
};

/** Assessed available bid capacity = A·N·M − B. turnovers: last 5 FY (oldest first), escalation %/yr to bring to current price */
export function bidCapacity(turnovers: number[], N: number, B: number, M = 2, escPct = 7) {
  const n = turnovers.length;
  const updated = turnovers.map((t, i) => t * Math.pow(1 + escPct / 100, n - i));
  const A = Math.max(0, ...updated);
  return { updated, A, capacity: A * N * M - B };
}
/** CPWD-type similar-work criteria */
export function similarWorkCheck(estimate: number, works: number[]) {
  const c1 = works.filter((w) => w >= 0.4 * estimate).length >= 3;
  const c2 = works.filter((w) => w >= 0.5 * estimate).length >= 2;
  const c3 = works.some((w) => w >= 0.8 * estimate);
  return { t40: 0.4 * estimate, t50: 0.5 * estimate, t80: 0.8 * estimate, c1, c2, c3, ok: c1 || c2 || c3 };
}

export function bidPrice(direct: number, overheadPct: number, profitPct: number, gstPct: number) {
  const withOH = direct * (1 + overheadPct / 100), quote = withOH * (1 + profitPct / 100);
  return { quote, gst: (quote * gstPct) / 100, total: quote * (1 + gstPct / 100) };
}
export function rankBids(estimate: number, bids: { name: string; amount: number }[]) {
  return [...bids].filter((b) => b.amount > 0).sort((a, b) => a.amount - b.amount)
    .map((b, i) => ({ ...b, rank: `L${i + 1}`, vsEst: estimate > 0 ? ((b.amount - estimate) / estimate) * 100 : 0 }));
}

export interface BillDeductions { sdPct: number; itPct: number; gstTdsPct: number; cessPct: number; mobRecovery: number; other: number }
export const DEFAULT_DED: BillDeductions = { sdPct: 2.5, itPct: 2, gstTdsPct: 2, cessPct: 1, mobRecovery: 0, other: 0 };
/** RA bill: cumulative gross value to date & previous → this bill net payable */
export function raBill(cumGross: number, prevGross: number, ded: BillDeductions, gstOnWorksPct = 18, escalation = 0) {
  const gross = Math.max(0, cumGross - prevGross) + escalation;
  const gst = (gross * gstOnWorksPct) / 100;
  const sd = (gross * ded.sdPct) / 100, it = (gross * ded.itPct) / 100, gtds = (gross * ded.gstTdsPct) / 100, cess = (gross * ded.cessPct) / 100;
  const totalDed = sd + it + gtds + cess + ded.mobRecovery + ded.other;
  return { gross, gst, invoice: gross + gst, sd, it, gtds, cess, mob: ded.mobRecovery, other: ded.other, totalDed, net: gross + gst - totalDed };
}
/** Price variation per component: V = W × (X/100) × (Pi − Po)/Po  (CPWD cl.10CC style) */
export function escalation(W: number, comps: { name: string; pct: number; Po: number; Pi: number }[], lessPct = 0) {
  const Wn = W * (1 - lessPct / 100);
  const rows = comps.map((c) => ({ ...c, V: c.Po > 0 ? (Wn * c.pct / 100) * ((c.Pi - c.Po) / c.Po) : 0 }));
  return { rows, total: rows.reduce((s, r) => s + r.V, 0) };
}
/** Liquidated damages: rate % per week (or per month) of contract value, capped */
export function ld(contractValue: number, delayDays: number, ratePct: number, per: 'week' | 'month' | 'day' = 'week', capPct = 10) {
  const units = per === 'week' ? delayDays / 7 : per === 'month' ? delayDays / 30 : delayDays;
  const raw = (contractValue * ratePct * units) / 100, cap = (contractValue * capPct) / 100;
  return { raw, cap, ld: Math.min(raw, cap), capped: raw > cap };
}
export const mobAdvance = (cv: number, pct = 10, interestPct = 10) => ({ amount: (cv * pct) / 100, interestPA: (cv * pct * interestPct) / 1e4 });
/** Simple cash-flow forecast: monthly S-curve spend for given value & months */
export function cashflow(value: number, months: number) {
  const sig = (t: number) => 1 / (1 + Math.exp(-8 * (t - 0.5)));
  const s0 = sig(0), s1 = sig(1);
  let prev = 0;
  return Array.from({ length: months }, (_, i) => {
    const c = ((sig((i + 1) / months) - s0) / (s1 - s0)) * value;
    const m = c - prev; prev = c;
    return { month: i + 1, spend: m, cum: c };
  });
}

/* ---------- CPM (critical path) ---------- */
export interface Act { id: string; name: string; dur: number; preds: string[] }
export function cpm(acts: Act[]) {
  const map = new Map(acts.map((a) => [a.id, a]));
  const ES: Record<string, number> = {}, EF: Record<string, number> = {}, LS: Record<string, number> = {}, LF: Record<string, number> = {};
  const order: string[] = [], seen = new Set<string>(), temp = new Set<string>();
  let cyclic = false;
  const visit = (id: string) => {
    if (seen.has(id)) return; if (temp.has(id)) { cyclic = true; return; }
    temp.add(id); (map.get(id)?.preds ?? []).forEach((p) => map.has(p) && visit(p)); temp.delete(id); seen.add(id); order.push(id);
  };
  acts.forEach((a) => visit(a.id));
  if (cyclic) return { ok: false as const, error: 'Activities में loop है' };
  order.forEach((id) => { const a = map.get(id)!; ES[id] = Math.max(0, ...a.preds.filter((p) => map.has(p)).map((p) => EF[p])); EF[id] = ES[id] + a.dur; });
  const T = Math.max(0, ...Object.values(EF));
  [...order].reverse().forEach((id) => {
    const succ = acts.filter((s) => s.preds.includes(id));
    LF[id] = succ.length ? Math.min(...succ.map((s) => LS[s.id])) : T; LS[id] = LF[id] - map.get(id)!.dur;
  });
  const rows = acts.map((a) => ({ ...a, ES: ES[a.id], EF: EF[a.id], LS: LS[a.id], LF: LF[a.id], float: LS[a.id] - ES[a.id], critical: Math.abs(LS[a.id] - ES[a.id]) < 1e-9 }));
  return { ok: true as const, T, rows, path: rows.filter((r) => r.critical).sort((a, b) => a.ES - b.ES).map((r) => r.id) };
}
/** PERT: te = (a + 4m + b)/6, σ² = ((b−a)/6)² ; probability of completion by T using normal CDF */
export const pertTe = (a: number, m: number, b: number) => ({ te: (a + 4 * m + b) / 6, var: ((b - a) / 6) ** 2 });
export function normCdf(z: number) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}

/* ---------- Go / No-Go ---------- */
export const GONOGO: { key: string; label: string; weight: number }[] = [
  { key: 'tech', label: 'Technical क्षमता / similar work अनुभव', weight: 3 },
  { key: 'fin', label: 'Financial fit (EMD, PG, working capital)', weight: 3 },
  { key: 'margin', label: 'Margin की संभावना', weight: 3 },
  { key: 'client', label: 'Client का payment record', weight: 2 },
  { key: 'comp', label: 'Competition कम है', weight: 2 },
  { key: 'risk', label: 'Contract terms (PVC, LD, DLP) अनुकूल', weight: 2 },
  { key: 'site', label: 'Location / logistics / ROW', weight: 1 },
  { key: 'cap', label: 'Bid capacity और resources उपलब्ध', weight: 2 },
];
export function goNoGo(scores: Record<string, number>) {
  let got = 0, max = 0;
  GONOGO.forEach((g) => { got += (scores[g.key] ?? 0) * g.weight; max += 5 * g.weight; });
  const pct = max ? (got / max) * 100 : 0;
  const answered = GONOGO.every((g) => scores[g.key]);
  return { pct, verdict: !answered ? 'Score भरें' : pct >= 70 ? 'GO' : pct >= 50 ? 'सोच-समझकर' : 'NO-GO' };
}
