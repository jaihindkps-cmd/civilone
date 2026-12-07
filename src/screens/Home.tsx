import React, { useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Card, Field, H, Item, Row, Stat, Sub } from '../ui';
import { useNav } from '../nav';
import { useStore } from '../store';
import { EXAM } from '../data/exams';
import { SUBJECT } from '../data/subjects';
import { dueIds, readiness, streak, studyPlan, subjectStats } from '../study';
import { STAGES } from '../data/lifecycle';
import { workAlerts } from './Works';
import { inr, f } from '../eng/core';
import { C } from '../theme';

export default function Home() {
  const nav = useNav();
  const { state, update } = useStore();
  const st = state.study;
  const stats = useMemo(() => subjectStats(st), [st]);
  const plan = useMemo(() => studyPlan(st, 1), [st]);
  const active = state.works.filter((w) => STAGES.findIndex((s) => s.id === w.stage) <= 6);
  const executing = state.works.filter((w) => STAGES.findIndex((s) => s.id === w.stage) >= 8);
  const alerts = state.works.flatMap((w) => workAlerts(w).map((a) => ({ id: w.id, t: `${w.name}: ${a}` })));
  const hr = new Date().getHours();
  return (
    <View>
      <Card style={{ backgroundColor: C.brand, borderColor: C.brand }}>
        <Pressable onPress={() => nav.push('settings')} style={{ position: 'absolute', right: 12, top: 10, zIndex: 2 }} hitSlop={10}><Text style={{ fontSize: 22 }}>⚙️</Text></Pressable>
        <Text style={{ color: '#DCE5FF' }}>{hr < 12 ? 'सुप्रभात' : hr < 17 ? 'नमस्ते' : 'शुभ संध्या'}{state.name ? `, ${state.name}` : ''} 👷</Text>
        <Text style={{ color: '#fff', fontSize: 24, fontWeight: '800', marginTop: 2 }}>CivilOne</Text>
        <Text style={{ color: '#DCE5FF', marginTop: 2 }}>Tender से CC तक · 50+ calculators · हर civil exam</Text>
      </Card>
      {!state.name && <Card><Field label="आपका नाम (optional)" value={state.name} onChange={(v) => update((s) => ({ ...s, name: v }))} /></Card>}
      {!state.account.token && state.works.length + state.study.attempts.length > 5 && <Pressable onPress={() => nav.push('settings')}><Card style={{ backgroundColor: '#FFF8E6', borderColor: '#FFE3A3' }}><Sub>💾 आपका data सिर्फ़ इस फ़ोन में है। Backup लें या login करके cloud sync चालू करें ›</Sub></Card></Pressable>}

      <Card>
        <H>🏗 Works</H>
        <Row><Stat label="Bidding" value={String(active.length)} /><Stat label="Pipeline" value={inr(active.reduce((s, w) => s + w.estimate, 0))} /><Stat label="Execution" value={String(executing.length)} /></Row>
        {alerts.slice(0, 4).map((a) => <Pressable key={a.t} onPress={() => nav.tab('works', { name: 'work', params: { id: a.id } })}><Sub>{a.t}</Sub></Pressable>)}
        {!alerts.length && <Sub>{state.works.length ? 'कोई alert नहीं ✅' : 'Works tab से पहला tender/work जोड़ें'}</Sub>}
      </Card>

      <Card>
        <H>🎓 {EXAM[st.examId]?.short ?? 'Exam'} तैयारी</H>
        <Row><Stat label="Readiness" value={`${f(readiness(stats), 0)}%`} /><Stat label="Streak" value={`🔥${streak(st.studied)}`} /><Stat label="Revision due" value={String(dueIds(st.srs).length)} /></Row>
        {plan.plan[0]?.blocks.map((b) => <Sub key={b.s}>{SUBJECT[b.s].icon} {SUBJECT[b.s].name}: {b.min} min · {b.what}</Sub>)}
        <Pressable onPress={() => nav.tab('study')}><Text style={{ color: C.brand, fontWeight: '700', marginTop: 6 }}>आज की पढ़ाई शुरू करें ›</Text></Pressable>
      </Card>

      <H>Quick tools</H>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {[['📏', 'BBS', 'bbs'], ['📊', 'Beam SFD/BMD', 'beam'], ['🔺', 'Truss', 'truss'], ['🧱', 'Concrete', 'calcForm:concrete'], ['🏢', 'Footing', 'calcForm:rccfoot'], ['🧪', 'Mix design', 'calcForm:mix'], ['📐', 'Levelling', 'calcForm:level'], ['🧾', 'Rate analysis', 'rate']].map(([i, l, r]) => (
          <Pressable key={l} onPress={() => { const [name, id] = r.split(':'); nav.tab('calc', { name, params: id ? { id } : undefined }); }} style={{ width: '23%', backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: C.line, alignItems: 'center', paddingVertical: 10 }}>
            <Text style={{ fontSize: 22 }}>{i}</Text><Text style={{ fontSize: 11, color: C.ink, textAlign: 'center' }}>{l}</Text>
          </Pressable>
        ))}
      </View>
      <Item icon="🤖" title="Documents AI" sub="EOT, MoM, RFI, claims, reports" onPress={() => nav.tab('ai', { name: 'docgen' })} />
      <Item icon="🏛" title="सभी civil exams" sub="GATE · ESE · SSC JE · RRB JE · State AE/JE · IAS optional · PSU" onPress={() => nav.tab('study', { name: 'exams' })} />
      <Sub style={{ textAlign: 'center', marginTop: 8 }}>Calculations preliminary हैं: final design licensed engineer और current codes से।</Sub>
    </View>
  );
}
