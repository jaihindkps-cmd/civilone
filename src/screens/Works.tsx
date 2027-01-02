import { ymd, parseYmd } from '../eng/core';
import React, { useState } from 'react';
import { Pressable, Share, Text, View } from 'react-native';
import { Bar, Btn, Card, Check, Chip, Chips, DateField, Empty, Field, H, Half, Header, Item, Note, NumField, Pill, Result, Row, Section, Stat, Sub, T, Tip, confirm } from '../ui';
import { Image, Alert } from 'react-native';
import { workReportPdf, raBillPdf } from '../pdf';
import { takePhoto, deletePhoto } from '../device';
import { useNav } from '../nav';
import { newWork, useStore, useWork, uid } from '../store';
import { STAGES, ToolId, cubeSamples, QUALITY_TESTS } from '../data/lifecycle';
import { Work } from '../types';
import * as WK from '../eng/works';
import { f, inr } from '../eng/core';
import { SCurve } from '../charts';
import { CpmEditor } from './Calc';
import { C } from '../theme';

export const TOOL_LABEL: Record<ToolId, string> = {
  gonogo: '🎯 Go / No-Go', nit: '📄 NIT details', eligibility: '✅ Eligibility check', bidcap: '📈 Bid capacity', boq: '📋 BOQ pricing',
  bidprice: '💰 Bid price', l1: '🏁 L1 comparison', cashflow: '💵 Cash-flow', evm: '📊 Progress (EVM)', dpr: '📝 Daily report & tasks',
  risk: '⚠️ Risk register', cpm: '🗓 CPM schedule', rabill: '🧾 RA bills', escalation: '📈 Price escalation', ld: '⏰ Delay & LD',
  docs: '🤖 Documents (AI)', quality: '🧪 Quality & tests', eot: '⏳ Hindrance & EOT',
};

export function stageProgress(w: Work, id: string) {
  const st = STAGES.find((s) => s.id === id)!;
  const done = st.checklist.filter((c) => w.checks[id]?.[c]).length;
  return { done, total: st.checklist.length, pct: (done / st.checklist.length) * 100 };
}
export function workAlerts(w: Work): string[] {
  const a: string[] = [];
  const dl = WK.daysLeft(w.bidDue);
  const si = STAGES.findIndex((s) => s.id === w.stage);
  if (si <= 5 && Number.isFinite(dl) && dl >= 0 && dl <= 7) a.push(`📅 Bid ${dl} दिन में due`);
  if (si >= 9 && w.end) {
    const e = WK.evm(w.contractValue || w.estimate, WK.plannedPctS(w.start, w.end), w.actualPct, w.spent);
    if (e.spi < 0.9) a.push(`⏱ Schedule पीछे (SPI ${f(e.spi)})`);
    if (w.spent > 0 && e.cpi < 0.9) a.push(`💸 Cost overrun (CPI ${f(e.cpi)})`);
    const de = WK.daysLeft(w.end);
    if (Number.isFinite(de) && de < 0 && w.actualPct < 100) a.push(`⚠️ Completion date ${-de} दिन पहले निकल गई: EOT/LD देखें`);
  }
  const hiRisk = w.risks.filter((r) => r.prob * r.impact >= 15).length;
  if (hiRisk) a.push(`🔴 ${hiRisk} high risk खुले`);
  return a;
}

export function WorksList() {
  const nav = useNav();
  const { state, update } = useStore();
  const [name, setName] = useState('');
  const [client, setClient] = useState('');
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  return (
    <View>
      <Header title="Tender / काम" sub="Tender देखने से CC और पैसा वापस मिलने तक, 13 चरणों में" right={<Btn small label={open ? 'बंद' : '+ नया'} onPress={() => setOpen(!open)} />} />
      {open && (
        <Card>
          <Field label="Work का नाम" value={name} onChange={setName} placeholder="जैसे: C/o 2-lane road, km 12–18" />
          <Field label="Department / Client" value={client} onChange={setClient} placeholder="PWD Division-II" />
          <Btn label="Create" onPress={() => { if (!name.trim()) return; const w = newWork({ name: name.trim(), client: client.trim() }); update((s) => ({ ...s, works: [w, ...s.works] })); setName(''); setClient(''); setOpen(false); nav.push('work', { id: w.id }); }} />
        </Card>
      )}
      {state.works.length === 0 && !open && (
        <Card>
          <H>3 आसान कदम</H>
          {[['1', 'ऊपर “+ नया” दबाएँ', 'सिर्फ़ काम का नाम लिखें, बाकी बाद में'], ['2', 'चरण खोलें', 'जो हो गया उस पर ✓ लगाएँ'], ['3', 'Tools चलाएँ', 'Bid capacity, BOQ rate, L1, RA bill, EOT, LD: सब अपने-आप हिसाब']].map(([n, t, d]) => (
            <Row key={n} style={{ alignItems: 'center', marginBottom: 8 }}><View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: C.brand, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#fff', fontWeight: '900' }}>{n}</Text></View><View style={{ flex: 1 }}><Text style={{ fontWeight: '800', color: C.ink }}>{t}</Text><Sub>{d}</Sub></View></Row>
          ))}
          <Btn kind="ghost" label="👀 पहले Demo work देखें" onPress={() => {
            const w = newWork({ name: 'Demo: C/o community hall (G+1)', client: 'PWD Division-II', estimate: 24500000, emd: 490000, periodMonths: 10, stage: 'execute', contractValue: 23200000, start: ymd(new Date(Date.now() - 120 * 864e5)), end: ymd(new Date(Date.now() + 180 * 864e5)), actualPct: 31, spent: 8100000,
              risks: [{ id: uid(), title: 'Steel rate बढ़ना', prob: 4, impact: 4 }, { id: uid(), title: 'मानसून में excavation रुकना', prob: 3, impact: 3 }],
              boq: [{ id: uid(), desc: 'Earthwork in excavation', unit: 'm³', qty: 850, estRate: 310, myRate: 285, doneQty: 850 }, { id: uid(), desc: 'RCC M25 (excluding steel)', unit: 'm³', qty: 420, estRate: 9800, myRate: 9350, doneQty: 160 }, { id: uid(), desc: 'Reinforcement Fe500D', unit: 'kg', qty: 52000, estRate: 92, myRate: 88, doneQty: 21000 }, { id: uid(), desc: 'Brickwork 1:6', unit: 'm³', qty: 310, estRate: 7600, myRate: 7200, doneQty: 40 }] });
            update((s) => ({ ...s, works: [w, ...s.works] }));
          }} />
        </Card>
      )}
      {state.works.length > 4 && <Field label="" value={q} onChange={setQ} placeholder="🔎 Work खोजें (नाम / विभाग)" />}
      {state.works.filter((w) => !q || `${w.name} ${w.client}`.toLowerCase().includes(q.toLowerCase())).map((w) => {
        const si = STAGES.findIndex((s) => s.id === w.stage);
        const al = workAlerts(w);
        return (
          <Item key={w.id} title={w.name} sub={`${w.client || '—'} · ${inr(w.contractValue || w.estimate)}\nStage ${si + 1}/13: ${STAGES[si]?.name}${al.length ? `\n${al[0]}` : ''}`}
            right={<Pill text={`चरण ${si + 1}/13`} color={al.length ? C.warn : C.good} />} onPress={() => nav.push('work', { id: w.id })} />
        );
      })}
    </View>
  );
}

export function WorkDetail() {
  const nav = useNav();
  const { update } = useStore();
  const { work: w, patch } = useWork(nav.route.params?.id);
  if (!w) return <Empty text="Work नहीं मिला" />;
  const si = STAGES.findIndex((s) => s.id === w.stage);
  const val = w.contractValue || w.estimate;
  const e = WK.evm(val, WK.plannedPctS(w.start, w.end), w.actualPct, w.spent);
  const alerts = workAlerts(w);
  return (
    <View>
      <Header title={w.name} sub={w.client} onBack={nav.pop} right={<Btn small kind="ghost" label="📄 Report" onPress={() => workReportPdf(w).catch((e) => Alert.alert('PDF', String(e?.message ?? e)))} />} />
      <Card>
        <Row>
          <Stat label="Estimate" value={inr(w.estimate)} />
          <Stat label="Contract" value={w.contractValue ? inr(w.contractValue) : '—'} />
          <Stat label={si >= 9 ? 'Progress' : 'Bid due'} value={si >= 9 ? `${w.actualPct}%` : Number.isFinite(WK.daysLeft(w.bidDue)) ? `${WK.daysLeft(w.bidDue)} d` : '—'} />
        </Row>
        {si >= 9 && w.end !== '' && <Row><Stat label="SPI" value={f(e.spi)} color={e.spi >= 0.95 ? C.good : C.bad} /><Stat label="CPI" value={w.spent ? f(e.cpi) : '—'} color={e.cpi >= 0.95 ? C.good : C.bad} /><Stat label="EAC" value={w.spent ? inr(e.eac) : '—'} /></Row>}
        {alerts.map((a) => <Sub key={a}>{a}</Sub>)}
      </Card>
      {(() => {
        const cur = STAGES[si];
        if (!cur) return null;
        const todo = cur.checklist.filter((c) => !w.checks[cur.id]?.[c]).slice(0, 3);
        return (
          <Card style={{ borderLeftWidth: 5, borderLeftColor: C.accent }}>
            <Text style={{ fontWeight: '900', fontSize: 16, color: C.ink }}>👉 अभी यह करें · चरण {cur.n}: {cur.name}</Text>
            <Sub style={{ marginBottom: 6 }}>{cur.goal}</Sub>
            {todo.length ? todo.map((c) => <Check key={c} label={c} on={false} onPress={() => patch((x) => ({ checks: { ...x.checks, [cur.id]: { ...(x.checks[cur.id] ?? {}), [c]: true } } }))} />) : <Sub>✅ इस चरण की checklist पूरी। अगले चरण पर जाएँ।</Sub>}
            <Row><Half><Btn small kind="ghost" label="चरण खोलें" onPress={() => nav.push('stage', { id: w.id, stage: cur.id })} /></Half>{cur.tools[0] && <Half><Btn small kind="ghost" label={TOOL_LABEL[cur.tools[0]]} onPress={() => nav.push('tool', { id: w.id, tool: cur.tools[0] })} /></Half>}</Row>
          </Card>
        );
      })()}
      <Section>सभी 13 चरण</Section>
      {STAGES.map((s, i) => {
        const p = stageProgress(w, s.id);
        const cur = s.id === w.stage;
        return (
          <Pressable accessibilityRole="button" key={s.id} onPress={() => nav.push('stage', { id: w.id, stage: s.id })}>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: cur ? '#EAF0FF' : '#fff', borderRadius: 12, padding: 10, marginBottom: 6, borderWidth: 1, borderColor: cur ? C.brand : C.line }}>
              <View style={{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: p.pct === 100 ? C.good : i <= si ? C.brand : '#D5DBE8', marginRight: 10 }}>
                <Text style={{ color: '#fff', fontWeight: '800' }}>{p.pct === 100 ? '✓' : s.n}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '700', color: C.ink }}>{s.name}{cur ? '  • अभी' : ''}</Text>
                <Bar pct={p.pct} h={5} color={p.pct === 100 ? C.good : C.brand} />
              </View>
              <Text style={{ color: C.sub, marginLeft: 8, fontSize: 12 }}>{p.done}/{p.total}</Text>
            </View>
          </Pressable>
        );
      })}
      <Row>
        <Half><Btn kind="ghost" small label="📋 Copy बनाएँ" onPress={() => { const c = newWork({ ...JSON.parse(JSON.stringify(w)), id: uid(), name: `${w.name} (copy)`, createdAt: Date.now(), logs: [], bills: [], hindrances: [], bids: [], actualPct: 0, spent: 0, completedOn: '' }); update((s) => ({ ...s, works: [c, ...s.works] })); nav.pop(); nav.push('work', { id: c.id }); }} /></Half>
        <Half><Btn kind="danger" small label="Work हटाएँ" onPress={() => confirm('Work हटाएँ?', `"${w.name}" का सारा data (BOQ, bills, DPR, photos) हट जाएगा।`, () => { update((s) => ({ ...s, works: s.works.filter((x) => x.id !== w.id) })); nav.pop(); })} /></Half>
      </Row>
      <Note>Stage बदलने के लिए stage खोलकर “इसे current stage बनाएँ” दबाएँ।</Note>
      {si < 0 && <Btn label="Reset stage" onPress={() => patch({ stage: 'pretender' })} />}
    </View>
  );
}

export function StageScreen() {
  const nav = useNav();
  const { work: w, patch } = useWork(nav.route.params?.id);
  const st = STAGES.find((s) => s.id === nav.route.params?.stage);
  if (!w || !st) return <Empty text="नहीं मिला" />;
  const p = stageProgress(w, st.id);
  const next = STAGES[STAGES.findIndex((s) => s.id === st.id) + 1];
  return (
    <View>
      <Header title={`${st.n}. ${st.name}`} sub={`${st.who} · ${st.goal}`} onBack={nav.pop} />
      <Card>
        <Row style={{ justifyContent: 'space-between' }}><T>① क्या-क्या करना है</T><Sub>{p.done}/{p.total} पूरे</Sub></Row>
        <Bar pct={p.pct} color={p.pct === 100 ? C.good : C.brand} />
        {st.checklist.map((c) => <Check key={c} label={c} on={!!w.checks[st.id]?.[c]} onPress={() => patch((x) => ({ checks: { ...x.checks, [st.id]: { ...(x.checks[st.id] ?? {}), [c]: !x.checks[st.id]?.[c] } } }))} />)}
      </Card>
      {st.tools.length > 0 && (
        <Card>
          <T>② हिसाब के tools</T>
          {st.tools.map((t) => <Item key={t} title={TOOL_LABEL[t]} onPress={() => nav.push('tool', { id: w.id, tool: t })} />)}
        </Card>
      )}
      {st.docs.length > 0 && (
        <Card>
          <T>③ Letters / documents (AI)</T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{st.docs.map((d) => <Chip key={d} label={d} onPress={() => nav.tab('ai', { name: 'docgen', params: { workId: w.id, kind: d } })} />)}</View>
        </Card>
      )}
      {w.stage !== st.id && <Btn kind="ghost" label="इसे current stage बनाएँ" onPress={() => patch({ stage: st.id })} />}
      {w.stage === st.id && next && <Btn kind="good" label={`अगला stage: ${next.name} →`} onPress={() => { patch({ stage: next.id }); nav.pop(); nav.push('stage', { id: w.id, stage: next.id }); }} />}
      {p.pct < 100 && w.stage === st.id && <Note>अधूरे items के साथ आगे बढ़ना संभव है, पर जोखिम ध्यान रखें।</Note>}
    </View>
  );
}

/* ================================ Tools ================================ */
export function ToolScreen() {
  const nav = useNav();
  const { work: w, patch } = useWork(nav.route.params?.id);
  const tool = nav.route.params?.tool as ToolId;
  if (!w) return <Empty text="नहीं मिला" />;
  const P = { w, patch };
  return (
    <View>
      <Header title={TOOL_LABEL[tool]} sub={w.name} onBack={nav.pop} />
      {tool === 'gonogo' && <GoNoGo {...P} />}
      {tool === 'nit' && <Nit {...P} />}
      {tool === 'eligibility' && <Eligibility {...P} />}
      {tool === 'bidcap' && <BidCap {...P} />}
      {tool === 'boq' && <Boq {...P} />}
      {tool === 'bidprice' && <BidPrice {...P} />}
      {tool === 'l1' && <L1 {...P} />}
      {tool === 'cashflow' && <CashFlow {...P} />}
      {tool === 'evm' && <Evm {...P} />}
      {tool === 'dpr' && <Dpr {...P} />}
      {tool === 'risk' && <Risks {...P} />}
      {tool === 'cpm' && <CpmEditor acts={w.acts} onChange={(acts) => patch({ acts })} />}
      {tool === 'rabill' && <RaBills {...P} />}
      {tool === 'escalation' && <Escalation {...P} />}
      {tool === 'ld' && <Ld {...P} />}
      {tool === 'eot' && <Eot {...P} />}
      {tool === 'quality' && <Quality {...P} />}
      {tool === 'docs' && <Card><Sub>Documents AI tab में खुलेंगे, इस work का data अपने आप जुड़ जाएगा।</Sub><Btn label="Documents खोलें" onPress={() => nav.tab('ai', { name: 'docgen', params: { workId: w.id } })} /></Card>}
    </View>
  );
}
type TP = { w: Work; patch: (p: Partial<Work> | ((w: Work) => Partial<Work>)) => void };

function GoNoGo({ w, patch }: TP) {
  const g = WK.goNoGo(w.scores);
  return (
    <Card>
      <Sub>1 = कमज़ोर, 5 = मज़बूत। Weight के साथ score बनता है।</Sub>
      {WK.GONOGO.map((q) => (
        <View key={q.key} style={{ marginTop: 8 }}>
          <Text style={{ color: C.ink, fontWeight: '600' }}>{q.label} <Text style={{ color: C.sub }}>(×{q.weight})</Text></Text>
          <Row>{[1, 2, 3, 4, 5].map((n) => <Chip key={n} label={String(n)} active={w.scores[q.key] === n} onPress={() => patch((x) => ({ scores: { ...x.scores, [q.key]: n } }))} />)}</Row>
        </View>
      ))}
      <Result ok={g.verdict === 'GO' ? true : g.verdict === 'NO-GO' ? false : undefined} rows={[['Score', `${f(g.pct, 0)}%`], ['Verdict', g.verdict]]} />
      <Note>≥ 70% GO · 50–70% सोच-समझकर · &lt; 50% NO-GO</Note>
    </Card>
  );
}
function Nit({ w, patch }: TP) {
  return (
    <Card>
      <Field label="Work का नाम" value={w.name} onChange={(v) => patch({ name: v })} />
      <Field label="Department" value={w.client} onChange={(v) => patch({ client: v })} />
      <Row><Half><NumField label="Estimated cost ₹" value={w.estimate} onChange={(v) => patch({ estimate: v })} /></Half><Half><NumField label="EMD ₹" value={w.emd} onChange={(v) => patch({ emd: v })} /></Half></Row>
      {w.estimate > 0 && !w.emd && <Btn small kind="ghost" label={`EMD 2% = ${inr(w.estimate * 0.02)} भरें (NIT से मिलाएँ)`} onPress={() => patch({ emd: Math.round(w.estimate * 0.02) })} />}
      <Row><Half><NumField label="Tender fee ₹" value={w.fee} onChange={(v) => patch({ fee: v })} /></Half><Half><NumField label="Completion period (months)" value={w.periodMonths} onChange={(v) => patch({ periodMonths: v })} /></Half></Row>
      <DateField label="Bid due date" value={w.bidDue} onChange={(v) => patch({ bidDue: v })} />
      <Row><Half><NumField label="LD rate %" value={w.ldRate} onChange={(v) => patch({ ldRate: v })} /></Half><Half><NumField label="LD cap %" value={w.ldCap} onChange={(v) => patch({ ldCap: v })} /></Half></Row>
      <Chips options={['day', 'week', 'month']} value={w.ldPer} onChange={(v) => patch({ ldPer: v as Work['ldPer'] })} />
      <Row><Half><NumField label="Security deposit %" value={w.ded.sdPct} onChange={(v) => patch((x) => ({ ded: { ...x.ded, sdPct: v } }))} /></Half><Half><NumField label="GST on works %" value={w.gstWorks} onChange={(v) => patch({ gstWorks: v })} /></Half></Row>
      <Field label="ज़रूरी शर्तें / notes (PVC, DLP, payment, mobilisation advance…)" value={w.nitNotes} onChange={(v) => patch({ nitNotes: v })} multiline />
      <Note>GST दर और कटौतियाँ समय-समय पर बदलती हैं: current notification और NIT से मिलाएँ।</Note>
    </Card>
  );
}
function Eligibility({ w, patch }: TP) {
  const [txt, setTxt] = useState(w.similarWorks.join(', '));
  const r = WK.similarWorkCheck(w.estimate, w.similarWorks);
  const avgTurn = w.turnovers.slice(-3).reduce((a, b) => a + b, 0) / 3;
  return (
    <Card>
      <Sub>Estimated cost: {inr(w.estimate)} (NIT tool में भरें)</Sub>
      <Field label="पिछले 7 साल में पूरे similar works की value ₹ (comma से)" value={txt} onChange={(v) => { setTxt(v); patch({ similarWorks: v.split(/[,\s]+/).map(Number).filter((x) => x > 0) }); }} />
      <Result ok={r.ok} rows={[['3 works ≥ 40%', `${inr(r.t40)} → ${r.c1 ? '✓' : '✗'}`], ['2 works ≥ 50%', `${inr(r.t50)} → ${r.c2 ? '✓' : '✗'}`], ['1 work ≥ 80%', `${inr(r.t80)} → ${r.c3 ? '✓' : '✗'}`], ['Similar work criterion', r.ok ? 'पूरा' : 'पूरा नहीं']]} />
      <T>Turnover</T>
      <Result ok={avgTurn >= 0.3 * w.estimate} rows={[['Avg of last 3 years', inr(avgTurn)], ['Typical requirement (30% of estimate)', inr(0.3 * w.estimate)]]} />
      <Note>CPWD-type criteria दिखाए गए हैं; आपके NIT के % और update factor अलग हो सकते हैं। Turnover Bid capacity tool में भरें।</Note>
    </Card>
  );
}
function BidCap({ w, patch }: TP) {
  const r = WK.bidCapacity(w.turnovers, w.N || w.periodMonths / 12, w.B, w.M, w.escPct);
  return (
    <Card>
      <Sub>पिछले 5 वित्त वर्ष का turnover (पुराना पहले)</Sub>
      {w.turnovers.map((t, i) => <NumField key={i} label={`Year ${i + 1}${i === 4 ? ' (latest)' : ''} ₹`} value={t} onChange={(v) => patch((x) => ({ turnovers: x.turnovers.map((y, j) => (j === i ? v : y)) }))} />)}
      <Row><Half><NumField label="N (years)" value={w.N || +(w.periodMonths / 12).toFixed(2)} onChange={(v) => patch({ N: v })} /></Half><Half><NumField label="M" value={w.M} onChange={(v) => patch({ M: v })} /></Half></Row>
      <Row><Half><NumField label="B: existing commitments ₹" value={w.B} onChange={(v) => patch({ B: v })} /></Half><Half><NumField label="Update factor %/yr" value={w.escPct} onChange={(v) => patch({ escPct: v })} /></Half></Row>
      <Result ok={r.capacity >= w.estimate} rows={[['A (max updated turnover)', inr(r.A)], ['Bid capacity = A·N·M − B', inr(r.capacity)], ['Estimated cost', inr(w.estimate)], ['Result', r.capacity >= w.estimate ? 'Eligible ✓' : 'Bid capacity कम']]} />
    </Card>
  );
}
function boqTotals(w: Work) {
  const est = w.boq.reduce((s, b) => s + b.qty * b.estRate, 0), my = w.boq.reduce((s, b) => s + b.qty * b.myRate, 0), done = w.boq.reduce((s, b) => s + b.doneQty * b.myRate, 0);
  return { est, my, done, pct: est > 0 ? ((my - est) / est) * 100 : 0 };
}
function Boq({ w, patch }: TP) {
  const [it, setIt] = useState({ desc: '', unit: 'm³', qty: 0, estRate: 0, myRate: 0 });
  const t = boqTotals(w);
  const setItem = (id: string, p: Partial<Work['boq'][0]>) => patch((x) => ({ boq: x.boq.map((b) => (b.id === id ? { ...b, ...p } : b)) }));
  return (
    <View>
      <Card>
        <Result rows={[['Estimate (BOQ)', inr(t.est)], ['Our quote', inr(t.my)], ['Above(+)/below(−)', `${t.pct >= 0 ? '+' : ''}${f(t.pct, 2)}%`], ['Executed value', inr(t.done)]]} />
        {t.my > 0 && <Btn small kind="ghost" label="Our quote को Bid amount बनाएँ" onPress={() => patch({ ourBid: t.my })} />}
      </Card>
      <Card>
        <H>Item जोड़ें</H>
        <Field label="Description" value={it.desc} onChange={(v) => setIt({ ...it, desc: v })} />
        <Row><Half><Field label="Unit" value={it.unit} onChange={(v) => setIt({ ...it, unit: v })} /></Half><Half><NumField label="Qty" value={it.qty} onChange={(v) => setIt({ ...it, qty: v })} /></Half></Row>
        <Row><Half><NumField label="Estimated rate ₹" value={it.estRate} onChange={(v) => setIt({ ...it, estRate: v })} /></Half><Half><NumField label="Our rate ₹" value={it.myRate} onChange={(v) => setIt({ ...it, myRate: v })} /></Half></Row>
        <Btn label="+ Add item" onPress={() => { if (!it.desc) return; patch((x) => ({ boq: [...x.boq, { ...it, id: uid(), doneQty: 0 }] })); setIt({ desc: '', unit: it.unit, qty: 0, estRate: 0, myRate: 0 }); }} />
      </Card>
      {w.boq.map((b, i) => {
        const d = b.estRate ? ((b.myRate - b.estRate) / b.estRate) * 100 : 0;
        return (
          <Card key={b.id}>
            <Row style={{ justifyContent: 'space-between' }}><Text style={{ fontWeight: '700', color: C.ink, flex: 1 }}>{i + 1}. {b.desc}</Text><Pressable accessibilityRole="button" onPress={() => patch((x) => ({ boq: x.boq.filter((y) => y.id !== b.id) }))}><Text style={{ color: C.bad }}>✕</Text></Pressable></Row>
            <Sub>{b.qty} {b.unit} · Est ₹{b.estRate} · Our ₹{b.myRate} ({d >= 0 ? '+' : ''}{f(d, 1)}%) · Amount {inr(b.qty * b.myRate)}</Sub>
            <Row><Half><NumField label="Our rate" value={b.myRate} onChange={(v) => setItem(b.id, { myRate: v })} /></Half><Half><NumField label={`Executed qty (${b.unit})`} value={b.doneQty} onChange={(v) => setItem(b.id, { doneQty: v })} /></Half></Row>
            {b.doneQty > b.qty && <Text style={{ color: C.warn, fontSize: 12 }}>⚠ BOQ qty से ज़्यादा: deviation approval चाहिए</Text>}
          </Card>
        );
      })}
    </View>
  );
}
function BidPrice({ w, patch }: TP) {
  const r = WK.bidPrice(w.direct, w.ohPct, w.profitPct, w.gstPct);
  const vs = w.estimate ? ((r.quote - w.estimate) / w.estimate) * 100 : 0;
  return (
    <Card>
      <NumField label="Direct cost (material + labour + machinery) ₹" value={w.direct} onChange={(v) => patch({ direct: v })} />
      <Row><Half><NumField label="Overheads %" value={w.ohPct} onChange={(v) => patch({ ohPct: v })} /></Half><Half><NumField label="Profit %" value={w.profitPct} onChange={(v) => patch({ profitPct: v })} /></Half><Half><NumField label="GST %" value={w.gstPct} onChange={(v) => patch({ gstPct: v })} /></Half></Row>
      <Result rows={[['Quote (ex-GST)', inr(r.quote)], ['GST', inr(r.gst)], ['Total', inr(r.total)], ['vs Estimate', w.estimate ? `${vs >= 0 ? '+' : ''}${f(vs, 2)}%` : '—'], ['Break-even (no profit)', inr(w.direct * (1 + w.ohPct / 100))]]} />
      <Btn small kind="ghost" label="इसे हमारी bid बनाएँ" onPress={() => patch({ ourBid: r.quote })} />
    </Card>
  );
}
function L1({ w, patch }: TP) {
  const [n, setN] = useState(''); const [a, setA] = useState(0);
  const all = [...w.bids.map((b) => ({ name: b.name, amount: b.amount })), ...(w.ourBid ? [{ name: '★ हमारी bid', amount: w.ourBid }] : [])];
  const ranked = WK.rankBids(w.estimate, all);
  const ours = ranked.find((r) => r.name.startsWith('★'));
  const l1 = ranked[0];
  return (
    <View>
      <Card>
        <NumField label="हमारी bid ₹" value={w.ourBid} onChange={(v) => patch({ ourBid: v })} />
        <Row><Half><Field label="Bidder" value={n} onChange={setN} /></Half><Half><NumField label="Amount ₹" value={a} onChange={setA} /></Half></Row>
        <Btn label="+ Bidder" onPress={() => { if (!n || !a) return; patch((x) => ({ bids: [...x.bids, { id: uid(), name: n, amount: a }] })); setN(''); setA(0); }} />
      </Card>
      {ranked.length > 0 && (
        <Card>
          {ranked.map((r) => <Row key={r.name} style={{ paddingVertical: 6, alignItems: 'center' }}><Pill text={r.rank} color={r.rank === 'L1' ? C.good : C.sub} /><Text style={{ flex: 1, color: C.ink, fontWeight: r.name.startsWith('★') ? '800' : '500' }}>{r.name}</Text><Text style={{ color: C.ink }}>{inr(r.amount)} ({r.vsEst >= 0 ? '+' : ''}{f(r.vsEst, 1)}%)</Text></Row>)}
          {ours && l1 && ours !== l1 && <Note>L1 से {inr(ours.amount - l1.amount)} ({f(((ours.amount - l1.amount) / l1.amount) * 100, 2)}%) ज़्यादा। अगली बार rate analysis में यह gap देखें।</Note>}
          {ours && ours === l1 && <Note>🎉 आप L1 हैं। Abnormally low rate पर clarification के लिए rate analysis तैयार रखें।</Note>}
          <Btn small kind="danger" label="Bidders साफ़ करें" onPress={() => confirm('सभी bidders हटाएँ?', 'L1 सूची खाली हो जाएगी।', () => patch({ bids: [] }))} />
        </Card>
      )}
    </View>
  );
}
function CashFlow({ w }: TP) {
  const val = w.contractValue || w.ourBid || w.estimate, m = Math.max(1, Math.round(w.periodMonths));
  const cf = WK.cashflow(val, m);
  const peak = Math.max(...cf.map((c) => c.spend));
  return (
    <Card>
      <Sub>{inr(val)} · {m} months · S-curve distribution</Sub>
      <SCurve planned={[0, ...cf.map((c) => (c.cum / val) * 100)]} actual={[]} />
      {cf.map((c) => <Row key={c.month}><Text style={{ width: 70, color: C.sub }}>Month {c.month}</Text><View style={{ flex: 1, justifyContent: 'center' }}><Bar pct={(c.spend / peak) * 100} /></View><Text style={{ width: 90, textAlign: 'right', color: C.ink }}>{inr(c.spend)}</Text></Row>)}
      <Note>Peak monthly requirement {inr(peak)}: working capital और bank limit इसके हिसाब से रखें।</Note>
    </Card>
  );
}
function Evm({ w, patch }: TP) {
  const val = w.contractValue || w.estimate;
  const plan = WK.plannedPctS(w.start, w.end);
  const e = WK.evm(val, plan, w.actualPct, w.spent);
  const months = Math.max(2, Math.round((parseYmd(w.end) - parseYmd(w.start)) / (30 * 864e5)) || 12);
  const planned = Array.from({ length: months + 1 }, (_, i) => { const t = i / months; const sig = (x: number) => 1 / (1 + Math.exp(-8 * (x - 0.5))); return ((sig(t) - sig(0)) / (sig(1) - sig(0))) * 100; });
  const elapsed = Math.min(months, Math.max(0, Math.round((Date.now() - parseYmd(w.start)) / (30 * 864e5))));
  const actual = Number.isFinite(elapsed) ? Array.from({ length: elapsed + 1 }, (_, i) => (w.actualPct * i) / Math.max(1, elapsed)) : [];
  return (
    <View>
      <Card>
        <NumField label="Contract value ₹" value={w.contractValue} onChange={(v) => patch({ contractValue: v })} />
        <Row><Half><DateField label="Start" value={w.start} onChange={(v) => patch({ start: v })} /></Half><Half><DateField label="End (stipulated)" value={w.end} onChange={(v) => patch({ end: v })} /></Half></Row>
        <Row><Half><NumField label="Physical progress %" value={w.actualPct} onChange={(v) => patch({ actualPct: Math.min(100, v) })} /></Half><Half><NumField label="Actual cost to date ₹" value={w.spent} onChange={(v) => patch({ spent: v })} /></Half></Row>
      </Card>
      <Card>
        <Row><Stat label="Planned (S-curve)" value={`${f(plan, 0)}%`} /><Stat label="Actual" value={`${w.actualPct}%`} /><Stat label="SPI" value={f(e.spi)} color={e.spi >= 0.95 ? C.good : C.bad} /><Stat label="CPI" value={w.spent ? f(e.cpi) : '—'} color={e.cpi >= 0.95 ? C.good : C.bad} /></Row>
        <SCurve planned={planned} actual={actual} />
        <Result rows={[['PV (planned value)', inr(e.pv)], ['EV (earned value)', inr(e.ev)], ['AC (actual cost)', inr(e.ac)], ['EAC (forecast final cost)', w.spent ? inr(e.eac) : '—'], ['VAC', w.spent ? inr(e.vac) : '—'], ['TCPI (needed efficiency)', Number.isFinite(e.tcpi) ? f(e.tcpi) : '—'], ['Forecast finish (at current SPI)', w.end && e.spi > 0 ? ymd(new Date(parseYmd(w.start) + (parseYmd(w.end) - parseYmd(w.start)) / e.spi)) : '—']]} />
        {e.spi < 0.9 && <Note>⏱ Schedule पीछे: critical path activities पर resources बढ़ाएँ, hindrances दर्ज करें (EOT के लिए)।</Note>}
        {w.spent > 0 && e.cpi < 0.9 && <Note>💸 लागत ज़्यादा: wastage, idle machinery, subcontract rates जाँचें।</Note>}
      </Card>
    </View>
  );
}
function Dpr({ w, patch }: TP) {
  const [text, setText] = useState(''); const [men, setMen] = useState(0); const [qty, setQty] = useState(''); const [task, setTask] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const add = async (cam: boolean) => { try { const u = await takePhoto(cam); if (u) setPhotos((p) => [...p, u]); } catch (e) { Alert.alert('Photo', (e as Error).message); } };
  return (
    <View>
      <Card>
        <H>Daily Progress Report</H>
        <Field label="आज का काम" value={text} onChange={setText} multiline placeholder="जैसे: Slab casting GF grid A–C, 28 m³ M25" />
        <Row><Half><NumField label="Manpower" value={men} onChange={setMen} /></Half><Half><Field label="Quantity (optional)" value={qty} onChange={setQty} /></Half></Row>
        <Row><Half><Btn small kind="ghost" label="📷 Camera" onPress={() => add(true)} /></Half><Half><Btn small kind="ghost" label="🖼 Gallery" onPress={() => add(false)} /></Half></Row>
        {photos.length > 0 && <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 6 }}>{photos.map((u) => <Image key={u} source={{ uri: u }} style={{ width: 70, height: 70, borderRadius: 8, marginRight: 6, marginBottom: 6 }} />)}</View>}
        <Btn label="Save DPR" onPress={() => { if (!text.trim() && !photos.length) return; patch((x) => ({ logs: [{ id: uid(), date: ymd(), text: text.trim(), manpower: men, qty, photos }, ...x.logs] })); setText(''); setMen(0); setQty(''); setPhotos([]); }} />
        {w.logs.slice(0, 10).map((l) => (
          <View key={l.id} style={{ marginTop: 8, borderTopWidth: 1, borderColor: C.line, paddingTop: 6 }}>
            <Row style={{ justifyContent: 'space-between' }}><Sub style={{ flex: 1 }}>{l.date} · {l.manpower} लोग{l.qty ? ` · ${l.qty}` : ''} · {l.text}</Sub><Text style={{ color: C.bad }} onPress={() => confirm('यह DPR हटाएँ?', `${l.date} की entry और उसकी photos हट जाएँगी।`, () => { (l.photos ?? []).forEach(deletePhoto); patch((x) => ({ logs: x.logs.filter((y) => y.id !== l.id) })); })}>✕</Text></Row>
            {!!l.photos?.length && <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{l.photos.map((u) => <Image key={u} source={{ uri: u }} style={{ width: 56, height: 56, borderRadius: 6, marginRight: 5, marginTop: 4 }} />)}</View>}
          </View>
        ))}
        {w.logs.length > 0 && <Btn small kind="ghost" label="📤 Share last 7 days" onPress={() => Share.share({ message: `${w.name}: DPR\n${w.logs.slice(0, 7).map((l) => `${l.date}: ${l.text} (${l.manpower} लोग${l.qty ? `, ${l.qty}` : ''})`).join('\n')}` })} />}
      </Card>
      <Card>
        <H>Tasks</H>
        {w.tasks.map((k) => <Check key={k.id} label={k.title} on={k.done} onPress={() => patch((x) => ({ tasks: x.tasks.map((y) => (y.id === k.id ? { ...y, done: !y.done } : y)) }))} />)}
        <Field label="नया task" value={task} onChange={setTask} />
        <Btn small kind="ghost" label="+ Task" onPress={() => { if (task.trim()) { patch((x) => ({ tasks: [...x.tasks, { id: uid(), title: task.trim(), done: false }] })); setTask(''); } }} />
      </Card>
    </View>
  );
}
function Risks({ w, patch }: TP) {
  const [t, setT] = useState(''); const [pr, setPr] = useState(3); const [im, setIm] = useState(3); const [plan, setPlan] = useState('');
  return (
    <Card>
      {[...w.risks].sort((a, b) => b.prob * b.impact - a.prob * a.impact).map((r) => {
        const sc = r.prob * r.impact;
        return (
          <View key={r.id} style={{ paddingVertical: 6, borderBottomWidth: 1, borderColor: C.line }}>
            <Row style={{ alignItems: 'center' }}><Pill text={String(sc)} color={sc >= 15 ? C.bad : sc >= 8 ? C.warn : C.good} /><Text style={{ flex: 1, color: C.ink, fontWeight: '600' }}>{r.title}</Text><Pressable accessibilityRole="button" onPress={() => patch((x) => ({ risks: x.risks.filter((y) => y.id !== r.id) }))}><Text style={{ color: C.bad }}>✕</Text></Pressable></Row>
            {!!r.plan && <Sub>↳ {r.plan}</Sub>}
          </View>
        );
      })}
      <Field label="Risk" value={t} onChange={setT} placeholder="बारिश, rate वृद्धि, ROW, drawing delay…" />
      <Sub>Probability</Sub><Row>{[1, 2, 3, 4, 5].map((n) => <Chip key={n} label={String(n)} active={pr === n} onPress={() => setPr(n)} />)}</Row>
      <Sub>Impact</Sub><Row>{[1, 2, 3, 4, 5].map((n) => <Chip key={n} label={String(n)} active={im === n} onPress={() => setIm(n)} />)}</Row>
      <Field label="Mitigation plan" value={plan} onChange={setPlan} />
      <Btn small kind="ghost" label="+ Risk" onPress={() => { if (t.trim()) { patch((x) => ({ risks: [...x.risks, { id: uid(), title: t.trim(), prob: pr, impact: im, plan }] })); setT(''); setPlan(''); } }} />
    </Card>
  );
}
function RaBills({ w, patch }: TP) {
  const t = boqTotals(w);
  const [cum, setCum] = useState(t.done); const [esc, setEsc] = useState(0);
  const sorted = [...w.bills].sort((a, b) => a.no - b.no);
  return (
    <View>
      <Card>
        <H>Deductions</H>
        <Row><Half><NumField label="Security deposit %" value={w.ded.sdPct} onChange={(v) => patch((x) => ({ ded: { ...x.ded, sdPct: v } }))} /></Half><Half><NumField label="Income-tax TDS %" value={w.ded.itPct} onChange={(v) => patch((x) => ({ ded: { ...x.ded, itPct: v } }))} /></Half></Row>
        <Row><Half><NumField label="GST-TDS %" value={w.ded.gstTdsPct} onChange={(v) => patch((x) => ({ ded: { ...x.ded, gstTdsPct: v } }))} /></Half><Half><NumField label="Labour cess %" value={w.ded.cessPct} onChange={(v) => patch((x) => ({ ded: { ...x.ded, cessPct: v } }))} /></Half></Row>
        <Row><Half><NumField label="Mob. advance recovery ₹/bill" value={w.ded.mobRecovery} onChange={(v) => patch((x) => ({ ded: { ...x.ded, mobRecovery: v } }))} /></Half><Half><NumField label="GST on works %" value={w.gstWorks} onChange={(v) => patch({ gstWorks: v })} /></Half></Row>
        <Note>दरें contract और current tax rules के अनुसार बदलें।</Note>
      </Card>
      <Card>
        <H>नया RA bill</H>
        <NumField label="Cumulative gross value of work done to date ₹" value={cum} onChange={setCum} />
        {t.done > 0 && <Btn small kind="ghost" label={`BOQ executed value ${inr(t.done)} लें`} onPress={() => setCum(t.done)} />}
        <NumField label="Escalation in this bill ₹" value={esc} onChange={setEsc} />
        <Btn label={`+ RA bill ${sorted.length + 1}`} onPress={() => { patch((x) => ({ bills: [...x.bills, { id: uid(), no: x.bills.length + 1, date: ymd(), cumGross: cum, esc }] })); setEsc(0); }} />
      </Card>
      {sorted.map((b, i) => {
        const prev = i ? sorted[i - 1].cumGross : 0;
        const r = WK.raBill(b.cumGross, prev, w.ded, w.gstWorks, b.esc);
        const msg = `${w.name}\nRA Bill ${b.no} (${b.date})\nCumulative ${inr(b.cumGross)}, previous ${inr(prev)}\nThis bill ${inr(r.gross)} + GST ${inr(r.gst)} = ${inr(r.invoice)}\nDeductions: SD ${inr(r.sd)}, IT ${inr(r.it)}, GST-TDS ${inr(r.gtds)}, Cess ${inr(r.cess)}, Mob ${inr(r.mob)}\nNet payable ${inr(r.net)}`;
        return (
          <Card key={b.id}>
            <Row style={{ justifyContent: 'space-between' }}><T>RA Bill {b.no} · {b.date}</T><Pressable accessibilityRole="button" hitSlop={10} onPress={() => confirm(`RA Bill ${b.no} हटाएँ?`, 'बाद के bills का हिसाब बदल जाएगा।', () => patch((x) => ({ bills: x.bills.filter((y) => y.id !== b.id) })))}><Text style={{ color: C.bad }}>✕</Text></Pressable></Row>
            <Result rows={[['This bill (gross + esc.)', inr(r.gross)], ['GST', inr(r.gst)], ['Invoice value', inr(r.invoice)], ['Total deductions', inr(r.totalDed)], ['Net payable', inr(r.net)]]} />
            <Row><Half><Btn small kind="ghost" label="📤 Share" onPress={() => Share.share({ message: msg })} /></Half><Half><Btn small kind="ghost" label="📄 PDF" onPress={() => raBillPdf(w, b.id).catch(() => {})} /></Half></Row>
          </Card>
        );
      })}
      {sorted.length > 0 && <Card><Result rows={[['Total SD held', inr(sorted.reduce((s, b, i) => s + WK.raBill(b.cumGross, i ? sorted[i - 1].cumGross : 0, w.ded, w.gstWorks, b.esc).sd, 0))], ['Total net received', inr(sorted.reduce((s, b, i) => s + WK.raBill(b.cumGross, i ? sorted[i - 1].cumGross : 0, w.ded, w.gstWorks, b.esc).net, 0))]]} /></Card>}
    </View>
  );
}
function Escalation({ w, patch }: TP) {
  const [W, setW] = useState(0); const [less, setLess] = useState(0);
  const r = WK.escalation(W, w.escComps, less);
  const setC = (i: number, p: Partial<Work['escComps'][0]>) => patch((x) => ({ escComps: x.escComps.map((c, k) => (k === i ? { ...c, ...p } : c)) }));
  return (
    <View>
      <Card>
        <NumField label="इस अवधि में किए काम की value W ₹" value={W} onChange={setW} />
        <NumField label="W में से घटाएँ % (जैसे cement/steel अलग clause में)" value={less} onChange={setLess} />
      </Card>
      {w.escComps.map((c, i) => (
        <Card key={i}>
          <Field label="Component" value={c.name} onChange={(v) => setC(i, { name: v })} />
          <Row><Half><NumField label="Share %" value={c.pct} onChange={(v) => setC(i, { pct: v })} /></Half><Half><NumField label="Base index Po" value={c.Po} onChange={(v) => setC(i, { Po: v })} /></Half><Half><NumField label="Current index Pi" value={c.Pi} onChange={(v) => setC(i, { Pi: v })} /></Half></Row>
          <Sub>V = {inr(r.rows[i]?.V ?? 0)}</Sub>
        </Card>
      ))}
      <Btn small kind="ghost" label="+ Component" onPress={() => patch((x) => ({ escComps: [...x.escComps, { name: 'Bitumen', pct: 10, Po: 100, Pi: 100 }] }))} />
      <Card style={{ marginTop: 10 }}><Result rows={[['Total escalation', inr(r.total)]]} /><Note>V = W × (X/100) × (Pi − Po)/Po. Indices: Labour Bureau CPI-IW, Office of Economic Adviser WPI आदि, contract के अनुसार।</Note></Card>
    </View>
  );
}
function Ld({ w, patch }: TP) {
  const delay = Math.max(0, WK.daysBetween(w.end, w.completedOn || ymd()));
  const hind = hindranceDays(w);
  const net = Math.max(0, delay - hind);
  const r = WK.ld(w.contractValue || w.estimate, net, w.ldRate, w.ldPer, w.ldCap);
  return (
    <Card>
      <DateField label="Stipulated completion" value={w.end} onChange={(v) => patch({ end: v })} />
      <DateField label="Actual completion (खाली = आज)" value={w.completedOn} onChange={(v) => patch({ completedOn: v })} />
      <Row><Half><NumField label="LD rate %" value={w.ldRate} onChange={(v) => patch({ ldRate: v })} /></Half><Half><NumField label="Cap %" value={w.ldCap} onChange={(v) => patch({ ldCap: v })} /></Half></Row>
      <Chips options={['day', 'week', 'month']} value={w.ldPer} onChange={(v) => patch({ ldPer: v as Work['ldPer'] })} />
      <Result ok={net === 0} rows={[['Total delay', `${Number.isFinite(delay) ? delay : 0} दिन`], ['Hindrance days (register से)', `${hind} दिन`], ['Net delay (contractor के खाते)', `${net} दिन`], ['LD (uncapped)', inr(r.raw)], ['LD payable', `${inr(r.ld)}${r.capped ? ' (cap लगा)' : ''}`]]} />
      <Note>Hindrance days के लिए समय पर EOT मंज़ूर करवाना ज़रूरी है, वरना पूरा delay आपके खाते में गिना जा सकता है।</Note>
    </Card>
  );
}
function hindranceDays(w: Work) {
  const iv = w.hindrances.map((h) => [parseYmd(h.from), parseYmd(h.to || h.from)]).filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b) && b >= a).sort((a, b) => a[0] - b[0]);
  let total = 0, cur: number[] | null = null;
  for (const it of iv) { if (!cur || it[0] > cur[1]) { if (cur) total += cur[1] - cur[0] + 864e5; cur = [...it]; } else cur[1] = Math.max(cur[1], it[1]); }
  if (cur) total += cur[1] - cur[0] + 864e5;
  return Math.round(total / 864e5);
}
function Eot({ w, patch }: TP) {
  const nav = useNav();
  const [h, setH] = useState({ from: '', to: '', text: '' });
  return (
    <View>
      <Card>
        <H>Hindrance register</H>
        <Row><Half><DateField label="From" value={h.from} onChange={(v) => setH({ ...h, from: v })} /></Half><Half><DateField label="To" value={h.to} onChange={(v) => setH({ ...h, to: v })} /></Half></Row>
        <Field label="कारण" value={h.text} onChange={(v) => setH({ ...h, text: v })} placeholder="Drawing नहीं मिली / site पर अतिक्रमण / भारी वर्षा" />
        <Btn label="+ Hindrance" onPress={() => { if (!h.from || !h.text) return; patch((x) => ({ hindrances: [...x.hindrances, { ...h, id: uid() }] })); setH({ from: '', to: '', text: '' }); }} />
      </Card>
      <Card>
        {w.hindrances.map((x) => <Row key={x.id} style={{ paddingVertical: 4 }}><Text style={{ flex: 1, color: C.ink }}>{x.from} → {x.to || x.from}: {x.text}</Text><Pressable accessibilityRole="button" onPress={() => patch((y) => ({ hindrances: y.hindrances.filter((z) => z.id !== x.id) }))}><Text style={{ color: C.bad }}>✕</Text></Pressable></Row>)}
        <Result rows={[['Net hindrance (overlap हटाकर)', `${hindranceDays(w)} दिन`], ['Suggested EOT', `${hindranceDays(w)} दिन (critical path पर असर सिद्ध करें)`]]} />
        <Btn kind="ghost" label="🤖 EOT application letter बनाएँ" onPress={() => nav.tab('ai', { name: 'docgen', params: { workId: w.id, kind: 'EOT letter' } })} />
      </Card>
    </View>
  );
}
function Quality({ w, patch }: TP) {
  const s = cubeSamples(w.concreteQty);
  return (
    <View>
      <Card>
        <H>Concrete cube sampling (IS 456 cl 15.2.2)</H>
        <NumField label="एक pour/grade की concrete quantity (m³)" value={w.concreteQty} onChange={(v) => patch({ concreteQty: v })} />
        <Result rows={[['Samples', String(s)], ['Cubes (3 per sample, 7 & 28 day के लिए दोगुना रखें)', String(s * 3)]]} />
        <Note>Acceptance criteria IS 456 Table 11 (current amendment) से। हर grade/shift अलग गिनें।</Note>
      </Card>
      <Card>
        <H>Material test checklist</H>
        {QUALITY_TESTS.map((q) => <View key={q.item} style={{ marginBottom: 6 }}><Text style={{ fontWeight: '700', color: C.ink }}>{q.item}</Text><Sub>{q.tests}</Sub></View>)}
      </Card>
    </View>
  );
}
