export type SubjectId =
  | 'em' | 'som' | 'sa' | 'rcc' | 'steel' | 'bmc' | 'cpm' | 'soil' | 'fm' | 'hyd' | 'env' | 'tr' | 'sur'
  | 'maths' | 'ga' | 'reason' | 'gk' | 'eseGs'
  | 'polity' | 'history' | 'geog' | 'economy' | 'envgs' | 'scitech'
  | 'quant' | 'english' | 'hindi' | 'cdp' | 'computer';

export interface Subject {
  id: SubjectId; name: string; hi: string; icon: string;
  topics: string[];
  books: string[];
  codes?: string[];
  tips: string[];
}

export const SUBJECTS: Subject[] = [
  {
    id: 'em', name: 'Engineering Mechanics', hi: 'अभियांत्रिकी यांत्रिकी', icon: '⚖️',
    topics: ['Force systems & resultant', 'Equilibrium, FBD', 'Friction', 'Centroid & MoI', 'Virtual work', 'Kinematics', 'Kinetics, work-energy', 'Impulse-momentum'],
    books: ['S. S. Bhavikatti – Engineering Mechanics', 'Timoshenko & Young – Engineering Mechanics', 'Hibbeler – Statics & Dynamics'],
    tips: ['हर सवाल में पहले FBD बनाएँ', 'Lami’s theorem: 3 concurrent forces', 'MoI के लिए parallel axis theorem सबसे ज़्यादा पूछा जाता है'],
  },
  {
    id: 'som', name: 'Strength of Materials', hi: 'पदार्थों की सामर्थ्य', icon: '🧱',
    topics: ['Stress-strain, elastic constants', 'Thermal stress', 'SFD & BMD', 'Bending stress', 'Shear stress distribution', 'Torsion', 'Principal stress, Mohr’s circle', 'Deflection of beams', 'Columns (Euler, Rankine)', 'Thin & thick cylinders', 'Strain energy, theories of failure', 'Springs'],
    books: ['R. K. Bansal – Strength of Materials', 'S. Ramamrutham – SOM', 'Gere & Timoshenko – Mechanics of Materials', 'NPTEL: Strength of Materials'],
    tips: ['E = 2G(1+μ) = 3K(1−2μ) रटें', 'Rectangle में τmax = 1.5 τavg, circle में 4/3', 'Mohr circle radius = τmax'],
  },
  {
    id: 'sa', name: 'Structural Analysis', hi: 'संरचना विश्लेषण', icon: '🏗️',
    topics: ['Static & kinematic indeterminacy', 'Trusses (joints, sections)', 'Energy methods, Castigliano', 'Slope-deflection', 'Moment distribution', 'Three-moment theorem', 'Influence lines', 'Arches & cables', 'Matrix (stiffness/flexibility) methods', 'Plastic analysis'],
    books: ['C. S. Reddy – Basic Structural Analysis', 'Devdas Menon – Structural Analysis', 'R. C. Hibbeler – Structural Analysis', 'NPTEL: Structural Analysis I/II'],
    tips: ['Ds = 3m + r − 3j − rr (plane frame)', 'Carry-over factor: far end fixed = ½, hinged = 0', 'ILD के लिए Müller-Breslau principle'],
  },
  {
    id: 'rcc', name: 'RCC & Prestressed Concrete', hi: 'प्रबलित कंक्रीट', icon: '🏢',
    topics: ['WSM vs LSM', 'Singly & doubly beams', 'Flanged beams', 'Shear & torsion', 'Bond & development length', 'One-way & two-way slabs', 'Columns (short/long)', 'Footings', 'Staircase', 'Retaining walls', 'Deflection & cracking', 'Prestressing: losses, systems'],
    books: ['N. Krishna Raju – Design of RC Structures', 'Pillai & Menon – Reinforced Concrete Design', 'N. Krishna Raju – Prestressed Concrete', 'SP 16 (design aids)'],
    codes: ['IS 456:2000', 'IS 1343 (prestressed)', 'IS 13920 (ductile detailing)', 'IS 875 (loads)', 'IS 1893 (seismic)'],
    tips: ['xu,max/d: 0.53 / 0.48 / 0.46 (Fe250/415/500)', 'Partial safety: concrete 1.5, steel 1.15', 'Span/d: 7 / 20 / 26'],
  },
  {
    id: 'steel', name: 'Steel Structures', hi: 'इस्पात संरचना', icon: '🔩',
    topics: ['Bolted connections', 'Welded connections', 'Tension members', 'Compression members, buckling curves', 'Beams (laterally supported/unsupported)', 'Plate girders', 'Column bases', 'Plastic analysis', 'Roof trusses'],
    books: ['S. K. Duggal – Limit State Design of Steel Structures', 'N. Subramanian – Design of Steel Structures', 'S. S. Bhavikatti – Design of Steel Structures'],
    codes: ['IS 800:2007', 'SP 6(1) steel tables'],
    tips: ['γm0 = 1.10, γm1 = 1.25, γmb = 1.25', 'Shape factor: rectangle 1.5, I ≈ 1.12–1.14, circle 1.7', 'Throat = 0.7 × weld size'],
  },
  {
    id: 'bmc', name: 'Building Materials & Construction', hi: 'भवन सामग्री एवं निर्माण', icon: '🧰',
    topics: ['Cement: types, tests', 'Aggregates', 'Concrete: properties, workability, mix', 'Bricks & stones', 'Timber', 'Lime, mortar', 'Paints & varnishes', 'Masonry, foundations', 'Damp proofing, plastering', 'Formwork, stairs, roofs'],
    books: ['S. K. Duggal – Building Materials', 'Rangwala – Building Materials', 'B. C. Punmia – Building Construction', 'M. S. Shetty – Concrete Technology'],
    codes: ['IS 269 (OPC)', 'IS 383 (aggregate)', 'IS 10262 (mix design)', 'IS 1077 (bricks)'],
    tips: ['Initial setting OPC ≥ 30 min, final ≤ 600 min', 'Standard consistency: Vicat plunger 5–7 mm from bottom', 'First class brick compressive ≥ 10.5 MPa'],
  },
  {
    id: 'cpm', name: 'Construction Mgmt & Estimation', hi: 'निर्माण प्रबंधन एवं प्राक्कलन', icon: '📊',
    topics: ['CPM, PERT, floats', 'Crashing, resource levelling', 'Equipment & productivity', 'Contracts & tendering', 'Estimation methods', 'Rate analysis', 'Valuation & depreciation', 'Engineering economics', 'Safety & quality'],
    books: ['B. C. Punmia – Project Planning & Control with PERT/CPM', 'B. N. Dutta – Estimating & Costing', 'Peurifoy – Construction Planning, Equipment & Methods', 'Chitkara – Construction Project Management'],
    tips: ['te = (a+4m+b)/6, σ = (b−a)/6', 'Total float = LS − ES', 'Sinking fund = S·i/((1+i)^n − 1)'],
  },
  {
    id: 'soil', name: 'Soil Mechanics & Foundation', hi: 'मृदा यांत्रिकी एवं नींव', icon: '⛰️',
    topics: ['Phase relations', 'Index properties & classification', 'Permeability & seepage', 'Effective stress', 'Compaction', 'Consolidation', 'Shear strength', 'Earth pressure', 'Slope stability', 'Bearing capacity', 'Settlement', 'Pile foundations', 'Site investigation'],
    books: ['B. C. Punmia – Soil Mechanics & Foundations', 'Gopal Ranjan & Rao – Basic & Applied Soil Mechanics', 'K. R. Arora – Soil Mechanics', 'C. Venkatramaiah – Geotechnical Engineering'],
    codes: ['IS 1498 (classification)', 'IS 6403 (bearing capacity)', 'IS 2911 (piles)', 'IS 2720 (tests)'],
    tips: ['Se = wG', 'Quick sand: ic = (G−1)/(1+e) ≈ 1', 'Tv = (π/4)U² for U < 60%'],
  },
  {
    id: 'fm', name: 'Fluid Mechanics & Hydraulic Machines', hi: 'द्रव यांत्रिकी', icon: '💧',
    topics: ['Fluid properties', 'Hydrostatics, buoyancy', 'Kinematics', 'Bernoulli & applications', 'Momentum equation', 'Dimensional analysis', 'Laminar & turbulent flow', 'Pipe flow, losses', 'Boundary layer', 'Open channel flow', 'Hydraulic jump', 'Turbines & pumps'],
    books: ['Modi & Seth – Hydraulics & Fluid Mechanics', 'R. K. Bansal – Fluid Mechanics', 'K. Subramanya – Flow in Open Channels', 'F. M. White – Fluid Mechanics'],
    tips: ['Laminar pipe: f = 64/Re, Vmax = 2 Vavg', 'Rectangular channel: Ec = 1.5 yc', 'Most economical rectangular: b = 2y'],
  },
  {
    id: 'hyd', name: 'Hydrology & Irrigation', hi: 'जल विज्ञान एवं सिंचाई', icon: '🌧️',
    topics: ['Hydrologic cycle, precipitation', 'Evaporation & infiltration', 'Runoff, hydrograph, unit hydrograph', 'Flood estimation & routing', 'Groundwater, wells', 'Water requirement of crops', 'Canal design (Kennedy, Lacey)', 'Diversion headworks, Khosla', 'Dams & spillways', 'Water logging & drainage'],
    books: ['K. Subramanya – Engineering Hydrology', 'S. K. Garg – Irrigation Engineering & Hydraulic Structures', 'B. C. Punmia – Irrigation & Water Power Engineering'],
    tips: ['Delta = 8.64 B / D (Δ metre, B days, D ha/cumec)', 'Lacey silt factor f = 1.76 √d(mm)', 'Rational: Q = CiA/360 (A ha)'],
  },
  {
    id: 'env', name: 'Environmental Engineering', hi: 'पर्यावरण अभियांत्रिकी', icon: '♻️',
    topics: ['Water demand & population forecast', 'Water quality parameters', 'Sedimentation, coagulation', 'Filtration', 'Disinfection', 'Distribution systems', 'Sewer design', 'BOD, COD, DO sag', 'Primary & secondary treatment', 'Activated sludge, trickling filter', 'Sludge treatment', 'Solid waste, air & noise pollution'],
    books: ['S. K. Garg – Environmental Engineering (Vol I & II)', 'Peavy, Rowe & Tchobanoglous – Environmental Engineering', 'CPHEEO Manuals'],
    codes: ['IS 10500 (drinking water)', 'CPHEEO Manual on Water Supply & Sewerage'],
    tips: ['BODt = L0(1 − 10^(−kt))', 'Slow sand filter rate 100–200 L/m²/h vs rapid 3000–6000', 'Break-point chlorination'],
  },
  {
    id: 'tr', name: 'Transportation Engineering', hi: 'परिवहन अभियांत्रिकी', icon: '🛣️',
    topics: ['Highway planning & alignment', 'Geometric design: SSD, OSD, curves', 'Traffic engineering, signals', 'Highway materials & tests', 'Flexible pavement (IRC 37)', 'Rigid pavement (IRC 58)', 'Railway engineering', 'Airport engineering', 'Tunnels & harbours'],
    books: ['Khanna, Justo & Veeraragavan – Highway Engineering', 'L. R. Kadiyali – Traffic Engineering', 'S. C. Saxena – Railway Engineering', 'IRC codes'],
    codes: ['IRC 37:2018', 'IRC 58', 'IRC 73 (geometric design)', 'IRC SP 84'],
    tips: ['SSD = 0.278Vt + V²/(254f)', 'e + f = V²/127R', 'Broad gauge = 1676 mm'],
  },
  {
    id: 'sur', name: 'Surveying & Geomatics', hi: 'सर्वेक्षण', icon: '📐',
    topics: ['Chain & tape', 'Compass, bearings, local attraction', 'Levelling, contouring', 'Theodolite & traversing', 'Tacheometry', 'Curves (simple, transition, vertical)', 'Triangulation, errors', 'Total station, GPS/GNSS', 'Photogrammetry & remote sensing', 'GIS basics'],
    books: ['B. C. Punmia – Surveying Vol I–III', 'S. K. Duggal – Surveying', 'Arora – Surveying'],
    tips: ['ΣBS − ΣFS = Last RL − First RL', 'Combined correction = 0.0673 d² (d km)', 'Bowditch: correction ∝ length'],
  },
  {
    id: 'maths', name: 'Engineering Mathematics', hi: 'अभियांत्रिकी गणित', icon: '∑',
    topics: ['Linear algebra', 'Calculus', 'Differential equations', 'Vector calculus', 'Probability & statistics', 'Numerical methods', 'Laplace transforms', 'Complex variables'],
    books: ['B. S. Grewal – Higher Engineering Mathematics', 'Erwin Kreyszig – Advanced Engineering Mathematics'],
    tips: ['Eigen values का sum = trace, product = determinant', 'Simpson ⅓: n even', 'Newton-Raphson: x₁ = x₀ − f/f′'],
  },
  {
    id: 'ga', name: 'General Aptitude (Verbal + Quant)', hi: 'सामान्य योग्यता', icon: '🧠',
    topics: ['Grammar & vocabulary', 'Reading comprehension', 'Percentages, ratio', 'Time-work, speed', 'Data interpretation', 'Spatial aptitude'],
    books: ['R. S. Aggarwal – Quantitative Aptitude', 'Wren & Martin – English Grammar'],
    tips: ['GATE में GA के 15 marks आसान होते हैं, रोज़ 20 मिनट'],
  },
  {
    id: 'reason', name: 'Reasoning', hi: 'तर्कशक्ति', icon: '🧩',
    topics: ['Series', 'Coding-decoding', 'Blood relations', 'Direction sense', 'Syllogism', 'Analogy & classification', 'Non-verbal'],
    books: ['R. S. Aggarwal – Verbal & Non-Verbal Reasoning', 'Kiran Prakashan reasoning'],
    tips: ['Speed के लिए रोज़ timed practice'],
  },
  {
    id: 'gk', name: 'General Awareness', hi: 'सामान्य जागरूकता', icon: '🌏',
    topics: ['History', 'Geography', 'Polity', 'Economy', 'General science', 'Current affairs'],
    books: ['Lucent – General Knowledge', 'NCERT 6–12 (selected)', 'मासिक current affairs magazine'],
    tips: ['Static GK के साथ पिछले 6–8 महीने का current affairs'],
  },
  {
    id: 'eseGs', name: 'ESE GS & Engineering Aptitude', hi: 'ESE सामान्य अध्ययन', icon: '📘',
    topics: ['Current issues (national & international)', 'Engineering aptitude: logical & analytical', 'Engineering mathematics & numerical analysis', 'Engineering drawing & design basics', 'Standards & quality practices', 'Basics of energy & environment', 'Project management basics', 'Material science', 'ICT in engineering', 'Ethics & values in engineering'],
    books: ['MADE EASY / ACE ESE GS books', 'ESE previous years papers (topic-wise)'],
    tips: ['Paper I qualifying नहीं, merit में जुड़ता है: पूरा ध्यान दें'],
  },
  {
    id: 'polity', name: 'Indian Polity & Governance', hi: 'भारतीय राजव्यवस्था', icon: '🏛',
    topics: ['Constitution making & Preamble', 'Fundamental Rights & Duties, DPSP', 'Union executive & Parliament', 'State government', 'Judiciary', 'Federalism & centre-state relations', 'Local government (73rd/74th)', 'Constitutional & statutory bodies', 'Emergency provisions & amendments', 'Governance, policies, rights issues'],
    books: ['M. Laxmikanth – Indian Polity', 'NCERT Class 9–12 Political Science', 'D. D. Basu – Introduction to the Constitution of India', 'Bare Act of the Constitution'],
    tips: ['Articles को Part-wise याद करें (Part III: 12–35, Part IV: 36–51)', 'Amendments की timeline: 42nd, 44th, 73rd, 74th, 86th, 101st', 'Current affairs को articles से जोड़ें'],
  },
  {
    id: 'history', name: 'History & Culture', hi: 'इतिहास एवं संस्कृति', icon: '📜',
    topics: ['Ancient India (Harappa, Vedic, Mauryan, Gupta)', 'Medieval India (Sultanate, Mughal, Bhakti-Sufi)', 'Modern India (1757–1857)', 'National movement (1885–1947)', 'Post-independence consolidation', 'Art & culture (architecture, dance, music, painting)', 'World history (revolutions, world wars, decolonisation)'],
    books: ['NCERT Class 6–12 History (old + new)', 'Spectrum – A Brief History of Modern India', 'Bipan Chandra – India’s Struggle for Independence', 'Nitin Singhania – Indian Art & Culture'],
    tips: ['Modern India सबसे ज़्यादा पूछा जाता है: timeline chart बनाएँ', 'Culture में मंदिर शैलियाँ (नागर, द्रविड़, वेसर) और UNESCO sites', 'Mains GS I में "significance/analyse" वाले सवाल'],
  },
  {
    id: 'geog', name: 'Geography (India & World)', hi: 'भूगोल', icon: '🗺',
    topics: ['Geomorphology', 'Climatology & monsoon', 'Oceanography', 'Indian physiography & drainage', 'Soils, vegetation, agriculture', 'Resources & industries', 'Population & urbanisation', 'Disasters', 'Mapping (places in news)'],
    books: ['NCERT Class 6–12 Geography', 'G. C. Leong – Certificate Physical and Human Geography', 'Majid Husain – Geography of India', 'Oxford School Atlas'],
    tips: ['Atlas रोज़ 15 मिनट: नदियाँ, दर्रे, national parks', 'Monsoon mechanism (ITCZ, jet streams, El Niño) ज़रूर', 'Disaster management = civil engineers का मज़बूत क्षेत्र'],
  },
  {
    id: 'economy', name: 'Indian Economy', hi: 'भारतीय अर्थव्यवस्था', icon: '💹',
    topics: ['National income & growth', 'Money, banking & RBI', 'Inflation & monetary policy', 'Fiscal policy, budget, taxation (GST)', 'External sector (BoP, forex, trade)', 'Agriculture & food security', 'Industry, infrastructure & investment models (PPP)', 'Poverty, employment, inclusive growth', 'Economic Survey & Budget highlights'],
    books: ['NCERT Class 11–12 Economics', 'Ramesh Singh – Indian Economy', 'Sanjiv Verma – The Indian Economy', 'Economic Survey & Union Budget (latest)'],
    tips: ['Concepts पहले (repo, CRR, fiscal deficit), फिर current data', 'Infrastructure (roads, rail, ports, energy) civil background से लिखें', 'Economic Survey का summary chapter ज़रूर'],
  },
  {
    id: 'envgs', name: 'Environment & Ecology', hi: 'पर्यावरण एवं पारिस्थितिकी', icon: '🌳',
    topics: ['Ecology & ecosystems', 'Biodiversity & conservation (PAs, hotspots)', 'Climate change & conventions', 'Pollution & waste', 'Environmental laws & bodies', 'Sustainable development & SDGs'],
    books: ['Shankar IAS – Environment', 'NCERT Class 12 Biology (Ecology units)', 'India Year Book (Environment chapter)', 'MoEFCC & PIB releases'],
    tips: ['Conventions का साल + विषय (Ramsar 1971, Montreal 1987, Paris 2015)', 'Protected areas map पर', 'Prelims में environment का हिस्सा बड़ा रहता है'],
  },
  {
    id: 'scitech', name: 'Science & Technology', hi: 'विज्ञान एवं प्रौद्योगिकी', icon: '🔭',
    topics: ['Space (ISRO missions)', 'Defence technology', 'Biotechnology & health', 'IT, AI, quantum, semiconductors', 'Energy & nuclear', 'Basic physics, chemistry, biology (NCERT)'],
    books: ['NCERT Class 6–10 Science', 'PIB / ISRO / DST releases', 'The Hindu – Science page', 'India Year Book'],
    tips: ['Current tech को basic science से समझाएँ', 'ISRO missions: उद्देश्य, orbit, launcher', 'Mains GS III में "applications & concerns"'],
  },
  {
    id: 'quant', name: 'Quantitative Aptitude (Maths)', hi: 'गणित / संख्यात्मक अभियोग्यता', icon: '🔢',
    topics: ['Number system & simplification', 'Percentage, ratio & average', 'Profit-loss & interest', 'Time-work, pipes & speed', 'Algebra', 'Geometry & mensuration', 'Trigonometry', 'Data interpretation & statistics'],
    books: ['NCERT गणित 6–10', 'R. S. Aggarwal – Quantitative Aptitude'],
    tips: ['हर अध्याय के 3–4 shortcut याद रखें, फिर रोज़ 20 सवाल टाइमर के साथ', 'पहले आसान सवाल, कठिन को छोड़कर आगे बढ़ें'],
  },
  {
    id: 'english', name: 'General English', hi: 'सामान्य अंग्रेज़ी', icon: '🔤',
    topics: ['Grammar: parts of speech & tenses', 'Error spotting & sentence improvement', 'Vocabulary: synonyms, antonyms, one-word', 'Idioms & phrases', 'Voice & narration', 'Reading comprehension & cloze'],
    books: ['Wren & Martin – High School English Grammar', 'NCERT English 9–10'],
    tips: ['रोज़ 10 नए शब्द, वाक्य में प्रयोग के साथ', 'Error spotting में पहले subject-verb agreement देखें'],
  },
  {
    id: 'hindi', name: 'सामान्य हिन्दी', hi: 'सामान्य हिन्दी', icon: '📝',
    topics: ['वर्ण, संधि और समास', 'संज्ञा, सर्वनाम, विशेषण, क्रिया', 'शब्द-भंडार: पर्यायवाची, विलोम, अनेकार्थी', 'वाक्य-शुद्धि और वर्तनी', 'मुहावरे और लोकोक्तियाँ', 'अलंकार, रस, छंद', 'हिन्दी साहित्य: लेखक और रचनाएँ'],
    books: ['NCERT हिन्दी 6–12', 'वासुदेवनन्दन प्रसाद – आधुनिक हिन्दी व्याकरण और रचना'],
    tips: ['संधि-समास के नियम उदाहरण से याद करें', 'लेखक–रचना की सूची रोज़ एक बार दोहराएँ'],
  },
  {
    id: 'cdp', name: 'Child Development & Pedagogy', hi: 'बाल विकास एवं शिक्षाशास्त्र', icon: '🧒',
    topics: ['Growth & development principles', 'Learning theories (Piaget, Vygotsky, Kohlberg)', 'Intelligence, personality & individual differences', 'Inclusive education & special needs', 'Assessment & evaluation (CCE)', 'Teaching methods & NCF/NEP', 'Language & maths/EVS pedagogy'],
    books: ['NCERT/NCF 2005 और NEP 2020 दस्तावेज़', 'CTET के पिछले वर्षों के प्रश्न-पत्र (अभ्यास हेतु)'],
    tips: ['हर सिद्धांतकार: नाम → सिद्धांत → चरण → कक्षा में उपयोग', 'Pedagogy में बाल-केंद्रित उत्तर सबसे सुरक्षित'],
  },
  {
    id: 'computer', name: 'Computer Awareness', hi: 'कंप्यूटर ज्ञान', icon: '💻',
    topics: ['Computer basics & generations', 'Hardware, memory & devices', 'Software & operating systems', 'MS Office basics', 'Internet, networking & email', 'Cyber security & shortcuts'],
    books: ['NCERT/NIELIT CCC अध्ययन सामग्री'],
    tips: ['Units (bit, byte, KB…) और abbreviations की सूची रोज़ दोहराएँ'],
  },
];

export const SUBJECT = Object.fromEntries(SUBJECTS.map((s) => [s.id, s])) as Record<SubjectId, Subject>;
