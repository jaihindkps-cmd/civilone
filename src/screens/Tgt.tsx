/** UPESSC TGT Social Science (code 09): one "today" card + section notes, practice, mocks, revision. */
import React from 'react';
import { Text, View } from 'react-native';
import { Btn, Card, Half, Note, Row, Sub } from '../ui';
import { useNav } from '../nav';
import { useStore } from '../store';
import { COURSE } from '../data/library';
import { dueChapters } from '../memory';
import { isTgtQuestion, shuffle, TGT_DEFAULTS } from '../study';
import { QUESTIONS } from '../data/questions';
import { AREA, C } from '../theme';

export const TGT_COURSES = ['tgt-geo', 'tgt-hist', 'tgt-eco', 'tgt-civ'];
const daysLeft = (iso: string) => Math.ceil((new Date(iso + 'T00:00:00').getTime() - Date.now()) / 86400000);

export function TgtToday() {
  const nav = useNav();
  const { state } = useStore();
  const st = state.study;
  const learned = st.learned ?? {};
  const days = daysLeft(st.examDate || TGT_DEFAULTS.examDate);
  const all = TGT_COURSES.flatMap((id) => COURSE[id]?.chapters.map((c) => c.id) ?? []);
  const done = all.filter((id) => learned[id]).length;
  const next = all.find((id) => !learned[id]);
  const nextCh = next ? TGT_COURSES.map((id) => COURSE[id]).flatMap((c) => c.chapters).find((c) => c.id === next) : undefined;
  const due = dueChapters(st).filter((id) => id.startsWith('tgt-')).length;
  const tgtIds = QUESTIONS.filter((q) => isTgtQuestion(q.id)).map((q) => q.id);
  // Chapters left ÷ days left (keep the last 2 days for revision only)
  const perDay = days > 2 ? Math.ceil((all.length - done) / (days - 2)) : 0;
  return (
    <Card style={{ backgroundColor: AREA.study.soft, borderLeftWidth: 5, borderLeftColor: AREA.study.color }}>
      <Text style={{ fontSize: 17, fontWeight: '900', color: C.ink }}>🎯 UP TGT सामाजिक विज्ञान (कोड-09)</Text>
      <Sub>{days > 0 ? `परीक्षा में ${days} दिन` : days === 0 ? 'आज परीक्षा है — शुभकामनाएँ!' : 'परीक्षा की तारीख़ बीत गई: Study में नई तारीख़ डालें'} · पढ़े: {done}/{all.length} chapter</Sub>
      {days > 2 && done < all.length && <Note>आज का लक्ष्य: {perDay} chapter पढ़ें + हर chapter के बाद 10 सवाल। आख़िरी 2 दिन सिर्फ़ revision।</Note>}
      {days > 0 && days <= 2 && <Note>अब नया नहीं: revision sheet, गलत सवाल और एक full mock।</Note>}
      {nextCh && days > 2 && <Btn label={`▶ ${nextCh.title}`} onPress={() => nav.push('chapter', { id: nextCh.id })} />}
      {due > 0 && <Btn kind="good" small label={`🧠 पहले revision: ${due} chapter`} onPress={() => nav.push('revise')} />}
      <Text style={{ fontWeight: '800', color: C.ink, marginTop: 8 }}>📚 नोट्स (चारों भाग)</Text>
      <Sub>हर भाग में chapter नोट्स, 1-page revision sheet और chapter अभ्यास।</Sub>
      <Row>
        <Half><Btn small kind="ghost" label="(अ) भूगोल" onPress={() => nav.push('course', { id: 'tgt-geo' })} /></Half>
        <Half><Btn small kind="ghost" label="(ब) इतिहास" onPress={() => nav.push('course', { id: 'tgt-hist' })} /></Half>
      </Row>
      <Row>
        <Half><Btn small kind="ghost" label="(स) अर्थशास्त्र" onPress={() => nav.push('course', { id: 'tgt-eco' })} /></Half>
        <Half><Btn small kind="ghost" label="(द) नागरिक शास्त्र" onPress={() => nav.push('course', { id: 'tgt-civ' })} /></Half>
      </Row>
      <Text style={{ fontWeight: '800', color: C.ink, marginTop: 8 }}>✍️ अभ्यास</Text>
      <Btn small label={`🎲 TGT के 20 मिले-जुले सवाल (${tgtIds.length} में से)`} onPress={() => nav.push('quiz', { ids: shuffle(tgtIds).slice(0, 20), title: 'TGT अभ्यास' })} />
      <Row>
        <Half><Btn small kind="ghost" label="⏱ छोटा mock (25)" onPress={() => nav.push('mock', { exam: 'uptgtsst' })} /></Half>
        <Half><Btn small kind="ghost" label="📝 पूरा mock (120)" onPress={() => nav.push('mock', { exam: 'uptgtsst', full: true })} /></Half>
      </Row>
      <Row>
        <Half><Btn small kind="ghost" label="🧠 Revision" onPress={() => nav.push('revise')} /></Half>
        <Half><Btn small kind="ghost" label="❌ मेरी गलतियाँ" onPress={() => nav.push('mistakes')} /></Half>
      </Row>
      <Sub>पैटर्न (120 प्रश्न, 3 अंक, −1) समाचार स्रोतों से है; official advertisement से मिलाएँ।</Sub>
    </Card>
  );
}
