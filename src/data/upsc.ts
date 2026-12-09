/** UPSC CSE (IAS) preparation hub — original guidance content. Exam rules change: always verify with the latest UPSC notification. */

export interface Paper { id: string; name: string; marks: string; what: string; syllabus: string[]; books: string[]; how: string[] }

export const UPSC_FACTS: [string, string][] = [
  ['चरण', 'Prelims (objective) → Mains (descriptive) → Interview (personality test)'],
  ['Prelims', 'GS Paper I: 100 Q, 200 marks (merit के लिए cut-off) · CSAT: 80 Q, 200 marks, सिर्फ़ 33% qualifying · गलत उत्तर पर ⅓ कटौती'],
  ['Mains', 'Essay 250 + GS I–IV (4 × 250) + Optional (2 × 250) = 1750 · दो language papers (300 each) सिर्फ़ qualifying'],
  ['Interview', '275 marks · Final merit = 1750 + 275 = 2025'],
  ['Eligibility', 'Graduate; age और attempts category के अनुसार (General के लिए आमतौर पर 21–32 साल, 6 attempts): हर साल notification देखें'],
  ['Calendar', 'CSE 2027 (UPSC calendar): notification 13 Jan 2027, form 2 Feb तक, Prelims 23 May 2027, Mains 20 Aug 2027 से; interview आमतौर पर अगले साल जनवरी–अप्रैल'],
];

export const PAPERS: Paper[] = [
  {
    id: 'pre', name: 'Prelims GS Paper I', marks: '200 (100 Q × 2)', what: 'Merit के लिए cut-off तय करता है। Static + current affairs दोनों।',
    syllabus: ['Current events of national & international importance', 'History of India & Indian National Movement', 'Indian & World Geography: physical, social, economic', 'Indian Polity & Governance: Constitution, political system, Panchayati Raj, public policy, rights issues', 'Economic & Social Development: sustainable development, poverty, inclusion, demographics, social sector initiatives', 'Environmental ecology, biodiversity & climate change', 'General Science'],
    books: ['NCERT Class 6–12 (History, Geography, Polity, Economics, Science)', 'M. Laxmikanth – Indian Polity', 'Spectrum – Modern India', 'Nitin Singhania – Art & Culture', 'G. C. Leong + Oxford Atlas', 'Ramesh Singh – Indian Economy', 'Shankar IAS – Environment', 'Monthly current affairs compilation + daily newspaper'],
    how: ['पहले NCERT, फिर हर subject की एक standard book: कई किताबें नहीं, एक किताब कई बार', 'PYQ (10–12 साल) subject-wise हल करें: कौन से topic बार-बार आते हैं', 'Elimination: “only/always/never” वाले options अक्सर गलत; 2 options तक पहुँचें तब ही attempt', '80–90 attempts, 50–55 सही ≈ सुरक्षित (cut-off हर साल बदलता है)', 'आख़िरी 3 महीने: हफ़्ते में 2 full mocks + analysis'],
  },
  {
    id: 'csat', name: 'Prelims CSAT (Paper II)', marks: '200 (80 Q), qualifying 33%', what: 'सिर्फ़ 66.67 marks चाहिए, पर इसे हल्के में लेने से कई लोग बाहर हो जाते हैं।',
    syllabus: ['Comprehension', 'Interpersonal & communication skills', 'Logical reasoning & analytical ability', 'Decision making & problem solving', 'General mental ability', 'Basic numeracy (Class 10 level) & data interpretation'],
    books: ['TMH / Arihant CSAT Manual', 'R. S. Aggarwal – Quantitative Aptitude (selected chapters)', 'CSAT previous papers'],
    how: ['Engineers के लिए maths आसान; comprehension पर ध्यान दें', 'हफ़्ते में 1 CSAT mock, ख़ासकर prelims से 2 महीने पहले', 'पहले comprehension और आसान maths, कठिन puzzles आख़िर में'],
  },
  {
    id: 'essay', name: 'Mains: Essay', marks: '250 (2 essays × 125)', what: 'दो sections से एक-एक essay (philosophical / issue-based), लगभग 1000–1200 शब्द प्रत्येक।',
    syllabus: ['Philosophical/abstract themes (जैसे “Character is destiny”)', 'Social, economic, political, environmental, technology issues'],
    books: ['पिछले 10 साल के essay topics', 'Toppers’ essays (UPSC copies जो सार्वजनिक हैं)', 'Newspaper editorials'],
    how: ['Brainstorm 10 min: dimensions (social, economic, political, environmental, ethical, technological, global, historical)', 'Intro: anecdote/quote/उदाहरण → thesis', 'Body: हर dimension पर para, positive + challenges, data/उदाहरण', 'Way forward + optimistic conclusion जो intro से जुड़े', 'Engineering/infra उदाहरण (Chenab bridge, metro, smart cities) आपकी ताक़त'],
  },
  {
    id: 'gs1', name: 'Mains: GS Paper I', marks: '250 (20 Q)', what: 'Heritage & culture, history, society, geography।',
    syllabus: ['Indian culture: art forms, literature, architecture (ancient to modern)', 'Modern Indian history (mid-18th century to present): events, personalities, issues', 'Freedom struggle: stages, contributors from all regions', 'Post-independence consolidation & reorganisation', 'World history: industrial revolution, world wars, colonisation & decolonisation, political philosophies', 'Indian society: diversity, women, population, poverty, urbanisation, globalisation, social empowerment, communalism, regionalism, secularism', 'Physical geography of the world; resources distribution; industry location factors', 'Geophysical phenomena (earthquakes, tsunami, volcanoes, cyclones), geographical features and their changes'],
    books: ['Spectrum + Bipan Chandra', 'Nitin Singhania', 'NCERT Sociology 11–12', 'G. C. Leong + NCERT Geography'],
    how: ['Maps और flowcharts से answer', 'Disaster/urbanisation में engineering दृष्टिकोण (codes, resilient infra)', 'हर उत्तर में intro–body–conclusion, 150/250 words सीमा'],
  },
  {
    id: 'gs2', name: 'Mains: GS Paper II', marks: '250 (20 Q)', what: 'Polity, governance, social justice, international relations।',
    syllabus: ['Constitution: evolution, features, amendments, basic structure', 'Union & states: functions, federalism, devolution', 'Separation of powers, dispute redressal', 'Comparison with other constitutions', 'Parliament & state legislatures; executive & judiciary; pressure groups', 'Representation of People’s Act; constitutional & statutory bodies', 'Government policies, welfare schemes, health, education, human resources', 'Governance: transparency, accountability, e-governance, civil services role', 'India & neighbours; bilateral, regional & global groupings; international institutions; diaspora'],
    books: ['M. Laxmikanth', 'ARC (2nd Administrative Reforms Commission) report summaries', 'Rajiv Sikri – Challenge and Strategy (IR)', 'PIB, PRS Legislative Research'],
    how: ['Articles, SC judgements और committee reports quote करें', 'Infra governance (PPP, regulators, project delays) से उदाहरण', 'Balanced view: issues → reforms'],
  },
  {
    id: 'gs3', name: 'Mains: GS Paper III', marks: '250 (20 Q)', what: 'Economy, agriculture, infrastructure, S&T, environment, disaster, security। Civil engineers का सबसे मज़बूत paper।',
    syllabus: ['Indian economy: planning, mobilisation of resources, growth, employment', 'Inclusive growth; government budgeting', 'Agriculture: cropping, irrigation, storage, MSP, food security, food processing, land reforms', 'Effects of liberalisation; industrial policy', 'Infrastructure: energy, ports, roads, airports, railways', 'Investment models (PPP, HAM, BOT)', 'Science & technology developments, IT, space, biotech, IPR', 'Conservation, environmental pollution, EIA', 'Disaster & disaster management', 'Internal security: extremism, cyber, money laundering, border management'],
    books: ['Ramesh Singh / Sanjiv Verma', 'Economic Survey + Budget', 'Shankar IAS – Environment', 'NDMA guidelines', 'Ashok Kumar – Internal Security'],
    how: ['Infra सवालों में technical depth दें (IRC/IS, PPP models, cost overruns)', 'Data (Economic Survey) + scheme names', 'Disaster: preparedness–mitigation–response–recovery cycle'],
  },
  {
    id: 'gs4', name: 'Mains: GS Paper IV (Ethics)', marks: '250 (Section A theory + Section B case studies)', what: 'Ethics, integrity, aptitude: आधे marks case studies से।',
    syllabus: ['Ethics & human interface; determinants & consequences of ethics; dimensions', 'Lessons from great leaders, reformers, administrators', 'Attitude, aptitude & foundational values for civil service', 'Emotional intelligence', 'Contributions of moral thinkers (India & world)', 'Public service values; ethics in public administration; accountability; corporate governance', 'Probity in governance: codes of conduct, RTI, citizen’s charter, work culture, corruption', 'Case studies'],
    books: ['Lexicon – Ethics, Integrity & Aptitude', '2nd ARC Report: Ethics in Governance', 'G. Subba Rao & P. N. Roy Chowdhury'],
    how: ['Definitions + उदाहरण (अपने/प्रशासनिक जीवन से)', 'Case study framework नीचे “Frameworks” में', 'Thinkers के quotes संक्षेप में'],
  },
  {
    id: 'opt', name: 'Mains: Optional (Civil Engineering)', marks: '500 (2 × 250)', what: 'Engineering background वालों के लिए scoring; syllabus civil core जैसा।',
    syllabus: ['Paper I: Engineering mechanics, SOM, structural analysis, design (steel, RCC, PSC, masonry), fluid mechanics, open channel, pipe flow, hydraulic machines, geotechnical engineering', 'Paper II: Construction technology, equipment, planning & management; surveying; transportation; hydrology & water resources; environmental engineering'],
    books: ['Library → B.Tech core subjects (इसी app में)', 'Standard texts (Punmia, Krishna Raju, Subramanya, Khanna & Justo, Garg)', 'पिछले 20 साल के papers'],
    how: ['हर topic: derivation + labelled diagram + numerical', 'Time: लगभग 1.2–1.4 मिनट प्रति mark', 'AI tab में answer review करवाएँ'],
  },
  {
    id: 'pt', name: 'Interview (Personality Test)', marks: '275', what: 'आपके DAF (Detailed Application Form), background, सोच और संतुलन की जाँच। Knowledge से ज़्यादा personality।',
    syllabus: ['DAF: नाम, जगह, शिक्षा, नौकरी, hobbies, services preference', 'Current affairs और उन पर संतुलित राय', 'Engineering/काम से जुड़े सवाल', 'Situational/ethical dilemmas'],
    books: ['DAF की हर line पर 5–10 सवाल खुद लिखें', 'अपने राज्य/ज़िले की जानकारी', 'Toppers के interview transcripts (सार्वजनिक)'],
    how: ['ईमानदारी: न पता हो तो “मुझे नहीं पता” शांति से', 'Balanced उत्तर: दोनों पक्ष → आपकी राय → समाधान', 'Mock interviews: कम से कम 5–6', 'नीचे “Interview practice” में सवाल और approach'],
  },
];

export const PLAN_12M: [string, string][] = [
  ['महीना 1–2', 'NCERT 6–12 (History, Geography, Polity, Economy, Science) + अख़बार की आदत + optional के 2 subjects शुरू'],
  ['महीना 3–4', 'Standard books: Laxmikanth, Spectrum, Leong; optional Paper I का 50%; हफ़्ते में 2 answers'],
  ['महीना 5–6', 'Economy, Environment, Art & Culture; optional Paper I पूरा; GS PYQ (prelims) subject-wise'],
  ['महीना 7–8', 'GS II, III, IV की mains तैयारी + रोज़ 2 answers; optional Paper II; Essay हर 2 हफ़्ते'],
  ['महीना 9–10', 'Prelims focus: revision ×2, current affairs (12–15 महीने), हफ़्ते में 2 mocks, CSAT practice'],
  ['Prelims के बाद', 'तुरंत mains mode: answer writing test series, essay, ethics case studies, optional revision'],
  ['Mains के बाद', 'DAF analysis, current affairs, mock interviews, अपनी राय तैयार करना'],
];

export const FRAMEWORKS: { title: string; steps: string[] }[] = [
  { title: '✍️ Mains answer (150/250 words)', steps: ['Intro (1–2 lines): definition / data / context जो सवाल से सीधे जुड़े', 'Body: सवाल के हर हिस्से (directive word: discuss, analyse, critically examine) के लिए sub-headings या points', 'Evidence: data, committee, SC judgement, scheme, उदाहरण', 'Diagram/flowchart/map जहाँ संभव (engineering से आसान)', 'Conclusion: way forward + संतुलित, positive', 'Time: 10 marks ≈ 7 min, 15 marks ≈ 11 min'] },
  { title: '⚖️ Ethics case study', steps: ['Facts और stakeholders लिखें', 'Ethical issues/dilemmas पहचानें (honesty vs loyalty, rule vs compassion…)', 'Options (3–4) बनाएँ, हर option के pros/cons', 'Best option चुनें: कानून + values + public interest', 'Long-term systemic सुधार भी सुझाएँ'] },
  { title: '📝 Essay', steps: ['Topic का अर्थ और अलग-अलग व्याख्याएँ', 'Dimensions mind-map (PESTLE + ethical + global + historical)', 'Flow: intro → background → dimensions → counter-view → way forward → conclusion', 'हर para में एक idea, एक उदाहरण', 'आख़िरी 10 मिनट: पढ़ें, जोड़ने वाले शब्द ठीक करें'] },
  { title: '🎯 Prelims MCQ technique', steps: ['पहला round: पक्के उत्तर', 'दूसरा round: 2 options तक elimination हो तो attempt', 'Extreme words (only, all, never) वाले statements सावधानी से', 'Statement-based सवालों में हर statement अलग जाँचें', 'अंधाधुंध guess नहीं: ⅓ negative'] },
  { title: '📰 Current affairs', steps: ['रोज़ 1 अख़बार (45–60 min): editorial + national + economy + science', 'नोट्स topic-wise (GS paper के हिसाब से), date-wise नहीं', 'PIB, PRS, Economic Survey, Budget, India Year Book', 'हर महीने compilation से revision'] },
];

export const INTERVIEW: { cat: string; qs: [string, string][] }[] = [
  { cat: 'आपके बारे में (DAF)', qs: [
    ['अपने बारे में बताइए।', '1 मिनट: पृष्ठभूमि → शिक्षा → काम → सेवा क्यों। रटा हुआ नहीं, स्वाभाविक।'],
    ['Engineer होकर civil services क्यों?', 'Engineering से मिला systems thinking + ज़मीनी अनुभव → बड़े स्तर पर public impact। “पैसा/power” नहीं।'],
    ['आपके नाम/शहर/ज़िले की ख़ासियत?', 'इतिहास, अर्थव्यवस्था, समस्याएँ और एक सुधार का सुझाव तैयार रखें।'],
    ['आपकी hobby के बारे में गहराई से सवाल', 'जो hobby लिखी है उसकी basic जानकारी, हाल की खबर और उससे सीखा गुण।'],
    ['आपकी कमज़ोरी क्या है?', 'असली पर हल्की कमज़ोरी + उसे सुधारने के लिए किया गया काम।'],
  ] },
  { cat: 'Civil engineering background', qs: [
    ['पुल/इमारतें क्यों गिरती हैं? ज़िम्मेदारी किसकी?', 'Design, material quality, supervision, maintenance, overloading; जवाबदेही तय करने के systemic उपाय (third-party audit, SHM)।'],
    ['Infrastructure projects में देरी और cost overrun के कारण?', 'Land acquisition, clearances, design changes, contractor capacity, funding; समाधान: DPR quality, EPC/HAM, PM Gati Shakti, dispute resolution।'],
    ['Smart city / urban flooding पर आपकी राय?', 'Drainage capacity, encroachment, permeable surfaces, SuDS, master plan enforcement।'],
    ['Sustainable construction कैसे?', 'Low-carbon cement (LC3), recycled aggregate, green building codes, life-cycle cost।'],
    ['Engineering ethics का एक उदाहरण दीजिए।', 'Quality से समझौता न करना, whistle-blowing, public safety first।'],
    ['भारत में road safety कैसे सुधरे?', '4E: engineering (black spots, audits), enforcement, education, emergency care।'],
  ] },
  { cat: 'Administration & ethics', qs: [
    ['DM के रूप में बाढ़ आए तो पहले 24 घंटे?', 'Response: evacuation, relief camps, communication, coordination (NDRF/SDRF), vulnerable groups प्राथमिकता।'],
    ['नेता/वरिष्ठ गलत काम का दबाव डालें तो?', 'नियम के अनुसार लिखित निर्देश माँगें, विनम्र पर दृढ़, उच्च अधिकारी/उचित मंच पर रिपोर्ट।'],
    ['भ्रष्टाचार कैसे कम हो?', 'Technology (e-procurement, DBT), transparency, accountability, values, तेज़ दंड।'],
    ['ईमानदारी और कुशलता में टकराव हो तो?', 'ईमानदारी आधार; कुशलता प्रक्रिया-सुधार से बढ़ाएँ।'],
  ] },
  { cat: 'Current affairs (राय)', qs: [
    ['Climate change और विकास में संतुलन कैसे?', 'Common but differentiated responsibility, renewable energy, adaptation infrastructure, green finance।'],
    ['AI से रोज़गार पर असर?', 'Reskilling, नए रोज़गार, regulation; engineering उदाहरण।'],
    ['India की विदेश नीति की प्राथमिकताएँ?', 'Neighbourhood first, strategic autonomy, economic diplomacy; संतुलित उत्तर।'],
  ] },
];

export const CAPSULES: { s: string; title: string; facts: string[] }[] = [
  { s: 'polity', title: 'Polity: ज़रूर याद', facts: ['Constitution adopted 26 Nov 1949 (Constitution Day), in force 26 Jan 1950', 'Part III Fundamental Rights (Art 12–35); Part IV DPSP (36–51); Part IVA Duties (51A)', 'Art 14 equality, 19 freedoms, 21 life & personal liberty, 21A education (86th Amdt), 32 remedies', 'Basic structure doctrine: Kesavananda Bharati (1973)', 'President: Art 52; elected by elected MPs + elected MLAs (states & Delhi, Puducherry)', 'Art 72 pardon (President), 123 ordinance; 356 President’s rule; 368 amendment procedure', 'Rajya Sabha: max 250 (12 nominated); Money Bill Art 110, RS 14 days', '73rd/74th Amendments (1992): Panchayats/Municipalities; 11th & 12th Schedules', 'Election Commission Art 324; CAG 148; Finance Commission 280; UPSC 315', 'Anti-defection: 10th Schedule (52nd Amdt 1985)'] },
  { s: 'history', title: 'Modern History timeline', facts: ['1757 Plassey · 1764 Buxar · 1857 Revolt', '1885 INC founded (Bombay)', '1905 Partition of Bengal → Swadeshi · 1906 Muslim League', '1915 Gandhi returns · 1917 Champaran · 1918 Kheda, Ahmedabad', '1919 Rowlatt Act, Jallianwala Bagh · 1920–22 Non-Cooperation', '1927 Simon Commission · 1929 Lahore session (Purna Swaraj)', '1930 Dandi March · 1931 Gandhi-Irwin Pact · 1932 Poona Pact', '1935 Government of India Act', '1942 Cripps Mission, Quit India · 1946 Cabinet Mission', '1947 Independence (Mountbatten Plan)'] },
  { s: 'geog', title: 'Geography: India essentials', facts: ['ToC passes through 8 states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, WB, Tripura, Mizoram', 'West-flowing: Narmada, Tapi, Mahi, Sabarmati; east-flowing: Mahanadi, Godavari, Krishna, Kaveri', 'Monsoon: SW (Jun–Sep), retreating (Oct–Dec); Tamil Nadu rains in NE monsoon', 'Soils: alluvial (largest area), black (cotton), red, laterite, arid, mountain', 'Western Ghats: continuous, higher; Eastern Ghats: discontinuous', 'IST meridian 82.5° E', 'Coral: Lakshadweep (atolls); volcanic: Barren Island (Andaman)'] },
  { s: 'economy', title: 'Economy: concepts', facts: ['Repo: RBI → banks loan rate; CRR: cash with RBI; SLR: liquid assets with bank', 'MPC: 6 members; CPI target 4% ± 2%', 'Fiscal deficit = total expenditure − (revenue + non-debt capital receipts)', 'Primary deficit = FD − interest; revenue deficit = revenue exp − revenue receipts', 'GDP (MP) − depreciation = NDP; + net factor income abroad = GNP', 'GST from 1 July 2017; GST Council Art 279A', 'PPP models: BOT, HAM (40:60), EPC (fully government-funded), TOT, InvIT'] },
  { s: 'envgs', title: 'Environment: conventions & laws', facts: ['Ramsar 1971 (wetlands) · CITES 1973 · Montreal 1987 (ozone) · CBD 1992 · Kyoto 1997 · Paris 2015', 'Wildlife (Protection) Act 1972 · Forest (Conservation) Act 1980 · Environment (Protection) Act 1986 · Biological Diversity Act 2002 · NGT Act 2010', 'Project Tiger 1973 · Project Elephant 1992', '4 biodiversity hotspots in India', 'IUCN Red List categories: CR, EN, VU…'] },
  { s: 'scitech', title: 'Space & tech', facts: ['ISRO 1969 (Vikram Sarabhai) · Aryabhata 1975 first satellite', 'Chandrayaan-1 (2008) water evidence · Chandrayaan-3 landing 23 Aug 2023', 'Mangalyaan: Mars orbit 2014 (first attempt)', 'Aditya-L1 (2023): Sun, L1 point', 'Gaganyaan: human spaceflight programme', 'Launchers: PSLV (polar), GSLV/LVM3 (heavy, GTO)'] },
];
