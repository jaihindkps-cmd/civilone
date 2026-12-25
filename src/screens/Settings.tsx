import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Switch, Text, View } from 'react-native';
import { Btn, Card, Chips, confirm, Field, H, Half, Header, Note, Result, Row, Sub } from '../ui';
import { useNav } from '../nav';
import { useStore } from '../store';
import * as API from '../api';
import { exportBackup, importBackup, rescheduleReminders } from '../device';
import { C } from '../theme';
import { keySync, loadKey, saveKey } from '../keystore';
import { claudeDirect, looksLikeKey } from '../direct';

export default function Settings() {
  const nav = useNav();
  const { state, update, sync, syncNow } = useStore();
  const [email, setEmail] = useState(state.account.email);
  const [pw, setPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [name, setName] = useState(state.name);
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');
  const acc = state.account;
  const run = async (label: string, fn: () => Promise<void>) => {
    setBusy(label); setMsg('');
    try { await fn(); } catch (e) { setMsg(`⚠ ${(e as Error).message}`); }
    setBusy('');
  };
  const signIn = (isNew: boolean) => run(isNew ? 'register' : 'login', async () => {
    const r = isNew ? await API.register(state.proxyUrl, email.trim(), pw, name.trim()) : await API.login(state.proxyUrl, email.trim(), pw);
    const remote = await API.pull(state.proxyUrl, r.token);
    // first login on this device: if server already has data, take it only when local is empty; otherwise mark local dirty so conflict UI decides
    const localEmpty = !state.works.length && !state.study.attempts.length && !state.bbs.length;
    update((s) => ({ ...s, name: s.name || r.user.name, account: { email: r.user.email, name: r.user.name, token: r.token, rev: localEmpty ? 0 : remote.rev ? -1 : 0, lastSync: 0, dirty: !localEmpty } }), { silent: true });
    setPw('');
    setMsg(isNew ? '✅ Account बन गया' : '✅ Login हो गया');
    setTimeout(() => syncNow(localEmpty ? 'takeServer' : 'auto'), 300);
  });
  const remind = (p: Partial<typeof state.reminders>) => {
    update((s) => ({ ...s, reminders: { ...s.reminders, ...p } }), { silent: true });
    setTimeout(() => rescheduleReminders({ ...state, reminders: { ...state.reminders, ...p } }).then((n) => setMsg(`🔔 ${n} reminders set`)).catch((e) => setMsg(`⚠ ${e.message}`)), 50);
  };
  return (
    <View>
      <Header title="Settings" sub="Account · Sync · Backup · Reminders" onBack={nav.pop} />
      {!!msg && <Card style={{ backgroundColor: msg.startsWith('⚠') ? '#FFF1F0' : '#EEFBF3' }}><Sub>{msg}</Sub></Card>}

      <Card>
        <H>👤 आपकी भूमिका</H>
        <Chips options={['student', 'engineer', 'contractor', 'consultant']} value={state.profile.role} onChange={(v) => update((s) => ({ ...s, profile: { ...s.profile, role: v as typeof s.profile.role } }), { silent: true })} />
        <Field label="नाम" value={state.name} onChange={(v) => update((s) => ({ ...s, name: v }))} />
        <Btn small kind="ghost" label="Welcome screens फिर से देखें" onPress={() => update((s) => ({ ...s, profile: { ...s.profile, onboarded: false } }), { silent: true })} />
      </Card>

      <Card>
        <H>📜 शर्तें और निजता</H>
        <Sub>App में कौन-सा data कहाँ जाता है, और इस्तेमाल की शर्तें।</Sub>
        <Btn small kind="ghost" label="पढ़ें" onPress={() => nav.push('terms')} />
      </Card>

      <AiKeyCard />

      <Card>
        <H>☁️ Server (वैकल्पिक)</H>
        <Field label="Server URL" value={state.proxyUrl} onChange={(v) => update((s) => ({ ...s, proxyUrl: v.trim() }), { silent: true })} placeholder="https://civilone-server.onrender.com" />
        <Btn small kind="ghost" label={busy === 'health' ? 'जाँच रहा हूँ…' : 'Connection जाँचें'} onPress={() => run('health', async () => { const h = await API.health(state.proxyUrl); setMsg(`✅ Server v${h.version} चालू · AI ${h.ai ? 'उपलब्ध' : 'set नहीं'}`); })} />
        <Note>अपना server: repo के server/ folder को Render/Railway/VPS पर deploy करें (README देखें)।</Note>
      </Card>

      <Card>
        <H>👤 Account & sync</H>
        {acc.token ? (
          <>
            <Result rows={[['Logged in', acc.email], ['Last sync', acc.lastSync ? new Date(acc.lastSync).toLocaleString() : '—'], ['Status', sync.msg || (acc.dirty ? 'बदलाव upload होने बाकी' : 'Up to date')]]} ok={sync.state === 'error' || sync.state === 'conflict' ? false : undefined} />
            {sync.state === 'syncing' && <ActivityIndicator color={C.brand} style={{ marginTop: 8 }} />}
            {sync.state === 'conflict' && (
              <View style={{ marginTop: 8 }}>
                <Sub>Server पर data: {sync.server?.updated ? new Date(sync.server.updated).toLocaleString() : ''} ({sync.server?.device || 'दूसरा device'}) · {sync.server?.data?.works?.length ?? 0} works</Sub>
                <Row><Half><Btn kind="ghost" label="इस फ़ोन का रखें" onPress={() => syncNow('keepLocal')} /></Half><Half><Btn kind="ghost" label="Server का लें" onPress={() => Alert.alert('पक्का?', 'इस फ़ोन का unsynced data बदल जाएगा। पहले backup लेना बेहतर है।', [{ text: 'रद्द' }, { text: 'हाँ, लें', onPress: () => syncNow('takeServer') }])} /></Half></Row>
              </View>
            )}
            <Row><Half><Btn label="🔄 Sync now" onPress={() => syncNow('auto')} /></Half><Half><Btn kind="danger" label="Logout" onPress={() => confirm('Logout करें?', 'इस फ़ोन का data बना रहेगा; sync रुक जाएगा।', () => update((s) => ({ ...s, account: { ...s.account, token: '', rev: 0, dirty: false } }), { silent: true }), 'Logout')} /></Half></Row>
            <Note>बदलाव 20 सेकंड बाद अपने-आप sync होते हैं। Photos सिर्फ़ इसी फ़ोन में रहती हैं।</Note>
            <Field label="Password (बदलने / account हटाने के लिए)" value={pw} onChange={setPw} secure />
            {pw.length > 0 && <Field label="नया password (8+ अक्षर)" value={newPw} onChange={setNewPw} secure />}
            <Row>
              <Half><Btn small kind="ghost" label="Password बदलें" disabled={!pw || newPw.length < 8} onPress={() => run('pw', async () => { await API.changePassword(state.proxyUrl, acc.token, pw, newPw); setPw(''); setNewPw(''); setMsg('✅ Password बदल गया'); })} /></Half>
              <Half><Btn small kind="danger" label="Account हटाएँ" disabled={!pw} onPress={() => confirm('Account हमेशा के लिए हटाएँ?', 'Server से आपका account और cloud data मिट जाएगा। इस फ़ोन का data बना रहेगा।', () => run('del', async () => { await API.deleteAccount(state.proxyUrl, acc.token, pw); update((s) => ({ ...s, account: { email: '', name: '', token: '', rev: 0, lastSync: 0, dirty: false } }), { silent: true }); setPw(''); setMsg('✅ Account और cloud data हटा दिए गए'); }))} /></Half>
            </Row>
          </>
        ) : (
          <>
            <Field label="नाम" value={name} onChange={setName} />
            <Field label="Email" value={email} onChange={setEmail} kb="email-address" />
            <Field label="Password (8+ अक्षर)" value={pw} onChange={setPw} secure />
            <Row><Half><Btn label={busy === 'login' ? '…' : 'Login'} onPress={() => signIn(false)} disabled={!!busy} /></Half><Half><Btn kind="ghost" label={busy === 'register' ? '…' : 'नया account'} onPress={() => signIn(true)} disabled={!!busy} /></Half></Row>
            <Note>Login से: कई फ़ोन पर वही data, फ़ोन खोने पर भी data सुरक्षित, AI tutor/documents/MCQ generator।</Note>
          </>
        )}
      </Card>

      <Card>
        <H>💾 Backup (बिना internet)</H>
        <Sub>पूरा data एक file में: WhatsApp/Drive/email पर सुरक्षित रखें।</Sub>
        <Row>
          <Half><Btn kind="ghost" label={busy === 'exp' ? '…' : '⬆️ Backup file'} onPress={() => run('exp', () => exportBackup(state))} /></Half>
          <Half><Btn kind="ghost" label={busy === 'imp' ? '…' : '⬇️ Restore'} onPress={() => Alert.alert('Restore', 'Backup file का data इस फ़ोन के data की जगह आ जाएगा।', [{ text: 'रद्द' }, { text: 'File चुनें', onPress: () => run('imp', async () => { const s = await importBackup(state); if (s) { update(() => s); setMsg(`✅ Restore: ${s.works.length} works, ${s.study.attempts.length} attempts`); } }) }])} /></Half>
        </Row>
      </Card>

      <Card>
        <H>📖 Questions</H>
        <Row style={{ alignItems: 'center', justifyContent: 'space-between' }}><Text style={{ color: C.ink, flex: 1 }}>हिन्दी में सवाल</Text><Switch value={state.hindiQ === true} onValueChange={(v) => update((s) => ({ ...s, hindiQ: v }), { silent: true })} /></Row>
        <Sub>जिन सवालों का हिन्दी अनुवाद है (अभी Polity और History के चुने हुए), वे हिन्दी में दिखेंगे। बाकी English में ही रहेंगे। Quiz/Mock में 'हि/EN' से बदल सकते हैं।</Sub>
      </Card>

      <Card>
        <H>🔔 Reminders</H>
        <Row style={{ alignItems: 'center', justifyContent: 'space-between' }}><Text style={{ color: C.ink, flex: 1 }}>Bid due और completion date (3 और 1 दिन पहले)</Text><Switch value={state.reminders.bids} onValueChange={(v) => remind({ bids: v })} /></Row>
        <Row style={{ alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}><Text style={{ color: C.ink, flex: 1 }}>रोज़ पढ़ाई का reminder</Text><Switch value={state.reminders.study} onValueChange={(v) => remind({ study: v })} /></Row>
        {state.reminders.study && <><Sub>समय</Sub><Chips options={['06:00', '07:30', '09:00', '18:00', '20:00', '21:30']} value={`${String(state.reminders.hour).padStart(2, '0')}:${String(state.reminders.minute).padStart(2, '0')}`} onChange={(v) => { const [h, m] = v.split(':').map(Number); remind({ hour: h, minute: m }); }} /></>}
        <Btn small kind="ghost" label="Reminders फिर से set करें" onPress={() => run('rem', async () => setMsg(`🔔 ${await rescheduleReminders(state)} reminders set`))} />
      </Card>

      <Card>
        <H>ℹ️ About</H>
        <Result rows={[['Works', String(state.works.length)], ['BBS / Rate docs', `${state.bbs.length} / ${state.rates.length}`], ['Questions attempted', String(state.study.attempts.length)], ['AI questions saved', String(state.study.custom.length)]]} />
        <Note>CivilOne v3 · Calculations preliminary हैं: final design licensed engineer और current IS/IRC codes से।</Note>
      </Card>
    </View>
  );
}

/** Direct AI: user's own Claude API key, stored only on this phone. */
function AiKeyCard() {
  const [saved, setSaved] = useState(keySync());
  const [val, setVal] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { loadKey().then(setSaved); }, []);
  const mask = saved ? `${saved.slice(0, 10)}…${saved.slice(-4)}` : '';
  return (
    <Card>
      <H>🤖 AI key (बिना server के AI)</H>
      <Sub style={{ marginBottom: 8 }}>अपनी Claude API key डालें, तो AI tutor, answer review, documents और MCQ generator सीधे चलेंगे। Key सिर्फ़ इसी फ़ोन में रहती है: backup, sync या किसी server पर नहीं जाती। ख़र्च आपके Anthropic account से कटेगा।</Sub>
      {saved ? <Note>✅ Key saved: {mask}</Note> : null}
      <Field label={saved ? 'नई key (बदलने के लिए)' : 'API key'} value={val} onChange={setVal} placeholder="sk-ant-…" secure />
      <Row>
        <Half><Btn small label={busy ? 'जाँच रहा हूँ…' : 'Save + जाँचें'} disabled={busy || !val.trim()} onPress={async () => {
          if (!looksLikeKey(val)) { setMsg('⚠ यह Claude API key जैसी नहीं दिखती (sk-ant- से शुरू होती है)'); return; }
          setBusy(true); setMsg('');
          try { await claudeDirect(val, 'Reply with OK only.', [{ role: 'user', content: 'ping' }], 5); await saveKey(val); setSaved(val.trim()); setVal(''); setMsg('✅ Key काम कर रही है और save हो गई'); }
          catch (e) { setMsg(`⚠ ${(e as Error).message}`); }
          setBusy(false);
        }} /></Half>
        <Half><Btn small kind="ghost" label="Key हटाएँ" disabled={!saved} onPress={async () => { await saveKey(''); setSaved(''); setMsg('Key हटा दी गई'); }} /></Half>
      </Row>
      {!!msg && <Sub style={{ marginTop: 6 }}>{msg}</Sub>}
      <Note>Key कहाँ से: console.anthropic.com → API Keys → Create key। Server URL भरा हो तो AI server से चलेगा, नहीं तो इस key से।</Note>
    </Card>
  );
}
