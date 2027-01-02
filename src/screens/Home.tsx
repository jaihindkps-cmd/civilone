import React, { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Bar, Card, Field, Grid, Item, Row, Section, Stat, Sub, Tile, Tip } from '../ui';
import { CALCS, CUSTOM } from '../calcs';
import { GLOSSARY } from '../help';
import { SUBJECTS } from '../data/subjects';
import { EXAMS } from '../data/exams';
import { COURSES, CHAPTER_COUNT } from '../data/library';
import { useNav } from '../nav';
import { useStore } from '../store';
import { EXAM } from '../data/exams';
import { SUBJECT } from '../data/subjects';
import { dueIds, isTgt, isUpsc, readiness, streak, studyPlan, subjectStats } from '../study';
import { MissionToday } from './Mission';
import { TgtToday } from './Tgt';
import { STAGES } from '../data/lifecycle';
import { workAlerts, stageProgress } from './Works';
import { inr, f } from '../eng/core';
import { AREA, C, SHADOW } from '../theme';

export default function Home() {
  const nav = useNav();
  const { state } = useStore();
  const st = state.study;
  const role = state.profile.role;
  const stats = useMemo(() => subjectStats(st), [st]);
  const plan = useMemo(() => studyPlan(st, 1), [st]);
  const ready = readiness(stats);
  const due = dueIds(st.srs).length;
  const bidding = state.works.filter((w) => STAGES.findIndex((s) => s.id === w.stage) <= 6);
  const running = state.works.filter((w) => STAGES.findIndex((s) => s.id === w.stage) >= 7);
  const alerts = state.works.flatMap((w) => workAlerts(w).map((a) => ({ id: w.id, t: a, n: w.name })));
  const hr = new Date().getHours();
  const greet = hr < 12 ? 'सुप्रभात' : hr < 17 ? 'नमस्ते' : 'शुभ संध्या';
  const studentFirst = role === 'student';
  const [q, setQ] = useState('');
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return [];
    const has = (...xs: (string | undefined)[]) => xs.some((x) => x?.toLowerCase().includes(t));
    const out: { k: string; icon: string; title: string; sub: string; go: () => void }[] = [];
    CUSTOM.filter((c) => has(c.title, c.desc)).forEach((c) => out.push({ k: 'c' + c.id, icon: '🧮', title: c.title, sub: 'Calculator · ' + c.desc, go: () => nav.tab('calc', { name: c.id }) }));
    CALCS.filter((c) => has(c.title, c.desc, c.id)).forEach((c) => out.push({ k: 'f' + c.id, icon: '🧮', title: c.title, sub: 'Calculator', go: () => nav.tab('calc', { name: 'calcForm', params: { id: c.id } }) }));
    state.works.filter((w) => has(w.name, w.client)).forEach((w) => out.push({ k: 'w' + w.id, icon: '🏗', title: w.name, sub: 'आपका work · ' + w.client, go: () => nav.tab('works', { name: 'work', params: { id: w.id } }) }));
    GLOSSARY.filter(([a, b]) => has(a, b)).forEach(([a, b]) => out.push({ k: 'g' + a, icon: '📖', title: a, sub: b, go: () => nav.push('glossary') }));
    SUBJECTS.filter((x) => has(x.name, x.hi, ...x.topics)).forEach((x) => out.push({ k: 's' + x.id, icon: x.icon, title: x.name, sub: 'Subject · syllabus, books, practice', go: () => nav.tab('study', { name: 'subject', params: { s: x.id } }) }));
    COURSES.forEach((c) => c.chapters.filter((ch) => has(ch.title)).slice(0, 2).forEach((ch) => out.push({ k: 'l' + ch.id, icon: '📚', title: ch.title, sub: `Library · ${c.name}`, go: () => nav.tab('study', { name: 'chapter', params: { id: ch.id } }) })));
    EXAMS.filter((e) => has(e.name, e.short, e.body)).forEach((e) => out.push({ k: 'e' + e.id, icon: '🏛', title: e.name, sub: 'Exam pattern और strategy', go: () => nav.tab('study', { name: 'exam', params: { id: e.id } }) }));
    return out.slice(0, 14);
  }, [q, state.works]);

  const studyCard = isUpsc(st.examId) ? <View key="study"><MissionToday /></View> : isTgt(st.examId) ? <View key="study"><TgtToday /></View> : (
    <Pressable accessibilityRole="button" key="study" onPress={() => nav.tab('study')}>
      <Card style={{ borderLeftWidth: 5, borderLeftColor: AREA.study.color }}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 17, fontWeight: '900', color: C.ink, flex: 1 }}>🎓 आज की पढ़ाई · {EXAM[st.examId]?.short}</Text>
          <Text style={{ color: AREA.study.color, fontWeight: '800' }}>खोलें ›</Text>
        </Row>
        <Row style={{ marginTop: 6 }}>
          <Stat label="तैयारी" value={st.attempts.length >= 10 ? `${f(ready, 0)}%` : '—'} color={st.attempts.length < 10 ? C.mute : ready >= 60 ? C.good : ready >= 35 ? C.warn : C.bad} />
          <Stat label="लगातार दिन" value={`🔥 ${streak(st.studied)}`} />
          <Stat label="दोहराना है" value={String(due)} />
        </Row>
        {plan.plan[0]?.blocks.slice(0, 2).map((b) => <Sub key={b.s}>▸ {SUBJECT[b.s].name}: {b.min} मिनट</Sub>)}
      </Card>
    </Pressable>
  );
  const worksCard = (
    <Pressable accessibilityRole="button" key="works" onPress={() => nav.tab('works')}>
      <Card style={{ borderLeftWidth: 5, borderLeftColor: AREA.works.color }}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 17, fontWeight: '900', color: C.ink, flex: 1 }}>🏗 मेरे Tender / काम</Text>
          <Text style={{ color: AREA.works.color, fontWeight: '800' }}>खोलें ›</Text>
        </Row>
        {state.works.length === 0 ? <Sub style={{ marginTop: 6 }}>अभी कोई काम नहीं। Tap करके पहला tender जोड़ें या Demo देखें।</Sub> : (
          <>
            <Row style={{ marginTop: 6 }}><Stat label="Bid चल रही" value={String(bidding.length)} /><Stat label="Pipeline" value={inr(bidding.reduce((s, w) => s + w.estimate, 0))} /><Stat label="चालू काम" value={String(running.length)} /></Row>
            {state.works.slice(0, 2).map((w) => { const si = STAGES.findIndex((s) => s.id === w.stage); return (
              <View key={w.id} style={{ marginTop: 6 }}><Sub>{w.name} · चरण {si + 1}/13 {STAGES[si]?.name}</Sub><Bar pct={((si + stageProgress(w, w.stage).pct / 100) / 13) * 100} h={5} color={AREA.works.color} /></View>
            ); })}
          </>
        )}
      </Card>
    </Pressable>
  );
  const quick: [string, () => void][] = studentFirst
    ? [['▶ Practice', () => nav.tab('study')], ['📝 Mock test', () => nav.tab('study', { name: 'mock' })], ['🧮 Calculator', () => nav.tab('calc')]]
    : [['+ नया Tender', () => nav.tab('works')], ['📏 BBS', () => nav.tab('calc', { name: 'bbs' })], ['🧮 Calculator', () => nav.tab('calc')]];

  return (
    <View>
      <View style={{ backgroundColor: C.brand, borderRadius: 22, padding: 18, marginBottom: 14, ...SHADOW }}>
        <Text style={{ color: '#C7D7FE', fontSize: 14 }}>{greet}{state.name ? `, ${state.name}` : ''} 👋</Text>
        <Text style={{ color: '#fff', fontSize: 24, fontWeight: '900', marginTop: 2 }}>आज क्या करना है?</Text>
        <View style={{ flexDirection: 'row', marginTop: 12, gap: 8 }}>
          {quick.map(([l, fn]) => (
            <Pressable accessibilityRole="button" key={l} onPress={fn} style={{ flex: 1, backgroundColor: '#ffffff26', borderRadius: 12, paddingVertical: 11, alignItems: 'center' }}>
              <Text style={{ color: '#fff', fontWeight: '800', fontSize: 13 }}>{l}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Field label="" value={q} onChange={setQ} placeholder="🔎 कुछ भी खोजें: footing, EMD, SSD, soil, GATE…" />
      {q.trim().length >= 2 && (
        <View style={{ marginBottom: 8 }}>
          {hits.length ? hits.map((h) => <Item key={h.k} icon={h.icon} title={h.title} sub={h.sub} onPress={() => { setQ(''); h.go(); }} />) : <Sub style={{ textAlign: 'center', marginBottom: 10 }}>“{q}” से कुछ नहीं मिला। दूसरा शब्द आज़माएँ।</Sub>}
        </View>
      )}
      {alerts.length > 0 && (
        <Card style={{ backgroundColor: C.warnSoft }}>
          <Text style={{ fontWeight: '900', color: '#78350F', marginBottom: 4 }}>⚠️ ध्यान दें ({alerts.length})</Text>
          {alerts.slice(0, 4).map((a) => <Pressable accessibilityRole="button" key={a.id + a.t} onPress={() => nav.tab('works', { name: 'work', params: { id: a.id } })}><Sub style={{ color: '#78350F' }}>• {a.n}: {a.t}</Sub></Pressable>)}
        </Card>
      )}
      {!state.account.token && state.works.length + st.attempts.length > 5 && (
        <Pressable accessibilityRole="button" onPress={() => nav.push('settings')}><Tip>आपका data सिर्फ़ इस फ़ोन में है। ⚙️ Settings में Backup लें या login करें ›</Tip></Pressable>
      )}

      {studentFirst ? [studyCard, worksCard] : [worksCard, studyCard]}

      <Section>सबसे ज़्यादा इस्तेमाल</Section>
      <Grid>
        <Tile icon="📏" title="BBS" sub="सरियों की cutting length व वज़न" color={AREA.calc.color} onPress={() => nav.tab('calc', { name: 'bbs' })} />
        <Tile icon="🧱" title="Concrete / ईंट" sub="Cement bags, रेत, गिट्टी" color={AREA.calc.color} onPress={() => nav.tab('calc', { name: 'calcForm', params: { id: 'concrete' } })} />
        <Tile icon="📊" title="Beam diagram" sub="SFD, BMD, deflection" color={AREA.calc.color} onPress={() => nav.tab('calc', { name: 'beam' })} />
        <Tile icon="🏢" title="Footing design" sub="IS 456: size, depth, steel" color={AREA.calc.color} onPress={() => nav.tab('calc', { name: 'calcForm', params: { id: 'rccfoot' } })} />
        <Tile icon="🧾" title="Rate analysis" sub="किसी item का rate निकालें" color={AREA.works.color} onPress={() => nav.tab('calc', { name: 'rate' })} />
        <Tile icon="✉️" title="Letter / Report" sub="EOT, MoM, RFI (AI)" color={AREA.ai.color} onPress={() => nav.tab('ai', { name: 'docgen' })} />
      </Grid>

      <Pressable accessibilityRole="button" onPress={() => nav.tab('study', { name: 'library' })}>
        <Card style={{ backgroundColor: AREA.study.soft, flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ fontSize: 34, marginRight: 12 }}>📚</Text>
          <View style={{ flex: 1 }}><Text style={{ fontSize: 17, fontWeight: '900', color: AREA.study.color }}>Civil Library</Text><Sub style={{ color: C.ink }}>B.Tech · M.Tech · PhD · MBA · IAS: {CHAPTER_COUNT} chapters, नोट्स + AI lecture (हिंदी/English)</Sub></View>
          <Text style={{ color: AREA.study.color, fontSize: 22 }}>›</Text>
        </Card>
      </Pressable>

      <Section>मदद</Section>
      <Item icon="📖" tint={C.brand} title="शब्दकोश" sub="EMD, PG, EOT, LD, SPI, BBS… आसान भाषा में" onPress={() => nav.push('glossary')} />
      <Item icon="🏛" tint={AREA.study.color} title="सभी civil exams" sub="GATE · ESE · SSC JE · RRB JE · State AE/JE · IAS optional" onPress={() => nav.tab('study', { name: 'exams' })} />
      <Item icon="⚙️" tint={C.sub} title="Settings" sub="Backup, login/sync, reminders, role बदलें" onPress={() => nav.push('settings')} />
      <Sub style={{ textAlign: 'center', marginTop: 8, color: C.mute }}>हर screen पर ऊपर ❓ दबाकर समझें कि वह क्या करती है।</Sub>
    </View>
  );
}
