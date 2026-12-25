/**
 * शर्तें और निजता का पाठ (Legal Safety Pack 1.1)। पाठ का मतलब बदले तो TERMS_VERSION बदलें: सबसे दोबारा सहमति ली जाएगी।
 * यहाँ वही लिखें जो app सच में करता है। © Kshiteesh Singh
 */
export const TERMS_VERSION = '1.1|2026-12-25';

/** सहेजी गई सहमति इसी version की है? */
export const accepted = (saved: string | null): boolean => {
  if (!saved) return false;
  try { return (JSON.parse(saved) as { v?: unknown })?.v === TERMS_VERSION; } catch { return false; }
};
export const record = (now: Date): string => JSON.stringify({ v: TERMS_VERSION, at: now.toISOString() });

export const TERMS_HI: [string, string][] = [
  ['आपका data आपके फ़ोन में', 'काम, नोट, photo, पढ़ाई की प्रगति और हिसाब इसी फ़ोन में रहते हैं। App में न विज्ञापन है, न कोई निगरानी वाला tool।'],
  ['Internet पर क्या जाता है', 'तीन चीज़ें, और सिर्फ़ आपके इस्तेमाल पर: (1) AI से पूछने पर आपका सवाल और उससे जुड़े काम की जानकारी Anthropic की AI सेवा को, या आपके चुने server से होकर। (2) Account बनाकर sync चालू करने पर नाम, email, काम, rate, BBS और पढ़ाई का data आपके चुने server पर; photo नहीं जाती। (3) News खोलने पर PIB और The Hindu की website से खबरें आती हैं।'],
  ['आपकी AI key', 'सिर्फ़ इसी फ़ोन में रहती है; backup file और sync में नहीं जाती। उसका खर्च आपके अपने खाते पर है।'],
  ['Engineering के नतीजे', 'Calculator, BBS, rate analysis और AI के जवाब शुरुआती मदद के लिए हैं। Design, bid, bill या site पर लगाने से पहले लागू IS code, tender की शर्तों और योग्य engineer से जाँच करवाएँ।'],
  ['परीक्षा और भर्ती', 'यह किसी परीक्षा संस्था या सरकारी विभाग का app नहीं है। तारीख, योग्यता और syllabus हमेशा आधिकारिक website पर मिलाएँ। सवाल अभ्यास के लिए हैं।'],
  ['सही इस्तेमाल', 'वही जानकारी डालें जिसका आपको अधिकार है। संस्था का गोपनीय data बिना अनुमति न डालें।'],
  ['Backup', 'ज़रूरी data का backup खुद लें (Settings में)। Backup file में आपका पूरा data होता है, इसलिए उसे सँभालकर रखें।'],
  ['ज़िम्मेदारी की सीमा', 'App "जैसा है" वैसा दिया जाता है। क़ानून जहाँ तक अनुमति दे, data खोने या परोक्ष नुकसान की ज़िम्मेदारी developer की नहीं है। क़ानून से मिले आपके अधिकार इससे कम नहीं होते।'],
  ['Plan और दाम', 'अभी app मुफ़्त है। आगे plan, दाम और features बदल सकते हैं; ये हमेशा के लिए तय नहीं हैं। बदलाव की सूचना पहले दी जाएगी।'],
  ['मालिकाना हक़ और बदलाव', 'App का नाम, design और code © Kshiteesh Singh। शर्तें बदलें तो दोबारा सहमति माँगी जाएगी। भारतीय क़ानून लागू है।'],
];

export const TERMS_EN: [string, string][] = [
  ['Your data is on your phone', 'Works, notes, photos and study progress stay on this phone. No ads and no analytics.'],
  ['What goes online, only when you use it', '(1) AI: your question and the linked work details go to Anthropic, or through the server you choose. (2) Account sync: name, email, works, rates, BBS and study data go to the server you choose; photos do not. (3) News: headlines are fetched from PIB and The Hindu.'],
  ['Engineering results', 'Calculators and AI answers are preliminary aids. Check them against the applicable IS codes and tender conditions, with a qualified engineer, before use.'],
  ['Exams', 'This is not an official app of any exam body or government department. Confirm dates, eligibility and syllabus on official websites.'],
  ['Use, liability and changes', 'Enter only data you may use, and keep your own backup. The app is provided "as is" to the extent the law allows; your legal rights are not reduced. Plans and prices may change with prior notice. Indian law applies. © Kshiteesh Singh'],
];
