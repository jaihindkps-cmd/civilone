import React, { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Bar, Btn, Card, Chips, confirm, Empty, Field, Header, Item, Lesson, Note, Pill, Row, Half, Section, Sub, T, Tip } from '../ui';
import { LESSONS } from '../data/lessons';
import { useNav } from '../nav';
import { useStore } from '../store';
import { COURSE, COURSES, CHAPTER_COUNT, LEVELS, findChapter, Level } from '../data/library';
import { SUBJECT } from '../data/subjects';
import { allQuestions, chapterPractice } from '../study';
import { aiReady } from '../ai';
import { firstRevision, nextRevision, recallPoints } from '../memory';
import { AREA, C } from '../theme';

const LANGS = ['Hinglish', 'हिंदी', 'English'];
const langLine = (l: string) => (l === 'हिंदी' ? 'Explain fully in simple Hindi (Devanagari), keeping technical terms in English in brackets.' : l === 'English' ? 'Explain in clear English.' : 'Explain in Hinglish: Hindi sentences with English technical terms.');

function useLearned() {
  const { state, update } = useStore();
  const learned = state.study.learned ?? {};
  const toggle = (id: string) => update((s) => {
    const l = { ...(s.study.learned ?? {}) };
    const r = { ...(s.study.chrev ?? {}) };
    if (l[id]) { delete l[id]; delete r[id]; } else { l[id] = Date.now(); r[id] = firstRevision(); }   // schedule first spaced revision
    return { ...s, study: { ...s.study, learned: l, chrev: r } };
  });
  return { learned, toggle };
}
const pctOf = (ids: string[], learned: Record<string, number>) => (ids.length ? (ids.filter((i) => learned[i]).length / ids.length) * 100 : 0);

export function LibraryHome() {
  const nav = useNav();
  const { learned } = useLearned();
  const [q, setQ] = useState('');
  const done = Object.keys(learned).length;
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return [];
    return COURSES.flatMap((c) => c.chapters.filter((ch) => `${ch.title} ${ch.note} ${ch.formulas.join(' ')} ${c.name}`.toLowerCase().includes(t)).map((ch) => ({ c, ch }))).slice(0, 25);
  }, [q]);
  const last = Object.entries(learned).sort((a, b) => b[1] - a[1])[0];
  const resume = last ? findChapter(last[0]) : null;
  const nextCh = resume ? resume.course.chapters.find((ch) => !learned[ch.id]) : null;
  return (
    <View>
      <Header title="📚 Civil Library" sub={`B.Tech से PhD, MBA और IAS तक · ${COURSES.length} subjects · ${CHAPTER_COUNT} chapters`} onBack={nav.pop} />
      <Card>
        <Row style={{ justifyContent: 'space-between' }}><T style={{ marginTop: 0 }}>आपकी progress</T><Sub>{done}/{CHAPTER_COUNT} chapters</Sub></Row>
        <Bar pct={(done / CHAPTER_COUNT) * 100} color={AREA.study.color} h={10} />
        {resume && nextCh && <Btn small kind="ghost" label={`▶ जारी रखें: ${resume.course.name} → ${nextCh.title}`} onPress={() => nav.push('chapter', { id: nextCh.id })} />}
      </Card>
      <Tip>हर chapter में: आसान नोट्स, ज़रूरी formulas, exam tip, standard books। 📗 = पूरा offline lesson ({Object.keys(LESSONS).length} chapters)। AI lecture को save करें तो वह भी offline (📥)।</Tip>
      <Item icon="🇮🇳" tint={AREA.study.color} title="IAS / UPSC Hub" sub="Prelims, CSAT, Essay, GS I–IV, Ethics, Optional, Interview: सब एक जगह" onPress={() => nav.push('upsc')} />
      <Item icon="🏅" tint={C.good} title="मेरे certificates" sub="Subject test पास करें या mock दें: PDF certificate" onPress={() => nav.push('certs')} />
      <Field label="" value={q} onChange={setQ} placeholder="🔎 कोई भी topic: consolidation, FEM, HAM, Manning…" />
      {q.trim().length >= 2 && (hits.length ? hits.map(({ c, ch }) => <Item key={ch.id} icon={c.icon} title={ch.title} sub={`${c.name} · ${LEVELS.find((l) => l.id === c.level)?.name}`} onPress={() => nav.push('chapter', { id: ch.id })} />) : <Empty text="कुछ नहीं मिला" icon="🔍" />)}
      {q.trim().length < 2 && LEVELS.map((l) => {
        const cs = COURSES.filter((c) => c.level === l.id);
        const ids = cs.flatMap((c) => c.chapters.map((ch) => ch.id));
        return (
          <Item key={l.id} icon={l.icon} tint={AREA.study.color} title={l.name} sub={`${l.desc}\n${cs.length} subjects · ${ids.length} chapters · ${pctOf(ids, learned).toFixed(0)}% पूरा`} onPress={() => nav.push('level', { level: l.id })} />
        );
      })}
      <Note>Library के नोट्स मूल रूप से लिखे गए सार हैं; किताबों का text नहीं है। गहराई के लिए दी गई standard books और AI tutor का उपयोग करें।</Note>
    </View>
  );
}

export function LevelScreen() {
  const nav = useNav();
  const { learned } = useLearned();
  const level = nav.route.params?.level as Level;
  const L = LEVELS.find((l) => l.id === level)!;
  return (
    <View>
      <Header title={`${L.icon} ${L.name}`} sub={L.desc} onBack={nav.pop} />
      {COURSES.filter((c) => c.level === level).map((c) => {
        const p = pctOf(c.chapters.map((ch) => ch.id), learned);
        return <Item key={c.id} icon={c.icon} tint={AREA.study.color} title={c.name} sub={`${c.hi} · ${c.chapters.length} chapters`} right={<Pill text={`${p.toFixed(0)}%`} color={p === 100 ? C.good : AREA.study.color} />} onPress={() => nav.push('course', { id: c.id })} />;
      })}
    </View>
  );
}

export function CourseScreen() {
  const nav = useNav();
  const { state } = useStore();
  const { learned, toggle } = useLearned();
  const c = COURSE[nav.route.params?.id];
  if (!c) return <Empty text="नहीं मिला" />;
  const p = pctOf(c.chapters.map((ch) => ch.id), learned);
  return (
    <View>
      <Header title={`${c.icon} ${c.name}`} sub={c.hi} onBack={nav.pop} />
      <Card>
        <Row style={{ justifyContent: 'space-between' }}><Sub>{c.chapters.filter((ch) => learned[ch.id]).length}/{c.chapters.length} chapters पूरे</Sub><Sub>{p.toFixed(0)}%</Sub></Row>
        <Bar pct={p} color={AREA.study.color} />
        <Row>
          <Half><Btn small kind="ghost" label="🤖 पूरे subject का roadmap" onPress={() => nav.tab('ai', { name: 'tutor', params: { auto: true, seed: `Make a complete study roadmap for "${c.name}" (Indian civil engineering): chapter order, prerequisite concepts, must-know derivations and formulas, relevant IS/IRC codes, how this subject is asked in GATE/ESE/IAS (with typical question types), a 4-week plan, and common mistakes. ${langLine('Hinglish')}` } })} /></Half>
          {c.s && <Half><Btn small kind="ghost" label="✍️ इस subject की practice" onPress={() => nav.tab('study', { name: 'quiz', params: { ids: allQuestions(state.study).filter((q) => q.s === c.s).map((q) => q.id).slice(0, 20), title: c.name } })} /></Half>}
        </Row>
        <Btn small label="📋 1-page revision sheet (exam से पहले)" onPress={() => nav.push('sheet', { course: c.id })} />
      </Card>
      <Section>Chapters (index)</Section>
      {c.chapters.map((ch, i) => (
        <Pressable accessibilityRole="button" key={ch.id} onPress={() => nav.push('chapter', { id: ch.id })}>
          <Card style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}>
            <Pressable accessibilityRole="button" hitSlop={10} onPress={() => toggle(ch.id)} style={{ width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: learned[ch.id] ? C.good : '#E2E8F0', marginRight: 12 }}>
              <Text style={{ color: learned[ch.id] ? '#fff' : C.sub, fontWeight: '900' }}>{learned[ch.id] ? '✓' : i + 1}</Text>
            </Pressable>
            <View style={{ flex: 1 }}><Text style={{ fontWeight: '800', fontSize: 15, color: C.ink }}>{ch.title}{LESSONS[ch.id] ? '  📗' : ''}{state.study.notes?.[ch.id] ? '  📥' : ''}</Text><Text numberOfLines={2} style={{ fontSize: 13, color: C.sub, lineHeight: 19 }}>{ch.note}</Text></View>
            <Text style={{ color: C.mute, fontSize: 22 }}>›</Text>
          </Card>
        </Pressable>
      ))}
      <Card><T style={{ marginTop: 0 }}>📘 Standard books / references</T>{c.books.map((b) => <Sub key={b}>• {b}</Sub>)}</Card>
    </View>
  );
}

export function ChapterScreen() {
  const nav = useNav();
  const { state, update } = useStore();
  const { learned, toggle } = useLearned();
  const [lang, setLang] = useState('Hinglish');
  const found = findChapter(nav.route.params?.id);
  if (!found) return <Empty text="Chapter नहीं मिला" />;
  const { course: c, chapter: ch } = found;
  const idx = c.chapters.findIndex((x) => x.id === ch.id);
  const prev = c.chapters[idx - 1], next = c.chapters[idx + 1];
  const words = ch.title.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3);
  const related = allQuestions(state.study).filter((q) => q.s === c.s && words.some((w) => `${q.t} ${q.q}`.toLowerCase().includes(w)));
  const topicPool = chapterPractice(state.study, ch.id);   // GS chapters: only this chapter's topics (A5)
  const pool = topicPool ?? (related.length >= 3 ? related : allQuestions(state.study).filter((q) => q.s === c.s));
  const teach = (mode: 'lecture' | 'numericals' | 'pyq' | 'revise') => {
    const base = `Course: ${c.name} (${LEVELS.find((l) => l.id === c.level)?.name}). Chapter: "${ch.title}". Scope: ${ch.note}. Key formulas: ${ch.formulas.join('; ') || '—'}.`;
    const ask = {
      lecture: 'Teach this chapter like the best IIT professor, from zero to advanced: intuition with a real site/structure example, theory step by step, all important derivations, formulas with units and assumptions, relevant IS/IRC code clauses only if certain, 2 fully solved numerical examples, common mistakes, and a 10-line summary for revision.',
      numericals: 'Give 5 exam-level solved numerical problems (increasing difficulty, GATE/ESE style) with complete step-by-step solutions and final answers with units, then 3 unsolved practice problems with answers.',
      pyq: 'Explain how this chapter is asked in GATE, ESE, SSC JE, State AE and UPSC civil optional: typical question types, weightage trends, traps, and write 6 representative MCQs (with answers and 1-line explanations) plus 2 descriptive questions with model answer outlines.',
      revise: 'Make a one-page rapid revision sheet: definitions, formulas, values to remember, diagrams to draw (describe them), mnemonics, and 10 quick recall questions with answers.',
    }[mode];
    nav.tab('ai', { name: 'tutor', params: { auto: true, chapterId: ch.id, chapterTitle: ch.title, seed: `${base}\n\n${ask}\n${langLine(lang)}` } });
  };
  return (
    <View>
      <Header title={ch.title} sub={`${c.icon} ${c.name} · Chapter ${idx + 1}/${c.chapters.length}`} onBack={nav.pop} />
      <Card>
        <T style={{ marginTop: 0 }}>📖 मुख्य बात</T>
        <Text style={{ fontSize: 15.5, color: C.ink, lineHeight: 24 }}>{ch.note}</Text>
        {ch.formulas.length > 0 && (
          <>
            <T>🧮 ज़रूरी formulas</T>
            {ch.formulas.map((f) => <View key={f} style={{ backgroundColor: '#F1F5F9', borderRadius: 10, padding: 10, marginBottom: 6 }}><Text selectable style={{ fontSize: 15, color: C.ink, fontWeight: '600' }}>{f}</Text></View>)}
          </>
        )}
        {!!ch.tip && <><T>💡 Exam / site tip</T><Sub style={{ color: C.ink }}>{ch.tip}</Sub></>}
      </Card>
      {LESSONS[ch.id] && (
        <Card style={{ borderLeftWidth: 5, borderLeftColor: AREA.study.color }}>
          <Text style={{ fontSize: 17, fontWeight: '900', color: AREA.study.color }}>📗 पूरा lesson (offline)</Text>
          <Lesson text={LESSONS[ch.id]} />
        </Card>
      )}
      {state.study.notes?.[ch.id] && (
        <Card style={{ borderLeftWidth: 5, borderLeftColor: AREA.ai.color }}>
          <Row style={{ justifyContent: 'space-between', alignItems: 'center' }}><Text style={{ fontSize: 17, fontWeight: '900', color: AREA.ai.color }}>📥 आपके saved AI notes</Text><Pressable accessibilityRole="button" hitSlop={10} onPress={() => confirm('Saved notes हटाएँ?', 'यह AI lecture इस chapter से हट जाएगा।', () => update((s) => { const n = { ...(s.study.notes ?? {}) }; delete n[ch.id]; return { ...s, study: { ...s.study, notes: n } }; }))}><Text style={{ color: C.bad }}>🗑</Text></Pressable></Row>
          <Lesson text={state.study.notes[ch.id]} />
        </Card>
      )}
      <Card>
        <T style={{ marginTop: 0 }}>🤖 AI से {LESSONS[ch.id] ? 'और गहराई से' : 'पूरा'} पढ़ें</T>
        <Sub style={{ marginBottom: 6 }}>भाषा चुनें, फिर एक बटन दबाएँ: AI tutor इसी chapter पर professor की तरह पढ़ाएगा। जवाब के नीचे “📥 Save” दबाएँ तो वह यहीं offline पढ़ने के लिए जुड़ जाएगा।</Sub>
        <Chips options={LANGS} value={lang} onChange={setLang} />
        <Row><Half><Btn small label="📖 पूरा lecture" onPress={() => teach('lecture')} /></Half><Half><Btn small kind="ghost" label="🧮 Solved numericals" onPress={() => teach('numericals')} /></Half></Row>
        <Row><Half><Btn small kind="ghost" label="🏅 Exam में कैसे आता है" onPress={() => teach('pyq')} /></Half><Half><Btn small kind="ghost" label="⚡ 1-page revision" onPress={() => teach('revise')} /></Half></Row>
        {!state.account.token && !aiReady(state.proxyUrl) && <Note>AI के लिए Settings → “AI key” में अपनी key डालें। तब तक ऊपर के नोट्स और practice उपलब्ध हैं।</Note>}
      </Card>
      {c.s && pool.length > 0 && (
        <Btn kind="good" label={`✍️ Practice: ${Math.min(10, pool.length)} questions (${topicPool ? 'इसी chapter के topics' : SUBJECT[c.s].name})`} onPress={() => nav.tab('study', { name: 'quiz', params: { ids: pool.slice(0, 10).map((q) => q.id), title: ch.title } })} />
      )}
      <Card style={{ backgroundColor: '#F4F7FF' }}>
        <T style={{ marginTop: 0 }}>🧠 याद पक्का करो</T>
        <Sub style={{ color: C.ink }}>पढ़ने के बाद chapter बंद करके इसकी {recallPoints(ch.id).length} मुख्य बातें खुद से याद करो, फिर मिलाओ।</Sub>
        <Btn small label="🧠 खुद को परखो (बिना देखे याद करो)" onPress={() => nav.push('revise', { ids: [ch.id] })} />
        {(() => { const nx = nextRevision(state.study, ch.id); return nx ? <Sub>🔁 अगला revision: {new Date(nx).toLocaleDateString('hi-IN')} (अपने आप “आज का revision” में आएगा)</Sub> : <Sub>“✓ यह chapter पूरा हुआ” दबाते ही यह chapter कल, फिर ~6, ~15, ~40 दिन बाद revision के लिए लौटेगा।</Sub>; })()}
      </Card>
      <Btn kind={learned[ch.id] ? 'ghost' : 'primary'} label={learned[ch.id] ? '✓ पूरा हो गया (हटाने के लिए दबाएँ)' : '✓ यह chapter पूरा हुआ'} onPress={() => toggle(ch.id)} />
      <Row>
        <Half>{prev && <Btn small kind="ghost" label={`‹ ${prev.title}`} onPress={() => { nav.pop(); nav.push('chapter', { id: prev.id }); }} />}</Half>
        <Half>{next && <Btn small kind="ghost" label={`${next.title} ›`} onPress={() => { nav.pop(); nav.push('chapter', { id: next.id }); }} />}</Half>
      </Row>
      <Card style={{ marginTop: 12 }}><T style={{ marginTop: 0 }}>📘 गहराई के लिए</T>{c.books.map((b) => <Sub key={b}>• {b}</Sub>)}<Note>NPTEL (nptel.ac.in) पर इस subject के free video lectures भी हैं।</Note></Card>
    </View>
  );
}
