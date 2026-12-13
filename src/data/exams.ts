import { SubjectId } from './subjects';

/**
 * Exam patterns as published for the 2026–27 cycle (GATE 2027 IB, SSC JE 2026 notice, UPSC ESE 2027 notice).
 * Subject weights are approximate trends from previous papers — use for planning, not as official numbers.
 * Patterns change: always confirm with the official notification before the exam.
 */
export interface ExamStage { name: string; detail: string }
export interface Exam {
  id: string; name: string; short: string; body: string; level: string;
  stages: ExamStage[];
  weights: Partial<Record<SubjectId, number>>;   // % of marks
  mock: { questions: number; minutes: number; marks: number; negative: number };  // per-question
  full?: { questions: number; minutes: number };  // real exam pattern (full-length mock)
  strategy: string[];
  officialSite: string;
  category?: 'civil' | 'teaching' | 'ssc' | 'bank' | 'railway' | 'police' | 'defence' | 'engg';
  /** Library courses that make up this exam's notes (shown in the exam's today card). */
  courses?: string[];
}

export const EXAMS: Exam[] = [
  {
    id: 'uptgtsst', name: 'UPESSC TGT सामाजिक विज्ञान (विषय कोड-09)', short: 'UP TGT SST', body: 'UPESSC, प्रयागराज', level: 'शिक्षक (TGT)', category: 'teaching', courses: ['tgt-geo', 'tgt-hist', 'tgt-eco', 'tgt-civ'],
    stages: [
      { name: 'लिखित परीक्षा', detail: 'Advt 07/2026 (UPESSC): 120 प्रश्न × 3 अंक = 360 अंक, 2 घंटे, offline OMR। 90 प्रश्न विषय के + 30 सामान्य अध्ययन (इतिहास, भारत-UP भूगोल, राजव्यवस्था, अर्थव्यवस्था, विज्ञान, UP GK, current affairs)। Negative marking है; कितनी, यह official advertisement से मिलाएँ (app में −1 मानकर अभ्यास)। परीक्षा 23–24 दिसंबर 2026 बताई गई है।' },
      { name: 'चयन', detail: 'TGT में interview नहीं; लिखित परीक्षा की merit से चयन, फिर दस्तावेज़ सत्यापन।' },
      { name: 'Syllabus (चार भाग)', detail: '(अ) भूगोल · (ब) इतिहास · (स) अर्थशास्त्र · (द) नागरिक शास्त्र — subject code 09 का आयोग का पाठ्यक्रम।' },
    ],
    weights: { geog: 20, history: 22, economy: 17, polity: 21, scitech: 10, gk: 10 },
    mock: { questions: 25, minutes: 25, marks: 3, negative: 1 },
    full: { questions: 120, minutes: 120 },
    strategy: ['पहले NCERT 6–12 (Social Science) से बुनियाद, फिर syllabus के चार भाग क्रम से', 'हर chapter: एक बार पढ़ें → तुरंत 10 सवाल → कल revision', '30 सामान्य अध्ययन वाले सवालों के लिए UP GK और current affairs रोज़ 15 मिनट', 'आख़िरी 2 दिन सिर्फ़ revision sheet + गलतियाँ + एक full mock', 'Negative marking: दो option कटने पर ही अंदाज़ा लगाएँ'],
    officialSite: 'upessc.up.gov.in',
  },
  {
    id: 'uptgtmath', name: 'UPESSC TGT गणित (Mathematics)', short: 'UP TGT Maths', body: 'UPESSC, प्रयागराज', level: 'शिक्षक (TGT)', category: 'teaching', courses: ['tgt-math'],
    stages: [
      { name: 'लिखित परीक्षा', detail: 'Advt 07/2026 (UPESSC): 120 प्रश्न × 3 अंक = 360 अंक, 2 घंटे, offline OMR। 90 प्रश्न विषय के + 30 सामान्य अध्ययन (इतिहास, भारत-UP भूगोल, राजव्यवस्था, अर्थव्यवस्था, विज्ञान, UP GK, current affairs)। Negative marking है; कितनी, यह official advertisement से मिलाएँ (app में −1 मानकर अभ्यास)। परीक्षा 23–24 दिसंबर 2026 बताई गई है।' },
      { name: 'चयन', detail: 'TGT में interview नहीं; लिखित परीक्षा की merit से चयन, फिर दस्तावेज़ सत्यापन।' },
      { name: 'Syllabus (14 इकाइयाँ)', detail: 'व्यावसायिक गणित, सांख्यिकी, बीजगणित, प्रायिकता, समुच्चय व समूह, वास्तविक विश्लेषण, त्रिकोणमिति, सम्मिश्र संख्याएँ, ज्यामिति, निर्देशांक ज्यामिति, कलन, सदिश, स्थैतिकी, गतिकी।' },
    ],
    weights: { math: 75, history: 5, geog: 5, polity: 5, economy: 3, scitech: 4, gk: 3 },
    mock: { questions: 25, minutes: 25, marks: 3, negative: 1 },
    full: { questions: 120, minutes: 120 },
    strategy: ['हर इकाई का 1 पेज formula sheet बनाएँ और रोज़ एक बार दोहराएँ', 'पहले scoring इकाइयाँ: व्यावसायिक गणित, सांख्यिकी, बीजगणित, त्रिकोणमिति, कलन, निर्देशांक', 'हर chapter के बाद 15 सवाल, गलत वाले अगले दिन दोबारा', 'लंबे सवाल पर 2 मिनट से ज़्यादा न रुकें, बाद में लौटें', '30 सामान्य अध्ययन के सवालों के लिए रोज़ 15 मिनट UP GK + current affairs'],
    officialSite: 'upessc.up.gov.in',
  },
  {
    id: 'gate', name: 'GATE Civil Engineering (CE)', short: 'GATE CE', body: 'IITs/IISc (GATE 2027: IIT Madras)', level: 'M.Tech / PSU / Research',
    stages: [
      { name: 'CBT (3 घंटे)', detail: '65 प्रश्न, 100 marks: General Aptitude 15, Engg. Maths 13, Civil 72। MCQ, MSQ, NAT। गलत MCQ पर 1-mark में ⅓ और 2-mark में ⅔ कटते हैं; MSQ/NAT में negative नहीं।' },
      { name: 'Score का उपयोग', detail: 'IIT/NIT M.Tech (COAP/CCMT), PSU recruitment, PhD। Score 3 साल valid।' },
    ],
    weights: { ga: 15, maths: 13, som: 7, sa: 5, rcc: 5, steel: 4, soil: 14, fm: 8, hyd: 6, env: 9, tr: 8, sur: 4, cpm: 1, em: 1 },
    mock: { questions: 30, minutes: 54, marks: 1, negative: 1 / 3 },
    full: { questions: 65, minutes: 180 },
    strategy: ['Geotech, Environment, Transportation, Water Resources = आधे से ज़्यादा marks: इन्हें पहले पक्का करें', 'NAT में guess का नुकसान नहीं: कभी खाली न छोड़ें', 'पिछले 15 साल के PYQ topic-wise 2 बार', 'आख़िरी 6 हफ़्ते: हर हफ़्ते 2 full mock + analysis'],
    officialSite: 'gate2027.iitm.ac.in',
  },
  {
    id: 'ese', name: 'UPSC Engineering Services (ESE/IES) – Civil', short: 'ESE CE', body: 'UPSC', level: 'Group-A सेवाएँ (CPWD, Railways, MES, CWC…)',
    stages: [
      { name: 'Prelims (objective)', detail: 'Paper I: GS & Engineering Aptitude 200 marks (2 घंटे); Paper II: Civil Engineering 300 marks (3 घंटे)। गलत उत्तर पर ⅓ कटौती।' },
      { name: 'Mains (conventional)', detail: 'Civil Engineering Paper I और Paper II, 300-300 marks, descriptive।' },
      { name: 'Personality test', detail: '200 marks। Final merit = Prelims + Mains + PT (1300)।' },
    ],
    weights: { eseGs: 40, bmc: 6, som: 6, sa: 5, steel: 4, rcc: 5, cpm: 5, fm: 6, hyd: 5, env: 6, soil: 5, sur: 3, tr: 4 },
    mock: { questions: 50, minutes: 60, marks: 2, negative: 2 / 3 },
    full: { questions: 150, minutes: 180 },
    strategy: ['Paper I (GS) merit में जुड़ता है: रोज़ 1 घंटा', 'Mains के लिए derivations और neat sketches के साथ answer writing practice', 'BMC और CPM ESE में GATE से कहीं ज़्यादा आते हैं'],
    officialSite: 'upsc.gov.in',
  },
  {
    id: 'sscje', name: 'SSC Junior Engineer (Civil)', short: 'SSC JE', body: 'Staff Selection Commission', level: 'Central Govt JE (CPWD, MES, BRO, CWC…)',
    stages: [
      { name: 'Paper 1 (CBT, 2 घंटे)', detail: '200 प्रश्न/200 marks: Reasoning 50, General Awareness 50, Civil & Structural 100। गलत उत्तर पर 0.25 कटौती। Shortlisting के लिए।' },
      { name: 'Paper 2 (CBT, 2 घंटे)', detail: '100 प्रश्न, 300 marks (Civil & Structural)। +3 सही, −1 गलत। Final merit Paper 2 से।' },
      { name: 'Document verification', detail: 'Diploma/degree और category documents।' },
    ],
    weights: { reason: 25, gk: 25, bmc: 9, som: 5, sa: 3, rcc: 6, steel: 3, cpm: 6, soil: 5, fm: 4, hyd: 3, env: 3, tr: 3, sur: 5 },
    mock: { questions: 50, minutes: 30, marks: 1, negative: 0.25 },
    full: { questions: 200, minutes: 120 },
    strategy: ['Building Materials, Estimation, Surveying सबसे scoring', 'Paper 2 में −1 negative: अंदाज़ा कम लगाएँ', 'Reasoning + GA में 70+ से Paper 1 सुरक्षित'],
    officialSite: 'ssc.gov.in',
  },
  {
    id: 'sscje2', name: 'SSC JE Paper 2 (Civil only)', short: 'SSC JE P2', body: 'Staff Selection Commission', level: 'Final merit paper',
    stages: [{ name: 'CBT', detail: '100 प्रश्न, 300 marks, +3/−1, 2 घंटे। केवल Civil & Structural।' }],
    weights: { bmc: 16, som: 9, sa: 6, rcc: 12, steel: 6, cpm: 12, soil: 10, fm: 8, hyd: 6, env: 6, tr: 4, sur: 5 },
    mock: { questions: 40, minutes: 48, marks: 3, negative: 1 },
    strategy: ['Accuracy > attempts: 1 गलत = 1/3 सही का नुकसान', 'IS code values (cover, slump, setting time) की flashcards रोज़'],
    officialSite: 'ssc.gov.in',
  },
  {
    id: 'rrbje', name: 'RRB Junior Engineer (Civil)', short: 'RRB JE', body: 'Railway Recruitment Boards', level: 'Indian Railways JE',
    stages: [
      { name: 'CBT-1', detail: 'Mathematics, General Intelligence & Reasoning, General Awareness, General Science (objective, ⅓ negative)।' },
      { name: 'CBT-2', detail: 'Technical abilities (Civil) के साथ GA, Physics-Chemistry, Computer और Environment basics।' },
      { name: 'DV + Medical', detail: 'Medical standard post के अनुसार।' },
    ],
    weights: { maths: 12, reason: 12, gk: 16, bmc: 8, som: 6, sa: 4, rcc: 6, steel: 4, cpm: 5, soil: 6, fm: 5, hyd: 3, env: 4, tr: 5, sur: 4 },
    mock: { questions: 50, minutes: 45, marks: 1, negative: 1 / 3 },
    full: { questions: 150, minutes: 120 },
    strategy: ['Railway engineering (track, gauges, points & crossings) खास तौर पर पढ़ें', 'CBT-1 के लिए NCERT science basics'],
    officialSite: 'indianrailways.gov.in (regional RRB sites)',
  },
  {
    id: 'stateae', name: 'State PSC Assistant Engineer (Civil)', short: 'State AE', body: 'UPPSC/MPPSC/RPSC/BPSC/HPSC आदि', level: 'State PWD, Irrigation, Jal Nigam, RES',
    stages: [
      { name: 'Prelims/Screening', detail: 'ज़्यादातर राज्यों में objective (Civil + GS/Hindi)। Negative marking राज्य के अनुसार (अक्सर ¼ या ⅓)।' },
      { name: 'Mains', detail: 'कुछ राज्यों में conventional Civil papers + GS/Hindi।' },
      { name: 'Interview', detail: 'राज्य के नियम अनुसार।' },
    ],
    weights: { gk: 15, bmc: 8, som: 8, sa: 7, rcc: 9, steel: 6, cpm: 6, soil: 8, fm: 7, hyd: 8, env: 7, tr: 6, sur: 5 },
    mock: { questions: 50, minutes: 60, marks: 1, negative: 1 / 3 },
    full: { questions: 100, minutes: 120 },
    strategy: ['अपने राज्य का notification और PYQ अनिवार्य', 'राज्य GK (इतिहास, भूगोल, योजनाएँ) अलग से'],
    officialSite: 'संबंधित राज्य लोक सेवा आयोग',
  },
  {
    id: 'stateje', name: 'State JE (Civil) – SSSC/DSSSB/Vyapam', short: 'State JE', body: 'UPSSSC/DSSSB/MPESB/RSMSSB आदि', level: 'State / UT JE',
    stages: [{ name: 'Objective CBT/OMR', detail: 'Civil technical + GK/Hindi/Reasoning (राज्य अनुसार)। Negative marking राज्य अनुसार।' }],
    weights: { reason: 10, gk: 15, bmc: 10, som: 6, sa: 4, rcc: 8, steel: 4, cpm: 8, soil: 7, fm: 6, hyd: 6, env: 6, tr: 5, sur: 5 },
    mock: { questions: 50, minutes: 40, marks: 1, negative: 0.25 },
    full: { questions: 100, minutes: 120 },
    strategy: ['Diploma level theory + IS code values', 'Estimation & costing के numericals'],
    officialSite: 'संबंधित राज्य चयन बोर्ड',
  },
  {
    id: 'upscpre', name: 'UPSC CSE (IAS) Prelims – General Studies', short: 'IAS Prelims', body: 'UPSC', level: 'IAS/IPS/IFS आदि',
    stages: [
      { name: 'Prelims', detail: 'GS Paper I: 100 प्रश्न, 200 marks, 2 घंटे (merit के लिए cut-off)। CSAT Paper II: 80 प्रश्न, 200 marks, qualifying 33%। गलत उत्तर पर ⅓ कटौती।' },
      { name: 'Mains', detail: 'Essay 250, GS I–IV 250 each, Optional 2 × 250 (merit 1750) + दो qualifying language papers (300 each)।' },
      { name: 'Interview', detail: 'Personality test 275 marks। Final merit = 2025।' },
    ],
    weights: { polity: 16, history: 17, geog: 15, economy: 16, envgs: 16, scitech: 12, gk: 8 },   // ≈ 2020–25 PYQ trend
    mock: { questions: 25, minutes: 30, marks: 2, negative: 2 / 3 },
    full: { questions: 100, minutes: 120 },
    strategy: ['NCERT (6–12) नींव, फिर standard book एक ही बार अच्छे से, फिर बार-बार revision', 'रोज़ अख़बार (The Hindu/Indian Express) + monthly compilation', 'PYQ (पिछले 10–12 साल) से pattern समझें; elimination technique', 'Mock tests: आख़िरी 4 महीने हर हफ़्ते 2'],
    officialSite: 'upsc.gov.in',
  },
  {
    id: 'upsccsat', name: 'UPSC CSE Prelims – CSAT (Paper II)', short: 'IAS CSAT', body: 'UPSC', level: 'IAS/IPS/IFS आदि',
    stages: [
      { name: 'CSAT', detail: '80 प्रश्न × 2.5 marks = 200, 2 घंटे। Qualifying: 33% (66.67 marks)। गलत उत्तर पर ⅓ (0.83) कटौती। Comprehension, reasoning, basic numeracy (Class 10 स्तर)।' },
    ],
    weights: { ga: 60, reason: 40 },
    mock: { questions: 25, minutes: 38, marks: 2.5, negative: 2.5 / 3 },
    full: { questions: 80, minutes: 120 },
    strategy: ['पिछले वर्षों के CSAT papers टाइमर के साथ', 'Comprehension पहले, फिर आसान maths/reasoning', 'Mock में 100+ का लक्ष्य रखें ताकि exam के दिन qualify पक्का हो'],
    officialSite: 'upsc.gov.in',
  },
  {
    id: 'upsccse', name: 'UPSC CSE (IAS) – Civil Engineering Optional', short: 'IAS Optional', body: 'UPSC', level: 'IAS/IPS/IFS आदि',
    stages: [
      { name: 'Prelims', detail: 'GS Paper I (merit हेतु) + CSAT (qualifying)। Civil optional prelims में नहीं।' },
      { name: 'Mains', detail: 'Essay, 4 GS, और Optional के 2 papers (250-250 marks)। Civil Engg optional: Paper I (mechanics, SOM, structures, design, fluids, geotech), Paper II (construction, survey, transportation, WRE, environment)।' },
      { name: 'Interview', detail: 'Personality test।' },
    ],
    weights: { em: 6, som: 12, sa: 12, rcc: 10, steel: 8, fm: 12, soil: 10, cpm: 6, sur: 6, tr: 6, hyd: 7, env: 5 },
    mock: { questions: 25, minutes: 30, marks: 1, negative: 0 },
    strategy: ['Optional = 500 marks: answer writing (diagram + derivation) रोज़', 'GS के लिए अलग तैयारी ज़रूरी; app का AI tutor answer review में मदद करेगा'],
    officialSite: 'upsc.gov.in',
  },
  {
    id: 'ifos', name: 'UPSC Indian Forest Service – Civil Engg Optional', short: 'IFoS Optional', body: 'UPSC', level: 'IFS (Forest)',
    stages: [{ name: 'Mains', detail: 'दो optional subjects में से एक Civil Engineering चुना जा सकता है (2 papers)।' }],
    weights: { som: 12, sa: 12, rcc: 10, steel: 8, fm: 12, soil: 10, cpm: 6, sur: 8, tr: 8, hyd: 8, env: 6 },
    mock: { questions: 25, minutes: 30, marks: 1, negative: 0 },
    strategy: ['CSE optional जैसी ही तैयारी, surveying/hydrology पर अधिक ध्यान'],
    officialSite: 'upsc.gov.in',
  },
  {
    id: 'psu', name: 'PSU Recruitment (GATE-based / own test)', short: 'PSU', body: 'NHAI, NTPC, PGCIL, AAI, IOCL, ONGC आदि', level: 'Executive Trainee',
    stages: [{ name: 'Selection', detail: 'ज़्यादातर GATE score + interview; कुछ PSU अपना CBT लेते हैं।' }],
    weights: { ga: 15, maths: 13, som: 7, sa: 5, rcc: 6, steel: 4, soil: 13, fm: 8, hyd: 6, env: 8, tr: 9, sur: 4, cpm: 2 },
    mock: { questions: 30, minutes: 54, marks: 1, negative: 1 / 3 },
    full: { questions: 100, minutes: 120 },
    strategy: ['GATE की तैयारी ही आधार', 'Interview: अपने B.Tech project और field basics पर पकड़'],
    officialSite: 'संबंधित PSU careers page',
  },
  {
    id: 'univ', name: 'B.Tech / Diploma Semester Exams', short: 'Semester', body: 'University / Board', level: 'B.Tech, Diploma',
    stages: [{ name: 'Internal + End-sem', detail: 'University syllabus अनुसार। सभी core subjects बराबर।' }],
    weights: { em: 6, som: 9, sa: 9, rcc: 9, steel: 7, bmc: 7, cpm: 7, soil: 9, fm: 9, hyd: 7, env: 7, tr: 7, sur: 7 },
    mock: { questions: 20, minutes: 25, marks: 1, negative: 0 },
    strategy: ['Unit-wise notes + PYQ', 'Lab viva के लिए tests की procedure याद रखें'],
    officialSite: '—',
  },
];

export const EXAM = Object.fromEntries(EXAMS.map((e) => [e.id, e])) as Record<string, Exam>;
