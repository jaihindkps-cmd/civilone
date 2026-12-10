/**
 * Mission 2027: week-by-week plan for UPSC CSE 2027 for a working professional
 * (weekdays ~1.5 h, weekends full day), Prelims first, then Mains, then Interview.
 * Dates from the UPSC calendar 2027 (released May 2026). Verify with the official notification.
 */

export const DATES = {
  notification: '2027-01-13',
  applyBy: '2027-02-02',
  prelims: '2027-05-23',
  mains: '2027-08-20',
};

export interface Week { n: number; start: string; phase: string; focus: string; ch: string[]; extra: string[] }

const W = (n: number, start: string, phase: string, focus: string, ch: string[], extra: string[] = []): Week => ({ n, start, phase, focus, ch, extra });
const r = (course: string, a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => `${course}-${a + i}`);

export const PHASES = [
  { id: 'A', name: 'Phase A · नींव', range: '7 Dec – 28 Feb', goal: 'Polity, Economy, Modern History, Environment पूरे; CSAT की आदत' },
  { id: 'B', name: 'Phase B · पूरा syllabus + tests', range: '1 Mar – 25 Apr', goal: 'Geography, Science, Ancient/Art, IR; हर रविवार full GS mock' },
  { id: 'C', name: 'Phase C · revision', range: '26 Apr – 23 May', goal: 'कोई नया topic नहीं: revision sheets, mocks, ग़लतियाँ' },
];

export const WEEKS: Week[] = [
  W(1, '2026-12-07', 'A', 'Polity शुरू + तैयारी का ढाँचा', r('gs-pol', 1, 3), ['App में “याद रखने का तरीका” पढ़ें', 'Laxmikanth और UPSC syllabus की printout', 'Polity PYQ (पिछले 10 साल) एक नज़र में देखें']),
  W(2, '2026-12-14', 'A', 'Polity: अधिकार और ढाँचा', r('gs-pol', 4, 6), ['रविवार: Polity PYQ (FR, DPSP)']),
  W(3, '2026-12-21', 'A', 'Polity: executive और संसद', r('gs-pol', 7, 10), ['रविवार: इस हफ़्ते के chapters का test']),
  W(4, '2026-12-28', 'A', 'Polity पूरा', r('gs-pol', 11, 14), ['Polity की revision sheet (self-test mode)', 'Polity PYQ पूरे']),
  W(5, '2027-01-04', 'A', 'Economy: basics', [...r('gs-eco', 1, 4), 'gs-csat-1'], ['रविवार: CSAT का 1 पुराना paper देखें']),
  W(6, '2027-01-11', 'A', 'Economy: banking, markets, budget', [...r('gs-eco', 5, 8), 'gs-csat-2'], ['13 Jan: notification आएगा: पूरी पढ़ें']),
  W(7, '2027-01-18', 'A', 'Economy पूरा + FORM', [...r('gs-eco', 9, 12), 'gs-csat-3'], ['इसी हफ़्ते form भरें (आख़िरी दिन 2 Feb), आख़िरी दिन का इंतज़ार न करें']),
  W(8, '2027-01-25', 'A', 'Modern History I', [...r('gs-mod', 1, 5), 'gs-csat-4'], ['Form submit की पुष्टि करें']),
  W(9, '2027-02-01', 'A', 'Modern History II + Budget', [...r('gs-mod', 6, 10), 'gs-csat-5'], ['Union Budget (आमतौर पर 1 Feb): मुख्य बातें']),
  W(10, '2027-02-08', 'A', 'Environment I', [...r('gs-env', 1, 5), 'gs-csat-6'], ['Economic Survey की मुख्य बातें']),
  W(11, '2027-02-15', 'A', 'Environment II', r('gs-env', 6, 10), ['Environment PYQ']),
  W(12, '2027-02-22', 'A', 'Geography I + Polity revision', r('gs-geo', 1, 4), ['Polity revision sheet दोबारा', 'Atlas रोज़ 10 मिनट']),
  W(13, '2027-03-01', 'B', 'Geography: India', r('gs-geo', 5, 8), ['रविवार से full GS mock (2 घंटे) हर हफ़्ते']),
  W(14, '2027-03-08', 'B', 'Geography पूरा', r('gs-geo', 9, 12), ['Economy revision sheet']),
  W(15, '2027-03-15', 'B', 'Science & Tech I', r('gs-sci', 1, 4), ['Current affairs compilation: पहला round शुरू']),
  W(16, '2027-03-22', 'B', 'Science & Tech II', r('gs-sci', 5, 8), ['CSAT full mock (शनिवार)']),
  W(17, '2027-03-29', 'B', 'Ancient, Medieval, Art I', r('gs-anc', 1, 4), ['Modern History revision sheet']),
  W(18, '2027-04-05', 'B', 'Ancient, Medieval, Art II', r('gs-anc', 5, 8), ['Environment revision sheet']),
  W(19, '2027-04-12', 'B', 'IR, schemes, answering technique', r('gs-ir', 1, 4), ['Current affairs compilation: दूसरा round']),
  W(20, '2027-04-19', 'B', 'CSAT पक्का + कमज़ोर subject', [], ['2 CSAT full mocks', '“मेरी ग़लतियाँ” पूरी साफ़ करें', 'सबसे कमज़ोर subject की revision sheet']),
  W(21, '2027-04-26', 'C', 'Revision 1: Polity + Economy', [], ['2 full GS mocks + विश्लेषण', 'Polity और Economy sheets self-test mode में']),
  W(22, '2027-05-03', 'C', 'Revision 2: History + Environment + Geography', [], ['2 full GS mocks', 'Current affairs तीसरा round']),
  W(23, '2027-05-10', 'C', 'Revision 3: Science, IR, current affairs, ग़लतियाँ', [], ['1 GS + 1 CSAT mock (असली समय पर: 9:30 और 2:30)', 'सिर्फ़ revision, कुछ नया नहीं']),
  W(24, '2027-05-17', 'C', 'हल्का revision + Prelims (रविवार 23 May)', [], ['रोज़ 7–8 घंटे नींद', 'Admit card, ID, centre का रास्ता पहले से', 'पेपर में elimination का नियम याद रखें']),
];

/** Average number of Prelims GS questions per area, 2020–2025 (as classified in SuperKalam’s PYQ analysis; approximate). */
export const TREND: { area: string; avg: number; course?: string }[] = [
  { area: 'Environment & Ecology', avg: 16.5, course: 'gs-env' },
  { area: 'Economy', avg: 16.3, course: 'gs-eco' },
  { area: 'Polity', avg: 15.5, course: 'gs-pol' },
  { area: 'Geography (India + physical + world)', avg: 15, course: 'gs-geo' },
  { area: 'Science & Technology', avg: 12.5, course: 'gs-sci' },
  { area: 'Ancient + Medieval + Art & Culture', avg: 11.8, course: 'gs-anc' },
  { area: 'International Relations', avg: 6.7, course: 'gs-ir' },
  { area: 'Modern History', avg: 5.5, course: 'gs-mod' },
  { area: 'Social issues & schemes', avg: 3.2, course: 'gs-ir' },
];

export const WEEKDAY: [string, string][] = [
  ['सुबह 45 मिनट', 'इस हफ़्ते का अगला chapter (app lesson) → “खुद को परखो” → 5 MCQ'],
  ['शाम 20 मिनट', 'Current affairs (एक ही स्रोत, सिर्फ़ Prelims वाली ख़बरें)'],
  ['सोने से पहले 15–25 मिनट', '“आज का revision” + due flashcards (यही याद पक्का करता है)'],
];

export const WEEKEND: { day: string; slots: [string, string][] }[] = [
  { day: 'शनिवार (~9 घंटे)', slots: [
    ['7:00–9:30', 'इस हफ़्ते के chapters standard book से (Laxmikanth/Spectrum/NCERT)'],
    ['10:00–12:30', 'बचे हुए chapters + अपने छोटे नोट्स'],
    ['14:00–16:00', 'उसी subject के PYQ (subject-wise), ग़लत वाले bookmark करें'],
    ['16:30–17:30', 'हफ़्ते भर का current affairs'],
    ['18:00–19:00', 'Revision sheet (self-test) + flashcards'],
  ] },
  { day: 'रविवार (~8 घंटे)', slots: [
    ['7:00–9:00', 'Weekly test (app mock); मार्च से full GS mock, असली समय पर'],
    ['9:30–12:00', 'Mock का विश्लेषण + कमज़ोर topics दोबारा'],
    ['14:00–15:00', 'CSAT (passages + maths/reasoning)'],
    ['15:00–17:00', 'Monthly magazine / योजनाएँ / places in news (atlas)'],
    ['17:00–18:00', '“मेरी ग़लतियाँ” + अगले हफ़्ते की योजना'],
  ] },
];

export const STRATEGY: { icon: string; title: string; points: string[] }[] = [
  { icon: '🎯', title: 'लक्ष्य: Prelims पहले', points: [
    'GS Paper I में मेरिट बनती है। पिछले वर्षों में General cut-off लगभग 75–93 अंक रही है (2025: 92.66)। Mocks में 105+ का लक्ष्य रखें।',
    'CSAT में सिर्फ़ 66.67 चाहिए, पर हल्के में न लें।',
    'सबसे ज़्यादा सवाल Environment, Economy, Polity और Geography से आते हैं; इसलिए यही पहले।',
    'एक subject के लिए एक किताब + app lesson + PYQ। कई किताबें नहीं, एक को कई बार।',
  ] },
  { icon: '⏱', title: 'आपका समय', points: [
    'सोमवार–शुक्रवार 1.5 घंटे × 5 = 7.5 घंटे; शनिवार–रविवार ~17 घंटे; यानी हफ़्ते में ~25 घंटे',
    '7 Dec से 23 May तक लगभग 24 हफ़्ते, यानी ~600 घंटे। Focused पढ़ाई के लिए Prelims का syllabus इसमें हो सकता है, अगर हर घंटा plan के हिसाब से जाए',
    'अगर हो सके तो Prelims से पहले 2–3 हफ़्ते की छुट्टी (मई) लें; उन दिनों रोज़ 8–10 घंटे revision',
    'मोबाइल पर social media: पढ़ाई के समय फ़ोन दूसरे कमरे में; app ही आपकी किताब है',
  ] },
  { icon: '🏗', title: 'Optional: Civil Engineering (सुझाव)', points: [
    'आप B.Tech civil हैं और field में काम करते हैं। Paper I और II का syllabus आपकी पढ़ाई और काम से जुड़ा है, और इस app में उसका पूरा content है',
    'दूसरा optional (जैसे Anthropology, Sociology) शून्य से शुरू करना पड़ेगा, जबकि Prelims के बाद Mains तक सिर्फ़ लगभग 88 दिन हैं',
    'सच्चाई: इसका success rate कम दिखता है (पुराने आँकड़ों में लगभग 2–13%) और syllabus बड़ा है। पर कोई भी optional जादू नहीं है; आपके लिए जो पहले से जाना हुआ है, उसमें समय सबसे कम लगेगा',
    'Check: इस हफ़्ते optional के पिछले 2 papers देखें। अगर आधे सवालों का तरीका समझ आ जाए, तो Civil Engineering पक्का करें',
    'Prelims तक: रविवार को सिर्फ़ 1 घंटा optional revision (मार्च से)। Prelims के बाद पूरा ज़ोर',
  ] },
  { icon: '👮', title: 'IPS के लिए ज़रूरी', points: [
    'IPS के physical मानक (पुरुष, General): ऊँचाई कम से कम 165 cm, सीना 84 cm और 5 cm फुलाव। आँखों के मानक notification में देखें',
    'Service preference DAF में भरी जाती है। IPS को अपनी पसंद के क्रम में ऊपर रखें। IPS मिलना आपकी final rank पर निर्भर करेगा',
    'आज से ही रोज़ 20–30 मिनट दौड़/व्यायाम: medical के लिए भी ज़रूरी, और इससे ध्यान व याददाश्त भी बेहतर होते हैं',
    'Interview में IPS चुनने का कारण, अपना civil engineering अनुभव और अपने ज़िले/राज्य की कानून-व्यवस्था की समझ तैयार रखें',
  ] },
  { icon: '📝', title: 'Form (13 Jan – 2 Feb 2027)', points: [
    'Notification पूरी पढ़ें: age, attempts, documents, fee, centre',
    'Centre जल्दी भरें, क्योंकि लोकप्रिय centres भर जाते हैं',
    'Optional subject और medium से जुड़े निर्देश notification में देखें और ध्यान से भरें',
    'Photo/signature notification के नियम के अनुसार; submit के बाद PDF और fee receipt सँभालें',
  ] },
  { icon: '✍️', title: 'Mains: 24 May – 19 Aug (लगभग 88 दिन)', points: [
    'Prelims के अगले दिन answer key से अनुमान लगाएँ। अगर cut-off के आसपास हैं, तो result (लगभग जून) का इंतज़ार किए बिना उसी हफ़्ते Mains शुरू करें',
    'जून: Optional Paper I और II के मुख्य topics + रोज़ 3 GS answers (GS3 में आपका infrastructure ज्ञान सबसे बड़ा फ़ायदा)',
    'जुलाई: हर हफ़्ते 1 full GS test + 1 optional test; हर रविवार 1 essay; Ethics के case studies',
    'अगस्त 1–19: सिर्फ़ revision और test; नई चीज़ें नहीं',
    'सबसे ज़रूरी फ़ैसला: Mains के लिए जितनी हो सके उतनी लंबी छुट्टी (आदर्श रूप से जून से)। इसकी योजना अभी से office में बनाएँ',
  ] },
  { icon: '🎤', title: 'Interview (Personality Test)', points: [
    'DAF में जो भी लिखें (गृह ज़िला, hobbies, नौकरी, civil engineering), उस पर गहराई से सवाल आते हैं',
    'अपने काम के उदाहरण तैयार रखें: project, safety, ठेकेदारी, quality, भ्रष्टाचार से निपटना',
    'App में Interview practice + दोस्तों के साथ mock interviews',
    'ईमानदारी, संतुलित राय और शांत रहना: यही personality test है',
  ] },
  { icon: '🧠', title: 'जब पढ़ने में मन न लगे', points: [
    'सिर्फ़ 5 मिनट से शुरू करें: app खोलें और एक lesson पढ़ें। शुरू करना सबसे कठिन होता है, बाद में पढ़ाई चल पड़ती है',
    '25 मिनट पढ़ाई + 5 मिनट आराम (Pomodoro); हर chapter के बाद “खुद को परखो”',
    'History को कहानी की तरह पढ़ें: कौन, क्यों, फिर क्या हुआ',
    'Streak न टूटे: छुट्टी वाले दिन भी 10 मिनट revision',
    'हर रविवार mock के बाद अपनी प्रगति देखें; छोटी जीत का जश्न मनाएँ',
    'खुद को याद दिलाते रहें: यह आख़िरी मौका है, और आपके पास अभी 24 हफ़्ते हैं',
  ] },
];

/** Week index for a date (0-based), clamped. */
export function weekIndex(now = new Date()): number {
  const t = now.getTime();
  for (let i = WEEKS.length - 1; i >= 0; i--) if (t >= new Date(`${WEEKS[i].start}T00:00:00`).getTime()) return i;
  return 0;
}
export const daysTo = (ymdStr: string, now = new Date()) => Math.ceil((new Date(`${ymdStr}T00:00:00`).getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86400000);
export const PLAN_CHAPTERS = WEEKS.flatMap((w) => w.ch);

/** One-off reminders for the UPSC 2027 timeline (local time). `form: true` ones stop once the form is marked submitted. */
export const MILESTONES: { at: string; title: string; body: string; form?: boolean }[] = [
  { at: '2027-01-13T09:05:00', title: '📝 UPSC CSE 2027 notification', body: 'आज notification आने वाला है (UPSC calendar)। upsc.gov.in पर पढ़ें; form 2 Feb तक।', form: true },
  { at: '2027-01-26T09:05:00', title: '📝 UPSC form: 1 हफ़्ता बाकी', body: 'Form आख़िरी दिन 2 Feb। Centre जल्दी चुनें, photo/signature नियम देखें।', form: true },
  { at: '2027-01-31T09:05:00', title: '⚠ UPSC form: 2 दिन बाकी', body: 'अगर form नहीं भरा तो आज ही भरें। भर दिया तो Mission 2027 में “Form भर दिया ✓” दबाएँ।', form: true },
  { at: '2027-05-02T09:05:00', title: '🎫 Prelims admit card', body: 'Admit card आमतौर पर exam से लगभग 3 हफ़्ते पहले आता है: upsc.gov.in देखें और download करके रखें।' },
  { at: '2027-05-22T18:05:00', title: '🎯 कल Prelims (23 May)', body: 'आज कुछ नया नहीं। Admit card, फ़ोटो ID, काला पेन तैयार रखें, जल्दी सोएँ।' },
];
export function dueMilestones(formDone: boolean, now = Date.now()) {
  return MILESTONES.filter((m) => (!m.form || !formDone) && new Date(m.at).getTime() > now);
}
