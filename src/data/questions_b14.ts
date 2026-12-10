/** Original UPSC-Prelims-style MCQs batch 14: Science & Technology (team cycle C5). */
import { SubjectId } from './subjects';

type Raw = [string, 1 | 2 | 3, string, string[], number, string];
const S2 = ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'];
const S3 = ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'];

const P = 'Basic physics, chemistry, biology (NCERT)';
const B = 'Biotechnology & health';
const SP = 'Space (ISRO missions)';
const D = 'Defence technology';
const IT = 'IT, AI, quantum, semiconductors';
const E = 'Energy & nuclear';

export const MORE14: Partial<Record<SubjectId, Raw[]>> = {
  scitech: [
    // Basic physics, chemistry, biology (NCERT)
    [P, 2, 'Consider the following statements:\n1. Washing soda is hydrated sodium carbonate.\n2. Bleaching powder is commonly called calcium oxychloride.\nWhich of the statements given above is/are correct?', S2, 2, 'Washing soda = Na₂CO₃·10H₂O; bleaching powder = CaOCl₂ (calcium oxychloride)। दोनों सही।'],
    [P, 1, 'The rear-view mirror of a vehicle is usually a:', ['Plane mirror', 'Concave mirror', 'Convex mirror', 'Cylindrical mirror'], 2, 'Convex mirror हमेशा सीधा, छोटा image देता है और field of view बड़ा होता है।'],
    [P, 1, 'Myopia (short-sightedness) is corrected by using a:', ['Convex lens', 'Concave lens', 'Bifocal lens only', 'Cylindrical lens'], 1, 'Myopia में image retina के आगे बनता है; concave (diverging) lens उसे पीछे retina पर लाता है।'],
    [P, 2, 'Consider the following statements:\n1. Mitochondria contain their own DNA.\n2. Ribosomes are found in both prokaryotic and eukaryotic cells.\n3. Prokaryotic cells have a membrane-bound nucleus.\nWhich of the statements given above are correct?', S3, 0, 'Mitochondria में अपना DNA होता है, ribosome दोनों में; पर prokaryote में membrane-bound nucleus नहीं होता।'],
    [P, 1, 'Permanent hardness of water is mainly due to the presence of:', ['Bicarbonates of sodium and potassium', 'Chlorides and sulphates of calcium and magnesium', 'Dissolved oxygen', 'Dissolved carbon dioxide only'], 1, 'Ca/Mg के chloride और sulphate उबालने से नहीं हटते, इसलिए permanent hardness देते हैं।'],
    [P, 2, 'Consider the following statements:\n1. The kilowatt-hour (kWh) is a unit of power.\n2. One kWh equals 3.6 × 10⁶ joules.\nWhich of the statements given above is/are correct?', S2, 1, 'kWh energy की unit है, power की नहीं; 1000 W × 3600 s = 3.6 × 10⁶ J।'],
    [P, 2, 'Chromium is added to iron in making stainless steel mainly to:', ['Increase its electrical conductivity', 'Make it resistant to rusting', 'Make it magnetic', 'Lower its density'], 1, 'Chromium surface पर पतली oxide परत बनाता है जो जंग (corrosion) रोकती है।'],
    [P, 3, 'In photosynthesis, the oxygen released by green plants comes from:', ['Carbon dioxide', 'Water', 'Glucose', 'Chlorophyll'], 1, 'Light reaction में पानी का photolysis होता है; isotope प्रयोगों से साबित हुआ कि O₂ पानी से आती है।'],
    [P, 1, 'In plants, water and minerals are conducted from roots to leaves by:', ['Phloem', 'Xylem', 'Cambium', 'Stomata'], 1, 'Xylem पानी-खनिज ऊपर ले जाता है; phloem बना हुआ भोजन पहुँचाता है।'],
    [P, 1, 'Sound waves with frequency above 20 kHz, used by bats for navigation, are called:', ['Infrasonic', 'Ultrasonic', 'Audible', 'Microwaves'], 1, 'इंसान लगभग 20 Hz–20 kHz सुनता है; उससे ऊपर ultrasound, जिसे चमगादड़ echo-location में लेते हैं।'],
    [P, 2, 'Bile, which helps in the digestion of fats, is produced by the:', ['Pancreas', 'Gall bladder', 'Liver', 'Stomach'], 2, 'Bile liver बनाता है, gall bladder सिर्फ़ store करता है; bile fats का emulsification करता है।'],

    // Biotechnology & health (human health, diseases, biotech)
    [B, 2, 'Consider the following statements:\n1. Typhoid is caused by a bacterium.\n2. Dengue is transmitted by the Aedes mosquito.\n3. Rabies is caused by a bacterium.\nWhich of the statements given above are correct?', S3, 0, 'Typhoid = Salmonella typhi (bacteria), dengue Aedes से फैलता है; rabies virus से होता है।'],
    [B, 2, 'Antibodies in the human body are produced by:', ['Red blood cells', 'Platelets', 'B-lymphocytes (plasma cells)', 'Neutrophils'], 2, 'B-cells plasma cells बनकर antibodies बनाते हैं; यह humoral immunity है।'],
    [B, 2, 'Consider the following statements:\n1. Type 1 diabetes results from the destruction of insulin-producing beta cells of the pancreas.\n2. Insulin is a protein hormone.\nWhich of the statements given above is/are correct?', S2, 2, 'Type 1 में autoimmune हमले से beta cells नष्ट होते हैं; insulin peptide/protein hormone है, इसलिए मुँह से नहीं दिया जाता।'],
    [B, 2, 'Consider the following statements:\n1. HIV is a retrovirus.\n2. HIV mainly destroys helper T-cells (CD4 cells).\nWhich of the statements given above is/are correct?', S2, 2, 'HIV RNA virus है जो reverse transcriptase से DNA बनाता है (retrovirus); यह CD4 helper T-cells नष्ट करके immunity गिराता है।'],
    [B, 2, 'Which one of the following is a zoonotic disease (spreads from animals to humans)?', ['Haemophilia', 'Nipah virus infection', 'Scurvy', 'Colour blindness'], 1, 'Nipah का natural host fruit bats हैं; बाकी genetic या deficiency रोग हैं।'],
    [B, 3, 'Consider the following statements:\n1. Haemophilia is an X-linked recessive disorder.\n2. Haemophilia is seen more often in males than in females.\nWhich of the statements given above is/are correct?', S2, 2, 'Gene X-chromosome पर recessive है; males में एक ही X होता है, इसलिए वे ज़्यादा प्रभावित होते हैं।'],
    [B, 2, '“Herd immunity” refers to:', ['Immunity found only in cattle', 'Indirect protection of a community when a large share of it is immune', 'Immunity gained only from mother’s milk', 'Resistance of bacteria to antibiotics'], 1, 'जब बड़ी आबादी immune हो जाती है तो संक्रमण की chain टूटती है और non-immune लोग भी बचते हैं।'],
    [B, 2, 'Polymerase Chain Reaction (PCR) is used to:', ['Cut DNA at specific sites', 'Make many copies of a specific DNA segment', 'Join two DNA fragments', 'Produce proteins from RNA'], 1, 'PCR किसी DNA हिस्से का बार-बार amplification करता है; diagnosis (जैसे RT-PCR) में काम आता है।'],
    [B, 2, 'In recombinant DNA technology, “molecular scissors” refers to:', ['DNA ligase', 'Restriction endonucleases', 'DNA polymerase', 'RNA polymerase'], 1, 'Restriction enzymes DNA को specific sequence पर काटते हैं; ligase जोड़ने वाला “glue” है।'],
    [B, 2, 'Consider the following statements:\n1. Golden Rice is genetically engineered to produce beta-carotene.\n2. Monoclonal antibodies are produced using hybridoma technology.\nWhich of the statements given above is/are correct?', S2, 2, 'Golden Rice में vitamin A का precursor beta-carotene; hybridoma (B-cell + myeloma) से monoclonal antibodies बनती हैं।'],
    [B, 3, 'DNA fingerprinting is primarily based on differences among individuals in:', ['The number of chromosomes', 'Repetitive DNA sequences such as VNTRs', 'The sequence of ribosomal proteins', 'Blood group antigens'], 1, 'हर इंसान में repetitive DNA (VNTR/STR) का pattern अलग होता है; उसी से पहचान होती है।'],
    [B, 2, 'The sheep Dolly, the first mammal cloned from an adult cell, was produced by:', ['In-vitro fertilisation', 'Somatic cell nuclear transfer', 'Gene silencing', 'Artificial insemination'], 1, 'Adult somatic cell का nucleus एक enucleated egg में डाला गया था (SCNT)।'],

    // Space (ISRO missions)
    [SP, 2, 'Consider the following statements:\n1. PSLV is a four-stage vehicle that uses solid and liquid propulsion stages alternately.\n2. GSLV Mk II uses a cryogenic upper stage.\nWhich of the statements given above is/are correct?', S2, 2, 'PSLV: solid-liquid-solid-liquid चार stages; GSLV Mk II का ऊपरी stage cryogenic (LH₂ + LOX) है।'],
    [SP, 1, 'A cryogenic rocket engine typically uses:', ['Kerosene and nitric acid', 'Liquid hydrogen and liquid oxygen', 'Solid HTPB fuel', 'Hydrazine only'], 1, 'Cryogenic = बहुत कम तापमान पर liquefied H₂ और O₂; ज़्यादा thrust per kg देता है।'],
    [SP, 2, 'The escape velocity from the Earth’s surface is about:', ['7.9 km/s', '11.2 km/s', '3.0 km/s', '42 km/s'], 1, '11.2 km/s पर object पृथ्वी के gravity से बाहर निकल सकता है; 7.9 km/s orbit (first cosmic) speed है।'],
    [SP, 2, 'Consider the following statements:\n1. Aryabhata, India’s first satellite, was launched in 1975.\n2. Aryabhata was launched from Sriharikota.\nWhich of the statements given above is/are correct?', S2, 0, 'Aryabhata 1975 में Soviet Union से (Soviet rocket पर) launch हुआ था, Sriharikota से नहीं।'],
    [SP, 3, 'Consider the following statements:\n1. Every geostationary orbit is a geosynchronous orbit.\n2. Every geosynchronous orbit is a geostationary orbit.\nWhich of the statements given above is/are correct?', S2, 0, 'Geostationary = equator के ऊपर, zero inclination वाला geosynchronous orbit; हर geosynchronous orbit equatorial नहीं होता।'],
    [SP, 2, 'Chandrayaan-1 is particularly remembered for:', ['The first soft landing near the lunar south pole', 'Contributing evidence of water molecules on the lunar surface', 'Returning lunar soil samples to Earth', 'Placing a rover on Mars'], 1, 'Chandrayaan-1 (2008) के उपकरणों (NASA का M3 सहित) ने Moon की सतह पर पानी/hydroxyl के प्रमाण दिए।'],
    [SP, 2, 'AstroSat, launched by ISRO in 2015, is:', ['A navigation satellite', 'India’s first dedicated multi-wavelength space observatory', 'A weather satellite', 'A crewed space capsule'], 1, 'AstroSat एक साथ UV, optical और X-ray bands में ब्रह्मांड को देखता है।'],
    [SP, 2, 'At a Lagrange point of the Sun–Earth system, a small spacecraft:', ['Is pulled straight into the Sun', 'Can stay in a nearly fixed position relative to both bodies', 'Experiences no gravity at all', 'Must move faster than escape velocity'], 1, 'वहाँ दोनों पिंडों का gravity और orbital motion संतुलित होते हैं, इसलिए कम fuel में position बनी रहती है।'],
    [SP, 2, 'ISRO’s SpaDeX mission was designed mainly to demonstrate:', ['Lunar sample return', 'In-space docking of two spacecraft', 'Human spaceflight', 'A Mars landing'], 1, 'SpaDeX = Space Docking Experiment; future space station और Chandrayaan-4 जैसे mission के लिए docking तकनीक ज़रूरी।'],

    // Defence technology
    [D, 2, 'Consider the following statements:\n1. The Integrated Guided Missile Development Programme (IGMDP) was led by Dr. A. P. J. Abdul Kalam.\n2. BrahMos was one of the five missiles of the original IGMDP.\nWhich of the statements given above is/are correct?', S2, 0, 'IGMDP में Prithvi, Agni, Trishul, Akash, Nag थे; BrahMos भारत-रूस joint venture से बना।'],
    [D, 1, 'A “hypersonic” vehicle travels at speeds greater than:', ['Mach 1', 'Mach 2', 'Mach 5', 'Mach 10 only'], 2, 'Mach 1–5 supersonic, Mach 5 से ऊपर hypersonic माना जाता है।'],
    [D, 2, 'Stealth technology in aircraft aims mainly to:', ['Increase fuel efficiency', 'Reduce detectability by radar and other sensors', 'Increase payload', 'Allow vertical take-off'], 1, 'Shape और radar-absorbing material से radar cross-section घटाया जाता है।'],
    [D, 2, 'INS Arihant is:', ['An aircraft carrier', 'A nuclear-powered ballistic missile submarine', 'A diesel-electric attack submarine', 'A stealth frigate'], 1, 'Arihant SSBN है; इसी से भारत की nuclear triad का समुद्री हिस्सा पूरा हुआ।'],
    [D, 2, 'A “nuclear triad” refers to the capability of delivering nuclear weapons from:', ['Land, air and sea', 'Land, space and cyber', 'Air, space and sea', 'Satellites only'], 0, 'Land missiles, aircraft और submarines—तीनों से delivery = triad; second-strike भरोसेमंद बनता है।'],
    [D, 3, 'A scramjet engine differs from a conventional rocket engine because it:', ['Carries both fuel and oxidiser on board', 'Uses atmospheric oxygen with combustion at supersonic airflow', 'Works only in outer space', 'Uses a turbine-driven compressor to compress the incoming air'], 1, 'Scramjet air-breathing है: हवा की oxygen लेता है और supersonic flow में जलाता है; rocket oxidiser साथ ले जाता है।'],

    // IT, AI, quantum, semiconductors
    [IT, 2, 'Consider the following statements:\n1. Doping silicon with phosphorus produces an n-type semiconductor.\n2. Doping silicon with boron produces a p-type semiconductor.\nWhich of the statements given above is/are correct?', S2, 2, 'Phosphorus (5 valence e⁻) extra electron देता है = n-type; boron (3) hole बनाता है = p-type।'],
    [IT, 2, 'Moore’s Law is an observation that:', ['Chip prices double every year', 'The number of transistors on a chip roughly doubles about every two years', 'Internet speed doubles every month', 'Battery life doubles every decade'], 1, 'Gordon Moore का अवलोकन: transistor density लगभग हर दो साल में दुगनी।'],
    [IT, 3, 'The security of Quantum Key Distribution (QKD) rests mainly on:', ['Very long passwords', 'The principle that measuring a quantum state disturbs it', 'Faster processors', 'Blockchain hashing'], 1, 'Eavesdropper के measure करते ही quantum state बदलती है, जिससे घुसपैठ पकड़ में आ जाती है।'],
    [IT, 2, 'Consider the following statements about Large Language Models (LLMs):\n1. They are trained on large amounts of text to predict likely next tokens.\n2. Their outputs are guaranteed to be factually correct.\nWhich of the statements given above is/are correct?', S2, 0, 'LLM next-token prediction से text बनाते हैं; वे “hallucinate” कर सकते हैं, इसलिए सटीकता guaranteed नहीं।'],
    [IT, 1, 'Ransomware is malicious software that:', ['Speeds up a computer', 'Encrypts or locks a victim’s data and demands payment', 'Only displays advertisements', 'Backs up data to the cloud'], 1, 'Ransomware files encrypt करके फिरौती माँगता है; offline backup सबसे अच्छा बचाव।'],
    [IT, 2, 'Edge computing refers to:', ['Processing data close to where it is generated rather than in a distant data centre', 'Computing only on supercomputers', 'Storing data on magnetic tapes', 'Computing with quantum bits'], 0, 'Data source के पास processing से latency और bandwidth घटते हैं (IoT, self-driving cars)।'],
    [IT, 2, 'The performance of supercomputers is commonly measured in:', ['Hertz', 'FLOPS (floating-point operations per second)', 'Bytes', 'Baud'], 1, 'Supercomputer ranking (जैसे petaflops) FLOPS में होती है।'],

    // Energy & nuclear
    [E, 2, 'In a nuclear reactor, control rods made of materials such as boron or cadmium are used to:', ['Slow down neutrons', 'Absorb neutrons and control the chain reaction', 'Cool the reactor core', 'Produce fuel'], 1, 'Control rods neutrons सोखकर fission की रफ़्तार नियंत्रित करते हैं; slow करना moderator का काम है।'],
    [E, 2, 'Consider the following statements:\n1. India’s Prototype Fast Breeder Reactor (PFBR) is located at Kalpakkam.\n2. The PFBR uses liquid sodium as coolant.\nWhich of the statements given above is/are correct?', S2, 2, 'PFBR (Tamil Nadu, Kalpakkam) दूसरे stage का हिस्सा है; fast neutrons के लिए पानी नहीं, liquid sodium coolant।'],
    [E, 2, 'Consider the following statements about a hydrogen fuel cell:\n1. It converts the chemical energy of hydrogen directly into electricity.\n2. Carbon dioxide is its main exhaust product.\nWhich of the statements given above is/are correct?', S2, 0, 'Fuel cell में H₂ और O₂ की reaction से सीधे बिजली बनती है (combustion नहीं); exhaust सिर्फ़ पानी है, CO₂ नहीं।'],
    [E, 2, 'Natural uranium contains approximately what share of the fissile isotope U-235?', ['About 0.7%', 'About 7%', 'About 20%', 'About 90%'], 0, 'Natural uranium में ~99.3% U-238 और ~0.7% U-235; LWR के लिए enrichment चाहिए।'],
    [E, 2, 'Consider the following statements:\n1. Nuclear fission splits a heavy nucleus into lighter nuclei.\n2. Nuclear fusion requires extremely high temperatures to occur.\nWhich of the statements given above is/are correct?', S2, 2, 'Fission = भारी nucleus टूटना; fusion में nuclei का repulsion पार करने के लिए करोड़ों डिग्री तापमान चाहिए।'],
  ],
};
