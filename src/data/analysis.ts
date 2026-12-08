/**
 * High-yield concept map (original analysis). Built from publicly reported subject-wise trends of
 * GATE CE, ESE CE (prelims/mains), SSC JE, RRB JE and State AE/JE papers. Not copied questions:
 * only which concepts keep coming back. Stars: ★★★ almost every year, ★★ frequent, ★ occasional.
 * Exams: G = GATE, E = ESE, J = SSC/RRB/State JE, A = State AE / PSU.
 */
import { SubjectId } from './subjects';

export interface HY { t: string; star: 1 | 2 | 3; ch: string; ex: string; tip: string }

export const HIGH_YIELD: Partial<Record<SubjectId, HY[]>> = {
  som: [
    { t: 'SFD/BMD, point of contraflexure', star: 3, ch: 'som-3', ex: 'GEJA', tip: 'dM/dx = V; V शून्य जहाँ, वहाँ M max' },
    { t: 'Bending stress, section modulus', star: 3, ch: 'som-4', ex: 'GEJA', tip: 'σ = My/I; Z = I/ymax' },
    { t: 'Mohr circle, principal stress', star: 3, ch: 'som-7', ex: 'GEA', tip: 'R = √(((σx−σy)/2)² + τ²)' },
    { t: 'Deflection: standard cases', star: 3, ch: 'som-8', ex: 'GEJA', tip: 'PL³/3EI, 5wL⁴/384EI, PL³/48EI' },
    { t: 'Euler buckling, effective length', star: 2, ch: 'som-9', ex: 'GEJA', tip: 'Fixed-free 2L, pinned L, fixed-fixed 0.5L' },
    { t: 'Elastic constants relation', star: 2, ch: 'som-1', ex: 'EJ', tip: 'E = 2G(1+μ) = 3K(1−2μ)' },
    { t: 'Torsion: hollow vs solid shaft', star: 2, ch: 'som-6', ex: 'EJA', tip: 'T/J = τ/r = Gθ/L' },
    { t: 'Thermal stress with gap', star: 2, ch: 'som-2', ex: 'GEJ', tip: 'σ = E(αΔTL − gap)/L' },
  ],
  sa: [
    { t: 'Static/kinematic indeterminacy', star: 3, ch: 'sa-1', ex: 'GEJA', tip: 'Ds = m + r − 2j (truss); 3m + r − 3j (frame)' },
    { t: 'Influence lines, moving loads', star: 3, ch: 'sa-8', ex: 'GEA', tip: 'Müller-Breslau से ILD shape' },
    { t: 'Moment distribution / slope-deflection', star: 2, ch: 'sa-6', ex: 'GEA', tip: 'Stiffness 4EI/L, far end pinned 3EI/L' },
    { t: 'Plastic collapse load', star: 2, ch: 'sa-11', ex: 'GE', tip: 'Fixed central P: 8Mp/L' },
    { t: 'Truss member forces, zero-force members', star: 2, ch: 'sa-2', ex: 'GEJ', tip: 'Unloaded joint, 2 non-collinear members → 0' },
    { t: 'Three-hinged arch, cable', star: 2, ch: 'sa-9', ex: 'EA', tip: 'H = wL²/8h' },
  ],
  rcc: [
    { t: 'Limiting depth of NA, Mu,lim', star: 3, ch: 'rcc-2', ex: 'GEJA', tip: 'xu,max/d: 0.53/0.48/0.46 (Fe250/415/500)' },
    { t: 'Shear: τc, τc,max, stirrup spacing', star: 3, ch: 'rcc-4', ex: 'GEJA', tip: 'sv ≤ 0.75d, 300 mm' },
    { t: 'Development length, cover', star: 3, ch: 'rcc-5', ex: 'GEJA', tip: 'Ld = φσs/4τbd' },
    { t: 'Slab one-way/two-way, min steel', star: 2, ch: 'rcc-6', ex: 'EJ', tip: 'ly/lx > 2 → one-way; 0.12% HYSD' },
    { t: 'Column: min eccentricity, min/max steel', star: 2, ch: 'rcc-7', ex: 'GEJA', tip: '0.8%–4% (6% max)' },
    { t: 'Footing: one-way & punching shear', star: 2, ch: 'rcc-8', ex: 'EA', tip: 'Punching at d/2 from column face' },
    { t: 'Partial safety factors, load combos', star: 2, ch: 'rcc-1', ex: 'GEJ', tip: '1.5 concrete, 1.15 steel' },
    { t: 'Prestress losses', star: 2, ch: 'psc-3', ex: 'GEA', tip: 'Elastic shortening: pre-tension में ही' },
  ],
  steel: [
    { t: 'Bolt strength: shear, bearing', star: 3, ch: 'steel-2', ex: 'GEJA', tip: 'Vdsb = fu·A/(√3·1.25)' },
    { t: 'Fillet weld throat & strength', star: 3, ch: 'steel-3', ex: 'GEJA', tip: 'Throat = 0.7s' },
    { t: 'Tension member: 3 failure modes', star: 2, ch: 'steel-4', ex: 'GEA', tip: 'Gross yield, net rupture, block shear' },
    { t: 'Compression: slenderness limits, buckling class', star: 2, ch: 'steel-5', ex: 'GEJA', tip: 'λ ≤ 180 (DL+LL)' },
    { t: 'Plastic section modulus, shape factor', star: 2, ch: 'sa-11', ex: 'GEJ', tip: 'Rectangle 1.5, circle 1.7, I ≈ 1.12' },
    { t: 'Section classification', star: 1, ch: 'steel-1', ex: 'GE', tip: 'Plastic, compact, semi-compact, slender' },
  ],
  bmc: [
    { t: 'Cement: compounds, tests, types', star: 3, ch: 'bmc-3', ex: 'EJA', tip: 'C3S early strength, C2S later; Vicat, Le Chatelier' },
    { t: 'Bricks: classification, tests', star: 3, ch: 'bmc-2', ex: 'EJ', tip: 'First class absorption ≤ 20%' },
    { t: 'Concrete: w/c, workability tests', star: 3, ch: 'ct-2', ex: 'GEJA', tip: 'Slump, compaction factor, Vee-Bee' },
    { t: 'Admixtures', star: 2, ch: 'ct-3', ex: 'EJ', tip: 'Accelerator CaCl₂, retarder gypsum/sugar' },
    { t: 'Timber: seasoning, defects', star: 2, ch: 'bmc-5', ex: 'EJ', tip: 'Moisture ≈ 10–12% after seasoning' },
    { t: 'Stones: tests, uses', star: 2, ch: 'bmc-1', ex: 'EJ', tip: 'Crushing, attrition, Smith test' },
    { t: 'Masonry bonds', star: 2, ch: 'bmc-7', ex: 'J', tip: 'English bond सबसे मज़बूत' },
    { t: 'Mix design, characteristic strength', star: 2, ch: 'ct-6', ex: 'GEJ', tip: 'ft = fck + 1.65s' },
  ],
  cpm: [
    { t: 'CPM: critical path, floats', star: 3, ch: 'cpm-2', ex: 'GEJA', tip: 'Total float = LS − ES' },
    { t: 'PERT: te, variance, probability', star: 3, ch: 'cpm-3', ex: 'GEA', tip: 'te = (a + 4m + b)/6; σ = (b−a)/6' },
    { t: 'Crashing, cost slope', star: 2, ch: 'cpm-4', ex: 'EA', tip: 'Cost slope = ΔC/ΔT' },
    { t: 'Equipment: productivity, owning cost', star: 2, ch: 'cpm-5', ex: 'EA', tip: 'Cycle time से output' },
    { t: 'Engineering economics: NPV, depreciation', star: 2, ch: 'cpm-8', ex: 'EA', tip: 'Straight line, declining balance, sinking fund' },
    { t: 'Estimation: units, methods', star: 3, ch: 'est-2', ex: 'J', tip: 'Long wall–short wall, centre line' },
    { t: 'Rate analysis, quantity of materials', star: 2, ch: 'est-4', ex: 'J', tip: 'Dry volume 1.54 × wet' },
  ],
  soil: [
    { t: 'Phase relations (e, n, S, w, G)', star: 3, ch: 'soil-1', ex: 'GEJA', tip: 'Se = wG' },
    { t: 'Consolidation, Cv, time factor', star: 3, ch: 'soil-8', ex: 'GEA', tip: 't = TvH²/Cv' },
    { t: 'Shear strength, triaxial tests', star: 3, ch: 'soil-9', ex: 'GEA', tip: 'σ1 = σ3 tan²(45 + φ/2) + 2c tan(45 + φ/2)' },
    { t: 'Effective stress, quick sand', star: 3, ch: 'soil-5', ex: 'GEJA', tip: 'ic = (G−1)/(1+e)' },
    { t: 'Bearing capacity (Terzaghi)', star: 3, ch: 'fe-5', ex: 'GEJA', tip: 'qu = cNc + qNq + 0.5γBNγ' },
    { t: 'Earth pressure (Rankine)', star: 2, ch: 'fe-2', ex: 'GEJA', tip: 'Ka = (1−sinφ)/(1+sinφ)' },
    { t: 'Compaction: OMC, MDD', star: 2, ch: 'soil-7', ex: 'EJ', tip: 'Heavier compaction → OMC घटे, MDD बढ़े' },
    { t: 'Permeability, flow net', star: 2, ch: 'soil-4', ex: 'GEJ', tip: 'q = kH·Nf/Nd' },
    { t: 'Pile capacity, group efficiency', star: 2, ch: 'fe-8', ex: 'GEA', tip: 'Converse–Labarre' },
    { t: 'Classification (IS), Atterberg limits', star: 2, ch: 'soil-2', ex: 'GEJ', tip: 'PI = LL − PL' },
  ],
  fm: [
    { t: 'Bernoulli, venturimeter, pitot', star: 3, ch: 'fm-4', ex: 'GEJA', tip: 'Q = Cd·a1a2√(2gh)/√(a1² − a2²)' },
    { t: 'Pipe flow: Darcy, minor losses, pipes in series/parallel', star: 3, ch: 'fm-7', ex: 'GEJA', tip: 'hf = fLV²/2gD' },
    { t: 'Open channel: specific energy, hydraulic jump', star: 3, ch: 'fm-9', ex: 'GEJA', tip: 'yc = (q²/g)^(1/3)' },
    { t: 'Hydrostatic force, buoyancy, metacentre', star: 2, ch: 'fm-2', ex: 'GEJ', tip: 'GM = I/V − BG' },
    { t: 'Dimensional analysis, model laws', star: 2, ch: 'fm-5', ex: 'GEA', tip: 'Froude model: Q ratio = Lr^2.5' },
    { t: 'Laminar flow', star: 2, ch: 'fm-6', ex: 'GEJ', tip: 'f = 64/Re; Vmax = 2Vavg' },
    { t: 'Turbines, pumps, specific speed', star: 2, ch: 'fm-10', ex: 'EJA', tip: 'Ns = N√P/H^(5/4)' },
    { t: 'Viscosity, surface tension', star: 2, ch: 'fm-1', ex: 'EJ', tip: 'Capillary h = 4σcosθ/ρgd' },
  ],
  hyd: [
    { t: 'Unit hydrograph, S-curve', star: 3, ch: 'hyd-4', ex: 'GEA', tip: 'UH area = 1 cm runoff' },
    { t: 'Infiltration indices (φ, W)', star: 3, ch: 'hyd-2', ex: 'GEJ', tip: 'Runoff = rain − φ·t (when i > φ)' },
    { t: 'Duty, delta, base period', star: 3, ch: 'irr-1', ex: 'GEJA', tip: 'Δ = 8.64B/D (m, days, ha/cumec)' },
    { t: 'Rational formula, floods', star: 2, ch: 'hyd-5', ex: 'GEJ', tip: 'Q = CIA/3.6 (km², mm/h)' },
    { t: 'Muskingum routing', star: 2, ch: 'hyd-6', ex: 'GE', tip: 'C0 + C1 + C2 = 1' },
    { t: 'Canal design (Kennedy, Lacey)', star: 2, ch: 'irr-3', ex: 'EJA', tip: 'V0 = 0.55mD^0.64' },
    { t: 'Gravity dam forces, stability', star: 2, ch: 'irr-6', ex: 'EA', tip: 'No tension: e ≤ B/6' },
    { t: 'Well hydraulics (Dupuit, Thiem)', star: 2, ch: 'hyd-7', ex: 'GE', tip: 'Confined: Q = 2πKb(s1 − s2)/ln(r2/r1)' },
    { t: 'Rain gauge network, missing data', star: 2, ch: 'hyd-1', ex: 'GEJ', tip: 'N = (Cv/ε)²' },
  ],
  env: [
    { t: 'BOD kinetics, BOD5 / ultimate', star: 3, ch: 'env2-2', ex: 'GEJA', tip: 'BODt = L0(1 − e^(−kt))' },
    { t: 'Activated sludge: F/M, SRT, SVI', star: 3, ch: 'env2-4', ex: 'GEA', tip: 'SVI = SV(mL/L)×1000/MLSS(mg/L)' },
    { t: 'Sedimentation: Stokes, surface loading', star: 3, ch: 'env1-4', ex: 'GEJA', tip: 'Removal depends on SOR, not depth' },
    { t: 'Population forecasting', star: 2, ch: 'env1-1', ex: 'EJ', tip: 'Arithmetic, geometric, incremental' },
    { t: 'Water quality: hardness, alkalinity, pH', star: 2, ch: 'env1-3', ex: 'GEJ', tip: 'Hardness as CaCO₃ = conc × 50/eq.wt' },
    { t: 'Chlorination, breakpoint', star: 2, ch: 'env1-6', ex: 'GEJ', tip: 'HOCl ~80× stronger than OCl⁻' },
    { t: 'Streeter-Phelps, DO sag', star: 2, ch: 'env2-6', ex: 'GE', tip: 'Critical time tc' },
    { t: 'Air pollution: Gaussian plume, stability', star: 2, ch: 'env2-8', ex: 'GEA', tip: 'Ground conc ∝ Q/(πσyσz u)' },
    { t: 'Noise addition (dB)', star: 2, ch: 'env2-8', ex: 'GEJ', tip: 'Two equal sources: +3 dB' },
    { t: 'Sewer design, self-cleansing velocity', star: 2, ch: 'env2-1', ex: 'EJ', tip: '0.6–0.75 m/s' },
  ],
  tr: [
    { t: 'SSD, OSD', star: 3, ch: 'hw-3', ex: 'GEJA', tip: 'SSD = vt + v²/2gf' },
    { t: 'Superelevation, extra widening', star: 3, ch: 'hw-4', ex: 'GEJA', tip: 'e + f = v²/gR' },
    { t: 'Traffic flow: q = kv, capacity', star: 3, ch: 'hw-5', ex: 'GEA', tip: 'qmax = vf·kj/4' },
    { t: 'Flexible pavement (CBR, IRC 37)', star: 2, ch: 'hw-8', ex: 'GEA', tip: 'msa from traffic growth' },
    { t: 'Rigid pavement: Westergaard, joints', star: 2, ch: 'hw-9', ex: 'GEA', tip: 'Radius of relative stiffness l' },
    { t: 'Aggregate & bitumen tests', star: 2, ch: 'hw-6', ex: 'GEJ', tip: 'Penetration, ductility, softening point' },
    { t: 'Marshall mix design', star: 2, ch: 'hw-7', ex: 'GE', tip: 'VMA, VFB, air voids' },
    { t: 'Railway: gauge, cant, creep', star: 2, ch: 'rail-2', ex: 'EJ', tip: 'Cant e = GV²/127R' },
    { t: 'Airport: runway length corrections', star: 2, ch: 'rail-5', ex: 'EJ', tip: 'Elevation +7%/300 m, temp +1%/°C' },
  ],
  sur: [
    { t: 'Levelling: RL, curvature & refraction', star: 3, ch: 'sur-3', ex: 'GEJA', tip: 'Combined = 0.0673d² m (d km)' },
    { t: 'Curves: elements, deflection angles', star: 3, ch: 'sur-7', ex: 'GEJA', tip: 'T = R tan(Δ/2)' },
    { t: 'Compass: bearings, local attraction', star: 3, ch: 'sur-2', ex: 'EJ', tip: 'Back bearing = FB ± 180°' },
    { t: 'Traverse adjustment (Bowditch)', star: 2, ch: 'sur-5', ex: 'GEJ', tip: 'Correction ∝ leg length' },
    { t: 'Tacheometry', star: 2, ch: 'sur-6', ex: 'GEJ', tip: 'D = (f/i)s + (f + d)' },
    { t: 'Chain errors, tape corrections', star: 2, ch: 'sur-1', ex: 'EJ', tip: 'Sag correction = w²L³/24P²' },
    { t: 'Photogrammetry scale, relief displacement', star: 2, ch: 'sur-10', ex: 'GE', tip: 'S = f/(H − h)' },
    { t: 'Contours: characteristics', star: 2, ch: 'sur-4', ex: 'J', tip: 'Never cross except overhang' },
  ],
  maths: [
    { t: 'Eigenvalues, rank, system of equations', star: 3, ch: 'maths-1', ex: 'GE', tip: 'Σλ = trace, Πλ = det' },
    { t: 'Probability & distributions', star: 3, ch: 'maths-6', ex: 'GE', tip: 'Poisson mean = variance' },
    { t: 'Numerical methods: Newton-Raphson, Simpson', star: 3, ch: 'maths-7', ex: 'GE', tip: 'Simpson 1/3: even intervals' },
    { t: 'ODE: linear, homogeneous', star: 2, ch: 'maths-3', ex: 'GE', tip: 'Auxiliary equation roots' },
    { t: 'Limits, maxima-minima, integration', star: 2, ch: 'maths-2', ex: 'GE', tip: 'f′ = 0, f″ sign' },
    { t: 'Vector: gradient, divergence, Green/Gauss', star: 2, ch: 'maths-5', ex: 'GE', tip: 'curl(grad φ) = 0' },
    { t: 'PDE classification, Laplace', star: 1, ch: 'maths-4', ex: 'G', tip: 'B² − 4AC < 0 elliptic' },
  ],
};

export const METHOD: [string, string][] = [
  ['1. Weightage पहले', 'जिस विषय का exam में वज़न ज़्यादा और आपकी mastery कम, वही सबसे पहले। नीचे की list इसी हिसाब से sort है।'],
  ['2. ★★★ topics पक्के', 'हर विषय के ★★★ topics हर साल आते हैं। इन्हें lesson + 30 MCQ के बाद ही आगे बढ़ें।'],
  ['3. Formula → Concept → Numerical', 'पहले formula flashcard, फिर lesson का "समझें", फिर calculator से उदाहरण खुद हल करें।'],
  ['4. Spaced revision', 'गलत सवाल अपने-आप 1, 3, 7, 16 दिन बाद लौटते हैं। Revision queue रोज़ खाली करें।'],
  ['5. Mock + analysis', 'हर हफ़्ते full mock। हर गलत सवाल का कारण लिखें: concept, calculation, या जल्दबाज़ी।'],
  ['6. आख़िरी 30 दिन', 'नया पढ़ना बंद। केवल formula cards, ★★★ topics, bookmarks और mocks।'],
];

export const ANALYSIS_NOTE = 'वज़न पिछले सालों के सार्वजनिक paper analysis के trend पर आधारित अनुमान हैं; हर साल 10–15% बदल सकते हैं। Official syllabus और notification हमेशा मिलाएँ।';
