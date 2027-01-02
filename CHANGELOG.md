# Changelog

## Unreleased: mock test (auto/A5-weekly-test)
- अधूरा mock अब हर जवाब पर सहेजा जाता है। फ़ोन app बंद कर दे तो "अधूरा mock" से वही सवाल, जवाब और घड़ी वापस आते हैं (24 घंटे तक)। पहले सब मिट जाता था।
- "🤔 पक्का नहीं" निशान: result में पक्के जवाब और अंदाज़े अलग दिखते हैं। 20 अंदाज़ों के बाद सलाह मिलती है कि negative marking में अंदाज़ा लगाएँ या छोड़ें।
- Result पर score पूरा दिखता है (छोटे फ़ोन पर कट जाता था)। Web version में "Submit" और हटाने वाले सवाल अब काम करते हैं।
- जाँचा: 172 engine test, 360px browser में पूरा चक्र। जाँचा नहीं: असली फ़ोन।



## Unreleased: UP TGT सामाजिक विज्ञान (कोड-09)
- New target exam "UP TGT SST" (UPESSC): picking it sets exam date 23 Dec 2026 and shows one TGT card on Home and Study (countdown, chapters per day, next chapter, revision, notes for all four sections, practice, 25-question and 120-question mocks with −1 marking).
- 27 chapters of deep Hinglish notes in four sections: (अ) भूगोल 9, (ब) इतिहास 7, (स) अर्थशास्त्र 4, (द) नागरिक शास्त्र 7, with memory aids (mnemonics, timelines, comparisons) and worked examples.
- 357 original TGT-style practice questions (match-the-list, chronology, statements, "which is NOT", time-difference sums), each fact-checked by an independent checker.
- Owner-only tool: tools/notes/build_pdf.ts makes master-notes PDFs (not part of the app).
- Exam pattern figures come from news/coaching summaries (official site could not be opened); verify on upessc.up.gov.in.

## Unreleased (audit fixes)
- UPSC aspirants see one plan: the Mission 2027 card on Home and Study (next chapter, due revisions, form countdown, current affairs).
- Choosing IAS Prelims/CSAT fills exam date 23 May 2027 and 2 h/day.
- Mock buttons in Mission/IAS Hub no longer change your target exam; "full 100" opens the full paper.
- UPSC form reminders (13, 26, 31 Jan), admit-card and eve-of-exam reminders; "Form भर दिया ✓" stops form reminders.
- Exam analysis links UPSC users to the Mission PYQ trend.
- Statement-type questions keep the real-paper option order; better universal-donor explanation; AI note in Library fixed.

## Unreleased (develop)
- UPSC नए format के 72 और सवाल (सभी 6 GS विषय: Statement-I/II, "How many of the above", pairs; आधे से ज़्यादा कठिन), fact-checked।
- CSAT: +70 सवाल (30 reading comprehension + 40 maths/reasoning), Mission में CSAT के 3 fixed papers।
- GS Prelims के 3 fixed full papers (100 सवाल; दोबारा देकर प्रगति नापें)।
- Mains: +52 नए prompts (कुल 79), “AI से जाँच” अब सवाल और structure points पहले से भरकर खोलता है।
- Mission 2027: हफ़्ते-दर-हफ़्ता प्रगति chart (chapters + mock %)।
- सुधार: SWM Rules 2026, BNSS 2023 के हिसाब से content अपडेट।
- Team setup: autonomous team, quality gate `tools/team/check.sh`, backlog.
- +290 नए UPSC Prelims सवाल (Polity, Economy, Environment, Geography, Science-Tech, History): हर सवाल अलग fact-checker ने जाँचा; 2026 के नए base year (GDP, IIP, WPI, ICI) के हिसाब से सुधार।

## v3.0.17
- Mission 2027, Prelims GS chapters, Mains practice, 1,506 MCQs (see README).

## Unreleased: UP TGT Maths
- New exam "UP TGT Maths" (14 chapters, 210 fact-checked MCQs), notes with formulas, practice and mocks.
- Owner-only `tools/notes/exam_pack.ts`: per-exam "crack the exam" PDF (not in the app).

## Unreleased: quality round (2 Jan 2027)
- "॥ श्री राधा ॥" one slim line at the top of every screen (Terms and onboarding included).
- All buttons have a screen-reader role/label; touch targets now 44 px or more.
- Audit team added (`ops/audit`, 8 checkers + planted-bug tests, weekly/PR workflow, part of `check.sh`); 10 server attack tests.
