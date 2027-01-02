/* Mission 2027: personalised UPSC CSE 2027 plan (weekday 1.5 h + full weekends), Prelims → Mains → Interview. */
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { MAINS_WEEKS, PAPER_INFO, MainsQ } from '../data/mains';
import { ALL_MAINS as MAINS_QS } from '../data/mains_all';
import { Bar, Btn, Card, Chips, Header, Item, Note, Row, Half, Section, Stat, Sub, T, Tip } from '../ui';
import { useNav } from '../nav';
import { useStore } from '../store';
import { findChapter } from '../data/library';
import { DATES, PHASES, PLAN_CHAPTERS, STRATEGY, TREND, WEEKDAY, WEEKEND, WEEKS, daysTo, weekIndex } from '../data/mission2027';
import { dueChapters, firstRevision } from '../memory';
import { weeklyProgress, weeklyTest } from '../study';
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
  const weekQs = (w: typeof week) => weeklyTest(st, w, (id) => findChapter(id)?.course.s).map((q) => q.id);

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
        <Btn small kind={st.formDone ? 'good' : 'ghost'} label={st.formDone ? '✓ Form भर दिया (form reminders बंद)' : '📝 Form भर दिया? यहाँ दबाएँ'} onPress={() => update((s) => ({ ...s, study: { ...s.study, formDone: !s.study.formDone } }))} />
        {!st.formDone && <Sub>Form की याद: 13, 26 और 31 Jan को notification (Settings में reminders चालू हों)।</Sub>}
      </Card>

      <Card>
        <Row style={{ justifyContent: 'space-between' }}><T style={{ marginTop: 0 }}>Prelims plan की प्रगति</T><Sub>{done}/{PLAN_CHAPTERS.length} chapters</Sub></Row>
        <Bar pct={pct} color={AREA.study.color} />
        {behind > 0 ? <Sub style={{ color: C.bad, marginTop: 6 }}>⚠ Plan से {behind} chapter पीछे। इस शनिवार इन्हें पूरा करें।</Sub> : <Sub style={{ color: C.good, marginTop: 6 }}>✓ Plan के हिसाब से चल रहे हैं।</Sub>}
        {nextCh && <Btn label={`▶ आज पढ़ें: ${findChapter(nextCh)?.chapter.title}`} onPress={() => nav.push('chapter', { id: nextCh })} />}
        {due > 0 && <Btn kind="good" label={`🧠 पहले revision: ${due} chapter`} onPress={() => nav.push('revise')} />}
        <Btn kind="ghost" label="📰 आज का current affairs (20 मिनट)" onPress={() => nav.push('news')} />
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
              <Pressable accessibilityRole="button" hitSlop={10} onPress={() => toggle(id)} style={{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: learned[id] ? C.good : '#E2E8F0', marginRight: 10 }}>
                <Text style={{ color: learned[id] ? '#fff' : C.sub, fontWeight: '900' }}>{learned[id] ? '✓' : '○'}</Text>
              </Pressable>
              <Pressable accessibilityRole="button" style={{ flex: 1 }} onPress={() => nav.push('chapter', { id })}>
                <Text style={{ fontWeight: '800', color: C.ink, fontSize: 15 }}>{f.chapter.title}</Text>
                <Sub>{f.course.icon} {f.course.name.replace('Prelims: ', '')} ›</Sub>
              </Pressable>
            </View>
          );
        })}
        {week.extra.length > 0 && <><T>📌 इस हफ़्ते और</T>{week.extra.map((e) => <Sub key={e} style={{ color: C.ink, marginBottom: 3 }}>• {e}</Sub>)}</>}
        {week.ch.length > 0 && <Btn small label="✍️ इस हफ़्ते का test (20 सवाल)" onPress={() => nav.push('quiz', { ids: weekQs(week), title: `हफ़्ता ${week.n} test` })} />}
        {week.phase !== 'A' && <Row>{[1, 2, 3].map((n) => <Half key={n}><Btn small kind="ghost" label={`📄 Paper ${n}`} onPress={() => nav.push('mock', { exam: 'upscpre', paper: n })} /></Half>)}</Row>}
        {week.phase !== 'A' && <Btn small kind="ghost" label="📝 GS Prelims mock (full: 100 सवाल, 2 घंटे)" onPress={() => nav.push('mock', { exam: 'upscpre', full: true })} />}
        {week.n >= 5 && <Btn small kind="ghost" label="🧮 CSAT mock (qualifying 66.67/200)" onPress={() => nav.push('mock', { exam: 'upsccsat' })} />}
        {week.phase !== 'A' && <Row>{[1, 2, 3].map((n) => <Half key={n}><Btn small kind="ghost" label={`🧮 CSAT ${n}`} onPress={() => nav.push('mock', { exam: 'upsccsat', paper: n })} /></Half>)}</Row>}
      </Card>

      {(() => {
        const wp = weeklyProgress(st, WEEKS);
        if (!wp.length) return null;
        return (
          <>
            <Section>हफ़्ते-दर-हफ़्ता प्रगति</Section>
            <Card>
              {wp.map((w) => (
                <View key={w.n} style={{ marginBottom: 8 }}>
                  <Row style={{ justifyContent: 'space-between' }}>
                    <Text style={{ fontWeight: '800', color: C.ink, fontSize: 13 }}>हफ़्ता {w.n}</Text>
                    <Sub>{w.planned ? `${w.done}/${w.planned} chapters` : 'revision/tests'}{w.mock !== null ? ` · mock ${w.mock}%` : ''}</Sub>
                  </Row>
                  {w.planned > 0 && <Bar pct={(w.done / w.planned) * 100} color={w.done >= w.planned ? C.good : AREA.study.color} h={6} />}
                  {w.mock !== null && <Bar pct={w.mock} color={w.mock >= 50 ? C.good : C.warn} h={4} />}
                </View>
              ))}
              <Sub>ऊपर की पट्टी: chapters पूरे; नीचे की: उस हफ़्ते का सबसे अच्छा UPSC mock (%)। Mocks में 50%+ (100 में से ~105 अंक) का लक्ष्य।</Sub>
            </Card>
          </>
        );
      })()}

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
          <Pressable accessibilityRole="button" key={t.area} onPress={() => t.course && nav.push('course', { id: t.course })} style={{ marginBottom: 8 }}>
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
          <Pressable accessibilityRole="button" onPress={() => setOpen(open === s.title ? '' : s.title)}><Row style={{ justifyContent: 'space-between', alignItems: 'center' }}><Text style={{ fontSize: 16, fontWeight: '900', color: C.ink, flex: 1 }}>{s.icon} {s.title}</Text><Text style={{ color: C.sub }}>{open === s.title ? '▲' : '▼'}</Text></Row></Pressable>
          {open === s.title && s.points.map((p) => <Sub key={p} style={{ color: C.ink, lineHeight: 22, marginTop: 6 }}>• {p}</Sub>)}
        </Card>
      ))}

      <Section>सभी हफ़्ते</Section>
      {WEEKS.map((w, i) => {
        const d = w.ch.filter((id) => learned[id]).length;
        return <Item key={w.n} icon={i < wi ? (d === w.ch.length ? '✅' : '⚠️') : i === wi ? '▶️' : '📅'} title={`हफ़्ता ${w.n} · ${fmt(w.start)}`} sub={`${w.focus}${w.ch.length ? ` · ${d}/${w.ch.length}` : ''}`} onPress={() => setSel(i)} />;
      })}
      <Item icon="✍️" title="Mains answer writing + 13 हफ़्ते का Mains plan" sub={`${MAINS_QS.length} सवाल (GS1–4, Essay, Optional) · structure के साथ`} onPress={() => nav.push('mainsPractice')} />
      <Item icon="🧠" title="याद रखने का पक्का तरीका" sub="समझो → याद करो → दोहराओ → लगाओ" onPress={() => nav.push('method')} />
      <Item icon="🇮🇳" title="IAS Hub: हर paper, किताबें, interview" sub="Mains और interview की पूरी जानकारी" onPress={() => nav.push('upsc')} />
      <Tip>यह plan आपकी जानकारी के आधार पर है: General category, 2027 आख़िरी attempt, office के दिन 1–2 घंटे, शनिवार–रविवार छुट्टी। अगर हफ़्ता छूट जाए तो घबराएँ नहीं: अगले शनिवार उसे पूरा करें, plan आगे न खिसकाएँ।</Tip>
    </View>
  );
}

/* ---------------- Mains answer-writing practice ---------------- */

const words = (q: MainsQ) => (q.paper === 'Essay' ? '1000–1200 शब्द' : q.marks >= 15 ? '250 शब्द' : '150 शब्द');
const mins = (q: MainsQ) => (q.paper === 'Essay' ? 90 : Math.round(q.marks * 0.72));

export function MainsPracticeScreen() {
  const nav = useNav();
  const { state, update } = useStore();
  const done = state.study.mainsDone ?? {};
  const [paper, setPaper] = useState('आज');
  const [open, setOpen] = useState<string | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const dayN = Math.floor(Date.now() / 86400000);
  const todays = [0, 1, 2].map((k) => MAINS_QS[(dayN * 3 + k) % MAINS_QS.length]);
  const list = paper === 'आज' ? todays : MAINS_QS.filter((q) => q.paper === paper);
  const mark = (id: string) => update((s) => ({ ...s, study: { ...s.study, mainsDone: { ...(s.study.mainsDone ?? {}), [id]: Date.now() } } }));
  return (
    <View>
      <Header title="✍️ Mains answer writing" sub={`${MAINS_QS.length} सवाल · ${Object.keys(done).length} लिखे`} onBack={nav.pop} />
      <Tip>तरीका: (1) काग़ज़ पर टाइमर लगाकर ख़ुद लिखें, (2) फिर “Structure देखें” से मिलाएँ, (3) छूटे points पर निशान लगाएँ। Prelims तक हफ़्ते में 2, Prelims के बाद रोज़ 3 answers।</Tip>
      <Chips options={['आज', 'GS1', 'GS2', 'GS3', 'GS4', 'Essay', 'Optional']} value={paper} onChange={setPaper} />
      {paper !== 'आज' && <Sub style={{ marginBottom: 6 }}>{PAPER_INFO[paper as MainsQ['paper']]}</Sub>}
      {list.map((q) => {
        const isOpen = open === q.id;
        const got = q.points.filter((_, k) => checked[`${q.id}-${k}`]).length;
        return (
          <Card key={q.id} style={{ borderLeftWidth: 4, borderLeftColor: done[q.id] ? C.good : AREA.study.color }}>
            <Sub>{q.paper} · {q.marks} marks · {words(q)} · ⏱ {mins(q)} मिनट {done[q.id] ? '· ✓ लिखा' : ''}</Sub>
            <Text selectable style={{ fontSize: 16, fontWeight: '800', color: C.ink, lineHeight: 23, marginTop: 4 }}>{q.q}</Text>
            {!isOpen ? <Btn small kind="ghost" label="लिख लिया → Structure देखें" onPress={() => setOpen(q.id)} /> : (
              <>
                <T>✅ अच्छे answer में ये होना चाहिए (जो लिखा, उस पर निशान)</T>
                {q.points.map((p, k) => {
                  const key = `${q.id}-${k}`;
                  return (
                    <Pressable accessibilityRole="button" key={key} onPress={() => setChecked({ ...checked, [key]: !checked[key] })} style={{ flexDirection: 'row', paddingVertical: 5 }}>
                      <Text style={{ width: 24, fontSize: 16, color: checked[key] ? C.good : C.sub }}>{checked[key] ? '☑' : '☐'}</Text>
                      <Text style={{ flex: 1, color: C.ink, fontSize: 14.5, lineHeight: 21 }}>{p}</Text>
                    </Pressable>
                  );
                })}
                <Note>🔑 Keywords: {q.keys}</Note>
                <Sub style={{ marginTop: 4 }}>आपने {got}/{q.points.length} points लिखे। {got >= q.points.length - 1 ? 'बहुत अच्छा!' : 'छूटे points को एक बार फिर से लिखें। यही आदत marks बढ़ाती है।'}</Sub>
                <Row>
                  <Half><Btn small kind="good" label={done[q.id] ? '✓ Done' : '✓ Done मार्क करें'} onPress={() => mark(q.id)} /></Half>
                  <Half><Btn small kind="ghost" label="🤖 AI से जाँच" onPress={() => nav.tab('ai', { name: 'tutor', params: { mode: 'answer', q: q.q, marks: String(q.marks), points: q.points } })} /></Half>
                </Row>
              </>
            )}
          </Card>
        );
      })}
      <Section>Prelims के बाद: Mains के 13 हफ़्ते</Section>
      {MAINS_WEEKS.map((w) => (
        <Card key={w.n}>
          <Text style={{ fontWeight: '900', color: AREA.study.color }}>हफ़्ता {w.n} · {fmt(w.start)} · {w.focus}</Text>
          {w.tasks.map((t) => <Sub key={t} style={{ color: C.ink, marginTop: 2 }}>• {t}</Sub>)}
        </Card>
      ))}
    </View>
  );
}

/** Compact "today" card for UPSC aspirants (Home + Study): one plan only — Mission 2027. */
export function MissionToday() {
  const nav = useNav();
  const { state } = useStore();
  const st = state.study;
  const learned = st.learned ?? {};
  const wi = weekIndex();
  const w = WEEKS[wi];
  const nextCh = w.ch.find((id) => !learned[id]) ?? PLAN_CHAPTERS.find((id) => !learned[id]);
  const due = dueChapters(st).length;
  const expected = WEEKS.slice(0, wi).flatMap((x) => x.ch).length;
  const behind = Math.max(0, expected - PLAN_CHAPTERS.filter((id) => learned[id]).length);
  const formLeft = !st.formDone && daysTo(DATES.applyBy) >= 0;
  return (
    <Card style={{ backgroundColor: AREA.study.soft, borderLeftWidth: 5, borderLeftColor: AREA.study.color }}>
      <Text style={{ fontSize: 17, fontWeight: '900', color: C.ink }}>🎯 आज: Mission 2027 · हफ़्ता {w.n}</Text>
      <Sub>{w.focus} · Prelims में {Math.max(0, daysTo(DATES.prelims))} दिन</Sub>
      {formLeft && <Note>📝 UPSC form: {daysTo(DATES.notification) > 0 ? `notification ${daysTo(DATES.notification)} दिन में (13 Jan)` : `आख़िरी दिन 2 Feb (${daysTo(DATES.applyBy)} दिन)`}</Note>}
      {behind > 0 && <Sub style={{ color: C.bad }}>⚠ Plan से {behind} chapter पीछे</Sub>}
      {nextCh && <Btn label={`▶ ${findChapter(nextCh)?.chapter.title}`} onPress={() => nav.push('chapter', { id: nextCh })} />}
      {due > 0 && <Btn kind="good" small label={`🧠 पहले revision: ${due} chapter`} onPress={() => nav.push('revise')} />}
      <Row>
        <Half><Btn small kind="ghost" label="📰 Current affairs" onPress={() => nav.push('news')} /></Half>
        <Half><Btn small kind="ghost" label="🎯 पूरा Mission" onPress={() => nav.push('mission')} /></Half>
      </Row>
    </Card>
  );
}
