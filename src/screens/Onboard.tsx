import React, { useState } from 'react';
import { examDefaults } from '../study';
import { Pressable, Text, View } from 'react-native';
import { Btn, Card, Field, Header, Sub } from '../ui';
import { useStore } from '../store';
import { useNav } from '../nav';
import { EXAMS } from '../data/exams';
import { GLOSSARY } from '../help';
import { Role } from '../types';
import { C, SHADOW } from '../theme';

const ROLES: { r: Role; icon: string; t: string; d: string }[] = [
  { r: 'student', icon: '🎓', t: 'Student / Aspirant', d: 'B.Tech/Diploma, GATE, SSC JE, ESE, State AE/JE की तैयारी' },
  { r: 'engineer', icon: '👷', t: 'Site / Govt. Engineer', d: 'JE/AE, site execution, measurement, design checks' },
  { r: 'contractor', icon: '🏗', t: 'Contractor / Firm', d: 'Tender, bidding, billing, EOT, CC तक' },
  { r: 'consultant', icon: '📐', t: 'Consultant / Designer', d: 'Design, BBS, estimates, reports' },
];

export function Onboarding() {
  const { state, update } = useStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(state.name);
  const [role, setRole] = useState<Role>('engineer');
  const [exam, setExam] = useState(state.study.examId);
  const finish = () => update((s) => ({ ...s, name: name.trim(), profile: { role, onboarded: true }, study: { ...s.study, examId: exam, ...(!s.study.examDate ? examDefaults(exam) : {}) } }), { silent: true });
  return (
    <View style={{ paddingTop: 10 }}>
      {step === 0 && (
        <View>
          <View style={{ alignItems: 'center', marginVertical: 24 }}>
            <View style={{ width: 88, height: 88, borderRadius: 26, backgroundColor: C.brand, alignItems: 'center', justifyContent: 'center', ...SHADOW }}><Text style={{ fontSize: 44 }}>🏗</Text></View>
            <Text style={{ fontSize: 30, fontWeight: '900', color: C.ink, marginTop: 14 }}>CivilOne</Text>
            <Text style={{ fontSize: 15, color: C.sub, marginTop: 4, textAlign: 'center' }}>Civil engineer का पूरा साथी: एक app में</Text>
          </View>
          {[['📑', 'Tender से Completion Certificate तक', '13 चरण, checklist, bid capacity, RA bill, EOT, LD'], ['🧮', '55+ calculators', 'BBS, concrete, RCC, steel, beam/truss diagram, survey, road'], ['🎓', 'हर civil exam की तैयारी', 'GATE, ESE, SSC JE, RRB JE, State AE/JE, IAS optional'], ['🤖', 'AI सहायक', 'Letters, reports, doubt solving']].map(([i, t, d]) => (
            <Card key={t} style={{ flexDirection: 'row', alignItems: 'center' }}><Text style={{ fontSize: 26, marginRight: 12 }}>{i}</Text><View style={{ flex: 1 }}><Text style={{ fontWeight: '800', fontSize: 15, color: C.ink }}>{t}</Text><Sub>{d}</Sub></View></Card>
          ))}
          <Btn label="शुरू करें →" onPress={() => setStep(1)} />
        </View>
      )}
      {step === 1 && (
        <View>
          <Header title="आप कौन हैं?" sub="इसी के हिसाब से Home पर ज़रूरी चीज़ें सबसे ऊपर दिखेंगी। बाद में बदल सकते हैं।" />
          {ROLES.map((x) => (
            <Pressable accessibilityRole="button" key={x.r} onPress={() => setRole(x.r)}>
              <Card style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 2, borderColor: role === x.r ? C.brand : 'transparent' }}>
                <Text style={{ fontSize: 28, marginRight: 12 }}>{x.icon}</Text>
                <View style={{ flex: 1 }}><Text style={{ fontWeight: '800', fontSize: 16, color: C.ink }}>{x.t}</Text><Sub>{x.d}</Sub></View>
                <Text style={{ fontSize: 20, color: role === x.r ? C.brand : C.mute }}>{role === x.r ? '●' : '○'}</Text>
              </Card>
            </Pressable>
          ))}
          <Field label="आपका नाम (optional)" value={name} onChange={setName} />
          <Btn label="आगे →" onPress={() => setStep(2)} />
        </View>
      )}
      {step === 2 && (
        <View>
          <Header title={role === 'student' ? 'कौन सा exam?' : 'कोई exam भी दे रहे हैं?'} sub="पढ़ाई का plan इसी से बनेगा। Skip भी कर सकते हैं।" onBack={() => setStep(1)} />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {EXAMS.map((e) => (
              <Pressable accessibilityRole="button" key={e.id} onPress={() => setExam(e.id)} style={{ width: '48.5%', marginBottom: 10 }}>
                <Card style={{ marginBottom: 0, minHeight: 76, borderWidth: 2, borderColor: exam === e.id ? C.brand : 'transparent' }}>
                  <Text style={{ fontWeight: '800', color: C.ink }}>{e.short}</Text><Sub>{e.level}</Sub>
                </Card>
              </Pressable>
            ))}
          </View>
          <Btn label="✓ तैयार" onPress={finish} />
        </View>
      )}
      <Text style={{ textAlign: 'center', color: C.mute, marginTop: 14 }}>{step + 1} / 3</Text>
    </View>
  );
}

export function GlossaryScreen() {
  const nav = useNav();
  const [q, setQ] = useState('');
  const list = GLOSSARY.filter(([k, v]) => !q || (k + v).toLowerCase().includes(q.toLowerCase()));
  return (
    <View>
      <Header title="📖 शब्दकोश" sub={`${GLOSSARY.length} शब्द, आसान भाषा में`} onBack={nav.pop} />
      <Field label="" value={q} onChange={setQ} placeholder="🔎 खोजें: EMD, EOT, SPI, BBS…" />
      {list.map(([k, v]) => <Card key={k}><Text style={{ fontWeight: '900', fontSize: 16, color: C.brand }}>{k}</Text><Sub style={{ marginTop: 4, color: C.ink }}>{v}</Sub></Card>)}
    </View>
  );
}
