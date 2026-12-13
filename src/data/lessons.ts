/** Offline lessons (original). Key = library chapter id. Format: "## heading", "- bullet", plain paragraphs. */
import { L1 } from './lessons_b1';
import { L2 } from './lessons_b2';
import { L3 } from './lessons_b3';
import { L4 } from './lessons_b4';
import { L5 } from './lessons_b5';
import { L6 } from './lessons_b6';
import { L7 } from './lessons_b7';
import { L8 } from './lessons_b8';
import { L9 } from './lessons_b9';
import { L10 } from './lessons_b10';
import { L11 } from './lessons_b11';
import { L12 } from './lessons_b12';
import { TGT_LESSONS } from './tgt_courses';
import { TGT_MATH_LESSONS } from './tgt_math';
const BASE: Record<string, string> = {
  'som-1': `## समझें
किसी bar पर load P लगने से अंदर जो resisting force प्रति unit area पैदा होता है वह stress (σ = P/A) है। लंबाई में जो बदलाव होता है उसका मूल लंबाई से अनुपात strain (ε = δ/L) है। Elastic सीमा में σ = Eε (Hooke's law)।
## कदम
- Load और area की units एक करें (N, mm → MPa)
- δ = PL/AE से elongation
- Section बदलता हो तो हर हिस्से का δ अलग निकालकर जोड़ें
- Composite bar: दोनों का strain बराबर, loads का जोड़ = P
## हल किया उदाहरण
Steel rod, L = 2 m, d = 20 mm, P = 50 kN, E = 200 GPa।
A = π×20²/4 = 314.2 mm²; σ = 50000/314.2 = 159.2 MPa; δ = PL/AE = 50000×2000/(314.2×200000) = 1.59 mm।
## याद रखें
- E = 2G(1+μ) = 3K(1−2μ); μ ≤ 0.5
- Mild steel: proportional limit → yield → ultimate → fracture
- Volumetric strain (bar) = ε(1 − 2μ)
## Exam में
GATE/SSC में composite bar, varying section और elastic constants के numerical सबसे ज़्यादा आते हैं।`,

  'som-3': `## समझें
SF किसी section के एक तरफ़ के सभी vertical forces का जोड़ है, BM उनके moments का जोड़। Diagram से पता चलता है कि beam कहाँ सबसे ज़्यादा stressed है।
## कदम
- Reactions निकालें (ΣV = 0, ΣM = 0)
- बाएँ से हर load point पर SF लिखें
- dM/dx = V: जहाँ SF शून्य वहाँ BM maximum
- Load का degree n → SF n+1 → BM n+2
## हल किया उदाहरण
SS beam, span 6 m, UDL 10 kN/m: RA = RB = 30 kN। SF: +30 से −30 (linear), centre पर 0। Mmax = wL²/8 = 10×36/8 = 45 kN·m (centre)।
Cantilever 3 m, सिरे पर 20 kN: SF = 20 kN constant; Mmax = 20×3 = 60 kN·m (fixed end पर, hogging)।
## याद रखें
- Point load → SF में jump; couple → BM में jump
- Contraflexure: जहाँ BM का sign बदले (overhang beams)
## Exam में
Diagram की shape (linear/parabolic/cubic) और max BM की location वाले सवाल पक्के हैं। Calculator tab में Beam solver से अपने उत्तर जाँचें।`,

  'som-4': `## समझें
Bending में neutral axis के ऊपर compression और नीचे tension (sagging में) होता है। Stress, NA से दूरी के अनुपात में बढ़ता है।
## कदम
- NA की position (centroid) और I निकालें
- σ = M·y/I; अधिकतम y = extreme fibre
- Z = I/ymax → σmax = M/Z
## हल किया उदाहरण
Rectangular beam 200 × 400 mm, M = 80 kN·m।
Z = bd²/6 = 200×400²/6 = 5.33×10⁶ mm³; σmax = 80×10⁶/5.33×10⁶ = 15 MPa।
## याद रखें
- M/I = σ/y = E/R
- Same area में I-section का Z सबसे ज़्यादा (efficient)
- Circular Z = πd³/32
## Exam में
"Section modulus का अनुपात" और "किस section में stress कम" जैसे concept सवाल आम हैं।`,

  'som-6': `## समझें
Shaft पर torque T लगने से shear stress पैदा होता है जो centre पर शून्य और सतह पर अधिकतम होता है।
## कदम
- J = πd⁴/32 (solid), π(D⁴ − d⁴)/32 (hollow)
- τ = T·r/J; θ = TL/(GJ)
- Power से torque: P = 2πNT/60
## हल किया उदाहरण
P = 100 kW, N = 300 rpm, τallow = 60 MPa: T = 60P/(2πN) = 60×100000/(2π×300) = 3183 N·m।
d = (16T/(πτ))^(1/3) = (16×3.183×10⁶/(π×60))^(1/3) ≈ 64.6 mm → 65 mm लें।
## याद रखें
- Same weight में hollow shaft ज़्यादा torque लेता है
- Series shafts: torque बराबर, twist जुड़ता है; parallel: twist बराबर
## Exam में
Hollow vs solid comparison और power-torque numericals हर साल।`,

  'som-7': `## समझें
किसी बिंदु पर अलग-अलग planes पर stress अलग होता है। जिस plane पर shear शून्य हो वहाँ normal stress principal stress कहलाता है।
## कदम
- Centre = (σx + σy)/2, Radius R = √(((σx − σy)/2)² + τ²)
- σ1 = Centre + R, σ2 = Centre − R, τmax = R
- Principal plane: tan2θ = 2τ/(σx − σy)
## हल किया उदाहरण
σx = 80, σy = 20, τ = 40 MPa: Centre = 50, R = √(30² + 40²) = 50 → σ1 = 100, σ2 = 0, τmax = 50 MPa।
## याद रखें
- Mohr circle पर कोण दोगुना (2θ)
- Pure shear: σ1 = τ, σ2 = −τ, planes 45° पर
## Exam में
Mohr circle का radius/centre और principal stress का direct numerical: 2 marks पक्के।`,

  'som-8': `## समझें
Load से beam झुकता है; deflection बहुत ज़्यादा हो तो दरारें और असुविधा। Stiffness EI जितना अधिक, deflection उतना कम।
## कदम
- Standard cases याद रखें; superposition से जोड़ें
- Unknown case: EI y″ = M, दो बार integrate, boundary conditions
- Moment area: slope का अंतर = M/EI diagram का area
## हल किया उदाहरण
SS beam, L = 6 m, UDL 20 kN/m, EI = 5×10⁴ kN·m²:
δ = 5wL⁴/(384EI) = 5×20×1296/(384×50000) = 0.00675 m = 6.75 mm।
## याद रखें
- SS: UDL 5wL⁴/384EI, central P PL³/48EI
- Cantilever: UDL wL⁴/8EI, tip P PL³/3EI
- Fixed-fixed central P: PL³/192EI
## Exam में
Ratio वाले सवाल (span दोगुना → deflection 16 गुना UDL में) बहुत आते हैं।`,

  'som-9': `## समझें
लंबा, पतला column crushing से पहले buckling से फेल होता है। Euler load end conditions (effective length) पर निर्भर है।
## कदम
- Le निकालें: both hinged L, both fixed L/2, fixed-hinged L/√2, cantilever 2L
- Pcr = π²EI/Le²; slenderness λ = Le/r
- Short/intermediate columns: Rankine 1/P = 1/Pc + 1/Pe
## हल किया उदाहरण
Hinged steel strut, L = 3 m, I = 8×10⁶ mm⁴, E = 200 GPa: Pcr = π²×2×10⁵×8×10⁶/3000² = 1754 kN।
## याद रखें
- Both fixed का load both hinged का 4 गुना
- Buckling minimum I वाली axis पर
## Exam में
End conditions का ratio (1 : 4 : 2 : 0.25) सीधा पूछा जाता है।`,

  'sa-1': `## समझें
Static indeterminacy = unknown reactions/forces − equilibrium equations। Kinematic indeterminacy = joints की अज्ञात displacements की संख्या।
## कदम
- Beam: Ds = r − 3 (हर internal hinge −1)
- Plane frame: Ds = 3m + r − 3j − releases
- Plane truss: Ds = m + r − 2j
- Dk: हर free joint के displacements (axial neglect हो तो कम)
## हल किया उदाहरण
Propped cantilever: r = 4 → Ds = 1। Fixed-fixed beam: r = 6 → Ds = 3 (axial सहित)।
Portal frame दोनों base fixed: m = 3, j = 4, r = 6 → Ds = 9 + 6 − 12 = 3।
## याद रखें
- Ds < 0 → mechanism (unstable)
- Ds = 0 फिर भी geometrically unstable हो सकता है
## Exam में
GATE में लगभग हर साल 1 सवाल: frame/truss का Ds/Dk।`,

  'sa-6': `## समझें
Hardy Cross method: joints को पहले lock मानकर fixed end moments लें, फिर unbalanced moment को stiffness के अनुपात में बाँटें और आधा far end पर carry-over करें।
## कदम
- FEM: UDL wL²/12; central P PL/8
- Stiffness: far fixed 4EI/L, far hinged 3EI/L
- DF = k/Σk हर joint पर
- Balance → carry-over (½) → दोहराएँ जब तक छोटा न हो
## हल किया उदाहरण
Two equal spans L, UDL w, ends hinged: middle support moment = wL²/8 (hogging)। (Equal span, same EI पर DF = 0.5, 0.5।)
## याद रखें
- Sway frames में sway correction ज़रूरी
- Hinged end को release करने पर उसका moment शून्य
## Exam में
DF निकालना और एक cycle balance करना: GATE/ESE दोनों।`,

  'sa-8': `## समझें
Influence line बताती है कि unit load beam पर कहीं भी हो तो किसी एक बिंदु की reaction/SF/BM कितनी होगी। Moving loads (वाहन) के लिए ज़रूरी।
## कदम
- Müller-Breslau: वांछित force release करें, unit displacement दें, deflected shape = ILD
- Point load का effect = P × ordinate; UDL = w × area
## हल किया उदाहरण
SS span L, section x पर BM का ILD: triangle, peak ordinate x(L − x)/L। Midspan पर peak L/4 → single load P का max BM = PL/4।
## याद रखें
- Determinate: ILD सीधी रेखाएँ; indeterminate: curves
- Max BM at a section for UDL shorter than span: section UDL को उसी अनुपात में बाँटे
## Exam में
ILD ordinate और max SF/BM under moving UDL के सवाल।`,

  'rcc-2': `## समझें
Limit state में concrete का stress block लेते हैं: average 0.36fck·b·xu compression, steel 0.87fy·Ast tension। Design under-reinforced रखते हैं ताकि फेल होने से पहले चेतावनी (ductility) मिले।
## कदम
- d = D − effective cover
- Mu,lim = k·fck·b·d² (k = 0.148/0.138/0.133 for Fe250/415/500)
- Mu ≤ Mu,lim → Ast = (0.5fck/fy)[1 − √(1 − 4.6Mu/(fck b d²))]·bd
- Check Ast,min = 0.85bd/fy, Ast,max = 0.04bD
## हल किया उदाहरण
b = 230, d = 450, M20, Fe415, Mu = 100 kN·m।
Mu,lim = 0.138×20×230×450² = 128.5 kN·m > 100 ✓ singly।
4.6Mu/(fck bd²) = 4.6×10⁸/(20×230×202500) = 0.494 → √(1 − 0.494) = 0.711
Ast = (0.5×20/415)(1 − 0.711)×230×450 ≈ 720 mm² → 4-16φ (804 mm²)।
## याद रखें
- xu,max/d = 0.53, 0.48, 0.46
- Concrete strain 0.0035, steel 0.87fy
## Exam में
Mu,lim और Ast के direct numericals। Calculator → RCC → Beam flexure से जाँचें।`,

  'rcc-4': `## समझें
Shear stress τv = Vu/(bd)। Concrete खुद τc (Table 19, pt पर निर्भर) तक उठा लेता है; बाकी stirrups उठाते हैं। τv > τc,max हो तो section ही छोटा है।
## कदम
- τv निकालें, τc (pt = 100Ast/bd), τc,max (Table 20)
- Vus = Vu − τc·b·d
- sv = 0.87fy·Asv·d/Vus; max spacing min(0.75d, 300)
- Minimum stirrups हर हाल में
## हल किया उदाहरण
b = 230, d = 450, Vu = 150 kN, M20, pt ≈ 0.91% → τc ≈ 0.60 MPa।
τv = 150000/(230×450) = 1.45 MPa < 2.8 ✓। Vus = 150 − 0.60×230×450/1000 = 87.9 kN।
2L-8φ (Asv = 100.5), Fe415: sv = 0.87×415×100.5×450/87900 = 186 mm → 175 mm c/c।
## याद रखें
- Support के पास critical section d दूरी पर
- Torsion: Ve = Vu + 1.6Tu/b
## Exam में
τv vs τc तुलना और spacing: SSC JE/State AE में बहुत।`,

  'rcc-6': `## समझें
ly/lx > 2 हो तो slab एक दिशा में झुकता है (one-way), वरना दोनों दिशाओं में (two-way)। Slab में shear आमतौर पर समस्या नहीं; deflection (L/d) अक्सर depth तय करता है।
## कदम
- Load: self weight (25D) + floor finish + live load; wu = 1.5 × total
- One-way: M = wu·l²/8 (SS) प्रति metre width
- Two-way SS: Mx = αx·wu·lx², My = αy·wu·lx² (Table 27)
- Ast और spacing = 1000·abar/Ast ≤ min(3d, 300)
## हल किया उदाहरण
lx = 3.5 m one-way SS, D = 130, LL 3, FF 1 kN/m²: DL = 3.25 → total 7.25, wu = 10.9 kN/m²। M = 10.9×3.5²/8 = 16.7 kN·m/m।
## याद रखें
- Min steel 0.12% (HYSD) of bD
- Distribution steel ≤ min(5d, 450)
## Exam में
One-way/two-way पहचान, min steel, max spacing: theory MCQ।`,

  'rcc-7': `## समझें
Short column (Le/D < 12) crushing से, long column buckling + extra moment से फेल होता है। IS 456 में हर column के लिए minimum eccentricity मानी जाती है।
## कदम
- Le/D से short/slender तय करें
- emin = L/500 + D/30 ≥ 20 mm; अगर ≤ 0.05D तो Pu = 0.4fck·Ac + 0.67fy·Asc
- Asc 0.8%–4% (practical), bars ≥ 12 mm, कम से कम 4 (rect.)
- Ties: dia ≥ φ/4 और 6 mm; pitch ≤ least of (b, 16φ, 300)
## हल किया उदाहरण
300×450, M25, Fe500, Pu = 1500 kN: 1500×10³ = 0.4×25(135000 − Asc) + 0.67×500·Asc → Asc = 150000/325 = 462 mm² < 0.8% (1080) → Asc = 1080 mm² → 6-16φ (1206 mm²)।
## याद रखें
- Helical reinforcement: capacity × 1.05
- Biaxial bending: interaction (SP 16 charts)
## Exam में
Tie spacing और minimum steel वाले MCQ पक्के।`,

  'rcc-8': `## समझें
Footing column का load इतने बड़े area पर फैलाती है कि मिट्टी सुरक्षित दबाव में रहे। Depth अक्सर one-way और punching shear से तय होती है।
## कदम
- Area = (P + self weight ~10%)/SBC
- Net upward pressure (factored) pu = 1.5P/A
- Bending: column face पर Mu = pu·B·(cantilever)²/2
- One-way shear d दूरी पर; punching d/2 दूरी पर (τc = 0.25√fck)
- Ld check, min steel 0.12%
## हल किया उदाहरण
P = 800 kN, SBC 200 kN/m², column 400 mm: A = 880/200 = 4.4 m² → 2.1 × 2.1 m। pu = 1200/4.41 = 272 kN/m²। Cantilever = 0.85 m → Mu = 272×2.1×0.85²/2 = 206 kN·m।
## याद रखें
- Combined footing: CG of loads = CG of footing
- Bearing at column base: 0.45fck√(A1/A2) ≤ 2 गुना
## Exam में
Punching shear perimeter = 4(a + d) वाला सवाल। Calculator → RCC → Footing पूरा design करता है।`,

  'steel-2': `## समझें
Bolt जोड़ने वाले plates के बीच shear लेते हैं (bearing type)। Bolt value = shear capacity और bearing capacity में कम वाला।
## कदम
- Shear: Vdsb = fub(nn·Anb + ns·Asb)/(√3·γmb); Anb ≈ 0.78Asb
- Bearing: Vdpb = 2.5·kb·d·t·fu/γmb
- Bolts = Load/bolt value
- Pitch ≥ 2.5d, edge ≥ ~1.5d0
## हल किया उदाहरण
M20 (4.6), single shear threads, fub = 400: Anb = 0.78×314 = 245 mm²; Vdsb = 400×245/(1.732×1.25) = 45.3 kN। Plate 10 mm, kb = 0.5: Vdpb = 2.5×0.5×20×10×410/1.25 = 82 kN → bolt value 45.3 kN। 300 kN के लिए 7 bolts।
## याद रखें
- HSFG: slip-critical, friction से load
- Long joints (> 15d) में reduction factor
## Exam में
Bolt value, efficiency of joint वाले numericals।`,

  'steel-5': `## समझें
Compression member buckling से फेल होता है। IS 800 में imperfections के लिए buckling curves (a, b, c, d) हैं।
## कदम
- λ = KL/r; fcc = π²E/λ²; λn = √(fy/fcc)
- φ = 0.5[1 + α(λn − 0.2) + λn²]
- fcd = (fy/γm0)/(φ + √(φ² − λn²)); Pd = fcd·Ae
## हल किया उदाहरण
fy = 250, λ = 100, curve c (α = 0.49): fcc = 197.4, λn = 1.125, φ = 0.5[1 + 0.49×0.925 + 1.266] = 1.36, fcd = 227.3/(1.36 + √(1.85 − 1.266)) ≈ 107 MPa।
## याद रखें
- Rolled I: z-z curve a, y-y curve b
- λmax 180 (DL+LL), 250 (wind/EQ only)
- Built-up columns: lacing 40°–70°
## Exam में
λ और buckling class पहचान: GATE/ESE।`,

  'soil-1': `## समझें
मिट्टी तीन phases: solids, water, air। सभी गुण (unit weight, void ratio) इन्हीं के volume/weight से।
## कदम
- Phase diagram बनाएँ: Vs = 1 मानें
- e = Vv/Vs, n = e/(1+e), w = Ww/Ws, S = Vw/Vv
- Se = wG; γ = (G + Se)γw/(1+e)
## हल किया उदाहरण
G = 2.7, e = 0.6, w = 15%: S = 0.15×2.7/0.6 = 0.675; γd = 2.7×9.81/1.6 = 16.55 kN/m³; γ = (2.7 + 0.405)×9.81/1.6 = 19.04 kN/m³; γsat = (3.3)×9.81/1.6 = 20.2 kN/m³।
## याद रखें
- γd = γ/(1+w)
- Submerged γ′ = γsat − γw
## Exam में
हर exam में 1–2 phase relation numericals। Calculator → Geotech → Phase relations।`,

  'soil-2': `## समझें
Coarse soils grading से, fine soils plasticity (Atterberg limits) से classify होती हैं।
## कदम
- Sieve analysis → D10, D30, D60 → Cu, Cc
- Well graded sand: Cu > 6, Cc 1–3; gravel: Cu > 4
- Fine soil: LL, PL → PI; plasticity chart (A-line PI = 0.73(LL − 20))
- IS: LL < 35 low (L), 35–50 intermediate (I), > 50 high (H)
## हल किया उदाहरण
LL = 45, PL = 22 → PI = 23; A-line = 0.73×25 = 18.25 → ऊपर → CI (clay, intermediate)।
## याद रखें
- Liquidity index = (w − PL)/PI; consistency index = (LL − w)/PI
- Activity = PI/% clay
## Exam में
Classification symbol (CI, MH, SW) वाले सवाल।`,

  'soil-5': `## समझें
Terzaghi: soil skeleton केवल effective stress σ′ = σ − u से deform/strength लेता है। Water upward बहे तो σ′ घटता है; σ′ = 0 → quick sand।
## कदम
- σ = Σγh; u = γw·hw
- σ′ = σ − u
- Upward seepage: σ′ = γ′z − i·γw·z
- Critical gradient ic = γ′/γw = (G − 1)/(1 + e)
## हल किया उदाहरण
Water table सतह पर, γsat = 20: 5 m पर σ = 100, u = 49.05, σ′ = 50.95 kPa।
## याद रखें
- Water table ऊपर उठे → σ′ घटे → bearing capacity घटे
- FS against heave = ic/iexit
## Exam में
Layered soil में σ′ profile और quick sand के सवाल।`,

  'soil-8': `## समझें
Saturated clay पर load से पानी धीरे-धीरे निकलता है और volume घटता है (consolidation)। कितना (settlement) और कितनी देर (time) दोनों निकालते हैं।
## कदम
- NC clay: Sc = [CcH/(1 + e0)]·log[(σ′0 + Δσ)/σ′0]
- Time: t = Tv·Hdr²/cv; double drainage में Hdr = H/2
- Tv = (π/4)U² (U < 60%), 1.781 − 0.933 log(100 − U)
## हल किया उदाहरण
Cc = 0.3, H = 4 m, e0 = 0.9, σ′0 = 100, Δσ = 50 kPa: Sc = (0.3×4/1.9)·log 1.5 = 0.632×0.176 = 0.111 m (111 mm)।
U = 90% → Tv = 0.848; cv = 2 m²/yr, double drainage: t = 0.848×4/2 = 1.7 years।
## याद रखें
- Drainage path दोगुना → time 4 गुना
- OC clay में Cr (recompression) छोटा
## Exam में
Settlement + time के combined numericals GATE में नियमित।`,

  'soil-9': `## समझें
मिट्टी shear से फेल होती है: s = c′ + σ′tanφ′। Drainage की स्थिति (UU, CU, CD) के हिसाब से parameters बदलते हैं।
## कदम
- Direct shear: plot τ vs σ
- Triaxial: σ1 = σ3·tan²(45 + φ/2) + 2c·tan(45 + φ/2)
- UCS: cu = qu/2
- Failure plane angle = 45 + φ/2 (major principal plane से)
## हल किया उदाहरण
Dry sand, triaxial σ3 = 100, σ1 = 300 kPa: sinφ = (σ1 − σ3)/(σ1 + σ3) = 200/400 = 0.5 → φ = 30°।
## याद रखें
- Saturated clay UU: φu = 0
- Dense sand: dilation; loose: contraction
## Exam में
Mohr-Coulomb से φ/c और failure plane angle।`,

  'fe-2': `## समझें
Wall पीछे हटे तो active (कम) pressure, आगे धकेले तो passive (ज़्यादा), न हिले तो at-rest।
## कदम
- Ka = (1 − sinφ)/(1 + sinφ), Kp = 1/Ka, K0 = 1 − sinφ
- Cohesionless: pa = Ka·γ·z; total Pa = ½Ka·γ·H² (H/3 पर)
- Surcharge q: Ka·q (uniform); water table: γ′ + पानी का pressure अलग
## हल किया उदाहरण
H = 6 m, φ = 30°, γ = 18: Ka = 1/3; Pa = ½×(1/3)×18×36 = 108 kN/m, base से 2 m ऊपर।
## याद रखें
- Cohesive: tension crack depth zc = 2c/(γ√Ka)
- Coulomb wall friction के साथ
## Exam में
Pa और उसका point of application: हर exam।`,

  'fe-5': `## समझें
Bearing capacity वह अधिकतम दबाव है जो मिट्टी shear failure के बिना सह सके। Safe value FS (आमतौर पर 3) से भाग देकर।
## कदम
- qu = cNc·sc·dc + q(Nq)·sq·dq + 0.5γBNγ·sγ·dγ·W′
- Net: qnu = qu − γDf; qns = qnu/FS; qsafe = qns + γDf
- Water table base पर/नीचे हो तो W′ घटाएँ
## हल किया उदाहरण
Square 2 m, Df = 1.5, c = 0, φ = 30°, γ = 18: Nq = 18.4, Nγ = 22.4। Shape sq 1.2, sγ 0.8; q = 27।
qnu ≈ 27×17.4×1.2 + 0.5×18×2×22.4×0.8 = 564 + 323 = 887 kPa (depth factors छोड़कर) → qns ≈ 296 kPa।
## याद रखें
- Settlement criterion (IS 8009) से भी जाँचें, कम वाला लें
- φ = 0 पर Nc = 5.14
## Exam में
Shape factors, water table effect वाले सवाल। Calculator → Geotech → Bearing capacity।`,

  'fe-8': `## समझें
कमज़ोर ऊपरी मिट्टी में load गहरी मज़बूत परत तक या friction से ले जाने के लिए pile।
## कदम
- Clay: Qu = 9cu·Ab + α·c̄u·As
- Sand: Qb = q·Nq·Ab (q critical depth तक), Qs = K·σ′v·tanδ·As
- Safe = Qu/FS (2.5)
- Group: block failure (clay) और efficiency
## हल किया उदाहरण
Clay, D = 0.5, L = 15 m, cu(tip) = 60, c̄u = 40, α = 0.6: Ab = 0.196, As = 23.56 m²; Qb = 9×60×0.196 = 106 kN; Qs = 0.6×40×23.56 = 565 kN; Qu = 671 kN; safe ≈ 268 kN।
## याद रखें
- Negative skin friction: fill/soft clay settle हो
- Pile load test (IS 2911 Part 4)
## Exam में
α-method numericals और group efficiency।`,

  'fm-2': `## समझें
रुके हुए द्रव में pressure गहराई के साथ बढ़ता है: p = γh। Submerged surface पर total force और उसका centre of pressure निकालते हैं।
## कदम
- Plane surface: F = γ·A·h̄
- Centre of pressure: hcp = h̄ + IG/(A·h̄) (vertical)
- Buoyancy = displaced fluid का weight; GM = I/V − BG
## हल किया उदाहरण
Vertical gate 3 m wide, पानी 1 m से 4 m depth तक: A = 9 m², h̄ = 2.5 → F = 9.81×9×2.5 = 220.7 kN; IG = 3×27/12 = 6.75 → hcp = 2.5 + 6.75/22.5 = 2.8 m।
## याद रखें
- Centre of pressure हमेशा centroid से नीचे
- GM > 0 stable floating body
## Exam में
Gate force/hcp और metacentric height।`,

  'fm-4': `## समझें
Bernoulli: बिना loss के flow में pressure head + velocity head + datum head constant रहता है। इसी से venturimeter, orifice, pitot tube।
## कदम
- दो sections चुनें, continuity A1V1 = A2V2
- p1/γ + V1²/2g + z1 = p2/γ + V2²/2g + z2 + hL
- Venturi: Q = Cd·A1A2√(2gh)/√(A1² − A2²)
## हल किया उदाहरण
Orifice, head 5 m, Cd = 0.62, a = 0.01 m²: V = √(2×9.81×5) = 9.9 m/s; Q = 0.62×0.01×9.9 = 0.0614 m³/s।
## याद रखें
- Pitot: point velocity; venturi/orifice meter: discharge
- Momentum: F = ρQ(V2 − V1) (bend, jet)
## Exam में
Venturi और pipe bend force के numericals।`,

  'fm-7': `## समझें
Pipe में friction से head loss: hf = fLV²/(2gD)। Laminar (Re < 2000) में f = 64/Re; turbulent में roughness और Re दोनों।
## कदम
- V = Q/A, Re = VD/ν
- f: laminar 64/Re; turbulent Moody/Swamee-Jain
- Minor losses: kV²/2g (entry 0.5, exit 1.0)
- Series: Q same, hf जुड़ें; parallel: hf same, Q जुड़ें
## हल किया उदाहरण
Q = 0.05 m³/s, D = 0.2 m, L = 500 m, ε = 0.15 mm: V = 1.59 m/s, Re ≈ 3.2×10⁵, f ≈ 0.0195 → hf = 0.0195×500×1.59²/(2×9.81×0.2) ≈ 6.3 m।
## याद रखें
- Laminar: Vmax = 2Vavg, hf ∝ V
- Turbulent: hf ≈ ∝ V²
- Power transmission max जब hf = H/3
## Exam में
Equivalent pipe और max power transmission सवाल। Calculator → Fluids → Pipe flow।`,

  'fm-9': `## समझें
Open channel में free surface होती है। Uniform flow में gravity = friction (Manning)। Specific energy E = y + V²/2g; न्यूनतम E पर critical flow।
## कदम
- Manning: V = (1/n)R^(2/3)S^(1/2), R = A/P
- Froude Fr = V/√(gD): < 1 subcritical, > 1 supercritical
- Rectangular: yc = (q²/g)^(1/3), Ec = 1.5yc
- Jump: y2/y1 = ½(√(1 + 8Fr1²) − 1)
## हल किया उदाहरण
q = 2 m²/s: yc = (4/9.81)^(1/3) = 0.741 m, Ec = 1.11 m।
Jump: y1 = 0.5 m, V1 = 6 m/s → Fr1 = 2.71 → y2 = 0.25(√59.7 − 1) = 1.68 m; loss = (1.18)³/(4×0.5×1.68) = 0.49 m।
## याद रखें
- Economical rectangle b = 2y; trapezoid = half hexagon
- GVF profiles: M1, M2, S1… (mild/steep)
## Exam में
yc, Ec, jump के numericals: GATE में पक्के।`,

  'hyd-4': `## समझें
Hydrograph = समय के साथ नदी का discharge। Unit hydrograph (UH) 1 cm effective rainfall (निश्चित duration) से बना direct runoff hydrograph है; linear मानकर बड़े storms का runoff निकालते हैं।
## कदम
- Baseflow अलग करें → DRH
- DRH volume / catchment area = runoff depth
- UH ordinates = DRH ordinates / runoff depth (cm)
- दूसरे storm: UH × excess rainfall, lag करके जोड़ें
## हल किया उदाहरण
Catchment 100 km², 3-h UH। 2 cm excess rainfall के 3 h storm का peak = 2 × UH peak।
## याद रखें
- UH का volume = 1 cm × area
- S-curve से अलग duration का UH
## Exam में
UH से flood hydrograph और φ-index numericals।`,

  'hyd-5': `## समझें
Design flood बाँध, पुल, culvert के लिए। छोटे catchments: rational method; बड़े: frequency analysis या UH।
## कदम
- Rational: Q = CiA/3.6 (i mm/h, A km² → m³/s)
- i, time of concentration के बराबर duration के लिए
- Gumbel: xT = x̄ + K·σ, K = (yT − ȳn)/Sn
- Return period T = 1/P; n साल में कम से कम एक बार होने की संभावना = 1 − (1 − 1/T)^n
## हल किया उदाहरण
C = 0.5, i = 36 mm/h, A = 1 km²: Q = 0.5×36×1/3.6 = 5 m³/s।
100-year flood 30 साल में होने का risk = 1 − 0.99³⁰ = 26%।
## याद रखें
- Spillway: PMF; culvert: 25–50 yr
## Exam में
Risk/return period सवाल बहुत आते हैं।`,

  'irr-1': `## समझें
Duty = 1 cumec पानी से कितने hectare की सिंचाई; delta = फ़सल की कुल पानी गहराई; base period = पानी देने के दिन।
## कदम
- Δ (m) = 8.64·B/D
- Canal capacity = area / duty (+ losses)
- CU (consumptive use) = ET; NIR = CU − effective rainfall
## हल किया उदाहरण
B = 120 days, D = 1728 ha/cumec: Δ = 8.64×120/1728 = 0.6 m (60 cm)।
## याद रखें
- Duty head पर कम, field पर ज़्यादा (losses)
- Kor watering: पहली सिंचाई, duty तय करती है
## Exam में
Duty-delta और canal capacity: SSC JE/State AE में पक्का।`,

  'env1-1': `## समझें
Water supply scheme 30 साल आगे की आबादी के लिए design होती है। Demand में घरेलू, व्यापारिक, सार्वजनिक, losses और आग शामिल।
## कदम
- Forecast: arithmetic (पुराने शहर), geometric (तेज़ बढ़ते), incremental increase (बीच का)
- Average demand = population × lpcd (135 typical urban)
- Max daily = 1.8 × avg; peak hourly = 2.7 × avg
- Fire demand (CPHEEO) = 100√P kL/d, P हज़ारों में
## हल किया उदाहरण
1 लाख आबादी, 135 lpcd → 13.5 MLD avg, max daily 24.3, peak hourly 36.5 MLD।
## याद रखें
- Intake/treatment max daily पर, distribution peak hourly पर
## Exam में
Population forecast के तीनों methods का numerical।`,

  'env1-4': `## समझें
Sedimentation tank में discrete particles Stokes law से बैठते हैं। Particle हटेगा अगर उसकी settling velocity ≥ surface overflow rate (SOR = Q/A)। Depth नहीं, area मायने रखता है।
## कदम
- Vs = g(Gs − 1)d²/(18ν)
- A = Q/SOR; detention time = V/Q
- Coagulation (alum) से छोटे कण floc बनकर बैठते हैं; dose jar test से
## हल किया उदाहरण
Q = 10 MLD, SOR = 30 m³/m²/d: A = 10000/30 = 333 m²; depth 3 m → V = 1000 m³ → td = 1000/10000×24 = 2.4 h।
## याद रखें
- Plain sedimentation: लंबा td; coagulation-aided: 2–4 h
- Tube settlers से area घटता है
## Exam में
SOR, detention time और Stokes वाले numericals।`,

  'env1-5': `## समझें
Filtration बचे हुए suspended solids और bacteria हटाता है। Slow sand filter biological layer (schmutzdecke) से, rapid sand filter तेज़ physical straining से (backwash ज़रूरी)।
## कदम
- Area = Q/rate
- SSF rate 100–200 L/m²/h; RSF 3000–6000 L/m²/h
- RSF backwash: sand bed fluidise करके साफ़
## हल किया उदाहरण
Q = 5 MLD RSF, rate 5000 L/m²/h: Q = 208 m³/h → A = 208/5 = 41.7 m² (+ standby units)।
## याद रखें
- Effective size: SSF 0.2–0.3 mm, RSF 0.45–0.7 mm
- Negative head & air binding: RSF की समस्या
## Exam में
SSF vs RSF तुलना: theory MCQ।`,

  'env2-2': `## समझें
BOD = bacteria द्वारा organic पदार्थ के oxidation में लगी oxygen। ज़्यादा BOD = ज़्यादा प्रदूषण। BOD first-order kinetics मानती है।
## कदम
- BODt = L0(1 − 10^(−kt)) (k base 10)
- Temperature: kT = k20 × 1.047^(T − 20)
- Lab: BOD = (DOi − DOf)/P (P = dilution fraction)
## हल किया उदाहरण
L0 = 300 mg/L, k = 0.1/d: BOD5 = 300(1 − 10^(−0.5)) = 300×0.684 = 205 mg/L।
## याद रखें
- COD > BOD; BOD/COD > 0.5 → biodegradable
- Domestic sewage BOD5 ~200–300 mg/L
## Exam में
BODt, k conversion (base e = 2.303 × base 10) वाले सवाल।`,

  'hw-3': `## समझें
Driver को रुकने या overtake करने के लिए आगे साफ़ दिखना चाहिए। SSD = reaction (lag) distance + braking distance।
## कदम
- Lag = 0.278·V·t (t = 2.5 s IRC)
- Braking = V²/(254(f ± G)) (V km/h)
- ISD = 2 × SSD; OSD = d1 + d2 + d3
## हल किया उदाहरण
V = 80 km/h, f = 0.35: lag = 0.278×80×2.5 = 55.6 m; braking = 6400/(254×0.35) = 72 m; SSD = 127.6 m।
## याद रखें
- Ascending gradient SSD घटाता है (+G)
- Headlight sight distance valley curve design में
## Exam में
SSD numerical लगभग हर highway paper में। Calculator → Transport → SSD/OSD।`,

  'hw-4': `## समझें
Curve पर centrifugal force को superelevation (e) और side friction (f) संतुलित करते हैं: e + f = V²/(127R)।
## कदम
- Design e = (0.75V)²/(127R) ≤ 0.07 (plain)
- फिर f = V²/(127R) − e ≤ 0.15 जाँचें; ज़्यादा हो तो speed सीमित करें
- Extra widening = nl²/(2R) + V/(9.5√R)
- Transition length: rate of change of centrifugal acceleration और superelevation runoff से
## हल किया उदाहरण
V = 80, R = 250: e = 3600/31750 = 0.113 → 0.07; f = 6400/31750 − 0.07 = 0.132 ✓।
## याद रखें
- Rmin = V²/(127(emax + fmax))
- Hill roads: emax 0.10
## Exam में
e, f जाँच और extra widening।`,

  'hw-8': `## समझें
IRC 37:2018 mechanistic-empirical: traffic (msa) और subgrade (MR) से layer thickness; bituminous layer के नीचे tensile strain (fatigue) और subgrade पर vertical strain (rutting) सीमित।
## कदम
- A = P(1 + r)^x (opening year CVPD)
- N (msa) = 365·A·[(1 + r)^n − 1]/r × D × F / 10⁶
- MR subgrade: CBR ≤ 5 → 10·CBR; > 5 → 17.6·CBR^0.64
- Catalogue/IITPAVE से layers
## हल किया उदाहरण
CVPD 2000, r = 5%, x = 2, n = 15, D = 0.5, F = 2.5: A = 2205; N = 365×2205×21.58×0.5×2.5/10⁶ ≈ 21.7 msa।
## याद रखें
- Lane distribution: two-lane single carriageway D = 0.5
- VDF axle load survey से
## Exam में
msa calculation: GATE में बार-बार।`,

  'sur-3': `## समझें
Levelling से बिंदुओं की ऊँचाई (RL)। BS = ज्ञात RL पर पहली reading, FS = आख़िरी, IS = बीच की।
## कदम
- HI method: HI = RL + BS; RL = HI − (IS/FS)
- Rise-fall: पिछली reading − वर्तमान (+ rise, − fall)
- Check: ΣBS − ΣFS = ΣRise − ΣFall = Last RL − First RL
## हल किया उदाहरण
BM RL 100.000, BS 1.500 → HI 101.500; IS 1.200 → RL 100.300; FS 0.900 (CP) → 100.600; BS 1.800 → HI 102.400; FS 2.100 → RL 100.300।
Check: ΣBS 3.3 − ΣFS 3.0 = 0.3 = 100.300 − 100.000 ✓।
## याद रखें
- Curvature & refraction 0.0673d² (m, d km)
- BS-FS distances बराबर → collimation error cancel
## Exam में
Missing reading और arithmetic check वाले सवाल। Calculator → Survey → Levelling।`,

  'sur-7': `## समझें
दो सीधी सड़कों को circular curve जोड़ता है। Δ = deflection angle, R = radius।
## कदम
- T = R·tan(Δ/2), L = πRΔ/180, LC = 2R·sin(Δ/2)
- E = R(sec(Δ/2) − 1), M = R(1 − cos(Δ/2))
- PC chainage = PI − T; PT = PC + L
- Rankine: δ (min) = 1718.9·c/R
## हल किया उदाहरण
R = 300, Δ = 40°: T = 300·tan20° = 109.2 m; L = 209.4 m; PI 1000 m → PC 890.8, PT 1100.2 m।
## याद रखें
- Degree of curve (30 m arc): R = 1719/D
- Total deflection at PT = Δ/2
## Exam में
Curve elements और chainage: हर survey paper। Calculator → Survey → Curve।`,

  'cpm-2': `## समझें
CPM network में activities और उनका क्रम; forward pass से earliest times, backward pass से latest times। Float = कितनी देर हो सकती है।
## कदम
- Forward: ES = max(EF of predecessors), EF = ES + t
- Backward: LF = min(LS of successors), LS = LF − t
- TF = LS − ES; FF = ES(next) − EF; critical: TF = 0
## हल किया उदाहरण
A(3) → B(2), C(4) → D(1) [B, C के बाद]: EF A = 3, B = 5, C = 7, D = 8 → T = 8; path A–C–D; B का float 2।
## याद रखें
- Dummy: सिर्फ़ logic के लिए
- Crashing: सबसे सस्ता critical activity पहले
## Exam में
Network से project duration और float: SSC JE/GATE। Calculator → Planning → CPM।`,

  'cpm-3': `## समझें
PERT अनिश्चित durations के लिए: optimistic (a), most likely (m), pessimistic (b) से expected time और variance।
## कदम
- te = (a + 4m + b)/6; σ = (b − a)/6
- Critical path का Te = Σte, σ² = Σσ²
- Z = (T − Te)/σ → normal table से probability
## हल किया उदाहरण
Te = 120 days, Σσ² = 36 (σ = 6), T = 128: Z = 1.33 → P ≈ 91%।
## याद रखें
- T = Te → 50%
- PERT event-oriented, CPM activity-oriented
## Exam में
Probability of completion वाला सवाल लगभग हर साल।`,

  'est-3': `## समझें
Quantity take-off: drawing से हर item की मात्रा सही unit में। Steel का वज़न BBS से।
## कदम
- Earthwork, PCC, RCC: m³; plaster, flooring: m²; steel: kg
- Steel weight = D²/162 kg/m (D mm)
- Cutting length = clear length + hooks − bend deductions
- Concrete materials: dry volume = 1.54 × wet
## हल किया उदाहरण
1 m³ M20 (1:1.5:3): cement = 1.54/5.5 × 1440 = 403 kg = 8.06 bags; sand = 0.42 m³; aggregate = 0.84 m³।
16 mm bar 12 m: 16²/162 × 12 = 18.96 kg।
## याद रखें
- Stirrup: 2(a + b) + 2×10d − bend deductions
- Wastage 2–5%
## Exam में
Cement bags, steel weight, brick count (500/m³): SSC JE में पक्के। Calculator → Quantity।`,
};
export const LESSONS: Record<string, string> = { ...BASE, ...L1, ...L2, ...L3, ...L4, ...L5, ...L6, ...L7, ...L8, ...L9, ...L10, ...L11, ...L12, ...TGT_LESSONS, ...TGT_MATH_LESSONS };
export const hasLesson = (id: string) => !!LESSONS[id];
