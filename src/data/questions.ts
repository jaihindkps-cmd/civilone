import { SubjectId } from './subjects';
import { MORE } from './questions_b2';
import { MORE3 } from './questions_b3';
import { MORE4 } from './questions_b4';
import { MORE5 } from './questions_b5';
import { MORE6 } from './questions_b6';
import { MORE7 } from './questions_b7';
import { MORE8 } from './questions_b8';
import { MORE9 } from './questions_b9';
import { MORE10 } from './questions_b10';
import { MORE11 } from './questions_b11';
import { MORE12 } from './questions_b12';
import { MORE13 } from './questions_b13';
import { MORE14 } from './questions_b14';
import { MORE15 } from './questions_b15';
import { MORE16 } from './questions_b16';
import { MORE17 } from './questions_b17';
import { MOREN as MORE18 } from './questions_b18';
import { MOREN as MORE19 } from './questions_b19';
import { MOREN as MORE20 } from './questions_b20';
import { MOREN as MOREG_quant } from './questions_g_quant';
import { MOREN as MOREG_english } from './questions_g_english';
import { MOREN as MOREG_hindi } from './questions_g_hindi';
import { MOREN as MOREG_cdp } from './questions_g_cdp';
import { MOREN as MOREG_computer } from './questions_g_computer';
import { MOREN as MORET1 } from './questions_t1';
import { MOREN as MORET2 } from './questions_t2';
import { MOREN as MORET3 } from './questions_t3';
import { MOREN as MORET4 } from './questions_t4';

export interface Question { id: string; s: SubjectId; t: string; d: 1 | 2 | 3; q: string; o: string[]; a: number; e: string; a0?: number }
type Raw = [string, 1 | 2 | 3, string, string[], number, string];

const BANK: Partial<Record<SubjectId, Raw[]>> = {
  em: [
    ['Equilibrium, FBD', 1, 'Lami’s theorem is applicable to:', ['Any number of forces', 'Three concurrent coplanar forces in equilibrium', 'Two parallel forces', 'Non-coplanar forces'], 1, 'Lami: P/sinα = Q/sinβ = R/sinγ, केवल तीन concurrent coplanar forces के equilibrium में।'],
    ['Centroid & MoI', 1, 'Moment of inertia of a rectangle (b × d) about its base is:', ['bd³/12', 'bd³/3', 'bd³/36', 'db³/12'], 1, 'Parallel axis: bd³/12 + bd(d/2)² = bd³/3।'],
    ['Friction', 1, 'Angle of repose is equal to:', ['Angle of friction', 'Twice the angle of friction', 'Half the angle of friction', '90° − angle of friction'], 0, 'Limiting condition पर tanα = μ = tanφ, इसलिए α = φ।'],
    ['Centroid & MoI', 2, 'Centroid of a semicircular area of radius r from its diameter is at:', ['r/2', '4r/3π', '3r/8', '2r/π'], 1, 'Semicircular area: ȳ = 4r/3π। (Semicircular arc/wire के लिए 2r/π)'],
    ['Impulse-momentum', 1, 'Coefficient of restitution for a perfectly elastic collision is:', ['0', '0.5', '1', '∞'], 2, 'Perfectly elastic: e = 1 (KE conserved); perfectly plastic: e = 0।'],
    ['Kinematics', 1, 'Range of a projectile on level ground is maximum when angle of projection is:', ['30°', '45°', '60°', '90°'], 1, 'R = u² sin2θ/g, sin2θ = 1 पर θ = 45°।'],
    ['Centroid & MoI', 1, 'Polar moment of inertia of a solid circular section of diameter d is:', ['πd⁴/64', 'πd⁴/32', 'πd³/16', 'πd⁴/16'], 1, 'J = Ixx + Iyy = 2 × πd⁴/64 = πd⁴/32।'],
    ['Kinetics, work-energy', 2, 'A body moving in a circle with constant speed has:', ['Zero acceleration', 'Tangential acceleration only', 'Centripetal acceleration v²/r', 'Acceleration away from centre'], 2, 'Speed constant पर भी दिशा बदलती है: centre की ओर v²/r।'],
  ],
  som: [
    ['Stress-strain, elastic constants', 1, 'Relation between E, G and Poisson’s ratio μ is:', ['E = G(1+μ)', 'E = 2G(1+μ)', 'E = 3G(1−2μ)', 'G = 2E(1+μ)'], 1, 'E = 2G(1+μ) = 3K(1−2μ)।'],
    ['Shear stress distribution', 1, 'For a rectangular beam section, maximum shear stress is ___ times the average.', ['1.0', '1.33', '1.5', '2.0'], 2, 'Rectangle: τmax = 1.5 τavg (neutral axis पर)। Circle: 4/3।'],
    ['Columns (Euler, Rankine)', 2, 'Euler’s crippling load for a column with both ends fixed is:', ['π²EI/L²', '4π²EI/L²', '2π²EI/L²', 'π²EI/4L²'], 1, 'Le = L/2, Pcr = π²EI/(L/2)² = 4π²EI/L²।'],
    ['Thin & thick cylinders', 1, 'Hoop stress in a thin cylinder (pressure p, diameter d, thickness t) is:', ['pd/4t', 'pd/2t', 'pd/t', '2pd/t'], 1, 'Hoop = pd/2t, longitudinal = pd/4t (hoop दोगुना)।'],
    ['Principal stress, Mohr’s circle', 1, 'Radius of Mohr’s circle represents:', ['Maximum normal stress', 'Maximum shear stress', 'Average normal stress', 'Minor principal stress'], 1, 'R = √[((σx−σy)/2)² + τ²] = τmax; centre = (σx+σy)/2।'],
    ['Strain energy, theories of failure', 2, 'Strain energy stored in a bar of volume V under axial stress σ is:', ['σ²V/E', 'σ²V/2E', 'σV/2E', '2σ²V/E'], 1, 'U = ½ σ ε V = σ²V/2E।'],
    ['SFD & BMD', 1, 'Point of contraflexure is a point where:', ['Shear force is maximum', 'Bending moment changes sign', 'Bending moment is maximum', 'Deflection is zero'], 1, 'BM का sign बदलता है (sagging ↔ hogging)।'],
    ['Deflection of beams', 1, 'Central deflection of a simply supported beam under UDL w over span L is:', ['wL⁴/8EI', '5wL⁴/384EI', 'wL⁴/384EI', 'wL³/48EI'], 1, 'SS + UDL: 5wL⁴/384EI; SS + central P: PL³/48EI।'],
    ['Torsion', 1, 'Shear stress at the centre of a solid circular shaft under torsion is:', ['Maximum', 'Zero', 'Average', 'Half of maximum'], 1, 'τ = Tr/J, r = 0 पर τ = 0।'],
    ['Stress-strain, elastic constants', 1, 'Maximum possible value of Poisson’s ratio for an isotropic material is:', ['0.25', '0.33', '0.5', '1.0'], 2, 'K = E/3(1−2μ) positive होने के लिए μ ≤ 0.5।'],
    ['SFD & BMD', 2, 'For a cantilever with UDL over its full length, the BMD is a:', ['Rectangle', 'Triangle', 'Second-degree parabola', 'Cubic parabola'], 2, 'Load degree 0 → SF degree 1 → BM degree 2 (parabola)।'],
    ['Bending stress', 1, 'Section modulus of a rectangular section b × d about its neutral axis is:', ['bd²/12', 'bd²/6', 'bd³/12', 'b²d/6'], 1, 'Z = I/ymax = (bd³/12)/(d/2) = bd²/6।'],
    ['Thermal stress', 1, 'Thermal stress in a bar fully restrained against expansion is:', ['αΔT', 'αΔT·E', 'αΔT/E', 'E/αΔT'], 1, 'Free strain αΔT रोका गया, σ = EαΔT (L पर निर्भर नहीं)।'],
    ['Strain energy, theories of failure', 2, 'Maximum shear stress theory of failure was proposed by:', ['Rankine', 'Guest & Tresca', 'St. Venant', 'Von Mises'], 1, 'Tresca/Guest theory ductile materials के लिए conservative और उपयोगी।'],
    ['Shear stress distribution', 2, 'For a solid circular section, τmax/τavg equals:', ['1.0', '1.33', '1.5', '2.0'], 1, 'Circle: 4/3 = 1.33।'],
  ],
  sa: [
    ['Static & kinematic indeterminacy', 1, 'Degree of static indeterminacy of a propped cantilever is:', ['0', '1', '2', '3'], 1, 'Reactions 4 (fixed 3 + prop 1) − 3 equations = 1।'],
    ['Moment distribution', 1, 'Carry-over factor for a prismatic member whose far end is fixed is:', ['0', '0.5', '0.75', '1'], 1, 'Near end moment M → far fixed end M/2।'],
    ['Moment distribution', 2, 'Stiffness of a prismatic member with far end hinged is:', ['4EI/L', '3EI/L', '2EI/L', 'EI/L'], 1, 'Far end fixed: 4EI/L; hinged: 3EI/L।'],
    ['Influence lines', 1, 'Müller-Breslau principle is used to obtain:', ['Deflection', 'Influence lines', 'Plastic moment', 'Fixed end moments'], 1, 'Released structure का deflected shape ही ILD होता है।'],
    ['Arches & cables', 1, 'A three-hinged arch is:', ['Statically indeterminate', 'Statically determinate', 'A mechanism', 'Kinematically determinate'], 1, '4 reactions, 3 equilibrium + 1 crown hinge equation।'],
    ['Energy methods, Castigliano', 2, 'Partial derivative of total strain energy with respect to an applied load gives:', ['Slope only', 'Deflection in the direction of that load', 'Reaction', 'Bending moment'], 1, 'Castigliano: ∂U/∂P = δ (linear elastic structures)।'],
    ['Trusses (joints, sections)', 1, 'A perfect (just rigid) plane truss satisfies:', ['m = 2j − 3', 'm = 3j − 6', 'm = 2j + 3', 'm = j − 1'], 0, 'm = 2j − 3; m अधिक हो तो redundant।'],
    ['Slope-deflection', 1, 'Fixed end moment of a fixed beam under UDL w over span L is:', ['wL²/8', 'wL²/12', 'wL²/24', 'wL²/16'], 1, 'Support पर wL²/12 (hogging), midspan wL²/24।'],
    ['Moment distribution', 1, 'Moment distribution method was developed by:', ['Clapeyron', 'Hardy Cross', 'Castigliano', 'Maxwell'], 1, 'Hardy Cross (1930)।'],
    ['Influence lines', 1, 'Influence line for support reaction of a simply supported beam is a:', ['Parabola', 'Straight line (triangle) with max ordinate 1', 'Rectangle', 'Cubic curve'], 1, 'Determinate structures में ILD सीधी रेखाएँ होती हैं।'],
    ['Plastic analysis', 1, 'Shape factor of a rectangular section is:', ['1.12', '1.5', '1.7', '2.0'], 1, 'Zp/Ze = (bd²/4)/(bd²/6) = 1.5।'],
    ['Arches & cables', 2, 'In a parabolic three-hinged arch carrying UDL over the whole span, BM at any section is:', ['Maximum at crown', 'Zero', 'wL²/8', 'Maximum at quarter span'], 1, 'Funicular shape: केवल axial thrust, bending zero।'],
    ['Influence lines', 2, 'Maximum BM in a simply supported beam due to a single moving point load P is:', ['PL/8', 'PL/4', 'PL/2', 'PL'], 1, 'Load midspan पर हो तब PL/4।'],
    ['Static & kinematic indeterminacy', 2, 'Kinematic indeterminacy of a fixed-fixed beam (axial deformation neglected) is:', ['0', '1', '2', '3'], 0, 'दोनों ends पर सभी displacements restrained।'],
  ],
  rcc: [
    ['Singly & doubly beams', 1, 'As per IS 456, xu,max/d for Fe415 steel is:', ['0.53', '0.48', '0.46', '0.43'], 1, 'Fe250: 0.53, Fe415: 0.48, Fe500: 0.46।'],
    ['WSM vs LSM', 1, 'Partial safety factor for concrete in LSM (IS 456) is:', ['1.15', '1.5', '1.0', '1.25'], 1, 'Concrete 1.5, steel 1.15।'],
    ['Singly & doubly beams', 1, 'Minimum tension reinforcement in a beam as per IS 456 is:', ['0.12% bD', '0.85bd/fy', '0.8% bD', '4% bD'], 1, 'As/bd = 0.85/fy (cl 26.5.1.1)।'],
    ['Singly & doubly beams', 2, 'Maximum compression reinforcement in a beam shall not exceed:', ['2% bD', '4% bD', '6% bD', '0.8% bD'], 1, 'Tension और compression दोनों के लिए 0.04bD।'],
    ['Deflection & cracking', 1, 'Nominal cover for “moderate” exposure as per IS 456 Table 16 is:', ['20 mm', '30 mm', '45 mm', '50 mm'], 1, 'Mild 20, Moderate 30, Severe 45, Very severe 50, Extreme 75 mm।'],
    ['Deflection & cracking', 1, 'Basic span-to-effective-depth ratio for a simply supported beam (span ≤ 10 m) is:', ['7', '20', '26', '35'], 1, 'Cantilever 7, SS 20, continuous 26।'],
    ['One-way & two-way slabs', 1, 'Minimum reinforcement in slabs with HYSD bars is:', ['0.12% of gross area', '0.15% of gross area', '0.8%', '0.85bd/fy'], 0, 'HYSD 0.12%, mild steel 0.15%।'],
    ['Columns (short/long)', 1, 'Minimum longitudinal reinforcement in an RCC column is:', ['0.4%', '0.8%', '1.0%', '2.0%'], 1, 'Min 0.8%, max 6% (practical 4%)।'],
    ['One-way & two-way slabs', 2, 'Maximum spacing of main bars in a slab is:', ['2d or 200 mm', '3d or 300 mm, whichever is less', '5d or 450 mm', '300 mm only'], 1, 'Main: min(3d, 300); distribution: min(5d, 450)।'],
    ['WSM vs LSM', 1, 'Flexural strength of concrete as per IS 456 is:', ['0.7√fck', '5000√fck', '0.45 fck', '0.36 fck'], 0, 'fcr = 0.7√fck MPa।'],
    ['WSM vs LSM', 1, 'Short-term modulus of elasticity of concrete Ec (IS 456) is:', ['5700√fck', '5000√fck', '0.7√fck', '2×10⁵'], 1, 'Ec = 5000√fck MPa।'],
    ['Columns (short/long)', 1, 'A column is treated as short when Leff/least lateral dimension is less than:', ['8', '12', '15', '20'], 1, '< 12 short, ≥ 12 slender।'],
    ['Columns (short/long)', 2, 'Minimum eccentricity for column design (IS 456) is:', ['L/500 + D/30, ≥ 20 mm', 'L/300 + D/20', 'D/10', '0.05D'], 0, 'emin = L/500 + D/30 (≥ 20 mm)।'],
    ['Singly & doubly beams', 1, 'Maximum compressive strain in concrete in flexure (LSM) is:', ['0.002', '0.0035', '0.003', '0.0025'], 1, 'Bending: 0.0035; pure axial compression: 0.002।'],
    ['WSM vs LSM', 1, 'Characteristic strength is the strength below which not more than ___ of results are expected to fall.', ['1%', '5%', '10%', '50%'], 1, 'fck = fm − 1.65σ (5% fractile)।'],
    ['Prestressing: losses, systems', 2, 'Which loss of prestress occurs only in post-tensioned members?', ['Elastic shortening', 'Creep', 'Friction loss', 'Shrinkage'], 2, 'Duct में tendon की friction केवल post-tensioning में।'],
    ['Bond & development length', 1, 'Development length as per IS 456 is given by:', ['φσs/4τbd', 'φτbd/4σs', '4φσs/τbd', 'φσs/2τbd'], 0, 'Ld = φσs/(4τbd)।'],
    ['Columns (short/long)', 1, 'Minimum diameter of longitudinal bars in an RCC column is:', ['10 mm', '12 mm', '16 mm', '8 mm'], 1, 'IS 456 cl 26.5.3.1: ≥ 12 mm।'],
    ['Columns (short/long)', 2, 'Pitch of lateral ties shall not exceed the least of:', ['b, 16φ, 300 mm', 'b, 12φ, 200 mm', '2b, 16φ, 450 mm', 'b/2, 8φ, 150 mm'], 0, 'Least lateral dimension, 16 × smallest longitudinal bar dia, 300 mm।'],
  ],
  steel: [
    ['Tension members', 1, 'Partial safety factor γm0 for yielding (IS 800:2007) is:', ['1.0', '1.10', '1.25', '1.5'], 1, 'γm0 = 1.10, γm1 (ultimate) = 1.25।'],
    ['Welded connections', 1, 'Effective throat thickness of a fillet weld (90° faces) is:', ['0.5 × size', '0.7 × size', 'size', '1.4 × size'], 1, 'tt = 0.7s।'],
    ['Compression members, buckling curves', 1, 'Maximum slenderness ratio for a compression member carrying dead and imposed loads is:', ['120', '180', '250', '350'], 1, 'IS 800 Table 3: 180।'],
    ['Tension members', 2, 'Maximum slenderness ratio of a member always in tension (other than pre-tensioned) is:', ['180', '250', '350', '400'], 3, 'IS 800 Table 3: 400।'],
    ['Bolted connections', 1, 'Minimum pitch of bolts (IS 800) is:', ['1.5d', '2.0d', '2.5d', '3.0d'], 2, 'Min pitch = 2.5 × nominal diameter।'],
    ['Plastic analysis', 1, 'Shape factor of a rolled I-section is approximately:', ['1.5', '1.7', '1.12–1.14', '2.0'], 2, 'Flanges में ज़्यादातर material: ~1.14।'],
    ['Compression members, buckling curves', 3, 'Buckling class for a rolled I-section (h/b > 1.2, tf ≤ 40 mm) about the major (z-z) axis is:', ['a', 'b', 'c', 'd'], 0, 'z-z: curve a, y-y: curve b (IS 800 Table 10)।'],
    ['Tension members', 1, 'Lug angles are used to:', ['Increase strength', 'Reduce the length of end connection', 'Resist bending', 'Act as stiffeners'], 1, 'Outstanding leg को जोड़कर connection छोटा।'],
    ['Tension members', 2, 'Block shear failure is checked at:', ['Mid-length of compression members', 'End connections of tension members', 'Beam mid-span', 'Column bases'], 1, 'Shear plane + tension plane के साथ टुकड़ा फटना।'],
    ['Roof trusses', 1, 'Gusset plates are used in:', ['Beam-column splice', 'Truss joints', 'Column bases only', 'Plate girder webs'], 1, 'Truss members को एक joint पर जोड़ने के लिए।'],
  ],
  bmc: [
    ['Cement: types, tests', 1, 'Initial setting time of OPC shall not be less than:', ['10 min', '30 min', '60 min', '600 min'], 1, 'Initial ≥ 30 min, final ≤ 600 min।'],
    ['Cement: types, tests', 1, 'Soundness of cement is tested by:', ['Vicat apparatus', 'Le Chatelier apparatus', 'Slump cone', 'Blaine apparatus'], 1, 'Free lime/magnesia से expansion: Le Chatelier या autoclave।'],
    ['Cement: types, tests', 1, 'Compound primarily responsible for early strength of cement is:', ['C2S', 'C3S', 'C3A', 'C4AF'], 1, 'C3S: early strength; C2S: later strength; C3A: flash set।'],
    ['Bricks & stones', 1, 'Nominal size of a standard modular brick (with mortar) is:', ['190×90×90 mm', '200×100×100 mm', '230×115×75 mm', '250×120×70 mm'], 1, 'Actual 190×90×90, mortar सहित 200×100×100।'],
    ['Concrete: properties, workability, mix', 1, 'Slump test is used to measure:', ['Strength', 'Workability', 'Durability', 'Permeability'], 1, 'Consistency/workability का field test।'],
    ['Aggregates', 2, 'Bulking of sand is maximum at a moisture content of about:', ['0–1%', '4–6%', '10–12%', '20%'], 1, 'Surface moisture film से ~4–6% पर अधिकतम; saturated होने पर बिल्कुल नहीं।'],
    ['Timber', 1, 'Seasoning of timber is done mainly to:', ['Increase weight', 'Reduce moisture content', 'Change colour', 'Increase moisture'], 1, 'Shrinkage, decay कम; strength बढ़ती है।'],
    ['Concrete: properties, workability, mix', 1, 'Water-cement ratio law was given by:', ['Abrams', 'Terzaghi', 'Lacey', 'Kennedy'], 0, 'Duff Abrams (1918): strength ∝ 1/(w/c)।'],
    ['Bricks & stones', 1, 'Efflorescence in bricks is caused by:', ['Excess burning', 'Soluble salts', 'Iron oxide', 'Lime nodules'], 1, 'Soluble salts सतह पर सफ़ेद परत बनाते हैं।'],
    ['Cement: types, tests', 1, 'Gypsum is added to cement to:', ['Increase strength', 'Control setting time', 'Reduce heat', 'Improve colour'], 1, 'C3A की flash setting रोकता है।'],
    ['Concrete: properties, workability, mix', 1, 'Minimum curing period for OPC concrete (IS 456) under normal conditions is:', ['3 days', '7 days', '14 days', '28 days'], 1, 'OPC 7 दिन; mineral admixture/blended 10 दिन।'],
    ['Lime, mortar', 1, 'Quick lime is chemically:', ['CaCO₃', 'CaO', 'Ca(OH)₂', 'CaSO₄'], 1, 'Limestone जलाने पर CaO; slaking पर Ca(OH)₂।'],
    ['Masonry, foundations', 1, 'English bond consists of:', ['Headers and stretchers in the same course', 'Alternate courses of headers and stretchers', 'Only stretchers', 'Only headers'], 1, 'Flemish bond में हर course में alternate header-stretcher।'],
    ['Concrete: properties, workability, mix', 2, 'Vee-Bee consistometer test is suitable for:', ['Very high workability', 'Very low workability (stiff) concrete', 'Self-compacting concrete', 'Mortar'], 1, 'Stiff concrete के लिए slump उपयोगी नहीं।'],
    ['Cement: types, tests', 2, 'Minimum fineness (Blaine) of OPC as per IS 269 is:', ['160 m²/kg', '225 m²/kg', '300 m²/kg', '400 m²/kg'], 1, 'OPC 33/43/53: ≥ 225 m²/kg।'],
  ],
  cpm: [
    ['CPM, PERT, floats', 1, 'Expected time in PERT is:', ['(a+m+b)/3', '(a+4m+b)/6', '(a+2m+b)/4', '(4a+m+b)/6'], 1, 'β-distribution: te = (a+4m+b)/6।'],
    ['CPM, PERT, floats', 1, 'Total float of an activity is:', ['LS − ES', 'EF − ES', 'LF − ES', 'ES − LS'], 0, 'TF = LS − ES = LF − EF।'],
    ['CPM, PERT, floats', 1, 'A critical activity has:', ['Maximum float', 'Zero total float', 'Negative duration', 'Maximum duration'], 1, 'Critical path की activities का float शून्य।'],
    ['CPM, PERT, floats', 1, 'PERT is:', ['Activity oriented & deterministic', 'Event oriented & probabilistic', 'Cost oriented', 'Resource oriented'], 1, 'CPM: activity oriented, deterministic।'],
    ['CPM, PERT, floats', 1, 'A dummy activity:', ['Consumes time and resources', 'Has zero duration and shows dependency', 'Is always critical', 'Has maximum float'], 1, 'Logical dependency दिखाने के लिए।'],
    ['Crashing, resource levelling', 2, 'Optimum project duration corresponds to:', ['Minimum direct cost', 'Minimum indirect cost', 'Minimum total cost', 'Crash duration'], 2, 'Direct ↑ और indirect ↓, total cost का minimum।'],
    ['Valuation & depreciation', 1, 'Annual depreciation by straight-line method is:', ['C/n', '(C − S)/n', 'S/n', '(C + S)/n'], 1, 'C = cost, S = salvage, n = life।'],
    ['Estimation methods', 1, 'Unit of measurement for earthwork in excavation is:', ['m', 'm²', 'm³', 'kg'], 2, 'Volume में m³।'],
    ['Contracts & tendering', 1, 'In an item rate contract, the contractor quotes:', ['A lump sum for whole work', 'Rates for each item of BOQ', 'Only percentage profit', 'Labour rates only'], 1, 'Payment = actual qty × quoted rate।'],
    ['CPM, PERT, floats', 2, 'If scheduled time equals expected project time, probability of completion is:', ['0%', '50%', '84%', '100%'], 1, 'Z = 0 → 50%।'],
    ['Equipment & productivity', 1, 'Sheep-foot roller is most suitable for compacting:', ['Granular soils', 'Cohesive soils', 'Bituminous surface', 'Rock'], 1, 'Kneading action clay में प्रभावी।'],
    ['Estimation methods', 2, 'Plinth area of a building is:', ['Carpet area only', 'Covered built-up area at floor level including walls', 'Total plot area', 'Area of rooms excluding walls'], 1, 'बाहरी दीवारों सहित covered area।'],
  ],
  soil: [
    ['Phase relations', 1, 'The relation between degree of saturation S, void ratio e, water content w and specific gravity G is:', ['S = wGe', 'Se = wG', 'e = SwG', 'wS = eG'], 1, 'Se = wG (मूल phase relation)।'],
    ['Permeability & seepage', 1, 'Critical hydraulic gradient for quick sand condition is approximately:', ['0.5', '1.0', '2.0', '0.1'], 1, 'ic = (G−1)/(1+e) ≈ 1।'],
    ['Index properties & classification', 2, 'Coefficient of curvature Cc is:', ['D60/D10', 'D30²/(D10·D60)', 'D10/D60', 'D60²/D30'], 1, 'Well graded: Cc 1–3, Cu > 4 (gravel) / > 6 (sand)।'],
    ['Index properties & classification', 1, 'Plasticity index is:', ['LL − PL', 'PL − SL', 'LL − SL', 'LL/PL'], 0, 'PI = LL − PL।'],
    ['Compaction', 1, 'Number of layers in the IS light compaction (standard Proctor) test is:', ['2', '3', '5', '6'], 1, '2.6 kg rammer, 310 mm drop, 3 layers × 25 blows। Heavy: 4.9 kg, 450 mm, 5 layers।'],
    ['Earth pressure', 1, 'Rankine’s active earth pressure coefficient for φ = 30° is:', ['1/2', '1/3', '3', '1'], 1, 'Ka = (1−sinφ)/(1+sinφ) = 0.5/1.5 = 1/3।'],
    ['Shear strength', 1, 'Mohr-Coulomb shear strength equation is:', ['s = c + σ tanφ', 's = c tanφ + σ', 's = σ/tanφ', 's = c − σ tanφ'], 0, 'Effective stress में s = c′ + σ′ tanφ′।'],
    ['Shear strength', 1, 'Sensitivity of a clay is the ratio of:', ['Remoulded to undisturbed strength', 'Undisturbed to remoulded unconfined strength', 'LL to PL', 'Dry to wet density'], 1, 'St = qu (undisturbed)/qu (remoulded)।'],
    ['Pile foundations', 2, 'Negative skin friction on a pile develops when:', ['Pile settles more than the soil', 'Surrounding soil settles more than the pile', 'Soil is dense sand', 'Water table drops below pile tip'], 1, 'Fill/soft clay का consolidation pile को नीचे खींचता है।'],
    ['Permeability & seepage', 1, 'As per Hazen, permeability of sand is proportional to:', ['D10', 'D10²', 'D60', '√D10'], 1, 'k = C·D10²।'],
    ['Permeability & seepage', 1, 'In a flow net, flow lines and equipotential lines intersect at:', ['45°', '60°', '90°', '0°'], 2, 'Isotropic soil में orthogonal।'],
    ['Site investigation', 1, 'Vane shear test is used to determine:', ['Permeability of sand', 'Undrained shear strength of soft clay', 'Compaction', 'Bearing of rock'], 1, 'In-situ soft/sensitive clays के लिए।'],
    ['Index properties & classification', 2, 'Maximum value of group index is:', ['10', '20', '40', '100'], 1, 'GI 0–20; अधिक GI = खराब subgrade।'],
    ['Index properties & classification', 2, 'Liquidity index is:', ['(w − PL)/PI', '(LL − w)/PI', 'PI/LL', '(w − SL)/PI'], 0, 'IL = (w − PL)/(LL − PL)।'],
    ['Consolidation', 2, 'Time factor Tv for degree of consolidation U < 60% is:', ['(π/4)U²', '1.781 − 0.933 log(100−U)', 'πU/4', 'U²/4'], 0, 'U ≥ 60% के लिए दूसरा formula।'],
  ],
  fm: [
    ['Laminar & turbulent flow', 1, 'Flow in a pipe is laminar when Reynolds number is less than about:', ['500', '2000', '4000', '10000'], 1, 'Re < 2000 laminar, > 4000 turbulent।'],
    ['Laminar & turbulent flow', 1, 'Darcy friction factor for laminar pipe flow is:', ['16/Re', '64/Re', '0.316/Re^0.25', '32/Re'], 1, 'Fanning factor = 16/Re, Darcy = 64/Re।'],
    ['Laminar & turbulent flow', 1, 'In laminar flow through a pipe, Vmax/Vavg is:', ['1.5', '2', '1.33', '1.2'], 1, 'Parabolic profile: Vmax = 2Vavg।'],
    ['Open channel flow', 2, 'For a rectangular channel at critical flow, minimum specific energy Ec equals:', ['yc', '1.5 yc', '2 yc', '0.67 yc'], 1, 'yc = (2/3)Ec।'],
    ['Open channel flow', 1, 'Most economical rectangular channel section has:', ['b = y', 'b = 2y', 'b = y/2', 'b = 3y'], 1, 'b = 2y, R = y/2।'],
    ['Open channel flow', 1, 'Flow with Froude number greater than 1 is:', ['Subcritical', 'Critical', 'Supercritical', 'Laminar'], 2, 'Fr > 1 supercritical (तेज़, उथला)।'],
    ['Hydraulic jump', 1, 'A hydraulic jump occurs when flow changes from:', ['Subcritical to supercritical', 'Supercritical to subcritical', 'Laminar to turbulent', 'Uniform to non-uniform'], 1, 'Energy dissipation के साथ depth अचानक बढ़ती है।'],
    ['Bernoulli & applications', 1, 'A Pitot tube is used to measure:', ['Discharge', 'Velocity at a point', 'Pressure difference only', 'Viscosity'], 1, 'Stagnation pressure से V = √(2gh)।'],
    ['Bernoulli & applications', 1, 'A venturimeter is used to measure:', ['Velocity at a point', 'Discharge through a pipe', 'Viscosity', 'Surface tension'], 1, 'Converging section में pressure drop से Q।'],
    ['Turbines & pumps', 2, 'Specific speed of a turbine is:', ['N√Q/H^(3/4)', 'N√P/H^(5/4)', 'NP/H', 'N√H/P'], 1, 'Turbine: N√P/H^(5/4); pump: N√Q/H^(3/4)।'],
    ['Turbines & pumps', 1, 'Pelton wheel is a/an:', ['Reaction turbine for low head', 'Impulse turbine for high head', 'Axial flow reaction turbine', 'Mixed flow pump'], 1, 'Kaplan: low head axial; Francis: medium head।'],
    ['Hydrostatics, buoyancy', 1, 'For a submerged inclined plane surface, centre of pressure lies:', ['At the centroid', 'Above the centroid', 'Below the centroid', 'At the free surface'], 2, 'hcp = h̄ + IG/(A h̄)।'],
    ['Hydrostatics, buoyancy', 1, 'A floating body is in stable equilibrium when metacentric height is:', ['Negative', 'Zero', 'Positive', 'Infinite'], 2, 'M, G के ऊपर हो।'],
    ['Turbines & pumps', 1, 'Cavitation occurs when local pressure falls below:', ['Atmospheric pressure', 'Vapour pressure', 'Gauge zero', 'Critical pressure'], 1, 'Vapour bubbles बनकर collapse होते हैं।'],
    ['Open channel flow', 3, 'Dimension of Manning’s n is:', ['L^(1/3) T⁻¹', 'T L^(−1/3)', 'Dimensionless', 'L T⁻¹'], 1, 'V = (1/n)R^(2/3)S^(1/2) से n = T L^(−1/3)।'],
  ],
  hyd: [
    ['Water requirement of crops', 1, 'Relation between duty D (ha/cumec), delta Δ (metres) and base period B (days) is:', ['Δ = 8.64 B/D', 'Δ = 864 D/B', 'D = 8.64 Δ/B', 'Δ = B/D'], 0, '1 cumec × B दिन = 86400B m³, D ha (= D×10⁴ m²) पर फैला: Δ = 8.64B/D m (= 864B/D cm)।'],
    ['Canal design (Kennedy, Lacey)', 1, 'Lacey’s silt factor f is related to mean particle size d (mm) as:', ['f = 1.76√d', 'f = 1.76d', 'f = 0.55√d', 'f = d²'], 0, 'f = 1.76√dmm।'],
    ['Canal design (Kennedy, Lacey)', 2, 'Kennedy’s critical velocity (SI) is:', ['V0 = 0.55 m y^0.64', 'V0 = 0.84 m y^0.64', 'V0 = 0.55 y^0.5', 'V0 = 1.76√y'], 0, 'm = critical velocity ratio।'],
    ['Runoff, hydrograph, unit hydrograph', 1, 'A unit hydrograph corresponds to ___ of effective rainfall over the catchment in a specified duration.', ['1 mm', '1 cm', '10 cm', '1 m'], 1, 'Unit depth = 1 cm direct runoff।'],
    ['Flood estimation & routing', 1, 'Rational method of peak flow estimation is best suited for:', ['Large river basins', 'Small catchments', 'Snow-fed rivers', 'Groundwater'], 1, 'Uniform rainfall मानी जाती है।'],
    ['Evaporation & infiltration', 2, 'φ-index is the:', ['Maximum infiltration rate', 'Average rainfall rate above which rainfall volume equals runoff volume', 'Evaporation rate', 'Field capacity'], 1, 'Infiltration का औसत index।'],
    ['Diversion headworks, Khosla', 1, 'Khosla’s theory is used for design of:', ['Earth dams', 'Weirs on permeable foundations', 'Canal outlets', 'Spillway gates'], 1, 'Uplift & exit gradient (Bligh/Lane के बाद)।'],
    ['Groundwater, wells', 2, 'Dupuit’s assumption for unconfined flow is that:', ['Flow is vertical', 'Velocity is horizontal and uniform over depth', 'Aquifer is confined', 'Flow is unsteady'], 1, 'Gentle water table slope पर लागू।'],
    ['Hydrologic cycle, precipitation', 1, 'Isohyets are lines joining points of equal:', ['Evaporation', 'Rainfall', 'Temperature', 'Pressure'], 1, 'Isohyetal method से औसत वर्षा।'],
    ['Dams & spillways', 2, 'The ogee spillway profile follows the:', ['Upper nappe of a free jet', 'Lower nappe of water over a sharp-crested weir', 'Hydraulic jump profile', 'Circular arc'], 1, 'Negative pressure और cavitation से बचाव।'],
    ['Hydrologic cycle, precipitation', 1, 'Thiessen polygon method is used to compute:', ['Peak flood', 'Average rainfall over an area', 'Infiltration', 'Evaporation'], 1, 'Gauge stations के area-weighted औसत से।'],
  ],
  env: [
    ['BOD, COD, DO sag', 1, 'The classical standard BOD test is conducted for:', ['3 days at 27°C', '5 days at 20°C', '7 days at 25°C', '1 day at 35°C'], 1, 'Classical BOD₅ at 20°C; भारत में IS 3025 के अनुसार 3 दिन 27°C भी प्रचलित।'],
    ['Water quality parameters', 1, 'Acceptable pH range of drinking water as per IS 10500 is:', ['5.5–7.5', '6.5–8.5', '7–9', '6–10'], 1, 'IS 10500: 6.5–8.5।'],
    ['Disinfection', 2, 'Break-point chlorination is the point where:', ['Chlorine is first added', 'Residual free chlorine begins to rise after destruction of chloramines', 'All bacteria die', 'pH becomes neutral'], 1, 'इसके बाद free residual chlorine मिलता है।'],
    ['Filtration', 1, 'In a slow sand filter, bacteria are mainly removed by:', ['Coagulation', 'Schmutzdecke (biological layer)', 'Chlorination', 'Aeration'], 1, 'ऊपरी biological परत।'],
    ['BOD, COD, DO sag', 1, 'For domestic sewage, COD is generally:', ['Less than BOD', 'Equal to BOD', 'Greater than BOD', 'Zero'], 2, 'COD सभी oxidisable पदार्थ नापता है।'],
    ['Water quality parameters', 1, 'Hardness of water is mainly caused by:', ['Na and K', 'Ca and Mg', 'Fe and Mn', 'Cl and SO₄'], 1, 'Multivalent cations, मुख्यतः Ca²⁺, Mg²⁺।'],
    ['Sedimentation, coagulation', 1, 'Most commonly used coagulant in water treatment is:', ['Lime', 'Alum', 'Chlorine', 'Activated carbon'], 1, 'Al₂(SO₄)₃·18H₂O।'],
    ['Activated sludge, trickling filter', 1, 'Activated sludge process is a/an:', ['Anaerobic attached growth', 'Aerobic suspended growth', 'Anaerobic suspended growth', 'Physical process'], 1, 'Trickling filter: aerobic attached growth।'],
    ['Water quality parameters', 1, 'Turbidity is measured in:', ['mg/L', 'NTU', 'ppm CaCO₃', 'dB'], 1, 'Nephelometer: NTU।'],
    ['Water demand & population forecast', 1, 'Population of a young, rapidly growing city is best forecast by:', ['Arithmetic increase', 'Geometric increase', 'Decreasing rate', 'Logistic curve only'], 1, 'Constant % growth।'],
    ['BOD, COD, DO sag', 2, 'The oxygen sag curve in a stream is described by:', ['Hardy Cross', 'Streeter-Phelps', 'Darcy-Weisbach', 'Hazen-Williams'], 1, 'Deoxygenation और reaeration।'],
    ['Water quality parameters', 2, 'Acceptable limit of fluoride in drinking water (IS 10500) is:', ['0.5 mg/L', '1.0 mg/L', '1.5 mg/L', '2.0 mg/L'], 1, 'Acceptable 1.0, permissible (no alternate source) 1.5 mg/L।'],
    ['Sludge treatment', 2, 'Sludge Volume Index (SVI) indicates:', ['BOD removal', 'Settleability of activated sludge', 'Pathogen count', 'Oxygen demand'], 1, 'कम SVI = अच्छा settling; ज़्यादा = bulking।'],
  ],
  tr: [
    ['Geometric design: SSD, OSD, curves', 1, 'Stopping sight distance consists of:', ['Lag distance + braking distance', 'Overtaking distance only', 'Braking distance only', 'Headlight distance'], 0, 'SSD = 0.278Vt + V²/(254f)।'],
    ['Geometric design: SSD, OSD, curves', 1, 'Maximum superelevation for plain and rolling terrain (IRC) is:', ['4%', '7%', '10%', '12%'], 1, 'Plain/rolling 7%, hilly (snow-free) 10%।'],
    ['Railway engineering', 1, 'Broad gauge in India is:', ['1000 mm', '1435 mm', '1676 mm', '762 mm'], 2, 'BG 1676, MG 1000, NG 762/610 mm।'],
    ['Highway materials & tests', 2, 'In the CBR test, standard loads at 2.5 mm and 5 mm penetration are:', ['1370 kg and 2055 kg', '1000 kg and 1500 kg', '2055 kg and 1370 kg', '500 kg and 1000 kg'], 0, 'CBR = test load/standard load × 100।'],
    ['Highway materials & tests', 1, 'Los Angeles abrasion test measures aggregate:', ['Toughness', 'Hardness', 'Shape', 'Specific gravity'], 1, 'Impact test → toughness।'],
    ['Highway materials & tests', 1, 'Ductility test is performed on:', ['Aggregates', 'Bitumen', 'Cement', 'Soil'], 1, 'Bitumen की stretchability।'],
    ['Geometric design: SSD, OSD, curves', 1, 'PIEV/reaction time adopted by IRC for SSD is:', ['1.5 s', '2.0 s', '2.5 s', '3.5 s'], 2, 'IRC: 2.5 s।'],
    ['Railway engineering', 2, 'Coning of wheels in railways is provided to:', ['Reduce weight', 'Keep the wheel set centred and reduce wear on curves', 'Increase speed', 'Reduce noise'], 1, 'Lateral movement नियंत्रित।'],
    ['Traffic engineering, signals', 1, 'Speed adopted for traffic regulation is generally the:', ['15th percentile', '50th percentile', '85th percentile', '98th percentile'], 2, 'Regulation: 85th; geometric design: 98th।'],
    ['Geometric design: SSD, OSD, curves', 1, 'Ideal shape of a transition curve is:', ['Circular', 'Clothoid (spiral)', 'Parabola', 'Lemniscate only'], 1, 'Radius length के व्युत्क्रमानुपाती।'],
    ['Airport engineering', 1, 'Orientation of a runway is decided using:', ['Isohyetal map', 'Wind rose diagram', 'Mass diagram', 'Hydrograph'], 1, 'Cross wind minimum हो।'],
    ['Highway planning & alignment', 2, 'Standard lane width for a single carriageway lane on national highways (IRC) is:', ['3.0 m', '3.5 m', '3.75 m', '4.25 m'], 2, 'NH/SH: 3.75 m प्रति lane।'],
  ],
  sur: [
    ['Levelling, contouring', 1, 'In levelling, ΣBS − ΣFS equals:', ['ΣRise + ΣFall', 'Last RL − First RL', 'First RL − Last RL', 'Zero always'], 1, 'Arithmetic check: ΣBS − ΣFS = ΣRise − ΣFall = Last − First RL।'],
    ['Compass, bearings, local attraction', 1, 'Local attraction at a station is detected when:', ['FB and BB differ by exactly 180°', 'FB and BB do not differ by 180°', 'Magnetic declination is zero', 'Dip is zero'], 1, '180° का अंतर न हो तो local attraction।'],
    ['Levelling, contouring', 2, 'Combined correction for curvature and refraction (d in km) is:', ['0.0785 d²', '0.0112 d²', '0.0673 d²', '0.0673 d'], 2, 'Curvature 0.0785d² − refraction 0.0112d² = 0.0673d² (m)।'],
    ['Tacheometry', 1, 'Multiplying constant of a tacheometer is usually:', ['10', '50', '100', '200'], 2, 'f/i = 100, additive constant ≈ 0 (anallactic)।'],
    ['Levelling, contouring', 1, 'Contour lines can cross each other only in case of:', ['Valley', 'Ridge', 'Overhanging cliff', 'Plain ground'], 2, 'सामान्यतः contours एक-दूसरे को नहीं काटते।'],
    ['Theodolite & traversing', 1, 'Bowditch’s rule is used for:', ['Measuring angles', 'Balancing a traverse', 'Setting curves', 'Levelling'], 1, 'Correction लंबाई के अनुपात में।'],
    ['Levelling, contouring', 2, 'Reciprocal levelling eliminates errors due to:', ['Parallax only', 'Collimation, curvature and refraction', 'Staff tilt', 'Bubble sensitivity'], 1, 'दोनों किनारों से readings का औसत।'],
    ['Compass, bearings, local attraction', 1, 'Magnetic declination is the angle between:', ['True and magnetic meridians', 'Magnetic meridian and horizontal', 'Two magnetic meridians', 'Grid and true north'], 0, 'East/West declination।'],
    ['Curves (simple, transition, vertical)', 2, 'In Rankine’s method of curve setting, deflection angle (minutes) for chord c on radius R is:', ['573 c/R', '1718.9 c/R', '3438 c/R', '1145.9 c/R'], 1, 'δ = (c/2R) rad = 1718.9 c/R minutes।'],
    ['Chain & tape', 1, 'A planimeter is used to measure:', ['Length', 'Area', 'Angle', 'Elevation'], 1, 'Plan/map पर area।'],
  ],
  maths: [
    ['Linear algebra', 1, 'Sum of eigenvalues of a square matrix equals its:', ['Determinant', 'Trace', 'Rank', 'Order'], 1, 'Product = determinant।'],
    ['Numerical methods', 1, 'Simpson’s 1/3 rule requires the number of intervals to be:', ['Odd', 'Even', 'Multiple of 3', 'Any'], 1, '3/8 rule: multiple of 3।'],
    ['Numerical methods', 2, 'Order of convergence of the Newton-Raphson method is:', ['Linear', 'Quadratic', 'Cubic', '1.618'], 1, 'Secant ≈ 1.618।'],
    ['Probability & statistics', 1, 'Probability of getting a sum of 7 with two fair dice is:', ['1/12', '1/6', '1/36', '7/36'], 1, '6 favourable / 36।'],
    ['Laplace transforms', 1, 'Laplace transform of 1 is:', ['1', '1/s', 's', '1/s²'], 1, '∫e^(−st)dt = 1/s।'],
    ['Differential equations', 1, 'Order and degree of y″ + (y′)³ + y = 0 are:', ['2, 3', '2, 1', '3, 2', '1, 3'], 1, 'Highest derivative y″ (order 2), उसकी power 1।'],
  ],
  ga: [
    ['Time-work, speed', 1, 'A can finish a work in 10 days and B in 15 days. Together they finish it in:', ['5 days', '6 days', '8 days', '12.5 days'], 1, '1/10 + 1/15 = 1/6।'],
    ['Percentages, ratio', 1, 'A price is increased by 20% and then decreased by 20%. Net change:', ['0%', '4% decrease', '4% increase', '2% decrease'], 1, '1.2 × 0.8 = 0.96।'],
    ['Grammar & vocabulary', 1, 'Synonym of “candid” is:', ['Secretive', 'Frank', 'Proud', 'Careful'], 1, 'Candid = स्पष्टवादी।'],
    ['Time-work, speed', 1, 'A 150 m long train at 54 km/h crosses a pole in:', ['8 s', '10 s', '12 s', '15 s'], 1, '54 km/h = 15 m/s; 150/15 = 10 s।'],
    ['Percentages, ratio', 2, 'If a : b = 2 : 3 and b : c = 4 : 5, then a : c is:', ['8 : 15', '2 : 5', '6 : 5', '3 : 4'], 0, '(2/3)(4/5) = 8/15।'],
    ['Grammar & vocabulary', 1, 'Choose the correct verb: “Neither of the boys ___ present.”', ['are', 'is', 'were', 'have'], 1, '“Neither of” के साथ singular verb।'],
  ],
  reason: [
    ['Series', 1, 'Find the next term: 2, 6, 12, 20, 30, ?', ['40', '42', '44', '36'], 1, 'n(n+1): 6×7 = 42।'],
    ['Coding-decoding', 1, 'If CAT = 24 (sum of letter positions), then DOG = ?', ['24', '26', '27', '25'], 1, 'D4 + O15 + G7 = 26।'],
    ['Direction sense', 1, 'A man walks 5 km north, turns right and walks 3 km, turns right and walks 5 km. How far is he from start?', ['3 km', '5 km', '8 km', '13 km'], 0, 'वह शुरुआती बिंदु से 3 km पूर्व में है।'],
    ['Analogy & classification', 1, 'Odd one out: 3, 5, 7, 9', ['3', '5', '7', '9'], 3, '9 prime नहीं है।'],
    ['Blood relations', 2, 'Pointing to a boy, Ravi says, “He is the son of my grandfather’s only son.” The boy is Ravi’s:', ['Cousin', 'Brother', 'Uncle', 'Nephew'], 1, 'Grandfather का only son = Ravi के पिता; उनका बेटा = भाई।'],
    ['Syllogism', 1, 'All bricks are blocks. All blocks are stones. Conclusion:', ['All stones are bricks', 'All bricks are stones', 'No brick is a stone', 'Some stones are not blocks'], 1, 'Transitive: bricks ⊂ blocks ⊂ stones।'],
  ],
  gk: [
    ['Polity', 1, 'The Constitution of India came into force on:', ['15 August 1947', '26 November 1949', '26 January 1950', '2 October 1950'], 2, '26 Nov 1949 को adopt, 26 Jan 1950 से लागू।'],
    ['Geography', 1, 'Bhakra Nangal dam is built on the river:', ['Beas', 'Sutlej', 'Ravi', 'Chenab'], 1, 'Himachal Pradesh/Punjab में Sutlej पर।'],
    ['Geography', 1, 'Tehri dam is built on the river:', ['Alaknanda', 'Bhagirathi', 'Yamuna', 'Ganga at Haridwar'], 1, 'Uttarakhand में Bhagirathi पर।'],
    ['Geography', 1, 'Sardar Sarovar dam is on the river:', ['Tapi', 'Narmada', 'Mahi', 'Sabarmati'], 1, 'Sardar Sarovar बाँध गुजरात में Narmada नदी पर है। Trap: Tapi और Mahi भी गुजरात की नदियाँ हैं, पर यह बाँध उन पर नहीं है।'],
    ['Polity', 1, 'The highest civilian award of India is:', ['Padma Vibhushan', 'Bharat Ratna', 'Param Vir Chakra', 'Padma Shri'], 1, 'Bharat Ratna भारत का सर्वोच्च नागरिक सम्मान है। Trap: Param Vir Chakra सर्वोच्च सैन्य वीरता पुरस्कार है, नागरिक सम्मान नहीं।'],
    ['Geography', 1, 'The Atal Tunnel is located in:', ['Jammu & Kashmir', 'Himachal Pradesh', 'Uttarakhand', 'Sikkim'], 1, 'Rohtang Pass के नीचे, Manali–Lahaul।'],
    ['General science', 1, 'The Chenab rail bridge (world’s highest railway arch bridge) is in:', ['Himachal Pradesh', 'Jammu & Kashmir', 'Uttarakhand', 'Ladakh'], 1, 'USBRL project, Reasi district, J&K।'],
  ],
  eseGs: [
    ['Standards & quality practices', 1, 'ISO 9001 relates to:', ['Environmental management', 'Quality management systems', 'Occupational safety', 'Information security'], 1, 'ISO 14001: environment; ISO 45001: safety; ISO 27001: info security।'],
    ['Standards & quality practices', 1, 'Six Sigma quality corresponds to about ___ defects per million opportunities.', ['3.4', '34', '233', '6210'], 0, '±6σ with 1.5σ shift: 3.4 DPMO।'],
    ['Basics of energy & environment', 1, 'The Kyoto Protocol is associated with:', ['Ozone depletion', 'Greenhouse gas emission reduction', 'Biodiversity', 'Desertification'], 1, 'Montreal Protocol: ozone।'],
    ['Ethics & values in engineering', 1, 'Whistle-blowing in professional ethics means:', ['Leaking designs to competitors', 'Reporting wrongdoing in an organisation', 'Refusing overtime', 'Resigning'], 1, 'Public safety के हित में गलत काम उजागर करना।'],
    ['Material science', 2, 'Ductile-to-brittle transition is a major concern for:', ['Aluminium at high temperature', 'Structural steel at low temperature', 'Copper wires', 'Concrete in summer'], 1, 'BCC metals (steel) ठंड में brittle।'],
    ['Project management basics', 1, '“5S” workplace method stands for Sort, Set in order, Shine, Standardize and:', ['Save', 'Sustain', 'Secure', 'Simplify'], 1, 'Japanese: Seiri, Seiton, Seiso, Seiketsu, Shitsuke।'],
  ],
};


/* Additional numerical + concept questions (v3.2). IDs use an "x" prefix so existing progress stays valid. */
const EXTRA: Partial<Record<SubjectId, Raw[]>> = {
  som: [
    ['Stress-strain, elastic constants', 1, 'A 2 m long bar of area 100 mm² carries 20 kN axial load. E = 200 GPa. Elongation is:', ['0.2 mm', '2 mm', '20 mm', '0.02 mm'], 1, 'δ = PL/AE = 20000×2000/(100×200000) = 2 mm।'],
    ['Torsion', 2, 'Max shear stress in a solid shaft of 100 mm dia under torque 10 kN·m is about:', ['25.5 MPa', '50.9 MPa', '101.9 MPa', '12.7 MPa'], 1, 'τ = 16T/πd³ = 16×10⁷/(π×10⁶) ≈ 50.9 MPa।'],
    ['SFD & BMD', 1, 'A 2 m cantilever with UDL 10 kN/m: maximum bending moment is:', ['10 kN·m', '20 kN·m', '40 kN·m', '5 kN·m'], 1, 'M = wL²/2 = 10×4/2 = 20 kN·m (fixed end पर)।'],
    ['Principal stress, Mohr’s circle', 2, 'σx = 80 MPa, σy = 20 MPa, τxy = 40 MPa. Major and minor principal stresses are:', ['100 and 0 MPa', '90 and 10 MPa', '80 and 20 MPa', '110 and −10 MPa'], 0, 'Centre 50, R = √(30² + 40²) = 50 → 100 और 0 MPa।'],
  ],
  sa: [
    ['Static & kinematic indeterminacy', 2, 'Degree of static indeterminacy of a two-hinged arch is:', ['0', '1', '2', '3'], 1, '4 reactions − 3 equations = 1।'],
    ['Slope-deflection', 2, 'Maximum deflection of a fixed-fixed beam with central point load P is:', ['PL³/48EI', 'PL³/192EI', 'PL³/384EI', '5PL³/384EI'], 1, 'Fixed-fixed: PL³/192EI (SS का ¼)।'],
  ],
  rcc: [
    ['Singly & doubly beams', 2, 'Limiting moment of resistance of a 230 × 450 (effective) mm beam, M20, Fe415 is about:', ['98 kN·m', '128.5 kN·m', '157 kN·m', '205 kN·m'], 1, 'Mu,lim = 0.138 fck b d² = 0.138×20×230×450² ≈ 128.5 kN·m।'],
    ['Bond & development length', 3, 'Development length of a 16 mm Fe415 deformed bar in M20 (tension) is about:', ['38φ', '47φ', '57φ', '30φ'], 1, 'τbd = 1.2×1.6 = 1.92 MPa; Ld = φ×0.87×415/(4×1.92) ≈ 47φ (≈ 752 mm)।'],
  ],
  steel: [
    ['Welded connections', 1, 'Effective throat of a 6 mm fillet weld is:', ['3 mm', '4.2 mm', '6 mm', '8.5 mm'], 1, 'tt = 0.7 × 6 = 4.2 mm।'],
    ['Bolted connections', 1, 'Standard hole diameter for a 20 mm bolt (IS 800, normal clearance) is:', ['20 mm', '21 mm', '22 mm', '24 mm'], 2, '14–24 mm bolts के लिए clearance 2 mm → 22 mm।'],
    ['Tension members', 2, 'Design strength in gross-section yielding for Ag = 1000 mm², fy = 250 MPa is:', ['250 kN', '227.3 kN', '200 kN', '181.8 kN'], 1, 'Tdg = Ag fy/γm0 = 1000×250/1.1 = 227.3 kN।'],
    ['Compression members, buckling curves', 2, 'Angle of lacing bars with the member axis should be between:', ['20°–40°', '40°–70°', '70°–90°', '10°–30°'], 1, 'IS 800 cl 7.6.4: 40° से 70°।'],
    ['Compression members, buckling curves', 2, 'Max slenderness ratio of a member carrying compression only from wind/earthquake is:', ['180', '250', '300', '350'], 1, 'IS 800 Table 3: 250।'],
  ],
  soil: [
    ['Phase relations', 1, 'e = 0.6, G = 2.7, γw = 10 kN/m³. Dry unit weight is:', ['16.9 kN/m³', '18.0 kN/m³', '15.0 kN/m³', '20.6 kN/m³'], 0, 'γd = Gγw/(1+e) = 27/1.6 = 16.875 kN/m³।'],
    ['Phase relations', 1, 'A saturated soil has w = 20% and G = 2.7. Void ratio is:', ['0.27', '0.54', '0.74', '1.35'], 1, 'Se = wG, S = 1 → e = 0.2×2.7 = 0.54।'],
    ['Index properties & classification', 1, 'D60 = 0.6 mm, D10 = 0.1 mm. Uniformity coefficient is:', ['0.17', '6', '3', '60'], 1, 'Cu = D60/D10 = 6।'],
    ['Earth pressure', 2, 'Dry sand φ = 30°, γ = 18 kN/m³, smooth wall 6 m high. Total active thrust is:', ['54 kN/m', '108 kN/m', '216 kN/m', '324 kN/m'], 1, 'Pa = ½ Ka γ H² = ½ × ⅓ × 18 × 36 = 108 kN/m।'],
    ['Effective stress', 1, 'Water table at ground surface, γsat = 20 kN/m³, γw = 10 kN/m³. Effective stress at 5 m depth is:', ['100 kPa', '50 kPa', '150 kPa', '25 kPa'], 1, 'σ′ = (20 − 10) × 5 = 50 kPa।'],
    ['Consolidation', 2, 'If the drainage path of a clay layer is doubled, time for the same degree of consolidation becomes:', ['Same', '2 times', '4 times', 'Half'], 2, 't = Tv H²/cv → t ∝ H²।'],
    ['Permeability & seepage', 2, 'k = 2×10⁻⁶ m/s, H = 8 m, Nf = 4, Nd = 16. Seepage per metre length is:', ['4×10⁻⁶ m³/s', '1.6×10⁻⁵ m³/s', '6.4×10⁻⁵ m³/s', '1×10⁻⁶ m³/s'], 0, 'q = kH Nf/Nd = 2×10⁻⁶ × 8 × 0.25 = 4×10⁻⁶ m³/s।'],
    ['Index properties & classification', 2, 'Activity of a clay is defined as:', ['LL / clay %', 'PI / % finer than 2 µm', 'PL / PI', 'w / LL'], 1, 'Skempton: A = PI/(% clay fraction < 2 µm)।'],
  ],
  fm: [
    ['Hydraulic jump', 2, 'y1 = 0.5 m and Fr1 = 3 before a jump in a rectangular channel. Sequent depth y2 is about:', ['1.13 m', '1.89 m', '2.50 m', '1.50 m'], 1, 'y2 = (y1/2)(−1 + √(1+8Fr²)) = 0.25 × (√73 − 1) ≈ 1.89 m।'],
    ['Open channel flow', 2, 'Discharge per unit width q = 2 m²/s in a rectangular channel. Critical depth is about:', ['0.47 m', '0.74 m', '1.0 m', '1.36 m'], 1, 'yc = (q²/g)^(1/3) = (4/9.81)^(1/3) ≈ 0.74 m।'],
    ['Bernoulli & applications', 1, 'Theoretical velocity of a jet from an orifice under 5 m head is about:', ['5 m/s', '9.9 m/s', '49 m/s', '7.0 m/s'], 1, 'V = √(2gH) = √98.1 ≈ 9.9 m/s।'],
    ['Pipe flow, losses', 1, 'With friction factor constant, doubling the velocity in a pipe makes the friction head loss:', ['Double', 'Four times', 'Half', 'Unchanged'], 1, 'hf = fLV²/2gD → hf ∝ V²।'],
    ['Turbines & pumps', 2, 'Q = 0.1 m³/s, H = 20 m, overall efficiency 0.8. Power required is about:', ['19.6 kW', '24.5 kW', '15.7 kW', '2.45 kW'], 1, 'P = ρgQH/η = 1000×9.81×0.1×20/0.8 ≈ 24.5 kW।'],
  ],
  hyd: [
    ['Water requirement of crops', 2, 'Base period 120 days, duty 1728 ha/cumec. Delta is:', ['0.3 m', '0.6 m', '1.2 m', '0.06 m'], 1, 'Δ = 8.64B/D = 8.64×120/1728 = 0.6 m।'],
    ['Flood estimation & routing', 2, 'C = 0.5, rainfall intensity 36 mm/h, catchment 1 km². Peak runoff (Rational) is:', ['5 m³/s', '10 m³/s', '18 m³/s', '0.5 m³/s'], 0, 'Q = CiA/3.6 = 0.5×36×1/3.6 = 5 m³/s।'],
    ['Evaporation & infiltration', 1, 'Horton’s infiltration equation is:', ['f = fc + (f0 − fc)e^(−kt)', 'f = f0 e^(kt)', 'f = kt²', 'f = fc − f0 t'], 0, 'Infiltration capacity समय के साथ घटकर fc पर आती है।'],
    ['Water requirement of crops', 1, 'Consumptive use of water is measured directly by a:', ['Rain gauge', 'Lysimeter', 'Current meter', 'Piezometer'], 1, 'Lysimeter = soil tank जिसमें ET नापते हैं।'],
    ['Runoff, hydrograph, unit hydrograph', 1, 'The falling part of a flood hydrograph after the peak is called:', ['Rising limb', 'Recession limb', 'Crest segment', 'Base flow'], 1, 'Recession limb storage के निकलने को दिखाता है।'],
  ],
  env: [
    ['BOD, COD, DO sag', 2, 'L0 = 300 mg/L, k = 0.1/day (base 10). 5-day BOD is about:', ['150 mg/L', '205 mg/L', '250 mg/L', '95 mg/L'], 1, 'BOD5 = 300(1 − 10^(−0.5)) = 300 × 0.684 ≈ 205 mg/L।'],
    ['Sedimentation, coagulation', 1, 'A 600 m³ tank treats 2.4 MLD. Detention time is:', ['3 h', '6 h', '12 h', '4 h'], 1, '2.4 MLD = 100 m³/h → 600/100 = 6 h।'],
    ['Disinfection', 1, 'Chlorine applied 2.0 mg/L, residual 0.2 mg/L. Chlorine demand is:', ['2.2 mg/L', '1.8 mg/L', '0.2 mg/L', '10 mg/L'], 1, 'Demand = applied − residual।'],
    ['Water quality parameters', 2, '40 mg/L of Ca²⁺ expressed as CaCO₃ hardness is:', ['40 mg/L', '100 mg/L', '80 mg/L', '50 mg/L'], 1, '40/20 (eq. wt Ca) × 50 (eq. wt CaCO₃) = 100 mg/L।'],
    ['Sedimentation, coagulation', 1, 'Optimum coagulant dose is determined by:', ['Jar test', 'MPN test', 'BOD test', 'Slump test'], 0, 'Jar test में अलग-अलग dose से floc देखा जाता है।'],
    ['Sedimentation, coagulation', 1, 'Surface overflow rate of a settling tank is expressed in:', ['m³/day', 'm³/m²/day', 'm/s²', 'kg/m³'], 1, 'Q/A: m³/m²/day (= m/day)।'],
  ],
  tr: [
    ['Geometric design: SSD, OSD, curves', 2, 'SSD for 50 km/h, t = 2.5 s, f = 0.37, level road is about:', ['45 m', '61 m', '80 m', '35 m'], 1, '0.278×50×2.5 = 34.75 + 50²/(254×0.37) = 26.6 → ≈ 61 m।'],
    ['Geometric design: SSD, OSD, curves', 2, 'Superelevation by IRC formula for V = 80 km/h, R = 400 m (plain terrain) is:', ['0.05', '0.07', '0.09', '0.10'], 1, '(0.75V)²/127R = 3600/50800 = 0.071 → max 0.07।'],
    ['Highway materials & tests', 1, 'Marshall stability test is used for:', ['Soil compaction', 'Bituminous mix design', 'Cement fineness', 'Aggregate shape'], 1, 'Stability और flow value से optimum binder content।'],
    ['Highway materials & tests', 1, 'Penetration value of bitumen is expressed in units of:', ['1 mm', '0.1 mm', '0.01 mm', '1 cm'], 1, '100 g, 5 s, 25°C पर needle penetration (1/10 mm)।'],
    ['Traffic engineering, signals', 2, 'Lost time 10 s per cycle and ΣY = 0.6. Webster optimum cycle is:', ['30 s', '50 s', '75 s', '100 s'], 1, 'C0 = (1.5L + 5)/(1 − Y) = 20/0.4 = 50 s।'],
    ['Highway planning & alignment', 2, 'Ruling gradient for plain and rolling terrain (IRC) is:', ['1 in 20', '1 in 30', '1 in 50', '1 in 15'], 1, '3.3% (1 in 30)।'],
  ],
  sur: [
    ['Levelling, contouring', 1, 'BS on a BM (RL 100.000) is 1.500 and FS on point P is 2.000. RL of P is:', ['99.500', '100.500', '103.500', '98.500'], 0, 'HI = 101.5; RL = 101.5 − 2.0 = 99.5।'],
    ['Compass, bearings, local attraction', 1, 'WCB of 210° expressed as quadrantal bearing is:', ['S 30° W', 'N 30° W', 'S 60° W', 'N 210° E'], 0, '210 − 180 = 30, तीसरा quadrant → S 30° W।'],
    ['Compass, bearings, local attraction', 1, 'Back bearing of a line with fore bearing 45° is:', ['135°', '225°', '315°', '45°'], 1, 'BB = FB ± 180°।'],
    ['Tacheometry', 1, 'Staff intercept 1.5 m, k = 100, C = 0, horizontal sight. Distance is:', ['15 m', '150 m', '1.5 m', '100 m'], 1, 'D = ks = 150 m।'],
    ['Levelling, contouring', 2, 'Combined curvature and refraction correction for a 2 km sight is about:', ['0.067 m', '0.269 m', '0.135 m', '0.538 m'], 1, '0.0673 × 2² = 0.269 m।'],
    ['Curves (simple, transition, vertical)', 1, 'Length of a simple curve with R = 200 m and Δ = 60° is about:', ['104.7 m', '209.4 m', '400 m', '115.5 m'], 1, 'L = πRΔ/180 = π×200/3 ≈ 209.4 m।'],
    ['Total station, GPS/GNSS', 1, 'Minimum satellites for a 3D GPS position fix:', ['2', '3', '4', '6'], 2, 'x, y, z और receiver clock error: 4 unknowns।'],
  ],
  maths: [
    ['Linear algebra', 1, 'Eigenvalues of [[2, 1], [1, 2]] are:', ['1 and 3', '2 and 2', '0 and 4', '−1 and 3'], 0, 'Trace 4, det 3 → λ = 1, 3।'],
    ['Calculus', 1, '∫₀¹ x² dx equals:', ['1/2', '1/3', '1', '2/3'], 1, 'x³/3 from 0 to 1।'],
    ['Probability & statistics', 1, 'Probability of at least one head in two tosses of a fair coin:', ['1/2', '3/4', '1/4', '1'], 1, '1 − P(no head) = 1 − 1/4।'],
    ['Linear algebra', 1, 'Rank of [[1, 2], [2, 4]] is:', ['0', '1', '2', '4'], 1, 'दूसरी row पहली की दोगुनी → rank 1।'],
    ['Differential equations', 1, 'Solution of dy/dx = y with y(0) = 1 is:', ['y = x + 1', 'y = eˣ', 'y = e⁻ˣ', 'y = x²'], 1, 'Separable: ln y = x।'],
  ],
  ga: [
    ['Percentages, ratio', 1, 'Simple interest on ₹5000 at 8% per annum for 3 years:', ['₹1000', '₹1200', '₹1400', '₹1260'], 1, 'SI = PRT/100 = 5000×8×3/100।'],
    ['Time-work, speed', 1, '12 men finish a job in 10 days. 20 men (same rate) will take:', ['5 days', '6 days', '8 days', '16 days'], 1, '120 man-days / 20 = 6।'],
    ['Grammar & vocabulary', 1, 'Antonym of “scarce”:', ['Rare', 'Abundant', 'Little', 'Short'], 1, 'Scarce = कम; abundant = प्रचुर।'],
    ['Time-work, speed', 2, 'Equal distances at 40 km/h and 60 km/h. Average speed is:', ['50 km/h', '48 km/h', '45 km/h', '52 km/h'], 1, 'Harmonic mean = 2×40×60/100 = 48।'],
  ],
  reason: [
    ['Series', 1, 'Next term: 3, 9, 27, 81, ?', ['162', '243', '324', '108'], 1, '×3 हर बार।'],
    ['Series', 2, 'Next letter: A, C, F, J, ?', ['N', 'O', 'P', 'M'], 1, '+2, +3, +4, +5 → O।'],
    ['Analogy & classification', 1, 'Angle between hour and minute hands at 3:00 is:', ['60°', '90°', '120°', '180°'], 1, 'हर घंटा 30° → 3 × 30°।'],
  ],
  gk: [
    ['Geography', 1, 'Hirakud dam is built on the river:', ['Godavari', 'Mahanadi', 'Krishna', 'Damodar'], 1, 'Hirakud बाँध ओडिशा में Mahanadi नदी पर बना है। Trap: Godavari पर Jayakwadi जैसे बाँध हैं और Damodar पर Panchet।'],
    ['General science', 1, 'The Golden Quadrilateral highway network connects:', ['Delhi–Mumbai–Chennai–Kolkata', 'Delhi–Jaipur–Agra–Lucknow', 'Mumbai–Pune–Goa–Bengaluru', 'Kolkata–Patna–Delhi–Amritsar'], 0, 'चार महानगरों को जोड़ने वाला NHDP का पहला चरण।'],
    ['Polity', 1, 'Headquarters of the Bureau of Indian Standards (BIS) is in:', ['Mumbai', 'New Delhi', 'Kolkata', 'Bengaluru'], 1, 'BIS का मुख्यालय नई दिल्ली के Manak Bhavan में है, जो भारतीय मानकों की राष्ट्रीय संस्था है। Trap: मुंबई BIS का मुख्यालय नहीं है।'],
  ],
};

/* UPSC GS (static, high-yield) */
const GS: Partial<Record<SubjectId, Raw[]>> = {
  polity: [
    ['Fundamental Rights & Duties, DPSP', 1, 'Fundamental Rights are contained in which Part of the Constitution?', ['Part II', 'Part III', 'Part IV', 'Part IVA'], 1, 'Part III, Articles 12–35।'],
    ['Fundamental Rights & Duties, DPSP', 1, 'Directive Principles of State Policy are in:', ['Part III', 'Part IV', 'Part V', 'Part IX'], 1, 'Part IV, Articles 36–51; ये न्यायालय द्वारा लागू नहीं कराए जा सकते।'],
    ['Fundamental Rights & Duties, DPSP', 1, 'Fundamental Duties were added by the:', ['24th Amendment', '42nd Amendment', '44th Amendment', '86th Amendment'], 1, '42nd Amendment (1976), Article 51A; 86th ने 11वाँ duty जोड़ा।'],
    ['Fundamental Rights & Duties, DPSP', 1, 'Right to Constitutional Remedies is under Article:', ['14', '21', '32', '226'], 2, 'Article 32; Ambedkar ने इसे “heart and soul” कहा।'],
    ['Constitution making & Preamble', 2, 'The words “Socialist” and “Secular” were added to the Preamble by:', ['1st Amendment', '42nd Amendment', '44th Amendment', '73rd Amendment'], 1, '42nd Amendment, 1976 (साथ में “integrity”)।'],
    ['Union executive & Parliament', 1, 'A Money Bill is defined in Article:', ['108', '110', '112', '117'], 1, 'Article 110; Speaker प्रमाणित करता है।'],
    ['Union executive & Parliament', 1, 'Rajya Sabha can delay a Money Bill for at most:', ['7 days', '14 days', '30 days', '6 months'], 1, '14 दिन में लौटाना होता है, सिफ़ारिशें मानना Lok Sabha पर निर्भर।'],
    ['Constitutional & statutory bodies', 2, 'The anti-defection law is contained in the:', ['Eighth Schedule', 'Ninth Schedule', 'Tenth Schedule', 'Eleventh Schedule'], 2, 'Tenth Schedule, 52nd Amendment (1985)।'],
    ['Local government (73rd/74th)', 1, 'Constitutional status to Panchayati Raj was given by the:', ['42nd Amendment', '61st Amendment', '73rd Amendment', '74th Amendment'], 2, '73rd (Panchayats), 74th (Municipalities), दोनों 1992।'],
    ['Constitutional & statutory bodies', 2, 'The GST Council is constituted under Article:', ['246A', '269A', '279A', '280'], 2, '101st Amendment (2016) से Article 279A।'],
    ['Constitutional & statutory bodies', 1, 'The Comptroller and Auditor General of India is provided under Article:', ['148', '280', '315', '324'], 0, '280 Finance Commission, 315 PSC, 324 Election Commission।'],
    ['Emergency provisions & amendments', 1, 'National Emergency is proclaimed under Article:', ['352', '356', '360', '365'], 0, '356 President’s rule, 360 financial emergency।'],
    ['Union executive & Parliament', 1, 'Maximum strength of the Rajya Sabha is:', ['238', '245', '250', '552'], 2, '238 elected + 12 nominated।'],
    ['Judiciary', 1, 'The writ issued to release a person unlawfully detained is:', ['Mandamus', 'Habeas Corpus', 'Certiorari', 'Quo Warranto'], 1, '“Have the body”: detention की वैधता जाँचता है।'],
  ],
  history: [
    ['Modern India (1757–1857)', 1, 'The Battle of Plassey was fought in:', ['1757', '1764', '1857', '1799'], 0, 'Clive vs Siraj-ud-Daulah; Buxar 1764।'],
    ['National movement (1885–1947)', 1, 'The first President of the Indian National Congress (1885) was:', ['Dadabhai Naoroji', 'W. C. Bonnerjee', 'A. O. Hume', 'Surendranath Banerjee'], 1, 'Bombay session, 1885; Hume संस्थापक।'],
    ['National movement (1885–1947)', 1, 'The Partition of Bengal (1905) was announced under Viceroy:', ['Lord Ripon', 'Lord Curzon', 'Lord Minto', 'Lord Lytton'], 1, 'Swadeshi movement की शुरुआत; 1911 में रद्द।'],
    ['National movement (1885–1947)', 1, 'Gandhi’s Champaran Satyagraha (1917) concerned:', ['Salt tax', 'Indigo cultivators', 'Textile workers', 'Land revenue in Kheda'], 1, 'Tinkathia system के ख़िलाफ़; भारत में पहला satyagraha।'],
    ['National movement (1885–1947)', 1, 'The Non-Cooperation Movement was withdrawn after the:', ['Jallianwala Bagh massacre', 'Chauri Chaura incident', 'Simon Commission', 'Poona Pact'], 1, 'February 1922, Gorakhpur।'],
    ['National movement (1885–1947)', 1, 'The Dandi March began in:', ['1920', '1928', '1930', '1942'], 2, '12 March 1930, Civil Disobedience की शुरुआत।'],
    ['National movement (1885–1947)', 1, 'The Quit India Movement was launched in:', ['1930', '1939', '1942', '1946'], 2, '8 August 1942, “करो या मरो”।'],
    ['National movement (1885–1947)', 2, 'The Poona Pact (1932) was signed between Gandhi and:', ['Jinnah', 'B. R. Ambedkar', 'Nehru', 'Subhas Bose'], 1, 'Separate electorate की जगह reserved seats।'],
    ['Medieval India (Sultanate, Mughal, Bhakti-Sufi)', 1, 'The First Battle of Panipat (1526) was fought between Babur and:', ['Rana Sanga', 'Ibrahim Lodi', 'Hemu', 'Sher Shah'], 1, 'Mughal साम्राज्य की नींव।'],
    ['Ancient India (Harappa, Vedic, Mauryan, Gupta)', 1, 'Ashoka embraced Buddhism after the:', ['Kalinga war', 'Battle of Hydaspes', 'Third Buddhist council', 'Conquest of Taxila'], 0, 'लगभग 261 BCE, Kalinga (Odisha)।'],
    ['Ancient India (Harappa, Vedic, Mauryan, Gupta)', 1, 'The Harappan site famous for its dockyard is:', ['Mohenjo-daro', 'Kalibangan', 'Lothal', 'Dholavira'], 2, 'Gujarat; समुद्री व्यापार का प्रमाण।'],
    ['Ancient India (Harappa, Vedic, Mauryan, Gupta)', 1, 'The Arthashastra was written by:', ['Kalidasa', 'Kautilya', 'Megasthenes', 'Banabhatta'], 1, 'Chandragupta Maurya के मंत्री (Chanakya)।'],
    ['National movement (1885–1947)', 1, 'The Jallianwala Bagh massacre took place in:', ['1905', '1919', '1922', '1931'], 1, '13 April 1919, Amritsar (General Dyer)।'],
    ['Art & culture (architecture, dance, music, painting)', 1, 'Buddha delivered his first sermon at:', ['Bodh Gaya', 'Sarnath', 'Kushinagar', 'Lumbini'], 1, 'Buddha ने पहला उपदेश (धर्मचक्र-प्रवर्तन) सारनाथ में दिया। Trap: बोधगया में ज्ञान मिला, कुशीनगर में महापरिनिर्वाण हुआ।'],
  ],
  geog: [
    ['Indian physiography & drainage', 2, 'The Tropic of Cancer does NOT pass through:', ['Jharkhand', 'Tripura', 'Odisha', 'Mizoram'], 2, '8 राज्य: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, WB, Tripura, Mizoram।'],
    ['Indian physiography & drainage', 1, 'Which peninsular river flows westward into the Arabian Sea?', ['Godavari', 'Krishna', 'Narmada', 'Mahanadi'], 2, 'Narmada और Tapi rift valleys से पश्चिम बहती हैं।'],
    ['Soils, vegetation, agriculture', 1, 'Black (regur) soil is best suited for:', ['Tea', 'Cotton', 'Rice', 'Coffee'], 1, 'नमी रोकने की क्षमता; Deccan plateau।'],
    ['Indian physiography & drainage', 1, 'The largest Indian state by area is:', ['Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Uttar Pradesh'], 2, 'Rajasthan ~3.42 lakh km²।'],
    ['Indian physiography & drainage', 1, 'The Palk Strait separates India from:', ['Maldives', 'Sri Lanka', 'Myanmar', 'Indonesia'], 1, 'Tamil Nadu और Sri Lanka के बीच।'],
    ['Indian physiography & drainage', 1, 'The Western Ghats are also known as:', ['Sahyadri', 'Aravalli', 'Satpura', 'Nilgiri'], 0, 'Maharashtra से Kerala तक।'],
    ['Climatology & monsoon', 2, 'Indian Standard Time (82.5° E) meridian passes near:', ['Mirzapur (UP)', 'Nagpur', 'Bhopal', 'Kolkata'], 0, 'Mirzapur/Prayagraj के पास से।'],
    ['Climatology & monsoon', 1, 'The south-west monsoon season in India is mainly:', ['March–May', 'June–September', 'October–December', 'January–February'], 1, 'October–December: retreating monsoon।'],
    ['Soils, vegetation, agriculture', 2, 'Laterite soils form mainly due to:', ['Wind deposition', 'Intense leaching under high rainfall and temperature', 'Glacial action', 'Volcanic ash'], 1, 'Silica बह जाती है, iron-aluminium बचते हैं।'],
    ['Geomorphology', 1, 'The Deccan Traps were formed by:', ['Glacial deposits', 'Basaltic lava flows', 'River alluvium', 'Coral growth'], 1, 'Cretaceous काल का fissure volcanism।'],
    ['Indian physiography & drainage', 1, 'India’s largest freshwater lake is generally cited as:', ['Chilika', 'Wular', 'Sambhar', 'Pulicat'], 1, 'Wular (J&K); Chilika खारे पानी की lagoon।'],
    ['Oceanography', 1, 'India’s coral island group is:', ['Andaman', 'Lakshadweep', 'Rameswaram', 'Diu'], 1, 'लक्षद्वीप अरब सागर में प्रवाल (coral) द्वीपों यानी atolls का समूह है। Trap: अंडमान ज्वालामुखीय/पहाड़ी द्वीप हैं, बंगाल की खाड़ी में।'],
  ],
  economy: [
    ['Money, banking & RBI', 1, 'The Reserve Bank of India was established in:', ['1935', '1947', '1949', '1969'], 0, '1935 में स्थापना, 1949 में राष्ट्रीयकरण।'],
    ['Money, banking & RBI', 1, 'Repo rate is the rate at which:', ['Banks lend to customers', 'RBI lends to commercial banks', 'Banks park money with RBI', 'Government borrows abroad'], 1, 'Reverse repo / SDF: banks RBI के पास पैसा रखते हैं।'],
    ['Fiscal policy, budget, taxation (GST)', 2, 'Fiscal deficit equals:', ['Revenue expenditure − revenue receipts', 'Total expenditure − total receipts excluding borrowings', 'Fiscal deficit − interest', 'Imports − exports'], 1, 'Primary deficit = fiscal deficit − interest payments।'],
    ['Industry, infrastructure & investment models (PPP)', 1, 'NITI Aayog replaced the Planning Commission in:', ['2014', '2015', '2016', '2017'], 1, 'योजना आयोग की जगह NITI Aayog 1 जनवरी 2015 से बना। Trap: 2014 में सरकार बदली थी, पर आयोग अगले साल बना।'],
    ['Inflation & monetary policy', 1, 'The Monetary Policy Committee has how many members?', ['4', '5', '6', '7'], 2, '3 RBI + 3 government-nominated।'],
    ['Inflation & monetary policy', 1, 'India’s CPI inflation target band is:', ['2% ± 1%', '4% ± 2%', '5% ± 1%', '6% ± 2%'], 1, 'Flexible inflation targeting।'],
    ['National income & growth', 2, 'GDP at market price minus depreciation equals:', ['GNP', 'NDP at market price', 'NNP at factor cost', 'Personal income'], 1, 'Depreciation (consumption of fixed capital) घटाने पर “Net”।'],
    ['Fiscal policy, budget, taxation (GST)', 1, 'GST was rolled out in India on:', ['1 April 2017', '1 July 2017', '1 January 2018', '8 November 2016'], 1, 'GST 1 जुलाई 2017 से लागू हुआ (101वें संशोधन के बाद)। Trap: 8 नवंबर 2016 नोटबंदी की तारीख है, GST की नहीं।'],
    ['Inflation & monetary policy', 1, '“Stagflation” refers to:', ['High growth with low inflation', 'Stagnant growth with high inflation', 'Falling prices', 'Rapid growth'], 1, 'Stagflation में growth रुकी रहती है और महँगाई ऊँची रहती है, जो आमतौर पर supply shock से आती है। Trap: ऊँची growth के साथ ऊँची महँगाई नहीं।'],
    ['Fiscal policy, budget, taxation (GST)', 1, 'Primary deficit is fiscal deficit minus:', ['Capital receipts', 'Interest payments', 'Subsidies', 'Revenue deficit'], 1, 'सरकार की मौजूदा नीतियों का deficit दिखाता है।'],
    ['Money, banking & RBI', 1, 'SEBI regulates:', ['Insurance', 'Securities market', 'Pension funds', 'Banks'], 1, 'IRDAI insurance, PFRDA pension।'],
    ['Inflation & monetary policy', 1, 'Headline retail inflation in India is measured by:', ['WPI', 'CPI (Combined)', 'GDP deflator', 'IIP'], 1, 'खुदरा (headline) महँगाई CPI-Combined से नापी जाती है, जिसे NSO जारी करता है। Trap: WPI थोक कीमतें नापता है, उपभोक्ता कीमतें नहीं।'],
  ],
  envgs: [
    ['Biodiversity & conservation (PAs, hotspots)', 1, 'The Ramsar Convention is related to:', ['Ozone', 'Wetlands', 'Desertification', 'Migratory species'], 1, 'Ramsar Convention (1971, ईरान का शहर Ramsar) आर्द्रभूमि यानी wetlands के संरक्षण की संधि है। Trap: Bonn Convention प्रवासी प्रजातियों की है।'],
    ['Climate change & conventions', 1, 'The Montreal Protocol deals with:', ['Greenhouse gases', 'Ozone-depleting substances', 'Hazardous waste', 'Biodiversity'], 1, '1987; Kigali amendment HFCs पर।'],
    ['Biodiversity & conservation (PAs, hotspots)', 1, 'Project Tiger was launched in:', ['1972', '1973', '1986', '1992'], 1, 'Wildlife Protection Act 1972 के अगले साल।'],
    ['Environmental laws & bodies', 1, 'The National Green Tribunal was established in:', ['2002', '2006', '2010', '2015'], 2, 'NGT की स्थापना National Green Tribunal Act 2010 से हुई। Trap: 2006 EIA अधिसूचना का साल है, NGT का नहीं।'],
    ['Climate change & conventions', 1, 'The largest contributor to anthropogenic greenhouse emissions is:', ['Methane', 'Carbon dioxide', 'Nitrous oxide', 'CFCs'], 1, 'मानवजनित greenhouse उत्सर्जन में सबसे बड़ा हिस्सा CO₂ का है, जो ज़्यादातर जीवाश्म ईंधन जलाने से आती है। Trap: मीथेन ज़्यादा असरदार है, पर मात्रा कम है।'],
    ['Biodiversity & conservation (PAs, hotspots)', 2, 'How many global biodiversity hotspots lie (wholly or partly) in India?', ['2', '3', '4', '5'], 2, 'Himalaya, Western Ghats–Sri Lanka, Indo-Burma, Sundaland (Nicobar)।'],
    ['Pollution & waste', 1, 'Eutrophication of lakes is mainly caused by excess:', ['Oxygen', 'Nitrogen and phosphorus', 'Sand', 'Heavy metals'], 1, 'खेतों से बहकर आए नाइट्रोजन-फॉस्फोरस से algal bloom होता है, फिर सड़ने पर पानी में घुली ऑक्सीजन (DO) घट जाती है। Trap: कारण ऑक्सीजन की अधिकता नहीं है।'],
    ['Climate change & conventions', 1, 'The Paris Agreement aims to limit warming to:', ['Below 3°C', 'Well below 2°C, pursuing 1.5°C', 'Below 4°C', 'Exactly 1°C'], 1, 'Paris Agreement (2015) का लक्ष्य तापमान वृद्धि को 2°C से काफ़ी नीचे रखना और 1.5°C का प्रयास है, NDCs के ज़रिए। Trap: 3°C या 4°C नहीं।'],
    ['Environmental laws & bodies', 1, 'The Environment (Protection) Act was enacted in:', ['1972', '1981', '1986', '1991'], 2, 'Bhopal gas tragedy के बाद umbrella law।'],
    ['Ecology & ecosystems', 1, 'Primary producers in a terrestrial ecosystem are:', ['Herbivores', 'Green plants', 'Decomposers', 'Carnivores'], 1, 'Photosynthesis द्वारा ऊर्जा।'],
    ['Biodiversity & conservation (PAs, hotspots)', 1, 'The Chipko movement was associated with:', ['Dam protest', 'Forest conservation', 'Water pollution', 'Wildlife trade'], 1, '1970s, Uttarakhand (तब UP)।'],
  ],
  scitech: [
    ['Space (ISRO missions)', 1, 'ISRO was founded in:', ['1962', '1969', '1975', '1980'], 1, 'Vikram Sarabhai; INCOSPAR 1962 से उत्पत्ति।'],
    ['Space (ISRO missions)', 1, 'Chandrayaan-3’s lander touched down near the Moon’s:', ['Equator', 'South pole region', 'North pole', 'Far side centre'], 1, 'Chandrayaan-3 का lander 23 अगस्त 2023 को चंद्रमा के दक्षिणी ध्रुवीय क्षेत्र के पास उतरा। Trap: यह equator या far side पर नहीं उतरा।'],
    ['Space (ISRO missions)', 1, 'Aditya-L1 is India’s mission to study:', ['Mars', 'The Sun', 'Venus', 'Asteroids'], 1, 'Sun–Earth Lagrange point L1 से।'],
    ['Space (ISRO missions)', 1, 'The Mars Orbiter Mission entered Mars orbit in:', ['2013', '2014', '2016', '2019'], 1, 'Launched 2013, orbit September 2014।'],
    ['Biotechnology & health', 1, 'BCG vaccine protects against:', ['Polio', 'Tuberculosis', 'Measles', 'Tetanus'], 1, 'Bacillus Calmette-Guérin।'],
    ['Basic physics, chemistry, biology (NCERT)', 1, 'The SI unit of radioactivity is:', ['Curie', 'Becquerel', 'Gray', 'Sievert'], 1, 'रेडियोधर्मिता की SI इकाई becquerel है (1 Bq = 1 विघटन प्रति सेकंड)। Trap: Curie पुरानी इकाई है, Gray और Sievert विकिरण की खुराक की इकाइयाँ हैं।'],
    ['Basic physics, chemistry, biology (NCERT)', 1, 'Insulin is produced by the:', ['Liver', 'Pancreas', 'Kidney', 'Thyroid'], 1, 'Islets of Langerhans (β-cells)।'],
    ['IT, AI, quantum, semiconductors', 1, 'Graphene is an allotrope of:', ['Silicon', 'Carbon', 'Boron', 'Germanium'], 1, 'Single layer of carbon atoms।'],
    ['Biotechnology & health', 1, 'CRISPR-Cas9 is used for:', ['Gene editing', 'Satellite imaging', 'Nuclear fusion', 'Data encryption'], 0, 'CRISPR-Cas9 DNA को सटीक जगह से काटकर gene में बदलाव करता है, इसलिए यह gene editing का औज़ार है। Trap: इसका संबंध satellite या fusion से नहीं।'],
    ['Basic physics, chemistry, biology (NCERT)', 1, 'A light-year is a unit of:', ['Time', 'Distance', 'Speed', 'Brightness'], 1, 'Light एक साल में जितनी दूरी तय करे।'],
    ['Basic physics, chemistry, biology (NCERT)', 1, 'Scurvy is caused by deficiency of:', ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'], 1, 'Vitamin C (ascorbic acid) की कमी से scurvy होता है, यानी मसूड़ों से खून आता है। Trap: Vitamin D की कमी से rickets और A की कमी से रतौंधी होती है।'],
    ['Basic physics, chemistry, biology (NCERT)', 1, 'The universal donor blood group is:', ['AB positive', 'O negative', 'A positive', 'B negative'], 1, 'O negative में A, B, Rh antigen नहीं होते, इसलिए यह universal donor है; AB positive universal recipient है।'],
  ],
};

const ALL: Question[] = (Object.entries(BANK) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-${i + 1}`, s, t, d, q, o, a, e })),
).concat((Object.entries(EXTRA) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-x${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(GS) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-g${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-y${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE3) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-z${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE4) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-w${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE5) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-v${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE6) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-u${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE7) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-t${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE8) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-s${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE9) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-r${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE10) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-q${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE11) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-p${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE12) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-o${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE13) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-n${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE14) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-m${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE15) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-l${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE17) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-k${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE16) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-j${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE18) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-i${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE19) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-h${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORE20) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-f${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORET1) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-e${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORET2) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-d${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORET3) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-c${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MORET4) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-b${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MOREG_quant) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-a${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MOREG_english) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-a${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MOREG_hindi) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-a${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MOREG_cdp) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-a${i + 1}`, s, t, d, q, o, a, e })),
)).concat((Object.entries(MOREG_computer) as [SubjectId, Raw[]][]).flatMap(([s, list]) =>
  list.map(([t, d, q, o, a, e], i) => ({ id: `${s}-a${i + 1}`, s, t, d, q, o, a, e })),
));

// Remove repeated questions (keep the first), then spread the correct answer evenly over A–D
// (deterministic per id) so that no option position is a better guess than another.
const seenQ = new Set<string>();
const hashId = (id: string) => { let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0; return h; };
export const QUESTIONS: Question[] = ALL.filter((q) => { const k = q.q.trim().toLowerCase(); if (seenQ.has(k)) return false; seenQ.add(k); return true; }).map((q) => {
  // Statement-type option sets (1 only / 2 only / Both … / 1 and 2 only …) keep the real-paper order
  if (q.o.some((x) => /^(1 only|1 and 2 only|1, 2 and 3|Neither 1 nor 2|Only one|Only two)/.test(x))) return { ...q, a0: q.a };
  const target = hashId(q.id) % 4;
  if (target === q.a) return { ...q, a0: q.a };
  const o = [...q.o];
  [o[q.a], o[target]] = [o[target], o[q.a]];
  return { ...q, o, a: target, a0: q.a };  // a0 = answer index in the authored (pre-shuffle) order, used by hindi_q.ts
});
export const QMAP = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
