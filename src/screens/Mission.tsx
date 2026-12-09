/* Mission 2027: personalised UPSC CSE 2027 plan (weekday 1.5 h + full weekends), Prelims → Mains → Interview. */
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Bar, Btn, Card, Header, Item, Note, Row, Half, Section, Stat, Sub, T, Tip } from '../ui';
import { useNav } from '../nav';
import { useStore } from '../store';
import { findChapter } from '../data/library';
import { DATES, PHASES, PLAN_CHAPTERS, STRATEGY, TREND, WEEKDAY, WEEKEND, WEEKS, daysTo, weekIndex } from '../data/mission2027';
import { dueChapters, firstRevision } from '../memory';
import { allQuestions } from '../study';
import { AREA, C } from '../theme';

const MON = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
const fmt = (d: string) => { const [, m, day] = d.split('-').map(Number); return `${day} ${MON[m - 1]}`; };

export function MissionScreen() {
  const nav = useNav();
  const { state, update } = useStore();
  const st = state.study;
  const learned = st.learned ?? {};
  const wi = weekIndex();
  const [sel, setSel] = useState(wi);
  const [open, setOpen] = useState('');
  const week = WEEKS[sel];
  const done = PLAN_CHAPTERS.filter((id) => learned[id]).length;
  const pct = (done / PLAN_CHAPTERS.length) * 100;
  const expected = WEEKS.slice(0, wi).flatMap((w) => w.ch).length;
  const behind = Math.max(0, expected - done);
  const due = dueChapters(st).length;
  const nextCh = WEEKS[wi].ch.find((id) => !learned[id]) ?? PLAN_CHAPTERS.find((id) => !learned[id]);
  const toggle = (id: string) => update((s) => {
    const l = { ...(s.study.learned ?? {}) }, rv = { ...(s.study.chrev ?? {}) };
    if (l[id]) { delete l[id]; delete rv[id]; } else { l[id] = Date.now(); rv[id] = firstRevision(); }
    return { ...s, study: { ...s.study, learned: l, chrev: rv } };
  });
  const weekQs = (w: typeof week) => {
    const subj = new Set(w.ch.map((id) => findChapter(id)?.course.s).filter(Boolean));
    return allQuestions(st).filter((q) => subj.has(q.s)).slice(0, 20).map((q) => q.id);
  };

  return (
    <View>
      <Header title="🎯 Mission 2027" sub="UPSC CSE 2027 · Prelims पहले, फिर Mains, फिर Interview" onBack={nav.pop} />
      <Card style={{ backgroundColor: AREA.study.soft }}>
        <Row>
          <Stat label="Form आख़िरी दिन" value={daysTo(DATES.applyBy) > 0 ? `${daysTo(DATES.applyBy)} दिन` : 'बंद'} color={daysTo(DATES.applyBy) <= 14 ? C.bad : C.ink} />
          <Stat label="Prelims (23 May)" value={`${Math.max(0, daysTo(DATES.prelims))} दिन`} color={AREA.study.color} />
          <Stat label="Mains (20 Aug)" value={`${Math.max(0, daysTo(DATES.mains))} दिन`} />
        </Row>
        <Sub style={{ marginTop: 6 }}>Notification {fmt(DATES.notification)} · Form {fmt(DATES.applyBy)} तक · तारीख़ें UPSC calendar 2027 से; notification से मिलाएँ।</Sub>
      </Card>

      <Card>
        <Row style={{ justifyContent: 'space-between' }}><T style={{ marginTop: 0 }}>Prelims plan की प्रगति</T><Sub>{done}/{PLAN_CHAPTERS.length} chapters</Sub></Row>
        <Bar pct={pct} color={AREA.study.color} />
        {behind > 0 ? <Sub style={{ color: C.bad, marginTop: 6 }}>⚠ Plan से {behind} chapter पीछे। इस शनिवार इन्हें पूरा करें।</Sub> : <Sub style={{ color: C.good, marginTop: 6 }}>✓ Plan के हिसाब से चल रहे हैं।</Sub>}
        {nextCh && <Btn label={`▶ आज पढ़ें: ${findChapter(nextCh)?.chapter.title}`} onPress={() => nav.push('chapter', { id: nextCh })} />}
        {due > 0 && <Btn kind="good" label={`🧠 पहले revision: ${due} chapter`} onPress={() => nav.push('revise')} />}
      </Card>

      <Section>हफ़्ता {week.n} / {WEEKS.length} · {fmt(week.start)} से</Section>
      <Row>
        <Half><Btn small kind="ghost" disabled={sel === 0} label="‹ पिछला" onPress={() => setSel(sel - 1)} /></Half>
        <Half>{sel !== wi ? <Btn small kind="ghost" label="इस हफ़्ते" onPress={() => setSel(wi)} /> : <Btn small kind="ghost" disabled label="इस हफ़्ते ✓" onPress={() => {}} />}</Half>
        <Half><Btn small kind="ghost" disabled={sel === WEEKS.length - 1} label="अगला ›" onPress={() => setSel(sel + 1)} /></Half>
      </Row>
      <Card style={{ borderLeftWidth: 5, borderLeftColor: AREA.study.color }}>
        <Sub>{PHASES.find((p) => p.id === week.phase)?.name}</Sub>
        <Text style={{ fontSize: 18, fontWeight: '900', color: C.ink, marginTop: 2 }}>{week.focus}</Text>
        {week.ch.length > 0 && <T>📗 Chapters (सोम–शुक्र रोज़ लगभग 1; CSAT वाला रविवार को)</T>}
        {week.ch.map((id) => {
          const f = findChapter(id);
          if (!f) return null;
          return (
            <View key={id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 7, borderBottomWidth: 1, borderColor: '#EEF2F7' }}>
              <Pressable hitSlop={10} onPress={() => toggle(id)} style={{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: learned[id] ? C.good : '#E2E8F0', marginRight: 10 }}>
                <Text style={{ color: learned[id] ? '#fff' : C.sub, fontWeight: '900' }}>{learned[id] ? '✓' : '○'}</Text>
              </Pressable>
              <Pressable style={{ flex: 1 }} onPress={() => nav.push('chapter', { id })}>
                <Text style={{ fontWeight: '800', color: C.ink, fontSize: 15 }}>{f.chapter.title}</Text>
                <Sub>{f.course.icon} {f.course.name.replace('Prelims: ', '')} ›</Sub>
              </Pressable>
            </View>
          );
        })}
        {week.extra.length > 0 && <><T>📌 इस हफ़्ते और</T>{week.extra.map((e) => <Sub key={e} style={{ color: C.ink, marginBottom: 3 }}>• {e}</Sub>)}</>}
        {week.ch.length > 0 && <Btn small label="✍️ इस हफ़्ते का test (20 सवाल)" onPress={() => nav.push('quiz', { ids: weekQs(week), title: `हफ़्ता ${week.n} test` })} />}
        {week.phase !== 'A' && <Btn small kind="ghost" label="📝 GS Prelims mock (full: 100 सवाल, 2 घंटे)" onPress={() => { update((s) => ({ ...s, study: { ...s.study, examId: 'upscpre' } })); nav.push('mock'); }} />}
        {week.n >= 5 && <Btn small kind="ghost" label="🧮 CSAT mock (qualifying 66.67/200)" onPress={() => { update((s) => ({ ...s, study: { ...s.study, examId: 'upsccsat' } })); nav.push('mock'); }} />}
      </Card>

      <Section>रोज़ का ढाँचा</Section>
      <Card>
        <T style={{ marginTop: 0 }}>🏢 सोमवार–शुक्रवार (~1.5 घंटे)</T>
        {WEEKDAY.map(([k, v]) => <Row key={k} style={{ paddingVertical: 4 }}><Text style={{ width: 120, fontWeight: '800', color: AREA.study.color, fontSize: 13 }}>{k}</Text><Sub style={{ flex: 1, color: C.ink }}>{v}</Sub></Row>)}
        {WEEKEND.map((d) => (
          <View key={d.day}>
            <T>🗓 {d.day}</T>
            {d.slots.map(([k, v]) => <Row key={k} style={{ paddingVertical: 3 }}><Text style={{ width: 92, fontWeight: '800', color: AREA.study.color, fontSize: 13 }}>{k}</Text><Sub style={{ flex: 1, color: C.ink }}>{v}</Sub></Row>)}
          </View>
        ))}
      </Card>

      <Section>Prelims में कहाँ से कितने सवाल (2020–25 औसत)</Section>
      <Card>
        {TREND.map((t) => (
          <Pressable key={t.area} onPress={() => t.course && nav.push('course', { id: t.course })} style={{ marginBottom: 8 }}>
            <Row style={{ justifyContent: 'space-between' }}><Text style={{ color: C.ink, fontWeight: '700', fontSize: 14, flex: 1 }}>{t.area}</Text><Text style={{ fontWeight: '900', color: AREA.study.color }}>~{Math.round(t.avg)}</Text></Row>
            <Bar pct={(t.avg / 17) * 100} color={AREA.study.color} h={6} />
          </Pressable>
        ))}
        <Note>स्रोत: SuperKalam का PYQ विश्लेषण (2020–2025); अलग संस्थान subjects को थोड़ा अलग गिनते हैं। Current affairs इन्हीं subjects के अंदर आते हैं।</Note>
      </Card>

      <Section>तीनों phases</Section>
      <Card>{PHASES.map((p) => <View key={p.id} style={{ marginBottom: 8 }}><Text style={{ fontWeight: '900', color: AREA.study.color }}>{p.name} · {p.range}</Text><Sub style={{ color: C.ink }}>{p.goal}</Sub></View>)}</Card>

      <Section>पूरी रणनीति</Section>
      {STRATEGY.map((s) => (
        <Card key={s.title}>
          <Pressable onPress={() => setOpen(open === s.title ? '' : s.title)}><Row style={{ justifyContent: 'space-between', alignItems: 'center' }}><Text style={{ fontSize: 16, fontWeight: '900', color: C.ink, flex: 1 }}>{s.icon} {s.title}</Text><Text style={{ color: C.sub }}>{open === s.title ? '▲' : '▼'}</Text></Row></Pressable>
          {open === s.title && s.points.map((p) => <Sub key={p} style={{ color: C.ink, lineHeight: 22, marginTop: 6 }}>• {p}</Sub>)}
        </Card>
      ))}

      <Section>सभी हफ़्ते</Section>
      {WEEKS.map((w, i) => {
        const d = w.ch.filter((id) => learned[id]).length;
        return <Item key={w.n} icon={i < wi ? (d === w.ch.length ? '✅' : '⚠️') : i === wi ? '▶️' : '📅'} title={`हफ़्ता ${w.n} · ${fmt(w.start)}`} sub={`${w.focus}${w.ch.length ? ` · ${d}/${w.ch.length}` : ''}`} onPress={() => setSel(i)} />;
      })}
      <Item icon="🧠" title="याद रखने का पक्का तरीका" sub="समझो → याद करो → दोहराओ → लगाओ" onPress={() => nav.push('method')} />
      <Item icon="🇮🇳" title="IAS Hub: हर paper, किताबें, interview" sub="Mains और interview की पूरी जानकारी" onPress={() => nav.push('upsc')} />
      <Tip>यह plan आपकी जानकारी के आधार पर है: General category, 2027 आख़िरी attempt, office के दिन 1–2 घंटे, शनिवार–रविवार छुट्टी। अगर हफ़्ता छूट जाए तो घबराएँ नहीं: अगले शनिवार उसे पूरा करें, plan आगे न खिसकाएँ।</Tip>
    </View>
  );
}
