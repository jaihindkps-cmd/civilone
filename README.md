# CivilOne v3 — Civil Engineer का one-stop app

Tender से Completion Certificate तक · 50+ engineering calculators · हर civil exam की adaptive तैयारी · AI documents & tutor.

## चलाना
1. `npm install`
2. `npx expo start` → फ़ोन पर Expo Go से QR scan
3. Tests: `npm test` (77 engineering checks textbook मानों से)
4. Server (optional, cloud sync + AI): `JWT_SECRET=<random> ANTHROPIC_API_KEY=... npm run server` → app में ⚙️ Settings → Server URL → account बनाएँ।
5. Play Store build: `npx eas build -p android` (EAS account ज़रूरी)

## Modules
**Works (13 stages):** Pre-tender → NIT → Pre-bid → Eligibility → Estimation → Submission → Opening/L1 → LoA/PG/Agreement → Mobilisation → Execution → Billing/EOT → Completion/CC → DLP/SD release.
Tools: Go/No-Go, similar-work & turnover check, bid capacity (A·N·M−B), BOQ pricing (% above/below), bid price, L1 ranking, cash-flow S-curve, CPM, EVM (SPI/CPI/EAC/TCPI, forecast finish), DPR, risk register, RA bills with deductions, price escalation, hindrance register + EOT, LD, cube sampling & test checklist.

**Calculators:** BBS (7 shapes, CSV export), rate analysis, concrete/brick/plaster/steel/tiles, IS 10262 mix design, earthwork; RCC beam (singly/doubly), shear, slab (one/two-way), column, footing, Ld/lap, deflection, prestress loss; IS 800 compression/tension/bolt/weld/ISMB beam; continuous-beam stiffness solver (SFD/BMD/deflection), plane truss solver, section properties, Euler; pipe flow, Manning/normal/critical depth, hydraulic jump, weirs, pumps, storm drain; IS 6403 bearing, Rankine, consolidation, phase, piles, slope, classification, Boussinesq; levelling, curves, traverse (Bowditch), tacheometry, area; SSD/OSD, curve design, IRC 37 msa, Webster, Westergaard; population, BOD, sedimentation, RWH; PERT, depreciation, equipment; unit converter.

**Study:** GATE, ESE, SSC JE (P1/P2), RRB JE, State AE/JE, UPSC CSE & IFoS civil optional, PSU, semester. 18 subjects with syllabus, books, IS codes, tricks; MCQ bank with explanations; SM-2 spaced repetition; mastery & weak-topic analytics; readiness score; 14-day adaptive plan (exam weight × weakness × spaced revisits); timed mocks with exam-specific negative marking; formula flashcards.

**AI:** 20 document types with project data auto-filled (offline templates without server), AI tutor, answer-writing evaluation.

## ज़रूरी
Design results preliminary हैं: final design current IS/IRC codes और licensed engineer से verify करें। Exam patterns 2026–27 cycle के हैं; official notification देखें। Data फ़ोन में ही रहता है।

## आगे के लिए (roadmap)
Login + cloud sync/team sharing, PDF export, MCQ bank का विस्तार (PYQ-tagged), drawing से quantity extraction, site photo से progress/PPE detection, Hindi/English UI toggle.

## APK (Android)
हर `main` push पर GitHub Actions अपने-आप APK बनाकर **Releases** में डालता है (`.github/workflows/build-apk.yml`)।
फ़ोन पर: repo → Releases → latest → `CivilOne-vN.apk` → install (Unknown apps की अनुमति दें)।
Actions tab से "Build Android APK" → Run workflow से manually भी चला सकते हैं।
Note: APK debug key से signed है (sideload के लिए ठीक)। Play Store के लिए अपनी upload keystore बनाएँ।

## v3 में नया
- **Backend v3** (`server/`, zero npm dependencies, Node 22+): email/password accounts (scrypt), signed tokens, cloud sync with revision-based conflict detection, server-owned AI prompts, AI MCQ generator with JSON validation, per-user daily AI quota, per-IP rate limit, SQLite storage, Dockerfile + `render.yaml`. Tests: `npm run test:server`.
- **Cloud sync**: कई फ़ोन पर वही data; बदलाव 20 s में auto-sync; conflict होने पर चुनें (इस फ़ोन / server)।
- **Backup/restore**: पूरा data एक JSON file में (बिना internet)।
- **PDF reports**: Work report (photos सहित), RA bill abstract, BBS, rate analysis, calculator results, AI documents।
- **Site photos** DPR में (camera/gallery)।
- **Reminders**: bid due / completion date (3 और 1 दिन पहले), रोज़ पढ़ाई।
- **AI question generator**: कमज़ोर topic पर नए MCQs, practice/mock/SRS में अपने-आप शामिल।
- **Robustness**: हर screen पर error boundary, validated date fields, corrupted-storage recovery, request timeouts।

## Server deploy (Render उदाहरण)
1. Render → New → Blueprint → यह repo चुनें (`render.yaml`)।
2. `ANTHROPIC_API_KEY` डालें (JWT_SECRET अपने-आप बनता है)।
3. Deploy के बाद URL (जैसे `https://civilone-server.onrender.com`) app → Settings में डालें।
Docker: `docker build -t civilone-server server && docker run -p 8787:8787 -v civdata:/data -e JWT_SECRET=... -e ANTHROPIC_API_KEY=... civilone-server`

## v3.3 — Civil Library + audit fixes
- **Civil Library**: B.Tech (24 subjects), M.Tech (7 specializations + FEM), PhD (research methods, computation, frontiers), MBA (project, finance/PPP, contracts & law, strategy), UPSC/ESE (IAS full roadmap, civil optional I & II, ESE GS, IS/IRC codes, site handbook): 45 subjects, 348 chapters with original notes, formulas, tips, standard references (names only, no copied text), chapter progress, and one-tap AI lectures / solved numericals / exam patterns / revision sheets in Hinglish, Hindi or English.
- **Audit fixes**: local-date bug (IST before 05:30), atomic file-based storage (no AsyncStorage size limit) with save-error banner, confirmation before every destructive action, wall-clock mock timer, calculator input memory + recents, Home global search, CSV files for Excel, work copy & search, password change & account deletion (server + app), weighted smart practice, 265 MCQs, CI typecheck.

## v3.4 — IAS Hub, offline lessons, certificates
- **IAS / UPSC Hub** (offline): exam structure, every paper's syllabus + sources + method, 12-month plan, answer/essay/ethics/MCQ/current-affairs frameworks, GS high-yield capsules, interview practice (timer + approach) and AI mock interview.
- **GS subjects**: Polity, History, Geography, Economy, Environment, Science & Tech with 75 MCQs; new exam “IAS Prelims” with weighted mocks (+2/−⅔).
- **44 full offline lessons** (Hinglish, worked examples) for the highest-yield civil chapters; any AI lecture can be saved to its chapter for offline reading.
- **Certificates**: subject completion (80% chapters + 60% test) and mock score certificates as PDF (self-assessment, not accredited).

## v3.5 — Every chapter readable offline, exam analysis
- **All 348 Library chapters have offline lessons** (B.Tech/Diploma core, M.Tech specializations, PhD, MBA, IAS optional & GS roadmap, ESE GS, IS/IRC codes, site handbook): concept, key points, worked example, exam angle.
- **Exam analysis screen** (Study → 🎯): subject weightage for GATE/ESE/SSC JE/State exams, your priority list (weight × weakness), ~120 most-repeated concepts with ★ frequency, direct links to lessons and practice, one-attempt method.
- **1,795 MCQs** (original exam-style questions, de-duplicated, answer positions balanced), every question mapped to a syllabus topic for weakness analytics.
- **Full-length mocks**: GATE 65Q/180min, ESE, SSC JE, RRB JE, State AE/JE, UPSC Pre and PSU patterns, with subject-wise result analysis.

## v3.6 — याद रखने का पक्का system (Memory system)
- **Chapter spaced revision:** a chapter marked complete comes back after 1, ~6, ~15, ~40… days (SM-2). Forgotten chapters return sooner.
- **Active recall revision:** recall the key points without looking, reveal them, mark each one "याद था" or "भूल गया", then practise related MCQs.
- **"खुद को परखो"** on every chapter, plus a **1-page revision sheet** per course with a hide-and-recall mode and PDF export.
- **820 flashcards:** formulas and key points from every chapter, auto-built from the Library.
- **मेरी गलतियों की कॉपी:** wrongly answered questions keep coming back until they are answered right.
- **Smart reminders:** the morning reminder shows how much revision is due, and an evening reminder suggests 10 minutes of revision.
- **Method guide:** समझो → याद करो → दोहराओ → लगाओ → गलतियाँ → interleaving → Feynman, plus memory tricks.

## v3.7 — Mission 2027 (UPSC CSE, Prelims first)
- **Mission 2027 plan:** a week-by-week plan from 7 Dec 2026 to Prelims on 23 May 2027, for a working professional who has about 1.5 hours on office days and full weekends. It includes countdowns (form deadline 2 Feb, Prelims 23 May, Mains 20 Aug), progress against the plan, "आज पढ़ें", a weekly test and full Prelims mocks.
- **84 new Prelims GS chapters with offline Hinglish lessons:** Polity, Economy, Modern History, Ancient/Medieval/Art & Culture, Geography, Environment, Science & Tech, IR/schemes/answering technique, and CSAT. All of them plug into revision, flashcards and the revision sheets.
- **PYQ trend (2020–25)** drives the order of study. Prelims mock weights now follow the trend.
- **Strategy:** Prelims target, time budget, Civil Engineering optional (reasoning and a quick check), IPS physical standards and DAF preference, form checklist, 88-day Mains plan, interview, and what to do when you don't feel like studying.
- **133 new UPSC-style statement MCQs.** The bank now has 1,445 questions, including about 400 GS and 82 CSAT questions, plus a full 80-question CSAT mock (2.5 marks, −0.83).
- **Mains answer writing:** 27 original prompts (GS1–4, Essay, Civil Engineering optional), each with a time and word limit, the structure a good answer needs, a self-check list and keywords. Three prompts rotate every day.
- **13-week Mains plan** from 24 May to 19 August 2027.
- **The morning reminder** now names that day's Mission 2027 chapter.
- **Question bank:** 1,506 questions.

## v3.8 — AI without a server + current affairs
- **Your own AI key (Settings → AI key):** the AI tutor, answer review, document generator, MCQ generator and "AI से और गहराई से पढ़ें" (Hinglish/हिंदी/English) now work without deploying a server. The key is kept in a separate file on the phone only. It is not included in app state, backup or sync. Calls go to the Claude API, model `claude-sonnet-5-5`.
- **Current affairs:** PIB (Hindi and English) and The Hindu (National, Editorial, Environment) RSS feeds are fetched on the phone. Each headline is linked to its Prelims chapter by keyword, in English and Hindi. A "सिर्फ़ Prelims वाली" filter is available. Headlines can be saved to **मेरे CA notes** with your own point, for revision from February to May.
