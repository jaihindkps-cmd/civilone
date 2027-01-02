import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Bar, Btn, Card, Chips, Header, Note, Pill, Section, Sub, T, Tip } from '../ui';
import { useNav } from '../nav';
import { useStore } from '../store';
import { EXAM, EXAMS } from '../data/exams';
import { SUBJECT, SubjectId } from '../data/subjects';
import { ANALYSIS_NOTE, HIGH_YIELD, METHOD } from '../data/analysis';
import { LESSONS } from '../data/lessons';
import { examWeights, practiceSet, subjectStats } from '../study';
import { AREA, C } from '../theme';

const EX_KEY: Record<string, string> = { gate: 'G', ese: 'E', sscje: 'J', sscje2: 'J', rrbje: 'J', stateje: 'J', stateae: 'A', psu: 'A', upsccse: 'E', ifos: 'E', univ: 'GEJA' };
const STARS = ['', '★', '★★', '★★★'];

export function ExamAnalysisScreen() {
  const nav = useNav();
  const { state, update } = useStore();
  const st = state.study;
  const civil = EXAMS.filter((e) => Object.keys(e.weights).some((k) => HIGH_YIELD[k as SubjectId]));
  const [examId, setExamId] = useState(civil.some((e) => e.id === st.examId) ? st.examId : 'gate');
  const [open, setOpen] = useState<string>('');
  const exam = EXAM[examId];
  const stats = subjectStats({ ...st, examId });
  const key = EX_KEY[examId] ?? 'GEJA';
  const compare = ['gate', 'ese', 'sscje'].map((id) => EXAM[id]).filter(Boolean);
  const wOf = (id: string, s: SubjectId) => { const w = examWeights(EXAM[id]).find(([k]) => k === s); return w ? Math.round(w[1]) : 0; };

  return (
    <View>
      <Header title="🎯 Exam analysis & priority" sub="किस विषय में कितने marks, आपकी कमज़ोरी, पहले क्या पढ़ें" onBack={nav.pop} />
      <Chips options={civil.map((e) => e.short)} value={exam.short} onChange={(v) => setExamId(civil.find((e) => e.short === v)!.id)} />
      {st.examId.startsWith('upsc') && (
        <Card style={{ backgroundColor: '#F4F7FF' }}>
          <Text style={{ fontWeight: '900', color: C.ink, fontSize: 15 }}>🇮🇳 आपका target: UPSC CSE</Text>
          <Sub style={{ color: C.ink }}>UPSC Prelims का subject-wise PYQ trend (2020–25), priority और हफ़्ते का plan Mission 2027 में है। नीचे की सूची civil engineering exams के लिए है।</Sub>
          <Btn small label="🎯 Mission 2027: PYQ trend और priority" onPress={() => nav.push('mission')} />
        </Card>
      )}
      {examId !== st.examId && !st.examId.startsWith('upsc') && (
        <Btn small kind="ghost" label={`${exam.short} को मेरा target exam बनाएँ`} onPress={() => update((s) => ({ ...s, study: { ...s.study, examId } }))} />
      )}

      <Section>आपकी priority list ({exam.short})</Section>
      <Card>
        <Sub>Priority = exam में वज़न × (1 − आपकी mastery)। ऊपर वाला विषय पहले।</Sub>
        {stats.filter((x) => HIGH_YIELD[x.s]).slice(0, 10).map((x, i) => (
          <Pressable accessibilityRole="button" key={x.s} onPress={() => setOpen(open === x.s ? '' : x.s)} style={{ paddingVertical: 8, borderBottomWidth: 1, borderColor: C.line }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ width: 26, fontWeight: '900', color: i < 3 ? C.bad : C.sub }}>{i + 1}</Text>
              <Text style={{ flex: 1, fontWeight: '800', color: C.ink }}>{SUBJECT[x.s]?.icon} {SUBJECT[x.s]?.name}</Text>
              <Pill text={`${Math.round(x.weight)}%`} color={AREA.study.color} />
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, marginLeft: 26 }}>
              <View style={{ flex: 1 }}><Bar pct={x.mastery * 100} color={x.mastery > 0.7 ? C.good : x.mastery > 0.45 ? C.warn : C.bad} /></View>
              <Text style={{ width: 92, textAlign: 'right', fontSize: 12, color: C.sub }}>mastery {Math.round(x.mastery * 100)}%</Text>
            </View>
          </Pressable>
        ))}
      </Card>

      <Section>Most repeated concepts (tap करें)</Section>
      {(Object.keys(HIGH_YIELD) as SubjectId[]).filter((s) => exam.weights[s] !== undefined).map((s) => {
        const items = HIGH_YIELD[s]!.filter((h) => key.split('').some((k) => h.ex.includes(k))).sort((a, b) => b.star - a.star);
        if (!items.length) return null;
        const isOpen = open === s;
        return (
          <Card key={s}>
            <Pressable accessibilityRole="button" onPress={() => setOpen(isOpen ? '' : s)} style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ flex: 1, fontWeight: '800', fontSize: 15, color: C.ink }}>{SUBJECT[s]?.icon} {SUBJECT[s]?.name}</Text>
              <Text style={{ color: C.sub, fontSize: 12 }}>{items.filter((h) => h.star === 3).length} ★★★ · {isOpen ? '▲' : '▼'}</Text>
            </Pressable>
            {isOpen && (
              <View style={{ marginTop: 8 }}>
                {items.map((h) => (
                  <View key={h.t} style={{ paddingVertical: 8, borderTopWidth: 1, borderColor: C.line }}>
                    <Text style={{ fontWeight: '700', color: C.ink }}><Text style={{ color: '#D97706' }}>{STARS[h.star]} </Text>{h.t}</Text>
                    <Text style={{ color: C.sub, fontSize: 13, marginTop: 2 }}>💡 {h.tip}</Text>
                    {LESSONS[h.ch] && <Pressable accessibilityRole="button" onPress={() => nav.push('chapter', { id: h.ch })}><Text style={{ color: C.brand, fontWeight: '700', marginTop: 4 }}>📖 Lesson पढ़ें →</Text></Pressable>}
                  </View>
                ))}
                <Btn small label={`⚡ ${SUBJECT[s]?.name}: 15 सवाल practice`} onPress={() => nav.push('quiz', { ids: practiceSet(st, s, 15).map((q) => q.id), title: SUBJECT[s]?.name ?? '' })} />
              </View>
            )}
          </Card>
        );
      })}

      <Section>GATE vs ESE vs SSC JE: वज़न तुलना</Section>
      <Card>
        <View style={{ flexDirection: 'row', paddingBottom: 6, borderBottomWidth: 1, borderColor: C.line }}>
          <Text style={{ flex: 1, fontWeight: '800', color: C.sub, fontSize: 12 }}>Subject</Text>
          {compare.map((e) => <Text key={e.id} style={{ width: 58, textAlign: 'right', fontWeight: '800', color: C.sub, fontSize: 12 }}>{e.short}</Text>)}
        </View>
        {(Object.keys(HIGH_YIELD) as SubjectId[]).map((s) => (
          <View key={s} style={{ flexDirection: 'row', paddingVertical: 6, borderBottomWidth: 1, borderColor: C.line }}>
            <Text style={{ flex: 1, color: C.ink, fontSize: 13 }}>{SUBJECT[s]?.name}</Text>
            {compare.map((e) => <Text key={e.id} style={{ width: 58, textAlign: 'right', color: C.ink, fontSize: 13 }}>{wOf(e.id, s) ? `${wOf(e.id, s)}%` : '–'}</Text>)}
          </View>
        ))}
        <Note>% = उस exam के technical marks में अनुमानित हिस्सा।</Note>
      </Card>

      <Section>One-attempt तरीका</Section>
      <Card>
        {METHOD.map(([k, v]) => (
          <View key={k} style={{ marginBottom: 8 }}>
            <T style={{ marginTop: 0, fontSize: 14 }}>{k}</T>
            <Text style={{ color: C.ink, lineHeight: 20 }}>{v}</Text>
          </View>
        ))}
      </Card>
      <Tip>{ANALYSIS_NOTE}</Tip>
    </View>
  );
}
