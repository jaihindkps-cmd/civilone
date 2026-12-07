# CivilOne v2 — Civil Engineer का one-stop app

Tender से Completion Certificate तक · 50+ engineering calculators · हर civil exam की adaptive तैयारी · AI documents & tutor.

## चलाना
1. `npm install`
2. `npx expo start` → फ़ोन पर Expo Go से QR scan
3. Tests: `npm test` (77 engineering checks textbook मानों से)
4. AI (optional): `ANTHROPIC_API_KEY=... npm run proxy` → app के AI tab में proxy URL डालें। `APP_TOKEN` से proxy सुरक्षित कर सकते हैं।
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
