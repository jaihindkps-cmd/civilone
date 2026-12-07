/** Pre-tender → Completion Certificate → SD release. Generic Indian public-works flow (CPWD/State PWD/MoRTH style).
 *  Clause numbers & percentages differ by department and contract: always follow the actual NIT/GCC. */
export type ToolId = 'gonogo' | 'nit' | 'eligibility' | 'bidcap' | 'boq' | 'bidprice' | 'l1' | 'cashflow' | 'evm' | 'dpr' | 'risk' | 'cpm' | 'rabill' | 'escalation' | 'ld' | 'docs' | 'quality' | 'eot';

export interface Stage { id: string; n: number; name: string; who: string; goal: string; checklist: string[]; tools: ToolId[]; docs: string[] }

export const STAGES: Stage[] = [
  {
    id: 'pretender', n: 1, name: 'Pre-tender तैयारी', who: 'विभाग + ठेकेदार', goal: 'काम की योजना और bidding की तैयारी',
    checklist: [
      '(विभाग) Survey, soil investigation, drawings, DPR/estimate तैयार',
      '(विभाग) Administrative Approval & Expenditure Sanction (AA&ES)',
      '(विभाग) Technical Sanction (TS) और NIT approval',
      '(ठेकेदार) e-procurement portal पर registration (CPPP/State)',
      '(ठेकेदार) Class-3 DSC (signing + encryption) valid',
      '(ठेकेदार) Department में enlistment/registration category valid',
      '(ठेकेदार) GST, PAN, EPF, ESI, labour licence, MSE/Udyam certificate तैयार',
      '(ठेकेदार) पिछले 3–5 साल के audited balance sheets, ITR, CA turnover certificate',
      '(ठेकेदार) Completion/experience certificates scan करके folder में',
    ],
    tools: ['gonogo'], docs: ['Company profile', 'Document checklist'],
  },
  {
    id: 'nit', n: 2, name: 'NIT और Tender documents', who: 'ठेकेदार', goal: 'शर्तें समझकर तय करें कि bid करें या नहीं',
    checklist: [
      'NIT: estimated cost, EMD, tender fee, completion period नोट किए',
      'Bid submission, technical opening और financial opening की तारीखें calendar में',
      'GCC/SCC पढ़ा: payment terms, mobilisation advance, secured advance',
      'Price variation (escalation) clause है या नहीं',
      'Liquidated damages/compensation for delay की दर और cap',
      'Defect liability period (DLP) और security deposit/retention',
      'Performance guarantee % और जमा करने की समय-सीमा',
      'Specifications, make list, drawings, BOQ items और units देखे',
      'Dispute resolution / arbitration clause',
    ],
    tools: ['nit', 'gonogo'], docs: ['NIT summary'],
  },
  {
    id: 'prebid', n: 3, name: 'Site visit और Pre-bid', who: 'ठेकेदार', goal: 'Site risks पहचानना और clarifications लेना',
    checklist: [
      'Site visit: access, ROW, utilities, जल-स्रोत, borrow area, dump site',
      'Local material rates (sand, aggregate, bricks) और lead/lift',
      'Labour availability और local rates',
      'Drawings/BOQ में गलतियाँ और ambiguities की सूची',
      'Pre-bid queries तय फ़ॉर्मेट में भेजीं',
      'Pre-bid meeting attend की, minutes मिले',
      'Corrigendum/addendum चेक किए (submission तक बार-बार)',
    ],
    tools: ['risk', 'docs'], docs: ['Pre-bid query letter', 'Site visit report'],
  },
  {
    id: 'eligibility', n: 4, name: 'Eligibility और Bid capacity', who: 'ठेकेदार', goal: 'Technical bid में disqualify न हों',
    checklist: [
      'Similar work criteria (जैसे 3×40% / 2×50% / 1×80%) पूरे',
      'Average annual turnover criterion पूरा',
      'Bid capacity (A×N×M − B) ≥ estimated cost',
      'Solvency/net worth/bank credit limit certificate',
      'Key personnel और machinery की सूची (owned/leased proof)',
      'JV/consortium agreement (अगर अनुमति हो)',
      'Affidavits/undertakings (blacklisting नहीं आदि) notarised',
    ],
    tools: ['eligibility', 'bidcap'], docs: [],
  },
  {
    id: 'estimate', n: 5, name: 'Estimation और Pricing', who: 'ठेकेदार', goal: 'जीतने लायक और फ़ायदेमंद rate',
    checklist: [
      'हर बड़े item का rate analysis (material + labour + machinery + overheads)',
      'Supplier/subcontractor quotes (कम से कम 2–3)',
      'Quantity check: BOQ vs drawings (बड़ा अंतर = मौका/जोखिम)',
      'Construction programme और cash-flow forecast',
      'Working capital और financing cost जोड़ा',
      'Risk contingency (मौसम, rate बढ़ना, ROW delay)',
      'Final % above/below या item rates मंज़ूर',
    ],
    tools: ['boq', 'bidprice', 'cashflow', 'cpm'], docs: [],
  },
  {
    id: 'submit', n: 6, name: 'Bid submission', who: 'ठेकेदार', goal: 'समय पर सही और पूरी bid',
    checklist: [
      'EMD/bid security (online/BG/FDR) या MSE exemption proof',
      'Tender fee भुगतान',
      'Technical bid documents PDF (signed, readable, sizes ठीक)',
      'Financial BOQ (.xls) भरा, formula/rounding जाँचा',
      'DSC से sign + encrypt करके upload',
      'Submission receipt डाउनलोड करके सुरक्षित रखी',
      'Last date से कम से कम 1 दिन पहले submit (server load)',
    ],
    tools: ['bidprice'], docs: ['Covering letter'],
  },
  {
    id: 'opening', n: 7, name: 'Opening और Award decision', who: 'विभाग + ठेकेदार', goal: 'Technical qualify, L1 बनना',
    checklist: [
      'Technical bid opening status देखा',
      'Clarification/shortfall documents समय पर भेजे',
      'Financial opening: comparative statement मिला',
      'L1 position और % difference analysis',
      'Negotiation/justification (अगर विभाग माँगे)',
      'Unbalanced/abnormally low rate पर clarification तैयार',
    ],
    tools: ['l1'], docs: ['Clarification letter'],
  },
  {
    id: 'award', n: 8, name: 'LoA, PG और Agreement', who: 'विभाग + ठेकेदार', goal: 'Contract औपचारिक रूप से शुरू',
    checklist: [
      'Letter of Acceptance (LoA) मिला, acknowledgement भेजा',
      'Performance guarantee तय दिनों में जमा',
      'Agreement sign (stamp duty सहित)',
      'Contractor’s All Risk (CAR) insurance, workmen compensation policy',
      'BOCW/labour registrations, EPF/ESI coverage',
      'Work order/date of start लिखित में',
    ],
    tools: ['docs'], docs: ['PG covering letter'],
  },
  {
    id: 'mobilise', n: 9, name: 'Mobilisation', who: 'ठेकेदार + Engineer-in-charge', goal: 'Site handover और काम शुरू',
    checklist: [
      'Site handover memo (हिंडरेंस सहित) मिला',
      'Layout, centre line, benchmarks joint रूप से तय',
      'Mobilisation advance (BG के साथ) लिया',
      'Baseline programme (bar chart/CPM) जमा और मंज़ूर',
      'Quality Assurance Plan, field lab, test equipment',
      'Material sources/samples approval',
      'Site office, labour camp, safety signage, first-aid',
      'Hindrance register और site order book खुले',
    ],
    tools: ['cpm', 'cashflow', 'quality'], docs: ['Mobilisation report'],
  },
  {
    id: 'execute', n: 10, name: 'Execution और Monitoring', who: 'ठेकेदार + Engineer-in-charge', goal: 'समय, लागत और गुणवत्ता पर नियंत्रण',
    checklist: [
      'Daily progress report (manpower, machinery, quantities)',
      'Measurement Book (MB) entries और joint measurements',
      'Material test register (cube, slump, steel, aggregate, soil)',
      'Hindrance register entries (तारीख सहित)',
      'Weekly progress meeting और minutes',
      'Monthly progress report (फ़ोटो, S-curve)',
      'Safety: PPE, toolbox talk, permit-to-work',
      'Labour compliance (wages, attendance, EPF/ESI)',
      'RFI/drawing revisions का log',
    ],
    tools: ['evm', 'dpr', 'risk', 'quality', 'docs'], docs: ['MoM', 'Weekly report', 'RFI'],
  },
  {
    id: 'billing', n: 11, name: 'Billing, Escalation, EOT', who: 'ठेकेदार + विभाग', goal: 'Cash-flow और दावे सुरक्षित',
    checklist: [
      'RA bill हर महीने/milestone पर जमा',
      'Deductions मिलान (SD, TDS, GST-TDS, cess, advances)',
      'Price variation claim (indices के साथ)',
      'Extra/substituted items की rate approval',
      'Deviation statement (BOQ से ±%)',
      'EOT application (hindrance analysis के साथ) समय पर',
      'Secured advance (site पर material) का दावा',
    ],
    tools: ['rabill', 'escalation', 'eot', 'ld'], docs: ['EOT letter', 'Claim letter'],
  },
  {
    id: 'completion', n: 12, name: 'Completion और CC', who: 'विभाग + ठेकेदार', goal: 'Completion Certificate और final bill',
    checklist: [
      'Completion की लिखित सूचना Engineer-in-charge को',
      'Joint inspection, punch list (snag list) बनी',
      'Punch list items पूरे',
      'Site clearance (debris, temporary works हटाए)',
      'As-built drawings, test reports, O&M manuals जमा',
      'Final measurement और final bill',
      'Completion Certificate (CC) जारी',
      'Handing over memo',
    ],
    tools: ['ld', 'docs'], docs: ['Completion intimation', 'Handover letter'],
  },
  {
    id: 'dlp', n: 13, name: 'DLP और SD/PG release', who: 'ठेकेदार + विभाग', goal: 'पूरा पैसा वापस और closure',
    checklist: [
      'DLP की शुरुआत/अंत तारीख calendar में',
      'Defects की सूचना पर समय पर rectification',
      'DLP अंत पर no-defect / satisfactory performance certificate',
      'Security deposit release request',
      'Performance guarantee release / return',
      'No-claim certificate (अगर लागू हो)',
      'Lessons learned और अनुभव प्रमाणपत्र (आगे की bids के लिए)',
    ],
    tools: ['docs'], docs: ['SD release request', 'Experience certificate request'],
  },
];

/** Sampling frequency for concrete cubes (IS 456 cl 15.2.2). One sample = 3 cubes. */
export function cubeSamples(qtyM3: number) {
  if (qtyM3 <= 0) return 0;
  if (qtyM3 <= 5) return 1; if (qtyM3 <= 15) return 2; if (qtyM3 <= 30) return 3; if (qtyM3 <= 50) return 4;
  return 4 + Math.ceil((qtyM3 - 50) / 50);
}
export const QUALITY_TESTS: { item: string; tests: string }[] = [
  { item: 'Cement', tests: 'Consistency, initial/final setting, soundness, compressive strength (3/7/28 d), fineness — हर lot/MTC' },
  { item: 'Fine aggregate', tests: 'Grading zone (IS 383), silt content, bulking, specific gravity' },
  { item: 'Coarse aggregate', tests: 'Grading, flakiness/elongation, impact, crushing, abrasion (roads), water absorption' },
  { item: 'Fresh concrete', tests: 'Slump हर batch/pour, temperature (mass/hot weather)' },
  { item: 'Hardened concrete', tests: 'Cube test 7 & 28 days, IS 456 sampling; doubt पर core/rebound/UPV' },
  { item: 'Reinforcement', tests: 'MTC, unit weight, tensile/yield, elongation, bend-rebend (IS 1786)' },
  { item: 'Bricks', tests: 'Compressive strength, water absorption, efflorescence, dimensions' },
  { item: 'Soil/embankment', tests: 'Proctor (OMC/MDD), field density (core cutter/sand replacement), CBR' },
  { item: 'Bituminous work', tests: 'Binder content, gradation, Marshall, density, temperature' },
  { item: 'Water', tests: 'pH, chlorides, sulphates, suspended solids (IS 456 cl 5.4)' },
];
