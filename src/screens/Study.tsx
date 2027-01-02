import { CHAPTER_COUNT } from '../data/library';
import { ymd } from '../eng/core';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Section, Bar, Btn, Card, Chip, Chips, DateField, Empty, Field, H, Half, Header, Item, Note, NumField, Pill, Result, Row, Stat, Sub, T, confirm } from '../ui';
import { useNav } from '../nav';
import { useStore } from '../store';
import { EXAM, EXAMS } from '../data/exams';
import { SUBJECT, SUBJECTS, SubjectId } from '../data/subjects';
import { QMAP, QUESTIONS, Question } from '../data/questions';
import { hindiFor, shownQuestion } from '../data/hindi';
import { CARDS as BASE_CARDS } from '../data/flashcards';
import { dueChapters, formulaCards } from '../memory';
import { MissionToday } from './Mission';
import { TgtToday } from './Tgt';
const CARDS = [...BASE_CARDS, ...(formulaCards() as typeof BASE_CARDS)];
import { allQuestions, Attempt, buildMock, guessAdvice, guessStats, resumeMock, paperSet, isUpsc, isTgt, examDefaults, dueIds, practiceSet, qById, qualityFrom, readiness, scoreMock, srsUpdate, streak, studyPlan, subjectStats, today, StudyState } from '../study';
import { generateMcq } from '../ai';
import { certificatePdf } from '../pdf';
import { COURSE } from '../data/library';
import { uid } from '../store';
import { ActivityIndicator } from 'react-native';
import { Bars } from '../charts';
import { f } from '../eng/core';
import { C } from '../theme';

function useStudy() {
  const { state, update } = useStore();
  const st = state.study;
  const set = (fn: (s: StudyState) => Partial<StudyState>) => update((s) => ({ ...s, study: { ...s.study, ...fn(s.study) } }));
  const hindi = state.hindiQ === true;
  const setHindi = (v: boolean) => update((s) => ({ ...s, hindiQ: v }), { silent: true });
  return { st, set, hindi, setHindi };
}

/** Small 'हि/EN' switch for a question card; shown only when this question has a Hindi translation. */
function HiSwitch({ q, hindi, setHindi }: { q: Question; hindi: boolean; setHindi: (v: boolean) => void }) {
  if (!hindiFor(q)) return null;
  return <View style={{ marginLeft: 'auto' }}><Chip label="हि/EN" active={hindi} onPress={() => setHindi(!hindi)} /></View>;
}

export function StudyHome() {
  const nav = useNav();
  const { st, set } = useStudy();
  const exam = EXAM[st.examId] ?? EXAM.gate;
  const stats = useMemo(() => subjectStats(st), [st]);
  const ready = readiness(stats);
  const plan = useMemo(() => studyPlan(st, 1), [st]);
  const due = dueIds(st.srs).length;
  const todayPlan = plan.plan[0];
  return (
    <View>
      <Header title="पढ़ाई" sub="आपकी कमज़ोरी और exam के हिसाब से रोज़ का plan" />
      <Card>
        <Sub>Target exam</Sub>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{EXAMS.map((e) => <Chip key={e.id} label={e.short} active={st.examId === e.id} onPress={() => set((s0) => ({ examId: e.id, ...(!s0.examDate || s0.examId !== e.id ? examDefaults(e.id) : {}) }))} />)}</View>
        <Row><Half><DateField label="Exam date" value={st.examDate} onChange={(v) => set(() => ({ examDate: v }))} /></Half><Half><NumField label="पढ़ाई घंटे/दिन" value={st.hoursPerDay} onChange={(v) => set(() => ({ hoursPerDay: v }))} /></Half></Row>
      </Card>
      <Card>
        <Row>
          <Stat label="तैयारी" value={st.attempts.length >= 10 ? `${f(ready, 0)}%` : '—'} color={st.attempts.length < 10 ? C.mute : ready >= 60 ? C.good : ready >= 40 ? C.warn : C.bad} />
          <Stat label="Exam में" value={st.examDate && plan.daysToExam > 0 ? `${plan.daysToExam} दिन` : '—'} />
          <Stat label="Streak" value={`🔥 ${streak(st.studied)}`} />
          <Stat label="Revision due" value={String(due)} />
        </Row>
        <Sub>Phase: {plan.phase} · {exam.name}</Sub>
        {st.attempts.length < 10 && <Sub style={{ color: C.warn }}>तैयारी का % कम से कम 10 सवाल हल करने के बाद दिखेगा।</Sub>}
        {!st.examDate && <Sub style={{ color: C.warn }}>Exam date डालें: plan उसी हिसाब से phase बदलेगा।</Sub>}
      </Card>
      {isUpsc(st.examId) ? <MissionToday /> : isTgt(st.examId) ? <TgtToday /> : null}
      <Card style={{ backgroundColor: '#F4F7FF', display: isUpsc(st.examId) || isTgt(st.examId) ? 'none' : 'flex' }}>
        <H>आज का plan</H>
        {todayPlan?.off ? <Sub>आज छुट्टी: सिर्फ़ revision due cards करें।</Sub> : todayPlan?.blocks.map((b) => (
          <Pressable accessibilityRole="button" key={b.s} onPress={() => nav.push('quiz', { ids: practiceSet(st, b.s, 10).map((q) => q.id), title: SUBJECT[b.s].name })}>
            <Row style={{ paddingVertical: 6, alignItems: 'center' }}><Text style={{ fontSize: 18 }}>{SUBJECT[b.s].icon}</Text><View style={{ flex: 1 }}><Text style={{ fontWeight: '700', color: C.ink }}>{SUBJECT[b.s].name} · {b.min} min</Text><Sub>{b.what}</Sub></View><Text style={{ color: C.brand }}>शुरू ›</Text></Row>
          </Pressable>
        ))}
        {(() => { const r = resumeMock(st); return r ? <Btn kind="primary" label={`⏸ अधूरा mock: ${EXAM[r.run.exam].short} · ${Object.keys(r.run.ans).length}/${r.qs.length} जवाब`} onPress={() => nav.push('mock', { exam: r.run.exam, full: r.run.full, paper: r.run.paper })} /> : null; })()}
        {dueChapters(st).length > 0 && <Btn kind="primary" label={`🧠 आज ${dueChapters(st).length} chapter दोहराने हैं (active recall)`} onPress={() => nav.push('revise')} />}
        {due > 0 && <Btn kind="good" label={`🔁 ${due} revision questions (spaced repetition)`} onPress={() => nav.push('quiz', { ids: dueIds(st.srs).slice(0, 20), title: 'Revision' })} />}
        {todayPlan?.mock && <Btn kind="ghost" label="📝 आज mock test है" onPress={() => nav.push('mock')} />}
        {plan.advice.map((a) => <Note key={a}>• {a}</Note>)}
      </Card>
      <Row>
        <Half><Btn label="⚡ Smart practice" onPress={() => nav.push('quiz', { ids: practiceSet(st, 'smart', 15).map((q) => q.id), title: 'Smart practice' })} /></Half>
        <Half><Btn kind="ghost" label="📝 Mock test" onPress={() => nav.push('mock')} /></Half>
      </Row>
      <View style={{ height: 10 }} />
      {['upscpre', 'upsccsat', 'upsccse', 'ifos'].includes(st.examId) && <Item icon="🇮🇳" title="IAS / UPSC Hub" sub="GS notes, books, 12-month plan, essay/ethics तरीका, interview practice" onPress={() => nav.push('upsc')} />}
      <Item icon="📚" title="Civil Library: B.Tech से PhD, MBA, IAS तक" sub={`${CHAPTER_COUNT} chapters · नोट्स, formulas, AI lecture (हिंदी/English)`} onPress={() => nav.push('library')} />
      <Item icon="📰" title="Current affairs: PIB + अख़बार" sub="हर ख़बर अपने Prelims chapter से जुड़ी · save करके revision" onPress={() => nav.push('news')} />
      <Item icon="🎯" title="Mission 2027: UPSC IAS/IPS plan" sub="23 May Prelims तक हफ़्ते-दर-हफ़्ता · office के दिन 1.5 घंटे + weekend" onPress={() => nav.push('mission')} />
      <Item icon="🧠" title="याद रखने का पक्का तरीका" sub="समझो → बिना देखे याद करो → सही अंतराल पर दोहराओ → लगाओ · tricks" onPress={() => nav.push('method')} />
      <Item icon="❌" title="मेरी गलतियों की कॉपी" sub="गलत सवाल तब तक लौटते हैं जब तक सही न हों" onPress={() => nav.push('mistakes')} />
      <Item icon="🎯" title="Exam analysis: पहले क्या पढ़ें" sub="Subject weightage × आपकी कमज़ोरी · बार-बार आने वाले concepts" onPress={() => nav.push('examAnalysis')} />
      <Item icon="🗓" title="14-day adaptive plan" sub="Weak subjects × exam weight × spaced revisits" onPress={() => nav.push('plan')} />
      <Item icon="📊" title="Analytics & कमज़ोरियाँ" sub="Subject/topic accuracy, speed, mock trend" onPress={() => nav.push('analytics')} />
      <Item icon="✨" title="AI से नए questions बनवाएँ" sub={`कमज़ोर topics पर unlimited practice · ${st.custom.length} saved`} onPress={() => nav.push('aigen')} />
      <Item icon="🃏" title="Flashcards: formulas + key points" sub={`${CARDS.length} cards · हर chapter से · spaced repetition`} onPress={() => nav.push('cards')} />
      <Item icon="📚" title="Subjects, syllabus, books, IS codes" sub={`${SUBJECTS.length} subjects · ${allQuestions(st).length} MCQs`} onPress={() => nav.push('subjects')} />
      <Item icon="🏛" title="सभी civil exams की जानकारी" sub={EXAMS.map((e) => e.short).join(' · ')} onPress={() => nav.push('exams')} />
      <Item icon="🏅" title="Certificates" sub={`${(st.certs ?? []).length} earned · subject test / mock score PDF`} onPress={() => nav.push('certs')} />
      {!['upscpre', 'upsccsat', 'upsccse', 'ifos'].includes(st.examId) && <Item icon="🇮🇳" title="IAS / UPSC Hub" sub="Prelims से Interview तक पूरी तैयारी" onPress={() => nav.push('upsc')} />}
      <Item icon="🎤" title="Interview practice" sub="UPSC/PSU/PSC/job: सवाल, timer, approach, AI mock interview" onPress={() => nav.push('interview')} />
      <Item icon="🔖" title="Bookmarked questions" sub={`${st.bookmarks.length} saved`} onPress={() => st.bookmarks.length && nav.push('quiz', { ids: st.bookmarks, title: 'Bookmarks' })} />
      <Item icon="🤖" title="AI tutor (doubt / answer writing)" sub="Proxy server ज़रूरी" onPress={() => nav.tab('ai', { name: 'tutor' })} />
    </View>
  );
}

export function PlanScreen() {
  const nav = useNav();
  const { st, set } = useStudy();
  const p = useMemo(() => studyPlan(st, 14), [st]);
  const days = ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'];
  return (
    <View>
      <Header title="Adaptive study plan" sub={`${p.phase} · ${p.daysToExam > 0 ? `${p.daysToExam} दिन बाकी` : 'Exam date डालें'}`} onBack={nav.pop} />
      <Card>
        <Sub>साप्ताहिक छुट्टी</Sub>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}><Chip label="कोई नहीं" active={st.offDay === -1} onPress={() => set(() => ({ offDay: -1 }))} />{days.map((d, i) => <Chip key={d} label={d} active={st.offDay === i} onPress={() => set(() => ({ offDay: i }))} />)}</View>
        {p.advice.map((a) => <Note key={a}>• {a}</Note>)}
      </Card>
      {p.plan.map((d) => (
        <Card key={d.date}>
          <Row style={{ justifyContent: 'space-between' }}><T>{d.date} · {days[new Date(d.date).getDay()]}</T>{d.mock && <Pill text="MOCK" color={C.bad} />}</Row>
          {d.off ? <Sub>Off day: हल्का revision</Sub> : d.blocks.map((b) => <Sub key={b.s}>{SUBJECT[b.s].icon} {SUBJECT[b.s].name} · {b.min} min · {b.what}</Sub>)}
          {!d.off && <Sub>🔁 20 min spaced-repetition revision</Sub>}
        </Card>
      ))}
      <Note>Plan हर practice/mock के बाद अपने आप बदलता है।</Note>
    </View>
  );
}

export function QuizScreen() {
  const nav = useNav();
  const { st, set, hindi, setHindi } = useStudy();
  const ids: string[] = nav.route.params?.ids ?? [];
  const qs = ids.map((id) => qById(st, id)).filter(Boolean) as Question[];
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const t0 = useRef(Date.now());
  if (!qs.length) return <View><Header title="Practice" onBack={nav.pop} /><Empty text="इस set में questions नहीं हैं" /></View>;
  if (i >= qs.length) {
    const cc = nav.route.params?.certCourse ? COURSE[nav.route.params.certCourse] : null;
    const pct = (score / qs.length) * 100;
    const learnedPct = cc ? (cc.chapters.filter((ch) => st.learned?.[ch.id]).length / cc.chapters.length) * 100 : 0;
    const eligible = !!cc && pct >= 60 && learnedPct >= 80;
    return (
      <View>
        <Header title="Result" onBack={nav.pop} />
        {cc && (
          <Card style={{ backgroundColor: eligible ? C.goodSoft : C.warnSoft }}>
            <Text style={{ fontWeight: '900', fontSize: 16, color: C.ink }}>{eligible ? '🏅 बधाई! Certificate के लिए योग्य' : '🏅 Certificate की शर्तें'}</Text>
            <Sub style={{ color: C.ink }}>Test ≥ 60%: {pct >= 60 ? '✓' : `✗ (${f(pct, 0)}%)`} · Chapters ≥ 80% पूरे: {learnedPct >= 80 ? '✓' : `✗ (${f(learnedPct, 0)}%)`}</Sub>
            {eligible && <Btn kind="good" label="🏅 Certificate लें" onPress={() => {
              const cert = { id: `${cc.id}-${Date.now()}`, kind: 'course' as const, title: cc.name, detail: `Level: ${cc.level.toUpperCase()} · ${cc.chapters.length} chapters · course test`, score, max: qs.length, at: Date.now() };
              set((s0) => ({ certs: [cert, ...(s0.certs ?? [])] }));
              nav.pop(); nav.push('certs');
            }} />}
          </Card>
        )}
        <Card><Row><Stat label="Score" value={`${score}/${qs.length}`} /><Stat label="Accuracy" value={`${f((score / qs.length) * 100, 0)}%`} /></Row>
          <Note>गलत हुए questions spaced-repetition में जुड़ गए हैं: कल फिर आएँगे।</Note>
          <Btn label="और practice" onPress={() => { nav.pop(); nav.push('quiz', { ids: practiceSet(st, 'smart', 15).map((q) => q.id), title: 'Smart practice' }); }} />
        </Card>
      </View>
    );
  }
  const q = qs[i];
  const answer = (k: number) => {
    if (pick !== null) return;
    setPick(k);
    const ms = Date.now() - t0.current, ok = k === q.a;
    if (ok) setScore(score + 1);
    const att: Attempt = { qid: q.id, s: q.s, t: q.t, ok, ms, at: Date.now() };
    set((s) => ({ attempts: [...s.attempts, att].slice(-3000), srs: { ...s.srs, [q.id]: srsUpdate(s.srs[q.id], qualityFrom(ok, ms)) }, studied: { ...s.studied, [today()]: (s.studied[today()] ?? 0) + Math.max(1, Math.round(ms / 60000)) } }));
  };
  const bm = st.bookmarks.includes(q.id);
  const shown = shownQuestion(q, hindi);
  return (
    <View>
      <Header title={nav.route.params?.title ?? 'Practice'} sub={`${i + 1}/${qs.length} · ${SUBJECT[q.s].name} · ${q.t}`} onBack={nav.pop}
        right={<Pressable accessibilityRole="button" onPress={() => set((s) => ({ bookmarks: bm ? s.bookmarks.filter((x) => x !== q.id) : [...s.bookmarks, q.id] }))}><Text style={{ fontSize: 22 }}>{bm ? '🔖' : '📑'}</Text></Pressable>} />
      <Bar pct={((i + (pick !== null ? 1 : 0)) / qs.length) * 100} />
      <Card style={{ marginTop: 10 }}>
        <Row><Pill text={['', 'Easy', 'Medium', 'Hard'][q.d]} color={q.d === 1 ? C.good : q.d === 2 ? C.warn : C.bad} /><HiSwitch q={q} hindi={hindi} setHindi={setHindi} /></Row>
        <Text style={{ fontSize: 16, color: C.ink, fontWeight: '600', lineHeight: 23, marginTop: 6 }}>{shown.q}</Text>
        {shown.o.map((o, k) => {
          const show = pick !== null, right = k === q.a, mine = k === pick;
          return (
            <Pressable accessibilityRole="button" key={k} onPress={() => answer(k)} style={{ borderWidth: 1.5, borderRadius: 12, padding: 12, marginTop: 8, borderColor: show && right ? C.good : show && mine ? C.bad : C.line, backgroundColor: show && right ? '#EEFBF3' : show && mine ? '#FFF1F0' : '#fff' }}>
              <Text style={{ color: C.ink, fontSize: 15 }}>{String.fromCharCode(65 + k)}. {o}</Text>
            </Pressable>
          );
        })}
        {pick !== null && (
          <View style={{ marginTop: 10, backgroundColor: '#F4F7FF', padding: 12, borderRadius: 12 }}>
            <Text style={{ fontWeight: '800', color: pick === q.a ? C.good : C.bad }}>{pick === q.a ? '✓ सही' : `✗ सही उत्तर: ${String.fromCharCode(65 + q.a)}`}</Text>
            <Sub style={{ marginTop: 4 }}>{q.e}</Sub>
          </View>
        )}
      </Card>
      {pick !== null && <Btn label={i + 1 < qs.length ? 'अगला →' : 'Result देखें'} onPress={() => { setI(i + 1); setPick(null); t0.current = Date.now(); }} />}
      {pick !== null && <Btn small kind="ghost" label="🤖 AI से और समझें" onPress={() => nav.tab('ai', { name: 'tutor', params: { seed: `Explain in simple Hindi with formula and a numerical example:\n${q.q}\nOptions: ${q.o.join(' | ')}\nCorrect: ${q.o[q.a]}` } })} />}
    </View>
  );
}

export function MockScreen() {
  const nav = useNav();
  const { st, set, hindi, setHindi } = useStudy();
  // Exam can be chosen per mock (Mission/IAS Hub) without changing the saved target exam
  const exam = EXAM[nav.route.params?.exam ?? st.examId] ?? EXAM.gate;
  const [qs, setQs] = useState<Question[] | null>(null);
  const [ans, setAns] = useState<Record<string, number>>({});
  const [unsure, setUnsure] = useState<string[]>([]);
  const [i, setI] = useState(0);
  const paperNo: number | undefined = nav.route.params?.paper;
  const [full, setFull] = useState(!!paperNo || !!nav.route.params?.full);
  const [pal, setPal] = useState(false);
  const minutes = full && exam.full ? exam.full.minutes : exam.mock.minutes;
  const total = full && exam.full ? exam.full.questions : exam.mock.questions;
  const [left, setLeft] = useState(minutes * 60);
  const [done, setDone] = useState(false);
  const start = useRef(0);
  useEffect(() => {
    if (!qs || done) return;
    // wall-clock based: keeps correct time even if the phone sleeps or app goes to background
    const endAt = start.current + minutes * 60000;
    const tick = () => { const l = Math.max(0, Math.round((endAt - Date.now()) / 1000)); setLeft(l); if (l <= 0) setDone(true); };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [qs, done]);
  // हर जवाब पर सहेजें: फ़ोन app बंद कर दे तो भी यहीं से शुरू हो
  useEffect(() => {
    if (!qs || done) return;
    set(() => ({ run: { exam: exam.id, full, paper: paperNo, ids: qs.map((q) => q.id), ans, unsure, i, at: start.current, minutes } }));
  }, [qs, ans, unsure, i, done]);
  const resume = () => {
    const r = resumeMock(st);
    if (!r) return;
    start.current = r.run.at; setFull(r.run.full); setAns(r.run.ans); setUnsure(r.run.unsure ?? []); setI(Math.min(r.run.i, r.qs.length - 1));
    setLeft(Math.max(0, Math.round((r.run.at + r.run.minutes * 60000 - Date.now()) / 1000))); setQs(r.qs);
  };
  useEffect(() => {
    if (!done || !qs) return;
    const r = scoreMock(exam, qs, ans);
    // बाद में खोला गया अधूरा mock: समय exam की सीमा से ज़्यादा न गिना जाए
    const spent = Math.min(Date.now() - start.current, minutes * 60000);
    const mins = Math.round(spent / 60000);
    const per = Math.round(spent / Math.max(1, qs.length));
    const g = guessStats(qs, ans, unsure);
    set((s) => ({
      run: undefined,
      mocks: [...s.mocks, { at: Date.now(), exam: exam.id, score: r.score, max: r.max, correct: r.correct, wrong: r.wrong, skipped: r.skipped, minutes: mins, ...(g.n ? { g } : {}) }],
      attempts: [...s.attempts, ...qs.filter((q) => ans[q.id] !== undefined).map((q) => ({ qid: q.id, s: q.s, t: q.t, ok: ans[q.id] === q.a, ms: per, at: Date.now() }))].slice(-3000),
      srs: { ...s.srs, ...Object.fromEntries(qs.filter((q) => ans[q.id] !== undefined).map((q) => [q.id, srsUpdate(s.srs[q.id], ans[q.id] === q.a ? 4 : 1)])) },
      studied: { ...s.studied, [today()]: (s.studied[today()] ?? 0) + mins },
    }));
  }, [done]);
  if (!qs) {
    const saved = resumeMock(st);
    return (
      <View>
        <Header title={paperNo ? `${exam.short}: Paper ${paperNo}` : `Mock: ${exam.short}`} onBack={nav.pop} />
        {saved && saved.run.exam === exam.id && (
          <Card>
            <T>⏸ अधूरा mock मिला</T>
            <Sub>{Object.keys(saved.run.ans).length}/{saved.qs.length} जवाब सुरक्षित हैं। {saved.over ? 'समय पूरा हो चुका है, इसलिए सीधे result बनेगा।' : 'घड़ी असली exam की तरह चलती रही है।'}</Sub>
            <Btn label={saved.over ? 'Result देखें' : 'वहीं से जारी रखें'} onPress={resume} />
            <Btn small kind="ghost" label="इसे छोड़ें" onPress={() => confirm('अधूरा mock हटाएँ?', 'इसके जवाब मिट जाएँगे।', () => set(() => ({ run: undefined })), 'हटाएँ')} />
          </Card>
        )}
        <Card>
          {exam.full && <Chips options={['Mini mock', 'Full-length (असली pattern)']} value={full ? 'Full-length (असली pattern)' : 'Mini mock'} onChange={(v) => setFull(v !== 'Mini mock')} />}
          <Result rows={[['Questions', String(total)], ['Time', `${minutes} min`], ['Marking', `+${Number.isInteger(exam.mock.marks) ? exam.mock.marks : f(exam.mock.marks, 1)} / −${f(exam.mock.negative, 2)}`]]} />
          <Note>{full ? 'असली exam जितने सवाल और समय। एक ही बैठक में दें, बीच में न रुकें।' : 'Questions exam weightage के अनुसार चुने जाते हैं, कमज़ोर subjects थोड़े ज़्यादा।'}</Note>
          {paperNo ? <Note>📄 Fixed Paper {paperNo}: हर बार यही सवाल आते हैं, ताकि दोबारा देकर अपनी प्रगति नाप सकें।</Note> : null}
          <Btn label="शुरू करें" onPress={() => { const m = paperNo ? paperSet(exam.id, paperNo, total) : buildMock({ ...st, examId: exam.id }, total); start.current = Date.now(); setAns({}); setUnsure([]); setI(0); setQs(m); setLeft(minutes * 60); }} />
        </Card>
        {st.mocks.filter((m) => m.exam === exam.id).slice(-5).reverse().map((m) => <Item key={m.at} title={`${ymd(new Date(m.at))} · ${f(m.score, 2)}/${m.max}`} sub={`✓${m.correct} ✗${m.wrong} — ${m.skipped} skip · ${m.minutes} min`} />)}
      </View>
    );
  }
  if (done) {
    const r = scoreMock(exam, qs, ans);
    return (
      <View>
        <Header title="Mock result" onBack={nav.pop} />
        <Card>
          <Text style={{ fontSize: 30, fontWeight: '900', color: C.ink, textAlign: 'center', marginBottom: 10 }}>{f(r.score, 2)}<Text style={{ fontSize: 16, color: C.sub }}> / {r.max}</Text></Text>
          <Row><Stat label="✓" value={String(r.correct)} color={C.good} /><Stat label="✗" value={String(r.wrong)} color={C.bad} /><Stat label="Skip" value={String(r.skipped)} /></Row>
          <Note>Negative से गए marks: {f(r.wrong * exam.mock.negative, 2)}. Accuracy {f((r.correct / Math.max(1, r.correct + r.wrong)) * 100, 0)}%</Note>
          <Btn kind="good" small label="🏅 Score certificate (PDF)" onPress={() => {
            const cert = { id: `mock-${Date.now()}`, kind: 'mock' as const, title: `${exam.name}: ${full ? 'full-length ' : ''}mock test`, detail: `${qs.length} questions · ${minutes} min · +${exam.mock.marks}/−${f(exam.mock.negative, 2)} marking · ✓${r.correct} ✗${r.wrong}`, score: Math.max(0, Math.round(r.score * 100) / 100), max: r.max, at: Date.now() };
            set((s0) => ({ certs: [cert, ...(s0.certs ?? [])] }));
            nav.push('certs');
          }} />
        </Card>
        <Section>अंदाज़े का हिसाब</Section>
        <Card>
          {(() => {
            const g = guessStats(qs, ans, unsure), tried = r.correct + r.wrong, sure = tried - g.n, sureOk = r.correct - g.ok;
            const adv = guessAdvice(st.mocks, exam), net = g.ok * exam.mock.marks - (g.n - g.ok) * exam.mock.negative;
            return (<>
              <Row><Stat label="पक्के जवाब" value={`${sureOk}/${sure}`} color={C.good} /><Stat label="पक्का नहीं" value={`${g.ok}/${g.n}`} color={C.warn} /><Stat label="अंदाज़े से marks" value={`${net >= 0 ? '+' : '−'}${f(Math.abs(net), 2)}`} color={net >= 0 ? C.good : C.bad} /></Row>
              <Note>{g.n ? adv.text : 'अगली बार जिस जवाब पर शक हो, उसके नीचे "🤔 पक्का नहीं" दबाएँ। तब पता चलेगा कि negative marking में अंदाज़ा आपको फ़ायदा देता है या नुकसान।'}</Note>
            </>);
          })()}
        </Card>
        <Section>Subject-wise analysis</Section>
        <Card>
          {Object.entries(qs.reduce((m: Record<string, { n: number; ok: number; bad: number }>, q) => { const x = m[q.s] ?? (m[q.s] = { n: 0, ok: 0, bad: 0 }); x.n++; if (ans[q.id] === q.a) x.ok++; else if (ans[q.id] !== undefined) x.bad++; return m; }, {}))
            .sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n)
            .map(([s0, x]) => (
              <View key={s0} style={{ flexDirection: 'row', paddingVertical: 6, borderBottomWidth: 1, borderColor: C.line }}>
                <Text style={{ flex: 1, color: C.ink }}>{SUBJECT[s0 as SubjectId]?.icon} {SUBJECT[s0 as SubjectId]?.name}</Text>
                <Text style={{ width: 90, textAlign: 'right', color: x.ok / x.n >= 0.6 ? C.good : C.bad, fontWeight: '700' }}>{x.ok}/{x.n} · ✗{x.bad}</Text>
              </View>
            ))}
          <Note>सबसे कमज़ोर विषय ऊपर। इन्हीं की practice अपने-आप ज़्यादा आएगी।</Note>
        </Card>
        {qs.map((q, k) => (
          <Card key={q.id}>
            <Sub>{k + 1}. {SUBJECT[q.s].name}{unsure.includes(q.id) && ans[q.id] !== undefined ? ' · 🤔 पक्का नहीं था' : ''}</Sub>
            <Text style={{ color: C.ink, fontWeight: '600' }}>{shownQuestion(q, hindi).q}</Text>
            <Text style={{ color: ans[q.id] === q.a ? C.good : ans[q.id] === undefined ? C.sub : C.bad, marginTop: 4 }}>
              {ans[q.id] === undefined ? 'Skipped' : ans[q.id] === q.a ? '✓ सही' : `✗ आपका: ${shownQuestion(q, hindi).o[ans[q.id]]}`} · सही: {shownQuestion(q, hindi).o[q.a]}
            </Text>
            <Sub>{q.e}</Sub>
          </Card>
        ))}
      </View>
    );
  }
  const q = qs[i];
  const shown = shownQuestion(q, hindi);
  const mm = Math.floor(left / 60), ss = left % 60;
  return (
    <View>
      <Header title={`${exam.short} mock`} sub={`Q ${i + 1}/${qs.length} · ⏱ ${mm}:${String(ss).padStart(2, '0')}`} right={<Btn small kind="danger" label="Submit" onPress={() => confirm('Test submit करें?', `${Object.keys(ans).length}/${qs.length} उत्तर दिए हैं।`, () => setDone(true), 'Submit')} />} />
      {qs.length > 40 && <Btn small kind="ghost" label={`${pal ? '▲' : '▼'} Question palette (${Object.keys(ans).length}/${qs.length} attempted)`} onPress={() => setPal(!pal)} />}
      {(qs.length <= 40 || pal) && <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 }}>
        {qs.map((x, k) => <Pressable accessibilityRole="button" key={x.id} onPress={() => { setI(k); setPal(false); }} style={{ width: 28, height: 28, margin: 2, borderRadius: 6, alignItems: 'center', justifyContent: 'center', backgroundColor: k === i ? C.brand : ans[x.id] === undefined ? '#E3E7EF' : unsure.includes(x.id) ? C.warn : C.good }}><Text style={{ fontSize: 11, color: k === i || ans[x.id] !== undefined ? '#fff' : C.ink }}>{k + 1}</Text></Pressable>)}
      </View>}
      <Card>
        <Row><HiSwitch q={q} hindi={hindi} setHindi={setHindi} /></Row>
        <Text style={{ fontSize: 16, color: C.ink, fontWeight: '600', lineHeight: 23 }}>{shown.q}</Text>
        {shown.o.map((o, k) => (
          <Pressable accessibilityRole="button" key={k} onPress={() => setAns({ ...ans, [q.id]: k })} style={{ borderWidth: 1.5, borderRadius: 12, padding: 12, marginTop: 8, borderColor: ans[q.id] === k ? C.brand : C.line, backgroundColor: ans[q.id] === k ? '#EAF0FF' : '#fff' }}>
            <Text style={{ color: C.ink }}>{String.fromCharCode(65 + k)}. {o}</Text>
          </Pressable>
        ))}
        {ans[q.id] !== undefined && (() => { const on = unsure.includes(q.id); return (
          <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: on }} onPress={() => setUnsure(on ? unsure.filter((x) => x !== q.id) : [...unsure, q.id])}
            style={{ alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center', marginTop: 10, paddingHorizontal: 14, borderRadius: 22, borderWidth: 1.5, borderColor: on ? C.warn : C.line, backgroundColor: on ? '#FFF6E5' : '#fff' }}>
            <Text style={{ color: on ? C.warn : C.sub, fontWeight: '700' }}>🤔 पक्का नहीं{on ? ' ✓' : ''}</Text>
          </Pressable>); })()}
      </Card>
      <Row>
        <Half><Btn kind="ghost" label="Clear" onPress={() => { const a = { ...ans }; delete a[q.id]; setAns(a); setUnsure(unsure.filter((x) => x !== q.id)); }} /></Half>
        <Half><Btn label={i + 1 < qs.length ? 'Next →' : 'Submit'} onPress={() => (i + 1 < qs.length ? setI(i + 1) : setDone(true))} /></Half>
      </Row>
    </View>
  );
}

export function CardsScreen() {
  const nav = useNav();
  const { st, set } = useStudy();
  const [subj, setSubj] = useState<SubjectId | 'due' | 'all'>('due');
  const pool = CARDS.filter((c) => (subj === 'all' ? true : subj === 'due' ? !st.srs[c.id] || st.srs[c.id].due <= Date.now() : c.s === subj));
  const [k, setK] = useState(0);
  const [flip, setFlip] = useState(false);
  const card = pool[k % Math.max(1, pool.length)];
  const rate = (qlt: number) => { if (!card) return; set((s) => ({ srs: { ...s.srs, [card.id]: srsUpdate(s.srs[card.id], qlt) }, studied: { ...s.studied, [today()]: (s.studied[today()] ?? 0) + 1 } })); setFlip(false); setK(subj === 'due' ? k : k + 1); };
  return (
    <View>
      <Header title="Flashcards" sub={`${pool.length} cards`} onBack={nav.pop} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        <Chip label="Due" active={subj === 'due'} onPress={() => { setSubj('due'); setK(0); }} /><Chip label="All" active={subj === 'all'} onPress={() => { setSubj('all'); setK(0); }} />
        {[...new Set(CARDS.map((c) => c.s))].map((s) => <Chip key={s} label={SUBJECT[s].icon + ' ' + SUBJECT[s].name.split(' ')[0]} active={subj === s} onPress={() => { setSubj(s); setK(0); }} />)}
      </View>
      {!card ? <Empty text="🎉 आज के सभी cards हो गए" /> : (
        <>
          <Pressable accessibilityRole="button" onPress={() => setFlip(!flip)}>
            <Card style={{ minHeight: 200, justifyContent: 'center', alignItems: 'center', backgroundColor: flip ? '#F0F4FF' : '#fff' }}>
              <Sub>{SUBJECT[card.s].name}</Sub>
              <Text style={{ fontSize: flip ? 17 : 20, fontWeight: '800', color: C.ink, textAlign: 'center', marginTop: 10, lineHeight: 26 }}>{flip ? card.b : card.f}</Text>
              {!flip && <Sub style={{ marginTop: 14 }}>टैप करके उत्तर देखें</Sub>}
            </Card>
          </Pressable>
          {flip && <Row><Half><Btn kind="danger" label="भूल गया" onPress={() => rate(1)} /></Half><Half><Btn kind="ghost" label="मुश्किल" onPress={() => rate(3)} /></Half><Half><Btn kind="good" label="आसान" onPress={() => rate(5)} /></Half></Row>}
          <Note>याद करने का तरीका: पहले खुद से formula बोलें/लिखें, फिर flip करें। Spaced repetition से card 1 → 6 → 15… दिन बाद लौटता है।</Note>
        </>
      )}
    </View>
  );
}

export function SubjectsScreen() {
  const nav = useNav();
  const { st } = useStudy();
  const stats = subjectStats(st);
  return (
    <View>
      <Header title="Subjects" onBack={nav.pop} />
      {SUBJECTS.map((s) => {
        const x = stats.find((y) => y.s === s.id);
        return <Item key={s.id} icon={s.icon} title={s.name} sub={`${s.hi} · ${allQuestions(st).filter((q) => q.s === s.id).length} MCQ${x ? ` · mastery ${f(x.mastery * 100, 0)}%` : ''}`} onPress={() => nav.push('subject', { s: s.id })} />;
      })}
    </View>
  );
}
export function SubjectScreen() {
  const nav = useNav();
  const { st } = useStudy();
  const s = SUBJECT[nav.route.params?.s as SubjectId];
  const x = subjectStats({ ...st, examId: 'univ' }).find((y) => y.s === s.id);
  return (
    <View>
      <Header title={`${s.icon} ${s.name}`} sub={s.hi} onBack={nav.pop} />
      <Row><Half><Btn label="Practice" onPress={() => nav.push('quiz', { ids: practiceSet(st, s.id, 15).map((q) => q.id), title: s.name })} /></Half><Half><Btn kind="ghost" label="🤖 Notes बनवाएँ" onPress={() => nav.tab('ai', { name: 'tutor', params: { seed: `Make concise exam notes in Hindi-English for "${s.name}": key concepts, formulas, IS code values, common traps, and 5 PYQ-style questions with answers. Topics: ${s.topics.join(', ')}` } })} /></Half></Row>
      <Card style={{ marginTop: 10 }}>
        <T>Syllabus / topics</T>
        {s.topics.map((t) => { const weak = x?.weakTopics.find((w) => w.t === t); return <Sub key={t}>• {t}{weak ? `  ⚠ ${f(weak.acc * 100, 0)}%` : ''}</Sub>; })}
      </Card>
      <Card><T>Standard books & resources</T>{s.books.map((b) => <Sub key={b}>📘 {b}</Sub>)}</Card>
      {s.codes && <Card><T>IS / IRC codes</T>{s.codes.map((b) => <Sub key={b}>📏 {b}</Sub>)}</Card>}
      <Card><T>याद रखने की tricks</T>{s.tips.map((b) => <Sub key={b}>💡 {b}</Sub>)}</Card>
      {x && <Card><T>आपकी स्थिति</T><Result rows={[['Attempts (recent)', String(x.attempts)], ['Accuracy', `${f(x.acc * 100, 0)}%`], ['Coverage of bank', `${f(x.coverage * 100, 0)}%`], ['Avg time / Q', `${f(x.avgSec, 0)} s`]]} /></Card>}
    </View>
  );
}

export function ExamsScreen() {
  const nav = useNav();
  return (
    <View>
      <Header title="Civil engineering exams" sub="Pattern 2026–27 cycle · official notification ज़रूर देखें" onBack={nav.pop} />
      {EXAMS.map((e) => <Item key={e.id} title={e.name} sub={`${e.body} · ${e.level}`} onPress={() => nav.push('exam', { id: e.id })} />)}
    </View>
  );
}
export function ExamScreen() {
  const nav = useNav();
  const { set } = useStudy();
  const e = EXAM[nav.route.params?.id];
  const w = Object.entries(e.weights) as [SubjectId, number][];
  const tot = w.reduce((a, [, v]) => a + v, 0);
  return (
    <View>
      <Header title={e.name} sub={`${e.body} · ${e.officialSite}`} onBack={nav.pop} />
      {e.stages.map((s) => <Card key={s.name}><T>{s.name}</T><Sub>{s.detail}</Sub></Card>)}
      <Card><T>Approx subject weightage</T><Bars rows={w.sort((a, b) => b[1] - a[1]).map(([s, v]) => ({ label: SUBJECT[s].name, v: (v / tot) * 100 }))} /><Note>पिछले papers के trend पर आधारित अनुमान।</Note></Card>
      <Card><T>Strategy</T>{e.strategy.map((s) => <Sub key={s}>✅ {s}</Sub>)}</Card>
      <Btn label="इसे मेरा target exam बनाएँ" onPress={() => { set(() => ({ examId: e.id })); nav.pop(); }} />
    </View>
  );
}

export function AnalyticsScreen() {
  const nav = useNav();
  const { st, set } = useStudy();
  const stats = subjectStats(st);
  const ready = readiness(stats);
  const mocks = st.mocks.filter((m) => m.exam === st.examId);
  const last14 = Array.from({ length: 14 }, (_, i) => { const d = ymd(new Date(Date.now() - (13 - i) * 864e5)); return { d, m: st.studied[d] ?? 0 }; });
  const maxM = Math.max(30, ...last14.map((x) => x.m));
  return (
    <View>
      <Header title="Analytics" sub={`${st.attempts.length} attempts · readiness ${f(ready, 0)}%`} onBack={nav.pop} />
      <Card>
        <T>Mastery by subject (exam weight क्रम में priority)</T>
        <Bars rows={stats.map((x) => ({ label: `${SUBJECT[x.s].name} (w ${f(x.weight, 0)})`, v: x.mastery * 100, color: x.mastery >= 0.6 ? C.good : x.mastery >= 0.4 ? C.warn : C.bad }))} />
      </Card>
      <Card>
        <T>कमज़ोर topics</T>
        {stats.flatMap((x) => x.weakTopics.map((w) => ({ ...w, s: x.s }))).sort((a, b) => a.acc - b.acc).slice(0, 10).map((w) => (
          <Pressable accessibilityRole="button" key={w.s + w.t} onPress={() => nav.push('quiz', { ids: allQuestions(st).filter((q) => q.s === w.s && q.t === w.t).map((q) => q.id), title: w.t })}>
            <Row style={{ paddingVertical: 5 }}><Text style={{ flex: 1, color: C.ink }}>{SUBJECT[w.s].icon} {w.t}</Text><Text style={{ color: C.bad }}>{f(w.acc * 100, 0)}% ({w.n})</Text></Row>
          </Pressable>
        ))}
        {!stats.some((x) => x.weakTopics.length) && <Sub>अभी पर्याप्त data नहीं: practice करते रहें।</Sub>}
      </Card>
      <Card>
        <T>पिछले 14 दिन पढ़ाई (min)</T>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 80 }}>
          {last14.map((x) => <View key={x.d} style={{ flex: 1, marginHorizontal: 1, height: Math.max(2, (x.m / maxM) * 78), backgroundColor: x.m ? C.brand : '#E3E7EF', borderRadius: 3 }} />)}
        </View>
      </Card>
      <Card>
        <T>Mock trend</T>
        {mocks.length === 0 ? <Sub>अभी कोई mock नहीं</Sub> : <Bars rows={mocks.slice(-8).map((m) => ({ label: ymd(new Date(m.at)).slice(5), v: Math.max(0, (m.score / m.max) * 100) }))} />}
      </Card>
      <Btn small kind="danger" label="Progress reset करें" onPress={() => confirm('पूरी progress मिटाएँ?', 'सभी attempts, mocks, revision schedule और streak हट जाएँगे। यह वापस नहीं आएगा।', () => set(() => ({ attempts: [], srs: {}, mocks: [], studied: {} })), 'हाँ, मिटाएँ')} />
    </View>
  );
}

export function AiGenScreen() {
  const nav = useNav();
  const { state } = useStore();
  const { st, set } = useStudy();
  const stats = subjectStats(st);
  const exam = EXAM[st.examId] ?? EXAM.gate;
  const subjects = stats.map((x) => x.s).filter((x) => !['gk', 'reason', 'ga'].includes(x));
  const [sid, setSid] = useState<SubjectId>(subjects[0] ?? 'rcc');
  const subj = SUBJECT[sid];
  const weak = stats.find((x) => x.s === sid)?.weakTopics.map((w) => w.t) ?? [];
  const [topic, setTopic] = useState<string>(weak[0] ?? subj.topics[0]);
  const [count, setCount] = useState('5');
  const [level, setLevel] = useState('Medium');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [newIds, setNewIds] = useState<string[]>([]);
  const gen = async () => {
    setBusy(true); setMsg('');
    try {
      const r = await generateMcq(state.proxyUrl, state.account.token, { subject: subj.name, topic, count: Number(count), level: ['Easy', 'Medium', 'Hard'].indexOf(level) + 1, exam: exam.name });
      const items: Question[] = r.items.map((x) => ({ id: `ai-${uid()}`, s: sid, t: topic, d: (['Easy', 'Medium', 'Hard'].indexOf(level) + 1) as 1 | 2 | 3, q: x.q, o: x.o, a: x.a, e: x.e }));
      set((s) => ({ custom: [...(s.custom ?? []), ...items].slice(-1500) }));
      setNewIds(items.map((x) => x.id));
      setMsg(`✅ ${items.length} नए questions जुड़े${r.left !== undefined ? ` · आज ${r.left} AI requests बाकी` : ''}`);
    } catch (e) { setMsg(`⚠ ${(e as Error).message}`); }
    setBusy(false);
  };
  return (
    <View>
      <Header title="AI question generator" sub={`${exam.short} level · आपकी कमज़ोरी पर`} onBack={nav.pop} />
      <Card>
        <T>Subject</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{subjects.map((x) => <Chip key={x} label={`${SUBJECT[x].icon} ${SUBJECT[x].name.split(' ')[0]}`} active={sid === x} onPress={() => { setSid(x); setTopic(SUBJECT[x].topics[0]); }} />)}</View>
        <T>Topic {weak.length ? '(⚠ = कमज़ोर)' : ''}</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{subj.topics.map((t) => <Chip key={t} label={`${weak.includes(t) ? '⚠ ' : ''}${t}`} active={topic === t} onPress={() => setTopic(t)} />)}</View>
        <Row><Half><Sub>Questions</Sub><Chips options={['5', '10']} value={count} onChange={setCount} /></Half><Half><Sub>Level</Sub><Chips options={['Easy', 'Medium', 'Hard']} value={level} onChange={setLevel} /></Half></Row>
        <Btn label={busy ? 'बना रहा हूँ…' : '✨ Generate'} onPress={gen} disabled={busy} />
        {busy && <ActivityIndicator color={C.brand} style={{ marginTop: 8 }} />}
        {!!msg && <Sub style={{ marginTop: 8 }}>{msg}</Sub>}
        {newIds.length > 0 && <Btn kind="good" label="अभी practice करें" onPress={() => nav.push('quiz', { ids: newIds, title: topic })} />}
        <Note>AI questions server पर format के लिए जाँचे जाते हैं, फिर भी कोई गलत लगे तो standard book से मिलाएँ।</Note>
      </Card>
      {st.custom.length > 0 && (
        <Card>
          <T>Saved AI questions</T>
          <Bars suffix="" max={Math.max(...SUBJECTS.map((x) => st.custom.filter((q) => q.s === x.id).length), 1)} rows={SUBJECTS.filter((x) => st.custom.some((q) => q.s === x.id)).map((x) => ({ label: x.name, v: st.custom.filter((q) => q.s === x.id).length }))} />
          <Btn small kind="danger" label="सभी AI questions हटाएँ" onPress={() => confirm('AI questions हटाएँ?', `${st.custom.length} saved questions हट जाएँगे।`, () => set(() => ({ custom: [] })))} />
        </Card>
      )}
    </View>
  );
}

export function CertsScreen() {
  const nav = useNav();
  const { state, update } = useStore();
  const st = state.study;
  const certs = st.certs ?? [];
  const courses = Object.values(COURSE).filter((c) => c.s);
  const [busy, setBusy] = useState('');
  return (
    <View>
      <Header title="🏅 मेरे certificates" sub="Self-assessment certificates: PDF में download/share करें" onBack={nav.pop} />
      <Card>
        <Field label="Certificate पर नाम" value={state.name} onChange={(v) => update((s) => ({ ...s, name: v }))} placeholder="पूरा नाम लिखें" />
        <Sub>दो तरह के certificate: (1) Subject completion: Library में 80% chapters ✓ + subject test में 60%; (2) Mock score: हर mock test के बाद।</Sub>
      </Card>
      {certs.length === 0 ? <Empty text="अभी कोई certificate नहीं। नीचे से subject test दें या mock test लें।" icon="🏅" /> : certs.map((c) => (
        <Item key={c.id} icon={c.kind === 'course' ? '🎓' : '📝'} tint={C.good} title={c.title} sub={`${new Date(c.at).toLocaleDateString('hi-IN')} · ${Math.round((c.score / Math.max(1, c.max)) * 100)}% · ${c.detail}`}
          right={<Btn small kind="ghost" label={busy === c.id ? '…' : 'PDF'} onPress={async () => { if (!state.name.trim()) return; setBusy(c.id); try { await certificatePdf({ ...c, name: state.name.trim() }); } catch { /* user cancelled */ } setBusy(''); }} />} />
      ))}
      {!state.name.trim() && certs.length > 0 && <Sub style={{ color: C.bad }}>PDF से पहले ऊपर नाम लिखें।</Sub>}
      <Section>Subject test दें (certificate के लिए)</Section>
      {courses.map((c) => {
        const lp = (c.chapters.filter((ch) => st.learned?.[ch.id]).length / c.chapters.length) * 100;
        return <Item key={c.id} icon={c.icon} title={c.name} sub={`Chapters ✓ ${f(lp, 0)}% · ${lp >= 80 ? 'test दे सकते हैं' : 'पहले Library में 80% chapters पूरे करें'}`}
          onPress={() => (lp >= 80 ? nav.push('quiz', { ids: shuffleIds(allQuestions(st).filter((q) => q.s === c.s).map((q) => q.id)).slice(0, 15), title: `${c.name}: certificate test`, certCourse: c.id }) : nav.push('course', { id: c.id }))} />;
      })}
      <Note>ये certificates आपकी self-study और practice का रिकॉर्ड हैं; किसी university/board की मान्यता प्राप्त degree नहीं।</Note>
    </View>
  );
}
const shuffleIds = (a: string[]) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
