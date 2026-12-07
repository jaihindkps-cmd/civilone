export function populationForecast(census: number[], decadesAhead: number) {
  const n = census.length, last = census[n - 1];
  const inc = census.slice(1).map((p, i) => p - census[i]);
  const xbar = inc.reduce((a, b) => a + b, 0) / inc.length;
  const incInc = inc.slice(1).map((v, i) => v - inc[i]);
  const ybar = incInc.length ? incInc.reduce((a, b) => a + b, 0) / incInc.length : 0;
  const rates = census.slice(1).map((p, i) => p / census[i]);
  const rg = Math.pow(rates.reduce((a, b) => a * b, 1), 1 / rates.length) - 1;
  const m = decadesAhead;
  return {
    arithmetic: last + m * xbar,
    geometric: last * (1 + rg) ** m,
    incremental: last + m * xbar + ((m * (m + 1)) / 2) * ybar,
    growthPct: rg * 100,
  };
}
export function waterDemand(pop: number, lpcd = 135, fireDemand = true) {
  const avg = (pop * lpcd) / 1e6; // MLD
  const fire = fireDemand ? (100 * Math.sqrt(pop / 1000)) / 1000 : 0; // CPHEEO: 100√P kL/d (P in thousands) → MLD
  return { avg, maxDaily: avg * 1.8, peakHourly: avg * 2.7, fire };
}
export const bodT = (L0: number, k: number, t: number) => L0 * (1 - Math.pow(10, -k * t));
export const kTemp = (k20: number, T: number) => k20 * Math.pow(1.047, T - 20);
export const bodFromTest = (DOi: number, DOf: number, dilutionP: number) => (DOi - DOf) / dilutionP;
export function sedimentationTank(Q_MLD: number, sor = 30, depth = 3, LtoB = 4) {
  const Q = (Q_MLD * 1000); // m³/d
  const A = Q / sor, B = Math.sqrt(A / LtoB), L = LtoB * B, V = A * depth;
  return { A, L, B, V, detentionHr: (V / Q) * 24 };
}
/** Stokes settling velocity (m/s) d m, Gs, ν m²/s */
export const stokes = (d: number, Gs = 2.65, nu = 1.01e-6) => (9.81 * (Gs - 1) * d * d) / (18 * nu);
export const rainHarvest = (areaM2: number, rainMm: number, C = 0.8) => areaM2 * (rainMm / 1000) * C * 1000; // litres
export function septicTank(users: number) {
  // Very rough CPHEEO-style sizing: ~ 0.085 m³/user sludge+liquid with min 1.5 m depth
  const V = Math.max(1.5, users * 0.085 + 0.6), depth = 1.5, B = Math.max(0.75, Math.sqrt(V / (depth * 3)));
  return { V, L: 3 * B, B, depth };
}
export const chlorineDose = (demand: number, residual = 0.2) => demand + residual;
/** Air quality index sub-index (linear) */
export const aqiSub = (C: number, Clo: number, Chi: number, Ilo: number, Ihi: number) => ((Ihi - Ilo) / (Chi - Clo)) * (C - Clo) + Ilo;
