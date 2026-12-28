import React, { useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { shareText } from '../share';
import { Btn, Card, Chip, Chips, Field, H, Half, Header, Item, Lesson, Note, Row, Sub, T } from '../ui';
import { textPdf } from '../pdf';
import { useNav } from '../nav';
import { useStore } from '../store';
import { aiReady, chat, DOC_KINDS, DOC_SYSTEM, Msg, offlineDoc, TUTOR_SYSTEM, workContext } from '../ai';
import { C } from '../theme';

export function AiHome() {
  const nav = useNav();
  const { state } = useStore();
  return (
    <View>
      <Header title="AI Assistant" sub={state.proxyUrl ? '🟢 AI server जुड़ा है' : aiReady('') ? '🟢 AI चालू (आपकी key से)' : '⚪ Offline: Settings में AI key डालें'} />
      <Item icon="📝" title="Documents generator" sub={`${DOC_KINDS.length} प्रकार: MoM, EOT, RFI, claims, letters, reports…`} onPress={() => nav.push('docgen')} />
      <Item icon="🎓" title="AI tutor: doubt solving" sub="किसी भी civil topic पर step-by-step" onPress={() => nav.push('tutor')} />
      <Item icon="✍️" title="Answer writing review (ESE/IAS mains)" sub="आपका उत्तर → marks, कमियाँ, model outline" onPress={() => nav.push('tutor', { mode: 'answer' })} />
      <Item icon="⚙️" title="Server, login और sync" sub={state.account.token ? `✅ ${state.account.email}` : 'Server URL और account यहाँ set करें'} onPress={() => nav.tab('home', { name: 'settings' })} />
      <Note>Login होने पर AI server के secure prompts और आपकी daily limit के साथ चलता है।</Note>
    </View>
  );
}

export function DocGen() {
  const nav = useNav();
  const { state } = useStore();
  const [kind, setKind] = useState<string>(nav.route.params?.kind && DOC_KINDS.some((d) => d.k === nav.route.params?.kind) ? nav.route.params.kind : DOC_KINDS[0].k);
  const [workId, setWorkId] = useState<string>(nav.route.params?.workId ?? '');
  const [input, setInput] = useState('');
  const [out, setOut] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const work = state.works.find((w) => w.id === workId);
  const hint = DOC_KINDS.find((d) => d.k === kind)?.hint ?? '';
  const run = async () => {
    const ctx = workContext(work);
    setBusy(true);
    const r = await chat(state.proxyUrl, DOC_SYSTEM, [{ role: 'user', content: `Document type: ${kind}\n\nProject data:\n${ctx || '(none)'}\n\nMy notes:\n${input || '(none)'}` }], state.account.token);
    if (r.ok) { setOut(r.text); setNote('AI draft: भेजने से पहले तथ्य, तारीखें और राशि जाँचें'); }
    else { setOut(offlineDoc(kind, input, ctx)); setNote(r.error ? `⚠ ${r.error}: offline template` : state.proxyUrl ? '⚠ AI server नहीं मिला: offline template' : 'Offline template ([__] भरें)'); }
    setBusy(false);
  };
  return (
    <View>
      <Header title="Documents" onBack={nav.pop} />
      <Card>
        <T>Document type</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{DOC_KINDS.map((d) => <Chip key={d.k} label={d.k} active={kind === d.k} onPress={() => { setKind(d.k); setOut(''); }} />)}</View>
        {state.works.length > 0 && (<><T>Work (data जोड़ने के लिए)</T><Chips options={['—', ...state.works.map((w) => w.name)]} value={work?.name ?? '—'} onChange={(v) => setWorkId(state.works.find((w) => w.name === v)?.id ?? '')} /></>)}
        <Field label={hint} value={input} onChange={setInput} multiline />
        <Btn label="तैयार करें" onPress={run} disabled={busy} />
        {busy && <ActivityIndicator style={{ marginTop: 10 }} color={C.brand} />}
      </Card>
      {!!out && (
        <Card>
          <Sub>{note}</Sub>
          <Text selectable style={{ marginTop: 8, color: C.ink, lineHeight: 21 }}>{out}</Text>
          <Row><Half><Btn small kind="ghost" label="📤 Share / copy" onPress={() => shareText(out)} /></Half><Half><Btn small kind="ghost" label="📄 PDF" onPress={() => textPdf(kind, out).catch(() => {})} /></Half></Row>
        </Card>
      )}
    </View>
  );
}

export function Tutor() {
  const nav = useNav();
  const { state, update } = useStore();
  const [saved, setSaved] = useState(false);
  const answerMode = nav.route.params?.mode === 'answer';
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState<string>(nav.route.params?.seed ?? '');
  const [q, setQ] = useState<string>(nav.route.params?.q ?? ''); const [marks, setMarks] = useState<string>(nav.route.params?.marks ?? '15');
  const pts: string[] = nav.route.params?.points ?? [];
  const [busy, setBusy] = useState(false);
  const autoDone = React.useRef(false);
  React.useEffect(() => { if (nav.route.params?.auto && nav.route.params?.seed && !autoDone.current) { autoDone.current = true; send(nav.route.params.seed); } }, []);
  const send = async (text: string) => {
    if (!text.trim()) return;
    const next: Msg[] = [...msgs, { role: 'user', content: text }];
    setMsgs(next); setInput(''); setBusy(true);
    const r = await chat(state.proxyUrl, TUTOR_SYSTEM, next, state.account.token);
    setMsgs([...next, { role: 'assistant', content: r.ok ? r.text : r.error ? `⚠ ${r.error}` : state.proxyUrl ? '⚠ AI server से जवाब नहीं मिला। URL/नेटवर्क जाँचें।' : 'AI tutor के लिए Settings → “AI key” में अपनी Claude API key डालें। तब तक Library के lessons, flashcards और explanations देखें।' }]);
    setBusy(false);
  };
  return (
    <View>
      <Header title={answerMode ? 'Answer writing review' : 'AI Tutor'} sub="Hindi/English में पूछें" onBack={nav.pop} />
      {answerMode && msgs.length === 0 && (
        <Card>
          <Field label="Question" value={q} onChange={setQ} multiline />
          <Field label="Max marks" value={marks} onChange={setMarks} kb="numeric" />
          <Field label="आपका उत्तर" value={input} onChange={setInput} multiline />
          {pts.length > 0 && <Note>AI इन points से भी मिलाएगा: {pts.length} structure points</Note>}
          <Btn label="Evaluate" disabled={!input.trim()} onPress={() => send(`Evaluate my answer.\nQuestion (${marks} marks): ${q}\n${pts.length ? `\nA good answer should cover:\n- ${pts.join('\n- ')}\n` : ''}\nMy answer:\n${input}\n\nGive marks out of ${marks}, what I did well, missing points (from the list above too), and a model outline. Reply in simple Hinglish.`)} />
        </Card>
      )}
      {!answerMode && msgs.length === 0 && (
        <Card>
          <Sub>उदाहरण:</Sub>
          {['Moment distribution method को example से समझाओ', 'Terzaghi bearing capacity के assumptions और formula', 'Doubly reinforced beam कब और क्यों', 'Hydraulic jump का energy loss derive करो'].map((x) => <Chip key={x} label={x} onPress={() => send(x)} />)}
        </Card>
      )}
      {msgs.map((m, i) => (
        <Card key={i} style={m.role === 'user' ? { backgroundColor: '#EAF0FF', marginLeft: 30 } : { marginRight: 10 }}>
          {m.role === 'assistant' && !m.content.startsWith('⚠') && !m.content.startsWith('AI tutor के लिए') ? <Lesson text={m.content} /> : <Text selectable style={{ color: C.ink, lineHeight: 21 }}>{i === 0 && m.content.length > 300 ? m.content.slice(0, 300) + '…' : m.content}</Text>}
          {m.role === 'assistant' && nav.route.params?.chapterId && m.content.length > 200 && !m.content.startsWith('⚠') && (
            <Btn small kind="ghost" label={`📥 “${nav.route.params.chapterTitle}” के notes में save करें`} onPress={() => { update((s) => ({ ...s, study: { ...s.study, notes: { ...(s.study.notes ?? {}), [nav.route.params!.chapterId]: m.content } } })); setSaved(true); }} />
          )}
        </Card>
      ))}
      {saved && <Sub style={{ color: C.good, textAlign: 'center' }}>✅ Save हो गया: Library के chapter में offline पढ़ सकते हैं।</Sub>}
      {busy && <ActivityIndicator color={C.brand} />}
      {(!answerMode || msgs.length > 0) && (
        <Card>
          <Field label="" value={input} onChange={setInput} multiline placeholder="अपना सवाल लिखें…" />
          <Btn label="भेजें" onPress={() => send(input)} disabled={busy} />
        </Card>
      )}
      <Note>AI गलती कर सकता है: exam/design के लिए standard book और IS code से मिलान करें।</Note>
    </View>
  );
}
