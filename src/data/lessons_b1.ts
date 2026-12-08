/** Offline lessons batch 1: Engineering Mechanics, SOM, Structural Analysis, RCC, Steel (original content). */
export const L1: Record<string, string> = {
  'em-1': `## समझें
Force एक vector है: magnitude, direction और point of application। कई forces का असर एक अकेले resultant force से दिखाया जा सकता है।
## मुख्य बातें
- Components: Fx = F cosθ, Fy = F sinθ
- R = √(ΣFx² + ΣFy²), tanα = ΣFy/ΣFx
- Varignon: resultant का moment = सभी forces के moments का जोड़
- Couple: बराबर, उल्टी, parallel forces; केवल rotation
## उदाहरण
30 N (0°) और 40 N (90°) एक बिंदु पर: R = √(900 + 1600) = 50 N, α = tan⁻¹(40/30) = 53.13°।
## Exam में
Resultant और उसकी position (moment से) वाले सवाल SSC JE/university में आम।`,

  'em-2': `## समझें
Body स्थिर है जब सभी forces और moments का जोड़ शून्य हो। पहले Free Body Diagram (FBD) बनाना सबसे ज़रूरी कदम है।
## मुख्य बातें
- ΣFx = 0, ΣFy = 0, ΣM = 0 (plane में 3 equations)
- Roller: 1 reaction, hinge: 2, fixed: 3
- Lami (3 concurrent forces): P/sinα = Q/sinβ = R/sinγ
## उदाहरण
SS beam 6 m, A से 2 m पर 30 kN: ΣMA = 0 → RB×6 = 30×2 → RB = 10 kN; RA = 20 kN।
## Exam में
Reactions निकालना हर structure सवाल की पहली सीढ़ी है।`,

  'em-3': `## समझें
Truss के members केवल axial force (tension या compression) लेते हैं, क्योंकि loads joints पर हैं और joints pinned माने जाते हैं।
## मुख्य बातें
- Method of joints: हर joint पर ΣFx = ΣFy = 0
- Method of sections: एक cut, 3 equations, अधिकतम 3 unknown members
- Zero-force: unloaded joint पर दो non-collinear members → दोनों शून्य
- Perfect truss: m = 2j − 3
## उदाहरण
समबाहु त्रिभुज truss, span 4 m, शीर्ष पर 10 kN: reactions 5 kN each; inclined members = 5/sin60° = 5.77 kN (compression); bottom tie = 5.77×cos60° = 2.89 kN (tension)।
## Exam में
Zero-force members पहचानना GATE का पसंदीदा सवाल। Calculator → Truss solver से जाँचें।`,

  'em-4': `## समझें
Friction सतहों के बीच फिसलन का विरोध है। Limiting friction F = μN; इससे कम force पर body नहीं हिलती।
## मुख्य बातें
- tanφ = μ (φ = angle of friction) = angle of repose
- Inclined plane पर रोकने/चलाने के लिए force, angle पर निर्भर
- Belt: T1/T2 = e^(μθ) (θ radian में)
- Kinetic μ < static μ
## उदाहरण
100 N का block, μ = 0.3: horizontal force 30 N से फिसलना शुरू। Belt μ = 0.3, θ = π: T1/T2 = e^(0.942) = 2.57।
## Exam में
Ladder और wedge friction के numerical university में; angle of repose MCQ में।`,

  'em-5': `## समझें
Centroid area का ज्यामितीय केंद्र है; moment of inertia (I) बताता है कि area axis से कितना दूर फैला है। Bending stiffness I पर निर्भर।
## मुख्य बातें
- ȳ = ΣAy/ΣA (composite sections)
- Parallel axis: I = IG + Ah²
- Rectangle bd³/12 (centroid), bd³/3 (base); circle πd⁴/64; triangle bh³/36
- Radius of gyration r = √(I/A)
## उदाहरण
T-section: flange 100×20 (ऊपर), web 20×80: web A = 1600 (ȳ = 40), flange A = 2000 (ȳ = 90) → ȳ = (64000 + 180000)/3600 = 67.8 mm (नीचे से)।
## Exam में
Composite I निकालना हर design subject की नींव। Calculator → Section properties।`,

  'em-6': `## समझें
Virtual work principle: equilibrium में किसी भी छोटे काल्पनिक (virtual) displacement पर सभी forces का कुल work शून्य होता है।
## मुख्य बातें
- δW = ΣF·δx + ΣM·δθ = 0
- Reactions निकालने के लिए: support हटाकर virtual displacement दें
- यही विचार Müller-Breslau और plastic analysis में
## उदाहरण
SS beam span L, A से a पर load P: B को δ उठाएँ → load के नीचे विस्थापन (a/L)δ → RB·δ = P·(a/L)δ → RB = Pa/L।
## Exam में
Mechanisms और linkages में तेज़ हल।`,

  'em-7': `## समझें
Kinematics गति का वर्णन है (बिना कारण): displacement, velocity, acceleration।
## मुख्य बातें
- v = u + at; s = ut + ½at²; v² = u² + 2as
- Projectile: R = u²sin2θ/g, H = u²sin²θ/(2g), T = 2u sinθ/g
- Circular: an = v²/r
- Relative velocity: vA/B = vA − vB
## उदाहरण
u = 20 m/s, θ = 30°: R = 400×0.866/9.81 = 35.3 m; H = 400×0.25/19.62 = 5.10 m; T = 2×20×0.5/9.81 = 2.04 s।
## Exam में
Max range 45° पर; same range के लिए θ और 90° − θ।`,

  'em-8': `## समझें
Kinetics: forces और गति का संबंध (F = ma)। Work-energy और impulse-momentum तरीके अक्सर तेज़ होते हैं।
## मुख्य बातें
- Work-energy: ΣW = ΔKE
- Impulse = F·t = Δ(mv)
- Collision: momentum conserved; e = (v2 − v1)/(u1 − u2)
- D'Alembert: −ma को force मानकर statics की तरह हल
## उदाहरण
1000 kg कार 20 m/s से 40 m में रुकती है: a = v²/(2s) = 400/80 = 5 m/s²; braking force = 5000 N।
## Exam में
e = 1 elastic, e = 0 plastic: सीधे MCQ।`,

  'som-2': `## समझें
Temperature बदलने पर bar फैलना चाहता है (αΔTL)। अगर फैलाव रोका जाए तो stress पैदा होता है।
## मुख्य बातें
- Free expansion δ = αΔTL
- Fully restrained: σ = EαΔT (लंबाई पर निर्भर नहीं)
- Gap e दिया हो: σ = E(αΔTL − e)/L, अगर αΔTL > e
- Composite bars: compatibility + equilibrium
## उदाहरण
Steel bar 2 m, ΔT = 40°C, α = 12×10⁻⁶, E = 200 GPa: पूरी तरह रोका → σ = 200000×12×10⁻⁶×40 = 96 MPa।
0.5 mm gap: free = 0.96 mm, रोका गया = 0.46 mm → σ = 200000×0.46/2000 = 46 MPa।
## Exam में
Gap वाले सवाल SSC JE/GATE दोनों में।`,

  'som-5': `## समझें
Beam में shear force का stress पूरे section में बराबर नहीं बँटता: neutral axis पर सबसे ज़्यादा, ऊपर-नीचे सिरों पर शून्य।
## मुख्य बातें
- τ = V·A·ȳ/(I·b)
- Rectangle: parabolic, τmax = 1.5τavg (NA पर)
- Circle: τmax = (4/3)τavg
- I-section: ज़्यादातर shear web लेता है; flange-web junction पर अचानक बदलाव
## उदाहरण
150×300 mm, V = 60 kN: τavg = 60000/45000 = 1.33 MPa; τmax = 2.0 MPa।
## Exam में
Ratio τmax/τavg (1.5, 4/3) सीधे पूछे जाते हैं।`,

  'som-10': `## समझें
Pressure vessel में दीवार पर stress: thin cylinder (d/t > 20) में stress पूरी मोटाई में समान मानते हैं; thick में Lamé equations।
## मुख्य बातें
- Hoop σh = pd/(2t); longitudinal σl = pd/(4t)
- Thin sphere: σ = pd/(4t)
- Lamé: σr = A − B/r², σθ = A + B/r²
- Volumetric strain (cylinder) = (pd/4tE)(5 − 4μ)
## उदाहरण
d = 1 m, t = 10 mm, p = 2 MPa: σh = 2×1000/20 = 100 MPa; σl = 50 MPa।
## Exam में
Hoop longitudinal का दोगुना: इसलिए cylinder लंबाई के साथ फटता है।`,

  'som-11': `## समझें
Load से bar में ऊर्जा जमा होती है (strain energy)। अचानक या गिरता load static से कई गुना ज़्यादा stress देता है। Failure theories बताती हैं complex stress में material कब फेल होगा।
## मुख्य बातें
- U = σ²V/(2E); proof resilience = fy²V/(2E)
- Sudden load: σ = 2P/A
- Impact (h ऊँचाई): σ = σst[1 + √(1 + 2h/δst)]
- Tresca: σ1 − σ3 = fy; von Mises: σ1² + σ2² − σ1σ2 = fy² (2D)
## उदाहरण
A = 1000 mm², L = 2 m, 10 kN, h = 10 mm, E = 200 GPa: δst = 0.1 mm, σst = 10 MPa → σ = 10(1 + √201) = 151.8 MPa।
## Exam में
Ductile → von Mises/Tresca, brittle → Rankine (max principal stress)।`,

  'som-12': `## समझें
Close-coiled helical spring में wire मुख्य रूप से torsion में काम करता है।
## मुख्य बातें
- Deflection δ = 64WR³n/(Gd⁴) (R mean radius)
- Shear stress τ = 16WR/(πd³)
- Stiffness k = W/δ; series: 1/k = Σ1/ki; parallel: k = Σki
## उदाहरण
d = 10 mm, R = 50 mm, n = 10, G = 80 GPa, W = 200 N: δ = 64×200×125000×10/(80000×10⁴) = 20 mm; τ = 16×200×50/(π×1000) = 50.9 MPa।
## Exam में
Spring को आधा काटने पर stiffness दोगुनी।`,

  'sa-2': `## समझें
Truss joint का deflection unit load method से: असली forces (P) और unit load से forces (k) निकालकर जोड़ते हैं।
## मुख्य बातें
- δ = Σ P·k·L/(AE)
- Temperature: δ = Σ k·α·ΔT·L
- Lack of fit: δ = Σ k·λ
- Table बनाएँ: member, P, k, L, PkL/AE
## उदाहरण
एक member: P = 50 kN, k = 0.5, L = 3 m, AE = 10⁵ kN → योगदान = 50×0.5×3/10⁵ = 0.75 mm। सभी members का जोड़ = कुल deflection।
## Exam में
Determinate truss deflection और redundant truss (least work) university/ESE में।`,

  'sa-3': `## समझें
Strain energy से deflection निकालना: बड़े structures में integration से आसान।
## मुख्य बातें
- U = ∫M²dx/(2EI) (bending)
- Castigliano: δ = ∂U/∂P
- Unit load: δ = ∫M·m dx/(EI)
- Maxwell-Betti: δij = δji
## उदाहरण
Cantilever, tip load P: M = Px → U = P²L³/(6EI) → δ = ∂U/∂P = PL³/(3EI)।
## Exam में
Redundant reaction: ∂U/∂R = 0 (least work)।`,

  'sa-4': `## समझें
Continuous beam में लगातार तीन supports के moments को जोड़ने वाली समीकरण (Clapeyron)।
## मुख्य बातें
- MA·L1 + 2MB(L1 + L2) + MC·L2 = −(6A1x̄1/L1 + 6A2x̄2/L2)
- UDL span के लिए 6Ax̄/L = wL³/4
- Fixed end: शून्य लंबाई का काल्पनिक span जोड़ें
## उदाहरण
दो बराबर spans L, UDL w, सिरे simply supported: MA = MC = 0 → 4L·MB = −wL³/2 → MB = −wL²/8।
## Exam में
2–3 span beams के support moments: university/ESE।`,

  'sa-5': `## समझें
Joint rotations (और sway) को unknowns मानकर member end moments लिखते हैं, फिर joint equilibrium से हल।
## मुख्य बातें
- Mab = MFab + (2EI/L)(2θa + θb − 3Δ/L)
- हर joint: ΣM = 0; sway में shear equation
- Fixed end पर θ = 0
## उदाहरण
Propped cantilever (A fixed, B pinned), UDL: MBA = wL²/12 + (4EI/L)θB = 0 → θB = −wL³/(48EI); MAB = −wL²/12 + (2EI/L)θB = −wL²/8।
## Exam में
Portal frames with sway: ESE mains में।`,

  'sa-7': `## समझें
Kani का तरीका moment distribution जैसा iterative है, पर rotation contributions सीधे जोड़ते हैं; गलती अपने-आप ठीक होती जाती है।
## मुख्य बातें
- Rotation factor = −½·k/Σk हर joint पर
- Mij = MFij + 2m′ij + m′ji (+ sway term)
- Iterations तब तक जब तक values स्थिर न हो जाएँ
## उदाहरण
Joint पर दो members, k1 = k2 → rotation factor = −¼ each। Unbalanced FEM का −¼ हर member को।
## Exam में
University papers में; competitive में कम।`,

  'sa-9': `## समझें
Arch loads को मुख्यतः compression (thrust) से उठाता है, इसलिए bending कम। Cable केवल tension लेता है।
## मुख्य बातें
- Three-hinged parabolic arch, UDL पूरा: H = wL²/(8h), BM = 0
- Arch में BM = beam BM − H·y
- Cable: H = wL²/(8d); Tmax = √(H² + V²) (supports पर)
## उदाहरण
Arch span 20 m, rise 4 m, w = 10 kN/m: H = 10×400/32 = 125 kN; V = 100 kN।
Cable span 100 m, sag 10 m, w = 20: H = 2500 kN, V = 1000 kN, Tmax = 2693 kN।
## Exam में
H और Tmax के direct numericals।`,

  'sa-10': `## समझें
Matrix stiffness method: हर element की stiffness matrix बनाकर global matrix में जोड़ते हैं और [K]{d} = {F} हल करते हैं। सभी software यही करते हैं।
## मुख्य बातें
- Bar: k = (AE/L)[1 −1; −1 1]
- Beam: (EI/L³)[12 6L −12 6L; …]
- Boundary conditions के बाद reduce करके हल
- Flexibility method: [F]{R} = {δ}
## उदाहरण
दो springs series में (k1 = 100, k2 = 200 kN/m), सिरे पर 30 kN: K = [[300, −200], [−200, 200]] → u1 = 0.30 m, u2 = 0.45 m।
## Exam में
Stiffness matrix के elements और order (DOF) वाले MCQ। Calculator → Beam/Truss solver यही method चलाते हैं।`,

  'sa-11': `## समझें
Steel का section yield के बाद भी moment लेता रहता है जब तक पूरा section yield होकर plastic hinge न बन जाए। पर्याप्त hinges बनने पर mechanism (collapse)।
## मुख्य बातें
- Mp = Zp·fy; shape factor = Zp/Ze
- Collapse loads: SS central P: 4Mp/L; fixed central P: 8Mp/L; propped central P: 6Mp/L
- UDL: SS 8Mp/L², fixed 16Mp/L²
- Upper bound (mechanism) ≥ true ≥ lower bound (static)
## उदाहरण
ISMB 300 (Zp ≈ 651.7×10³ mm³), fy 250: Mp = 162.9 kN·m; fixed beam 6 m, central load: Pc = 8×162.9/6 = 217 kN।
## Exam में
Collapse load formulas GATE/ESE में पक्के।`,

  'rcc-1': `## समझें
WSM (working stress) में stresses सीमित रखते थे; LSM (limit state) में ultimate strength और serviceability दोनों जाँचते हैं, partial safety factors के साथ।
## मुख्य बातें
- fck = fm − 1.65σ (5% fractile)
- γm: concrete 1.5, steel 1.15
- Load combos: 1.5(DL + LL); 1.2(DL + LL ± EL); 1.5(DL ± EL); 0.9DL ± 1.5EL
- Limit states: collapse (flexure, shear, torsion) और serviceability (deflection, cracking)
## उदाहरण
Cube results mean 30 MPa, σ = 4 MPa → characteristic ≈ 30 − 1.65×4 = 23.4 MPa।
## Exam में
Safety factors और combinations के MCQ।`,

  'rcc-3': `## समझें
जब depth सीमित हो और Mu > Mu,lim, तो compression में भी steel देते हैं (doubly)। Slab के साथ बना beam T/L-beam की तरह काम करता है।
## मुख्य बातें
- Mu2 = Mu − Mu,lim; Asc = Mu2/[(fsc − 0.446fck)(d − d′)]
- Ast = Ast,lim + Asc(fsc − 0.446fck)/(0.87fy)
- T-beam bf = L0/6 + bw + 6Df; L-beam bf = L0/12 + bw + 3Df
- पहले देखें NA flange में है या web में
## उदाहरण
230×450 (d), M20, Fe415, Mu = 180 kN·m, d′ = 50: Mu,lim = 128.5 → Mu2 = 51.5 kN·m; fsc ≈ 353 → Asc ≈ 374 mm²; Ast,lim ≈ 991 mm² → Ast ≈ 991 + 356 = 1347 mm²।
## Exam में
Doubly beam और T-beam flange width के सवाल।`,

  'rcc-5': `## समझें
Steel और concrete के बीच पकड़ (bond) से ही दोनों साथ काम करते हैं। Bar को पर्याप्त लंबाई तक आगे बढ़ाना (anchorage) ज़रूरी।
## मुख्य बातें
- Ld = φσs/(4τbd); deformed bars τbd × 1.6; compression में +25%
- Lap: tension ≥ max(Ld, 30φ); compression ≥ max(Ld, 24φ)
- Nominal cover: mild 20, moderate 30, severe 45, very severe 50, extreme 75 mm
- Laps staggered, maximum moment वाली जगह से दूर
## उदाहरण
20 mm Fe500, M25 tension: τbd = 1.4×1.6 = 2.24 → Ld = 20×0.87×500/(4×2.24) = 971 mm (≈ 49φ)।
## Exam में
Cover और Ld के direct सवाल। Calculator → RCC → Development length।`,

  'rcc-9': `## समझें
Retaining wall मिट्टी के lateral pressure को रोकती है। पहले stability (overturning, sliding, bearing), फिर हर हिस्से (stem, toe, heel) का design।
## मुख्य बातें
- Proportioning: base width ≈ 0.4–0.6H, toe ≈ B/3, stem मोटाई base पर ≈ H/12
- Sliding FS ≥ 1.4 (IS 456 cl 20.2); ज़रूरत पड़े तो shear key
- Base pressure: पूरी base compression में (e ≤ B/6)
- Counterfort: ऊँचाई > 6–7 m पर किफ़ायती
## उदाहरण
H = 4 m, φ = 30°, γ = 18: Pa = ½×(1/3)×18×16 = 48 kN/m, 1.33 m ऊपर → overturning moment = 64 kN·m/m।
## Exam में
Stability checks और Pa के सवाल।`,

  'rcc-10': `## समझें
मज़बूत होना काफ़ी नहीं: structure ज़्यादा झुके या दरारें दिखें तो भी उपयोगी नहीं। Serviceability limit states यही जाँचते हैं।
## मुख्य बातें
- Deflection: span/250 (final), partitions के बाद span/350 या 20 mm
- Basic L/d: 7 cantilever, 20 SS, 26 continuous, फिर modification factors
- Crack width (सामान्य): 0.3 mm
- Durability: exposure → min cover, max w/c, min cement
## उदाहरण
SS slab span 4 m, d = 120: L/d = 33.3; basic 20 × MF ~1.5 = 30 → fail, d बढ़ाएँ।
## Exam में
L/d values और crack width limit के MCQ।`,

  'rcc-11': `## समझें
Water tank में cracking नहीं होनी चाहिए (रिसाव), इसलिए steel stress कम रखते हैं (IS 3370)। Circular tank की दीवार में hoop tension मुख्य।
## मुख्य बातें
- Hoop tension (base पर) T = γw·H·D/2
- Steel कम stress पर design → ज़्यादा steel, कम crack width
- Concrete grade ≥ M30 (IS 3370), न्यूनतम cover अधिक
- Base fixity: fixed/hinged base से moments बदलते हैं
## उदाहरण
D = 10 m, H = 4 m: T = 10×4×10/2 = 200 kN/m। Permissible σst मान लें 130 MPa → Ast = 200000/130 ≈ 1540 mm²/m (दोनों faces में बाँटें)।
## Exam में
Hoop tension formula सीधा।`,

  'rcc-12': `## समझें
भूकंप में structure को टूटे बिना मुड़ना (ductility) चाहिए। IS 13920 detailing से beams पहले yield करें, columns नहीं (strong column–weak beam)।
## मुख्य बातें
- Hooks 135°, extension 6d (≥ 65 mm)
- Beam ends पर 2d लंबाई में stirrups ≤ min(d/4, 6φ, 100 mm)
- Column special confining zone l0 ≥ max(D, Lc/6, 450 mm)
- Laps: column के mid-height पर, closely spaced hoops के साथ
## उदाहरण
Column 400×400, clear height 3 m: l0 = max(400, 500, 450) = 500 mm दोनों सिरों पर।
## Exam में
Hook angle, confining length वाले MCQ; site पर सबसे ज़्यादा ग़लती यहीं।`,

  'steel-1': `## समझें
IS 800:2007 Limit State Method पर है। Section की class बताती है कि वह plastic moment तक पहुँच पाएगा या पहले local buckling होगी।
## मुख्य बातें
- Classes: plastic, compact, semi-compact, slender
- ε = √(250/fy) (width/thickness limits में)
- γm0 = 1.10 (yield), γm1 = 1.25 (ultimate)
- Steel grades: E250, E350 (IS 2062)
## उदाहरण
fy = 350 MPa: ε = √(250/350) = 0.845; limits उसी अनुपात में घटती हैं।
## Exam में
γ values और section classes के MCQ।`,

  'steel-3': `## समझें
Weld से plates जुड़ती हैं; fillet weld सबसे आम। Strength throat area से तय।
## मुख्य बातें
- Throat t = 0.7s (90° faces)
- fwd = fu/(√3·γmw); γmw shop 1.25, field 1.5
- Capacity = fwd × t × effective length
- Eccentric welds: direct + torsional shear का vector जोड़
## उदाहरण
6 mm weld, fu = 410, shop: 0.7×6×410/(1.732×1.25) = 795 N/mm → 200 kN के लिए ≈ 252 mm (+ end returns)।
## Exam में
Throat thickness और weld length numericals। Calculator → Steel → Fillet weld।`,

  'steel-4': `## समझें
Tension member तीन तरह से फेल हो सकता है: gross section yield, net section rupture (bolt holes पर), block shear।
## मुख्य बातें
- Tdg = Ag·fy/γm0
- Tdn = 0.9·An·fu/γm1 (plates); angles में shear lag (β) के साथ
- Block shear: shear + tension planes
- λ ≤ 400 (हमेशा tension), 350/180 (reversal के अनुसार)
## उदाहरण
ISA 75×75×8, Ag ≈ 1140 mm²: Tdg = 1140×250/1.1 = 259 kN; net rupture और block shear से कम वाला design strength।
## Exam में
तीनों modes और λ limits के सवाल।`,

  'steel-6': `## समझें
Beam bending + shear लेता है। Compression flange को lateral support न हो तो lateral-torsional buckling (LTB) से जल्दी फेल।
## मुख्य बातें
- Laterally supported: Md = βb·Zp·fy/γm0 (≤ 1.2Ze·fy/γm0)
- Shear Vd = h·tw·fy/(√3·γm0)
- Vu > 0.6Vd: high shear, moment capacity घटाएँ
- Unsupported: fbd (LTB) से Md
## उदाहरण
ISMB 400 (Zp ≈ 1176×10³ mm³, tw = 8.9): Md = 1176×10³×250/1.1 = 267 kN·m; Vd = 400×8.9×250/(1.732×1.1) ≈ 467 kN।
## Exam में
Md, Vd और LTB concept। Calculator → Steel → ISMB beam।`,

  'steel-7': `## समझें
बड़े spans और भारी loads के लिए rolled section काफ़ी नहीं होता; plates जोड़कर plate girder बनाते हैं (flanges + पतला गहरा web)।
## मुख्य बातें
- Economical depth ≈ span/10 से span/12 (rule of thumb)
- Flange area ≈ M/(fy·d) − Aw/6 (प्रारंभिक)
- Bearing stiffeners: load points/supports पर; intermediate: web buckling रोकने
- Tension field action से post-buckling shear strength
## उदाहरण
Span 24 m → depth लगभग 2.0–2.4 m से शुरुआत।
## Exam में
Stiffeners का उद्देश्य और economical depth के MCQ।`,

  'steel-8': `## समझें
Column का load base plate से concrete pedestal पर फैलता है। Splice दो column हिस्सों को जोड़ता है।
## मुख्य बातें
- Plate area = P/(0.45fck) (bearing)
- Slab base thickness: ts = √(2.5w(a² − 0.3b²)γm0/fy) (IS 800 cl 7.4.3.1)
- Anchor bolts: uplift/moment होने पर design
- Gusseted base: भारी loads/moments
## उदाहरण
P = 1000 kN, M20: A = 10⁶/(0.45×20) = 1.11×10⁵ mm² → 350×350 mm plate।
## Exam में
Bearing area और slab base formula।`,

  'steel-9': `## समझें
Industrial sheds में roof truss, purlins, gantry girder और bracing। Wind load (uplift) अक्सर गंभीर design case।
## मुख्य बातें
- Vz = Vb·k1·k2·k3·k4; pz = 0.6Vz² (IS 875 Part 3)
- Pitch: span के 1/4 से 1/6 (sheet के अनुसार)
- Purlins: biaxial bending (slope पर)
- Load combos में DL + WL (uplift) ज़रूर
## उदाहरण
Vb = 47 m/s, सभी k = 1: pz = 0.6×47² = 1325 N/m² ≈ 1.33 kN/m²।
## Exam में
Wind pressure formula और k factors के अर्थ।`,
};
