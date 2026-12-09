import React, { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Btn, Card, Header, Item, Note, Row, Half, Section, Sub, T, Tip } from '../ui';
import { useNav } from '../nav';
import { useStore } from '../store';
import { CAPSULES, FRAMEWORKS, INTERVIEW, PAPERS, PLAN_12M, UPSC_FACTS } from '../data/upsc';
import { SUBJECT, SubjectId } from '../data/subjects';
import { allQuestions } from '../study';
import { AREA, C } from '../theme';

export function UpscHub() {
  const nav = useNav();
  const { state, update } = useStore();
  const [open, setOpen] = useState<string>('');
  const gsIds: SubjectId[] = ['polity', 'history', 'geog', 'economy', 'envgs', 'scitech'];
  return (
    <View>
      <Header title="🇮🇳 IAS / UPSC Hub" sub="Prelims से Interview तक: सब एक जगह" onBack={nav.pop} />
      <Card style={{ backgroundColor: AREA.study.soft }}>
        <T style={{ marginTop: 0, color: AREA.study.color }}>Exam एक नज़र में</T>
        {UPSC_FACTS.map(([k, v]) => (
          <View key={k} style={{ flexDirection: 'row', paddingVertical: 6, borderBottomWidth: 1, borderColor: '#DDD6FE' }}>
            <Text style={{ width: 82, fontWeight: '800', color: AREA.study.color, fontSize: 13 }}>{k}</Text>
            <Text style={{ flex: 1, color: C.ink, fontSize: 13.5, lineHeight: 20 }}>{v}</Text>
          </View>
        ))}
        <Note>नियम हर साल की notification से मिलाएँ (upsc.gov.in)।</Note>
      </Card>
      <Btn kind="good" label="🎯 Mission 2027: मेरा हफ़्ते-दर-हफ़्ता plan" onPress={() => nav.push('mission')} />
      <Btn kind="ghost" label="✍️ Mains answer writing practice" onPress={() => nav.push('mainsPractice')} />
      <Btn kind="ghost" label="📰 Current affairs (PIB + अख़बार)" onPress={() => nav.push('news')} />
      <Row>
        <Half><Btn label="📝 Prelims mock" onPress={() => { update((s) => ({ ...s, study: { ...s.study, examId: 'upscpre' } })); nav.push('mock'); }} /></Half>
        <Half><Btn kind="ghost" label="🧮 CSAT mock" onPress={() => { update((s) => ({ ...s, study: { ...s.study, examId: 'upsccsat' } })); nav.push('mock'); }} /></Half>
        <Half><Btn kind="ghost" label="🎤 Interview practice" onPress={() => nav.push('interview')} /></Half>
      </Row>

      <Section>GS subjects: पढ़ें और practice करें</Section>
      {gsIds.map((s) => {
        const n = allQuestions(state.study).filter((q) => q.s === s).length;
        const cap = CAPSULES.find((c) => c.s === s);
        return (
          <Card key={s}>
            <Pressable onPress={() => setOpen(open === s ? '' : s)}>
              <Row style={{ alignItems: 'center' }}><Text style={{ fontSize: 22 }}>{SUBJECT[s].icon}</Text><View style={{ flex: 1 }}><Text style={{ fontWeight: '800', fontSize: 15.5, color: C.ink }}>{SUBJECT[s].name}</Text><Sub>{SUBJECT[s].hi} · {n} MCQ · {open === s ? 'बंद करें ▲' : 'खोलें ▼'}</Sub></View></Row>
            </Pressable>
            {open === s && (
              <View style={{ marginTop: 8 }}>
                {cap && <><T>⚡ High-yield facts</T>{cap.facts.map((f) => <Sub key={f} style={{ color: C.ink, marginBottom: 4 }}>• {f}</Sub>)}</>}
                <T>📚 Syllabus topics</T>{SUBJECT[s].topics.map((t) => <Sub key={t}>• {t}</Sub>)}
                <T>📘 किताबें (क्रम से)</T>{SUBJECT[s].books.map((b, i) => <Sub key={b}>{i + 1}. {b}</Sub>)}
                <T>💡 Tips</T>{SUBJECT[s].tips.map((b) => <Sub key={b}>• {b}</Sub>)}
                <Row>
                  <Half><Btn small label="✍️ Practice" onPress={() => nav.push('quiz', { ids: allQuestions(state.study).filter((q) => q.s === s).map((q) => q.id), title: SUBJECT[s].name })} /></Half>
                  <Half><Btn small kind="ghost" label="🤖 पूरे notes (AI)" onPress={() => nav.tab('ai', { name: 'tutor', params: { auto: true, seed: `UPSC CSE ${SUBJECT[s].name}: write complete, exam-oriented study notes in Hinglish covering: ${SUBJECT[s].topics.join('; ')}. For each topic give key concepts, facts/articles/dates to remember, frequently asked prelims areas, and 1 mains-style question with answer outline. Be accurate; if unsure of a fact, say so.` } })} /></Half>
                </Row>
              </View>
            )}
          </Card>
        );
      })}

      <Section>हर paper: syllabus, किताबें, तरीका</Section>
      {PAPERS.map((p) => <Item key={p.id} icon="📄" tint={AREA.study.color} title={p.name} sub={`${p.marks} · ${p.what}`} onPress={() => nav.push('upscPaper', { id: p.id })} />)}

      <Section>12 महीने का plan</Section>
      <Card>{PLAN_12M.map(([m, t]) => <View key={m} style={{ marginBottom: 8 }}><Text style={{ fontWeight: '800', color: AREA.study.color }}>{m}</Text><Sub style={{ color: C.ink }}>{t}</Sub></View>)}</Card>

      <Section>लिखने और हल करने के तरीके</Section>
      {FRAMEWORKS.map((f) => (
        <Card key={f.title}><T style={{ marginTop: 0 }}>{f.title}</T>{f.steps.map((s, i) => <Sub key={s} style={{ color: C.ink, marginBottom: 3 }}>{i + 1}. {s}</Sub>)}</Card>
      ))}
      <Item icon="🏗" tint={AREA.study.color} title="Civil Engineering optional (Paper I & II)" sub="Library में पूरा chapter index, नोट्स और practice" onPress={() => nav.push('course', { id: 'ias1' })} />
      <Item icon="✍️" tint={AREA.ai.color} title="Answer writing review" sub="अपना उत्तर लिखें: AI marks, कमियाँ और model outline देगा" onPress={() => nav.tab('ai', { name: 'tutor', params: { mode: 'answer' } })} />
      <Tip>रोज़ का नियम: अख़बार (1 घंटा) + 1 GS विषय + optional + कम से कम 1 mains answer।</Tip>
    </View>
  );
}

export function UpscPaper() {
  const nav = useNav();
  const p = PAPERS.find((x) => x.id === nav.route.params?.id)!;
  return (
    <View>
      <Header title={p.name} sub={p.marks} onBack={nav.pop} />
      <Card><Text style={{ fontSize: 15, color: C.ink, lineHeight: 22 }}>{p.what}</Text></Card>
      <Card><T style={{ marginTop: 0 }}>📚 Syllabus</T>{p.syllabus.map((s) => <Sub key={s} style={{ color: C.ink, marginBottom: 4 }}>• {s}</Sub>)}</Card>
      <Card><T style={{ marginTop: 0 }}>📘 किताबें / स्रोत</T>{p.books.map((s, i) => <Sub key={s} style={{ marginBottom: 3 }}>{i + 1}. {s}</Sub>)}</Card>
      <Card><T style={{ marginTop: 0 }}>🎯 कैसे तैयारी करें</T>{p.how.map((s) => <Sub key={s} style={{ color: C.ink, marginBottom: 4 }}>✓ {s}</Sub>)}</Card>
      <Btn kind="ghost" label="🤖 इस paper की 30-दिन की योजना (AI)" onPress={() => nav.tab('ai', { name: 'tutor', params: { auto: true, seed: `Make a detailed 30-day preparation plan in Hinglish for UPSC CSE "${p.name}" (${p.marks}). Syllabus: ${p.syllabus.join('; ')}. Include daily targets, sources, revision days, and answer-writing/MCQ practice.` } })} />
    </View>
  );
}

export function InterviewScreen() {
  const nav = useNav();
  const all = INTERVIEW.flatMap((c) => c.qs.map(([q, a]) => ({ cat: c.cat, q, a })));
  const [i, setI] = useState(() => Math.floor(Math.random() * all.length));
  const [show, setShow] = useState(false);
  const [sec, setSec] = useState(0);
  const [run, setRun] = useState(false);
  const t = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => { if (run) { t.current = setInterval(() => setSec((x) => x + 1), 1000); } return () => { if (t.current) clearInterval(t.current); }; }, [run]);
  const cur = all[i];
  const next = () => { setI((i + 1 + Math.floor(Math.random() * (all.length - 1))) % all.length); setShow(false); setSec(0); setRun(false); };
  return (
    <View>
      <Header title="🎤 Interview practice" sub="UPSC, PSU, PSC और job interviews के लिए" onBack={nav.pop} />
      <Card style={{ backgroundColor: AREA.study.soft }}>
        <Sub>{cur.cat}</Sub>
        <Text style={{ fontSize: 19, fontWeight: '800', color: C.ink, marginTop: 6, lineHeight: 27 }}>{cur.q}</Text>
        <Text style={{ fontSize: 28, fontWeight: '900', color: sec > 120 ? C.bad : AREA.study.color, marginTop: 10 }}>⏱ {Math.floor(sec / 60)}:{String(sec % 60).padStart(2, '0')}</Text>
        <Sub>ज़ोर से बोलकर उत्तर दें (1–2 मिनट)। फिर approach से मिलाएँ।</Sub>
        <Row>
          <Half><Btn label={run ? '⏸ रोकें' : '▶ बोलना शुरू'} onPress={() => setRun(!run)} /></Half>
          <Half><Btn kind="ghost" label={show ? 'Approach छिपाएँ' : '💡 Approach देखें'} onPress={() => setShow(!show)} /></Half>
        </Row>
        {show && <View style={{ backgroundColor: '#fff', borderRadius: 12, padding: 12, marginTop: 10 }}><Text style={{ color: C.ink, lineHeight: 21 }}>{cur.a}</Text></View>}
        <Btn kind="ghost" label="अगला सवाल →" onPress={next} />
      </Card>
      <Btn kind="good" label="🤖 AI के साथ पूरा mock interview" onPress={() => nav.tab('ai', { name: 'tutor', params: { auto: true, seed: 'Conduct a realistic UPSC Civil Services personality test (interview) with me, a civil engineering graduate. Act as a board of 5 members. Ask ONE question at a time, wait for my answer, then give brief feedback (content, balance, honesty, communication) and the next question. Mix DAF, engineering, current affairs, ethics and situational questions. Speak in Hinglish. Start with a greeting and the first question.' } })} />
      <Section>सभी सवाल</Section>
      {INTERVIEW.map((c) => (
        <Card key={c.cat}><T style={{ marginTop: 0 }}>{c.cat}</T>{c.qs.map(([q]) => <Pressable key={q} onPress={() => { setI(all.findIndex((x) => x.q === q)); setShow(false); setSec(0); }}><Sub style={{ color: C.ink, marginBottom: 5 }}>• {q}</Sub></Pressable>)}</Card>
      ))}
      <Note>DAF की हर line पर 5–10 सवाल खुद लिखें; यही interview का 50% होता है।</Note>
    </View>
  );
}
