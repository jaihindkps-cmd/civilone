/* Memory system screens: chapter revision (active recall), course revision sheet, mistakes, method guide. */
import React, { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Btn, Card, Empty, Header, Item, Note, Row, Half, Stat, Sub, T, Tip } from '../ui';
import { useNav } from '../nav';
import { useStore } from '../store';
import { COURSE, findChapter } from '../data/library';
import { LESSONS } from '../data/lessons';
import { allQuestions, today } from '../study';
import { dueChapters, lessonParts, recallPoints, relatedQuestions, reviseChapter, revisionSheet, revisionSheetHtml } from '../memory';
import { sharePdf } from '../pdf';
import { C } from '../theme';

const days = (n: number) => (n <= 1 ? 'कल' : `${n} दिन बाद`);

/** Route 'revise' — params.ids optional (single chapter self-test); default = all chapters due today. */
export function ReviseScreen() {
  const nav = useNav();
  const { state, update } = useStore();
  const st = state.study;
  const queue = useMemo<string[]>(() => nav.route.params?.ids ?? dueChapters(st), []);   // freeze the queue for this session
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<'recall' | 'check' | 'done'>('recall');
  const [marks, setMarks] = useState<Record<number, boolean>>({});
  const [hint, setHint] = useState(false);
  const [showEx, setShowEx] = useState(false);
  const [result, setResult] = useState<{ days: number; got: number } | null>(null);

  if (!queue.length) return (
    <View>
      <Header title="🧠 आज का revision" onBack={nav.pop} />
      <Empty icon="🎉" text="आज कोई chapter दोहराना बाकी नहीं।" />
      <Tip>Library में chapter पढ़कर “✓ यह chapter पूरा हुआ” दबाएँ। वह chapter अपने आप कल, फिर ~6, ~15, ~40 दिन बाद revision के लिए लौटेगा।</Tip>
      <Btn label="📚 Library खोलें" onPress={() => nav.push('library')} />
    </View>
  );
  if (i >= queue.length) return (
    <View>
      <Header title="🧠 Revision पूरा" onBack={nav.pop} />
      <Card><Text style={{ fontSize: 40, textAlign: 'center' }}>✅</Text><T style={{ textAlign: 'center' }}>{queue.length} chapter दोहराए गए</T><Sub style={{ textAlign: 'center' }}>हर chapter अगली बार सही समय पर अपने आप लौटेगा।</Sub></Card>
      <Btn label="वापस" onPress={nav.pop} />
    </View>
  );

  const id = queue[i];
  const found = findChapter(id);
  if (!found) return <Empty text="Chapter नहीं मिला" />;
  const { course: c, chapter: ch } = found;
  const points = recallPoints(id);
  const parts = LESSONS[id] ? lessonParts(LESSONS[id]) : null;
  const got = Object.values(marks).filter(Boolean).length;
  const allMarked = Object.keys(marks).length === points.length;
  const next = () => { setI(i + 1); setPhase('recall'); setMarks({}); setHint(false); setShowEx(false); setResult(null); };
  const save = () => {
    const r = reviseChapter(st.chrev, id, got, points.length);
    update((s) => ({ ...s, study: { ...s.study, chrev: { ...(s.study.chrev ?? {}), [id]: r.chrev[id] }, studied: { ...s.study.studied, [today()]: (s.study.studied[today()] ?? 0) + 5 } } }));
    setResult({ days: r.days, got }); setPhase('done');
  };
  const qs = relatedQuestions(allQuestions(st), id, 5);

  return (
    <View>
      <Header title={`🧠 Revision ${i + 1}/${queue.length}`} sub={`${c.icon} ${c.name}`} onBack={nav.pop} />
      <Card style={{ borderLeftWidth: 5, borderLeftColor: C.brand }}>
        <Text style={{ fontSize: 19, fontWeight: '900', color: C.ink }}>{ch.title}</Text>
        {phase === 'recall' && (
          <>
            <T>1️⃣ बिना देखे याद करो</T>
            <Sub style={{ color: C.ink, lineHeight: 22 }}>इस chapter की <Text style={{ fontWeight: '900' }}>{points.length} मुख्य बातें</Text> मन में बोलो या काग़ज़ पर लिखो: formula, value, definition। 1–2 मिनट सोचो। दिमाग़ पर ज़ोर डालकर याद करने से ही बात पक्की होती है।</Sub>
            {hint ? <Note>💡 Hint: {(parts?.concept ?? ch.note).split('\n')[0]}</Note> : <Btn small kind="ghost" label="💡 एक hint दो" onPress={() => setHint(true)} />}
            <Btn label="2️⃣ अब मिलाओ →" onPress={() => setPhase('check')} />
          </>
        )}
        {phase === 'check' && (
          <>
            <T>2️⃣ हर बात पर ईमानदारी से निशान लगाओ</T>
            {points.map((p, k) => (
              <View key={k} style={{ backgroundColor: marks[k] === undefined ? '#F8FAFC' : marks[k] ? '#ECFDF5' : '#FEF2F2', borderRadius: 10, padding: 10, marginBottom: 8 }}>
                <Text selectable style={{ fontSize: 15, color: C.ink, lineHeight: 22 }}>{p}</Text>
                <Row style={{ marginTop: 6 }}>
                  <Pressable accessibilityRole="button" onPress={() => setMarks({ ...marks, [k]: true })} style={{ flex: 1, padding: 8, borderRadius: 8, backgroundColor: marks[k] === true ? C.good : '#E2E8F0', marginRight: 6, alignItems: 'center' }}><Text style={{ fontWeight: '800', color: marks[k] === true ? '#fff' : C.ink }}>✓ याद था</Text></Pressable>
                  <Pressable accessibilityRole="button" onPress={() => setMarks({ ...marks, [k]: false })} style={{ flex: 1, padding: 8, borderRadius: 8, backgroundColor: marks[k] === false ? C.bad : '#E2E8F0', alignItems: 'center' }}><Text style={{ fontWeight: '800', color: marks[k] === false ? '#fff' : C.ink }}>✗ भूल गया</Text></Pressable>
                </Row>
              </View>
            ))}
            {parts?.example ? (showEx ? <><T>📝 उदाहरण</T><Sub style={{ color: C.ink, lineHeight: 22 }}>{parts.example}</Sub></> : <Btn small kind="ghost" label="📝 Solved उदाहरण देखो" onPress={() => setShowEx(true)} />) : null}
            <Btn disabled={!allMarked} label={allMarked ? `Save: ${got}/${points.length} याद थे` : `पहले सभी ${points.length} पर निशान लगाओ`} onPress={save} />
          </>
        )}
        {phase === 'done' && result && (
          <>
            <Row style={{ marginTop: 8 }}><Stat label="याद थे" value={`${result.got}/${points.length}`} color={result.got / points.length >= 0.7 ? C.good : C.warn} /><Stat label="अगला revision" value={days(result.days)} /></Row>
            {points.some((_, k) => marks[k] === false) && (
              <>
                <T>🔁 ये दोबारा पढ़ो (अभी एक बार लिखो)</T>
                {points.filter((_, k) => marks[k] === false).map((p, k) => <Sub key={k} style={{ color: C.bad, lineHeight: 22 }}>• {p}</Sub>)}
              </>
            )}
            <Sub style={{ marginTop: 8 }}>जितना कम याद रहा, chapter उतनी जल्दी लौटेगा। सब याद रहा तो अंतराल बढ़ता जाएगा।</Sub>
            {qs.length > 0 && <Btn kind="good" label={`3️⃣ लगाओ: ${qs.length} MCQ हल करो`} onPress={() => nav.push('quiz', { ids: qs.map((q) => q.id), title: ch.title })} />}
            <Btn small kind="ghost" label="📖 पूरा chapter खोलो" onPress={() => nav.push('chapter', { id })} />
            <Btn label={i + 1 < queue.length ? 'अगला chapter →' : 'पूरा करो ✓'} onPress={next} />
          </>
        )}
      </Card>
    </View>
  );
}

/** Route 'sheet' — params.course */
export function SheetScreen() {
  const nav = useNav();
  const c = COURSE[nav.route.params?.course];
  const [hide, setHide] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!c) return <Empty text="Course नहीं मिला" />;
  const rows = revisionSheet(c);
  return (
    <View>
      <Header title="📋 Revision sheet" sub={`${c.icon} ${c.name} · ${c.chapters.length} chapters`} onBack={nav.pop} />
      <Tip>Exam से पहले की रात/सुबह के लिए। “छुपाओ” दबाकर हर chapter के points पहले खुद याद करो, फिर खोलकर मिलाओ।</Tip>
      <Row><Half><Btn small kind={hide ? 'primary' : 'ghost'} label={hide ? '👁 सब दिखाओ' : '🙈 Points छुपाओ (self-test)'} onPress={() => setHide(!hide)} /></Half>
        <Half><Btn small kind="ghost" disabled={busy} label={busy ? '…' : '📄 PDF बनाओ'} onPress={async () => { setBusy(true); try { await sharePdf(revisionSheetHtml(c), `${c.name} revision sheet`); } finally { setBusy(false); } }} /></Half></Row>
      {rows.map(({ ch, points, formulas }, k) => <SheetRow key={ch.id} n={k + 1} title={ch.title} points={points} formulas={formulas} tip={ch.tip} hidden={hide} onOpen={() => nav.push('chapter', { id: ch.id })} />)}
    </View>
  );
}
function SheetRow({ n, title, points, formulas, tip, hidden, onOpen }: { n: number; title: string; points: string[]; formulas: string[]; tip: string; hidden: boolean; onOpen: () => void }) {
  const [open, setOpen] = useState(false);
  const show = !hidden || open;
  return (
    <Card>
      <Pressable accessibilityRole="button" onPress={onOpen}><Text style={{ fontSize: 16, fontWeight: '900', color: C.brand }}>{n}. {title} ›</Text></Pressable>
      {show ? (
        <>
          {points.map((p, k) => <Text key={k} selectable style={{ fontSize: 14.5, color: C.ink, lineHeight: 22, marginTop: 3 }}>• {p}</Text>)}
          {formulas.length > 0 && <View style={{ backgroundColor: '#F1F5F9', borderRadius: 8, padding: 8, marginTop: 6 }}><Text selectable style={{ fontSize: 14, color: C.ink, lineHeight: 21 }}>{formulas.join('\n')}</Text></View>}
          <Sub style={{ marginTop: 4 }}>💡 {tip}</Sub>
        </>
      ) : <Btn small kind="ghost" label={`पहले ${points.length} बातें याद करो, फिर खोलो`} onPress={() => setOpen(true)} />}
    </Card>
  );
}

/** Route 'mistakes' — every question answered wrong (latest first) that was not answered right afterwards. */
export function MistakesScreen() {
  const nav = useNav();
  const { state } = useStore();
  const st = state.study;
  const ids = useMemo(() => {
    const last: Record<string, boolean> = {};
    [...st.attempts].sort((a, b) => a.at - b.at).forEach((a) => { last[a.qid] = a.ok; });
    const wrongOnce = new Set(st.attempts.filter((a) => !a.ok).map((a) => a.qid));
    return [...wrongOnce].filter((q) => last[q] === false);
  }, [st.attempts]);
  const fixed = new Set(st.attempts.filter((a) => !a.ok).map((a) => a.qid)).size - ids.length;
  return (
    <View>
      <Header title="❌ मेरी गलतियों की कॉपी" sub="जो सवाल गलत हुए और अभी तक सही नहीं हुए" onBack={nav.pop} />
      <Card><Row><Stat label="बाकी गलतियाँ" value={String(ids.length)} color={ids.length ? C.bad : C.good} /><Stat label="सुधर गईं" value={String(Math.max(0, fixed))} color={C.good} /></Row></Card>
      {ids.length ? <Btn kind="danger" label={`🔁 ${Math.min(20, ids.length)} गलत सवाल फिर से करो`} onPress={() => nav.push('quiz', { ids: ids.slice(-20), title: 'मेरी गलतियाँ' })} /> : <Empty icon="🎯" text="कोई बाकी गलती नहीं। Practice करते रहिए।" />}
      <Tip>Toppers की आदत: गलती वाला सवाल तब तक दोहराओ जब तक वह सही न हो जाए। सही होते ही वह इस list से अपने आप हट जाता है।</Tip>
    </View>
  );
}

const STEPS: [string, string, string][] = [
  ['1', 'समझो (Understand)', 'Lesson का “समझें” और solved उदाहरण पढ़ो। रटो मत: पूछो “ऐसा क्यों?” और site/structure से जोड़ो। ज़रूरत हो तो AI tutor से “पूरा lecture” लो।'],
  ['2', 'बिना देखे याद करो (Active recall)', 'Chapter बंद करके उसकी मुख्य बातें बोलो या लिखो, फिर मिलाओ। Research के अनुसार दोबारा पढ़ने से कहीं ज़्यादा असर खुद से याद करने का होता है।'],
  ['3', 'सही अंतराल पर दोहराओ (Spaced repetition)', 'Chapter पूरा मार्क करते ही वह कल, फिर ~6, ~15, ~40 दिन बाद लौटता है। भूली बात जल्दी लौटती है, पक्की बात देर से। Formula cards और गलत सवाल भी इसी तरह लौटते हैं।'],
  ['4', 'लगाओ (Apply)', 'हर revision के बाद 5 MCQ या numerical। Formula तभी पक्का होता है जब उसे सवाल में लगाया जाए। Calculator tab में अपना हल मिलाओ।'],
  ['5', 'गलतियों की कॉपी', 'हर गलत सवाल “मेरी गलतियाँ” में जाता है। वह तब तक दोहराया जाता है जब तक सही न हो जाए। Exam से पहले यही सबसे कीमती list है।'],
  ['6', 'मिलाकर पढ़ो (Interleaving)', 'एक दिन में 2–3 subjects मिलाकर practice करो (Smart practice यही करता है)। इससे exam में सवाल पहचानना आसान होता है।'],
  ['7', 'किसी को समझाओ (Feynman)', 'Chapter को ऐसे समझाओ जैसे 10वीं के बच्चे को। जहाँ अटके, वहीं कमी है; उसे lesson में दोबारा देखो।'],
  ['8', 'रोज़ थोड़ा, नींद पूरी', 'रोज़ 2–4 घंटे नियमित पढ़ाई, एक दिन में 12 घंटे से बेहतर है। नींद में याददाश्त पक्की होती है। Daily reminder Settings में चालू करो।'],
];
const TRICKS: [string, string][] = [
  ['Effective length (Euler)', 'Fixed–fixed L/2 · Fixed–hinged L/√2 · Hinged–hinged L · Cantilever 2L: जितनी पकड़, उतनी छोटी length।'],
  ['Deflection: 5-48-8-3', 'SS UDL 5wL⁴/384EI · SS centre load PL³/48EI · Cantilever UDL wL⁴/8EI · Cantilever end load PL³/3EI।'],
  ['FEM: 12-8', 'Fixed beam UDL wL²/12, central point load PL/8 (UDL centre moment wL²/24)।'],
  ['Shape factor', 'Rectangle 1.5 · Circle 1.7 · I-section ~1.12: जितना material बीच में, उतना कम।'],
  ['Mu,lim/fck bd²', 'Fe250 0.148 · Fe415 0.138 · Fe500 0.133: grade बढ़ा तो value घटी।'],
  ['IS 456 cover (exposure)', 'Mild 20 · Moderate 30 · Severe 45 · Very severe 50 · Extreme 75 mm।'],
  ['Bogue compounds', 'C3S जल्दी strength · C2S बाद में strength · C3A flash set और heat · C4AF कम भूमिका।'],
  ['Ka × Kp = 1', 'Rankine: Ka = (1 − sinφ)/(1 + sinφ), Kp = 1/Ka; φ = 30° पर Ka = 1/3, Kp = 3।'],
  ['Reynolds number', 'Pipe: 2000 से नीचे laminar, 4000 से ऊपर turbulent।'],
  ['Demand factors', 'Max daily 1.8 × average · Peak hourly 2.7 × average।'],
  ['Duty–delta', 'Δ = 8.64 B / D (Δ m, B days, D ha/cumec)।'],
  ['SSD', 'Lag distance 0.278Vt + braking V²/254f (V km/h)।'],
];

/** Route 'method' — how to study so that it stays. */
export function MethodScreen() {
  const nav = useNav();
  const { state } = useStore();
  const due = dueChapters(state.study).length;
  return (
    <View>
      <Header title="🧠 याद रखने का पक्का तरीका" sub="समझो → याद करो → दोहराओ → लगाओ" onBack={nav.pop} />
      <Card style={{ backgroundColor: '#F4F7FF' }}>
        <Sub style={{ color: C.ink, lineHeight: 22 }}>पढ़ा हुआ ज़्यादातर कुछ ही दिनों में भूल जाता है, अगर दोहराया न जाए। CivilOne हर chapter को एक loop में डालता है ताकि पढ़ी हुई बात exam तक याद रहे।</Sub>
      </Card>
      {STEPS.map(([n, h, b]) => (
        <Card key={n}><Row style={{ alignItems: 'flex-start' }}><View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: C.brand, alignItems: 'center', justifyContent: 'center', marginRight: 10 }}><Text style={{ color: '#fff', fontWeight: '900' }}>{n}</Text></View><View style={{ flex: 1 }}><Text style={{ fontSize: 16, fontWeight: '900', color: C.ink }}>{h}</Text><Sub style={{ color: C.ink, lineHeight: 21, marginTop: 2 }}>{b}</Sub></View></Row></Card>
      ))}
      <T>⚡ याद रखने की tricks</T>
      {TRICKS.map(([h, b]) => <Card key={h}><Text style={{ fontWeight: '900', color: C.brand, fontSize: 15 }}>{h}</Text><Sub style={{ color: C.ink, lineHeight: 21 }}>{b}</Sub></Card>)}
      <Item icon="🧠" title="आज का chapter revision" sub={due ? `${due} chapter दोहराने हैं` : 'अभी कोई बाकी नहीं'} onPress={() => nav.push('revise')} />
      <Item icon="🃏" title="Flashcards (formula + key points)" sub="रोज़ 10 मिनट" onPress={() => nav.push('cards')} />
      <Item icon="❌" title="मेरी गलतियों की कॉपी" sub="गलत सवाल सही होने तक" onPress={() => nav.push('mistakes')} />
    </View>
  );
}
