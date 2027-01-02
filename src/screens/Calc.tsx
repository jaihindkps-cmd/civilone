import React, { useMemo, useState } from 'react';
import { Pressable, Share, Text, View } from 'react-native';
import { Btn, Card, Check, Chip, Chips, confirm, Empty, Field, Grid, H, Half, Header, Item, Note, NumField, Pill, Result, Row, Section, splitUnit, Sub, T, Tile } from '../ui';
import { AREA } from '../theme';
import { CALC, CALCS, CATS, CUSTOM, In } from '../calcs';
import { useNav } from '../nav';
import { useStore, uid } from '../store';
import { BbsRow, bbsCompute, bbsCsv, barsBySpacing, RateLine, rateAnalysis, SHAPES, Shape } from '../eng/quantity';
import { analyzeBeam, analyzeTruss, prattPreset, Span, Support, TNode, TMember, TSupport } from '../eng/structural';
import { Act, cpm } from '../eng/works';
import { f, inr, num } from '../eng/core';
import { BeamSketch, Diagram, TrussDraw } from '../charts';
import { C } from '../theme';
import { bbsPdf, calcPdf, ratePdf } from '../pdf';
import { shareCsv } from '../device';

const TITLE: Record<string, string> = Object.fromEntries([...CALCS.map((c) => [c.id, c.title]), ...CUSTOM.map((c) => [c.id, c.title])]);
const isCustom = (id: string) => CUSTOM.some((c) => c.id === id);
export function useRecent() {
  const { update } = useStore();
  return (id: string) => update((s) => ({ ...s, recent: [id, ...s.recent.filter((x) => x !== id)].slice(0, 12) }), { silent: true });
}

export function CalcHome() {
  const nav = useNav();
  const { state } = useStore();
  const [q, setQ] = useState('');
  const hits = q.trim() ? [...CALCS.map((c) => ({ id: c.id, title: c.title, cat: c.cat, custom: false })), ...CUSTOM.map((c) => ({ id: c.id, title: c.title, cat: c.cat, custom: true }))].filter((c) => c.title.toLowerCase().includes(q.toLowerCase())) : [];
  return (
    <View>
      <Header title="Calculator" sub={`${CALCS.length + CUSTOM.length} हिसाब: values डालें, उत्तर तुरंत`} />
      <Field label="" value={q} onChange={setQ} placeholder="🔎 खोजें: BBS, footing, SSD, bearing…" />
      {hits.map((h) => <Item key={h.id} title={h.title} sub={CATS.find((c) => c.id === h.cat)?.name} onPress={() => (h.custom ? nav.push(h.id) : nav.push('calcForm', { id: h.id }))} />)}
      {!q && (
        <>
          <Card style={{ backgroundColor: '#FFF8E6', borderColor: '#FFE3A3' }}>
            <T>⭐ सबसे ज़्यादा इस्तेमाल होने वाले</T>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {[['bbs', 'BBS'], ['beam', 'Beam SFD/BMD'], ['truss', 'Truss'], ['concrete', 'Concrete qty'], ['mix', 'Mix design'], ['rccfoot', 'Footing'], ['level', 'Levelling'], ['bearing', 'Bearing']].map(([id, l]) => (
                <Chip key={id} label={l} onPress={() => (CUSTOM.some((c) => c.id === id) ? nav.push(id) : nav.push('calcForm', { id }))} />
              ))}
            </View>
          </Card>
          {state.recent.filter((id) => TITLE[id]).length > 0 && (<>
            <Section>हाल में इस्तेमाल किए</Section>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{state.recent.filter((id) => TITLE[id]).slice(0, 6).map((id) => <Chip key={id} label={TITLE[id]} onPress={() => (isCustom(id) ? nav.push(id) : nav.push('calcForm', { id }))} />)}</View>
          </>)}
          <Section>विषय चुनें</Section>
          <Grid>
            {CATS.map((c) => {
              const count = CALCS.filter((x) => x.cat === c.id).length + CUSTOM.filter((x) => x.cat === c.id).length;
              return <Tile key={c.id} icon={c.icon} title={c.name} sub={`${count} calculators`} color={AREA.calc.color} onPress={() => nav.push('calcCat', { cat: c.id })} />;
            })}
          </Grid>
        </>
      )}
    </View>
  );
}

export function CalcCat() {
  const nav = useNav();
  const cat = CATS.find((c) => c.id === nav.route.params?.cat)!;
  return (
    <View>
      <Header title={`${cat.icon} ${cat.name}`} onBack={nav.pop} />
      {CUSTOM.filter((c) => c.cat === cat.id).map((c) => <Item key={c.id} title={`★ ${c.title}`} sub={c.desc} onPress={() => nav.push(c.id)} />)}
      {CALCS.filter((c) => c.cat === cat.id).map((c) => <Item key={c.id} title={c.title} sub={c.desc} onPress={() => nav.push('calcForm', { id: c.id })} />)}
    </View>
  );
}

export function CalcForm() {
  const nav = useNav();
  const { state, update } = useStore();
  const def = CALC[nav.route.params?.id];
  const defaults = () => Object.fromEntries(def.inputs.map((i) => [i.k, String(i.def)]));
  const [v, setV] = useState<Record<string, string>>(() => ({ ...defaults(), ...(state.calcMem[def.id] ?? {}) }));
  const recent = useRecent();
  React.useEffect(() => { recent(def.id); }, []);
  // remember the last inputs (debounced) so the calculator opens with your values next time
  React.useEffect(() => { const t = setTimeout(() => update((s) => ({ ...s, calcMem: { ...s.calcMem, [def.id]: v } }), { silent: true }), 600); return () => clearTimeout(t); }, [v]);
  const out = useMemo(() => { try { return def.run(v); } catch { return { rows: [['Error', 'Inputs जाँचें']] as [string, string][] }; } }, [v, def]);
  const share = () => Share.share({ message: `${def.title}\n${def.inputs.map((i) => `${i.label}: ${v[i.k]}`).join('\n')}\n—\n${out.rows.map(([a, b]) => `${a}: ${b}`).join('\n')}\n(CivilOne, preliminary)` });
  const field = (i: In) => i.opts ? (
    <View key={i.k} style={{ marginBottom: 8 }}><Text style={{ fontSize: 13, color: C.sub, fontWeight: '700', marginBottom: 6 }}>{i.label}</Text><Chips options={i.opts} value={v[i.k]} onChange={(x) => setV({ ...v, [i.k]: x })} /></View>
  ) : (() => { const [l, u] = i.text ? [i.label, ''] : splitUnit(i.label); return <Field key={i.k} label={l} unit={u} value={v[i.k]} kb={i.text ? 'default' : 'decimal-pad'} multiline={i.text && v[i.k].length > 40} onChange={(x) => setV({ ...v, [i.k]: x })} />; })();
  // keep the author's order; pair consecutive numeric inputs two per row
  const blocks: React.ReactNode[] = [];
  for (let k = 0; k < def.inputs.length; k++) {
    const a = def.inputs[k], b = def.inputs[k + 1];
    const plain = (x?: In) => !!x && !x.opts && !x.text;
    if (plain(a) && plain(b)) { blocks.push(<Row key={a.k}><Half>{field(a)}</Half><Half>{field(b!)}</Half></Row>); k++; }
    else blocks.push(field(a));
  }
  const changed = def.inputs.some((i) => v[i.k] !== String(i.def));
  return (
    <View>
      <Header title={def.title} sub={def.desc} onBack={nav.pop} />
      <Card>
        <T style={{ marginTop: 0 }}>① अपने values डालें</T>
        <Sub style={{ marginBottom: 10 }}>{changed ? 'आपके पिछले values याद रखे गए हैं।' : 'पहले से भरे values सिर्फ़ उदाहरण हैं।'} Box के दाईं ओर unit लिखी है।</Sub>
        {blocks}
      </Card>
      <Card>
        <T style={{ marginTop: 0 }}>② उत्तर</T>
        <Result rows={out.rows} ok={out.ok} />
        {out.notes?.map((n) => <Note key={n}>• {n}</Note>)}
        {changed && <Btn small kind="ghost" label="↺ उदाहरण values वापस" onPress={() => setV(defaults())} />}
        <Row><Half><Btn kind="ghost" small label="📤 Share" onPress={share} /></Half><Half><Btn kind="ghost" small label="📄 PDF" onPress={() => calcPdf(def.title, def.inputs.map((i) => [i.label, v[i.k]] as [string, string]), out.rows, out.notes).catch(() => {})} /></Half></Row>
      </Card>
      <Note>Preliminary result: final design हमेशा current IS/IRC code और licensed engineer की जाँच से।</Note>
    </View>
  );
}

/* ================================ BBS ================================ */
export function BbsList() {
  const nav = useNav();
  const rec = useRecent();
  React.useEffect(() => { rec('bbs'); }, []);
  const { state, update } = useStore();
  const [name, setName] = useState('');
  return (
    <View>
      <Header title="Bar Bending Schedule" sub="हर drawing/member group के लिए अलग BBS" onBack={nav.pop} />
      <Card>
        <Field label="नई BBS का नाम" value={name} onChange={setName} placeholder="जैसे: Ground floor beams, Block A" />
        <Btn label="+ BBS बनाएँ" onPress={() => { if (!name.trim()) return; const id = uid(); update((s) => ({ ...s, bbs: [{ id, name: name.trim(), rows: [] }, ...s.bbs] })); setName(''); nav.push('bbsDoc', { id }); }} />
      </Card>
      {state.bbs.length === 0 && <Empty text="कोई BBS नहीं" />}
      {state.bbs.map((b) => <Item key={b.id} icon="📏" title={b.name} sub={`${b.rows.length} bars · ${f(bbsCompute(b.rows).totalKg, 1)} kg`} onPress={() => nav.push('bbsDoc', { id: b.id })}
        right={<Pressable accessibilityRole="button" hitSlop={10} onPress={() => confirm('BBS हटाएँ?', `"${b.name}" की सारी bars हट जाएँगी।`, () => update((s) => ({ ...s, bbs: s.bbs.filter((x) => x.id !== b.id) })))}><Text style={{ color: C.bad, fontSize: 16, marginHorizontal: 6 }}>🗑</Text></Pressable>} />)}
    </View>
  );
}

export function BbsDocScreen() {
  const nav = useNav();
  const { state, update } = useStore();
  const doc = state.bbs.find((b) => b.id === nav.route.params?.id);
  const [shape, setShape] = useState<Shape>('straight');
  const [member, setMember] = useState('B1');
  const [mark, setMark] = useState('a');
  const [dia, setDia] = useState(12);
  const [dims, setDims] = useState<number[]>([4000, 2, 0]);
  const [nm, setNm] = useState(1);
  const [nb, setNb] = useState(2);
  const [spanSp, setSpanSp] = useState<[number, number]>([0, 0]);
  if (!doc) return <Empty text="BBS नहीं मिली" />;
  const setRows = (fn: (r: BbsRow[]) => BbsRow[]) => update((s) => ({ ...s, bbs: s.bbs.map((b) => (b.id === doc.id ? { ...b, rows: fn(b.rows) } : b)) }));
  const r = bbsCompute(doc.rows);
  const shapeDef = SHAPES[shape];
  return (
    <View>
      <Header title={doc.name} sub={`कुल ${f(r.totalKg, 1)} kg steel`} onBack={nav.pop}
        right={<Row><Btn small kind="ghost" label="Excel" onPress={() => shareCsv(`BBS ${doc.name}`, bbsCsv(doc.rows)).catch(() => Share.share({ message: bbsCsv(doc.rows) }))} /><Btn small kind="ghost" label="PDF" onPress={() => bbsPdf(doc).catch(() => {})} /></Row>} />
      <Field label="BBS का नाम" value={doc.name} onChange={(x) => update((s) => ({ ...s, bbs: s.bbs.map((b) => (b.id === doc.id ? { ...b, name: x } : b)) }))} />
      <Card>
        <H>Bar जोड़ें</H>
        <Sub>Shape</Sub>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{(Object.keys(SHAPES) as Shape[]).map((k) => <Chip key={k} label={SHAPES[k].label} active={shape === k} onPress={() => { setShape(k); setDims(k === 'stirrup' ? [230, 450, 25] : k === 'straight' ? [4000, 2, 0] : [0, 0, 0]); }} />)}</View>
        <Note>Formula: {shapeDef.hint}</Note>
        <Row><Half><Field label="Member" value={member} onChange={setMember} /></Half><Half><Field label="Bar mark" value={mark} onChange={setMark} /></Half></Row>
        <Sub>Dia (mm)</Sub>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{[6, 8, 10, 12, 16, 20, 25, 32].map((d) => <Chip key={d} label={String(d)} active={dia === d} onPress={() => setDia(d)} />)}</View>
        <Row>{shapeDef.dims.map((lab, k) => <Half key={k}><NumField label={lab} value={dims[k] ?? 0} onChange={(x) => setDims(dims.map((y, j) => (j === k ? x : y)))} /></Half>)}</Row>
        <Row><Half><NumField label="No. of members" value={nm} onChange={setNm} /></Half><Half><NumField label="Bars per member" value={nb} onChange={setNb} /></Half></Row>
        <Sub>Spacing से bars निकालें (optional)</Sub>
        <Row>
          <Half><NumField label="Length to cover (mm)" value={spanSp[0]} onChange={(x) => setSpanSp([x, spanSp[1]])} /></Half>
          <Half><NumField label="Spacing (mm)" value={spanSp[1]} onChange={(x) => setSpanSp([spanSp[0], x])} /></Half>
        </Row>
        {spanSp[0] > 0 && spanSp[1] > 0 && <Btn small kind="ghost" label={`Bars per member = ${barsBySpacing(spanSp[0], spanSp[1])} लगाएँ`} onPress={() => setNb(barsBySpacing(spanSp[0], spanSp[1]))} />}
        <Btn label="+ Add bar" onPress={() => { setRows((rows) => [...rows, { id: uid(), member, mark, shape, dia, dims: [...dims], nMembers: nm, nBars: nb }]); setMark(String.fromCharCode((mark.charCodeAt(0) || 96) + 1)); }} />
      </Card>
      {r.rows.length > 0 && (
        <Card>
          <H>Schedule</H>
          {r.rows.map((x) => (
            <View key={x.id} style={{ borderBottomWidth: 1, borderColor: C.line, paddingVertical: 8 }}>
              <Row style={{ alignItems: 'center' }}>
                <Text style={{ flex: 1, fontWeight: '700', color: C.ink }}>{x.member} · {x.mark} · {x.dia}φ · {SHAPES[x.shape].label}</Text>
                <Pressable accessibilityRole="button" onPress={() => setRows((rows) => rows.filter((y) => y.id !== x.id))}><Text style={{ color: C.bad }}>✕</Text></Pressable>
              </Row>
              <Sub>Cut {f(x.cl, 0)} mm × {x.nBars} × {x.nMembers} = {f(x.totalM, 2)} m → {f(x.kg, 2)} kg</Sub>
            </View>
          ))}
          <T>Dia-wise summary</T>
          <Result rows={[...Object.entries(r.byDia).map(([d, v]) => [`${d} mm`, `${f(v.m, 1)} m · ${f(v.kg, 1)} kg · ${r.bars12m[d]} bars (12 m)`] as [string, string]), ['Total', `${f(r.totalKg, 1)} kg (${f(r.totalKg / 1000, 3)} t)`]]} />
          <Note>Lap, chairs और wastage (2–5%) अलग से जोड़ें। Hook/bend deductions IS 2502 / field practice के अनुसार।</Note>
        </Card>
      )}
    </View>
  );
}

/* ============================= Rate analysis ============================= */
export function RateList() {
  const nav = useNav();
  const rec = useRecent();
  React.useEffect(() => { rec('rate'); }, []);
  const { state, update } = useStore();
  const [name, setName] = useState('');
  return (
    <View>
      <Header title="Rate Analysis" sub="DSR/SOR की तरह item-wise rate बनाएँ" onBack={nav.pop} />
      <Card>
        <Field label="Item का नाम" value={name} onChange={setName} placeholder="जैसे: PCC 1:4:8 / RCC M25 slab" />
        <Btn label="+ Rate analysis" onPress={() => { if (!name.trim()) return; const id = uid(); update((s) => ({ ...s, rates: [{ id, name: name.trim(), unit: 'm³', output: 1, lines: [], ohp: 15 }, ...s.rates] })); setName(''); nav.push('rateDoc', { id }); }} />
      </Card>
      {state.rates.map((d) => <Item key={d.id} icon="🧾" right={<Pressable accessibilityRole="button" hitSlop={10} onPress={() => confirm('Rate analysis हटाएँ?', `"${d.name}" हट जाएगा।`, () => update((s) => ({ ...s, rates: s.rates.filter((x) => x.id !== d.id) })))}><Text style={{ color: C.bad, fontSize: 16, marginHorizontal: 6 }}>🗑</Text></Pressable>} title={d.name} sub={`${inr(rateAnalysis(d.lines, d.output, { tpPct: 1, waterPct: 1, ohpPct: d.ohp, gstPct: 0 }).perUnit)} / ${d.unit}`} onPress={() => nav.push('rateDoc', { id: d.id })} />)}
    </View>
  );
}

export function RateDocScreen() {
  const nav = useNav();
  const { state, update } = useStore();
  const doc = state.rates.find((d) => d.id === nav.route.params?.id);
  const [line, setLine] = useState<RateLine>({ id: '', kind: 'Material', name: '', qty: 0, unit: '', rate: 0 });
  if (!doc) return <Empty text="नहीं मिला" />;
  const patch = (p: Partial<typeof doc>) => update((s) => ({ ...s, rates: s.rates.map((d) => (d.id === doc.id ? { ...d, ...p } : d)) }));
  const r = rateAnalysis(doc.lines, doc.output, { tpPct: 1, waterPct: 1, ohpPct: doc.ohp, gstPct: 0 });
  return (
    <View>
      <Header title={doc.name} onBack={nav.pop} />
      <Card>
        <Row><Half><NumField label="Output quantity" value={doc.output} onChange={(x) => patch({ output: x })} /></Half><Half><Field label="Unit" value={doc.unit} onChange={(x) => patch({ unit: x })} /></Half></Row>
        <NumField label="Contractor profit + overheads %" value={doc.ohp} onChange={(x) => patch({ ohp: x })} />
      </Card>
      <Card>
        <H>Line जोड़ें</H>
        <Chips options={['Material', 'Labour', 'Machinery']} value={line.kind} onChange={(k) => setLine({ ...line, kind: k as RateLine['kind'] })} />
        <Field label="Description" value={line.name} onChange={(x) => setLine({ ...line, name: x })} placeholder="Cement / Mason / Mixer" />
        <Row><Half><NumField label="Qty" value={line.qty} onChange={(x) => setLine({ ...line, qty: x })} /></Half><Half><Field label="Unit" value={line.unit} onChange={(x) => setLine({ ...line, unit: x })} placeholder="bag / m³ / day" /></Half></Row>
        <NumField label="Rate (₹)" value={line.rate} onChange={(x) => setLine({ ...line, rate: x })} />
        <Btn label="+ Add" onPress={() => { if (!line.name) return; patch({ lines: [...doc.lines, { ...line, id: uid() }] }); setLine({ ...line, name: '', qty: 0, rate: 0 }); }} />
      </Card>
      {doc.lines.length > 0 && (
        <Card>
          {doc.lines.map((l) => (
            <Row key={l.id} style={{ paddingVertical: 5, alignItems: 'center' }}>
              <Pill text={l.kind[0]} color={l.kind === 'Material' ? C.brand : l.kind === 'Labour' ? C.good : C.warn} />
              <Text style={{ flex: 1, color: C.ink }}>{l.name} · {l.qty} {l.unit} × ₹{l.rate}</Text>
              <Text style={{ fontWeight: '700', color: C.ink }}>{inr(l.qty * l.rate)}</Text>
              <Pressable accessibilityRole="button" onPress={() => patch({ lines: doc.lines.filter((x) => x.id !== l.id) })}><Text style={{ color: C.bad, marginLeft: 8 }}>✕</Text></Pressable>
            </Row>
          ))}
          <Result rows={[['Material', inr(r.mat)], ['Labour', inr(r.lab)], ['Machinery', inr(r.mach)], ['T&P (1% labour)', inr(r.tp)], ['Water charges (1%)', inr(r.water)], [`Profit + OH (${doc.ohp}%)`, inr(r.ohp)], ['Total', inr(r.total)], [`Rate per ${doc.unit}`, inr(r.perUnit)]]} />
          <Btn small kind="ghost" label="📄 PDF" onPress={() => ratePdf(doc).catch(() => {})} />
          <Btn small kind="ghost" label="📤 Share" onPress={() => Share.share({ message: `${doc.name}\n${doc.lines.map((l) => `${l.kind}: ${l.name} ${l.qty} ${l.unit} @ ₹${l.rate} = ${inr(l.qty * l.rate)}`).join('\n')}\nRate per ${doc.unit}: ${inr(r.perUnit)}` })} />
        </Card>
      )}
    </View>
  );
}

/* ============================ Beam solver ============================ */
export function BeamTool() {
  const nav = useNav();
  const rec = useRecent();
  React.useEffect(() => { rec('beam'); }, []);
  const [supports, setSupports] = useState<Support[]>(['pin', 'pin', 'pin']);
  const [spans, setSpans] = useState<Span[]>([{ L: 5, EI: 50000, w: 20, points: [] }, { L: 6, EI: 50000, w: 20, points: [{ P: 40, a: 3 }] }]);
  const res = useMemo(() => analyzeBeam({ supports, spans }), [supports, spans]);
  const setSpan = (i: number, p: Partial<Span>) => setSpans(spans.map((s, k) => (k === i ? { ...s, ...p } : s)));
  let acc = 0; const nodesX = [0, ...spans.map((s) => (acc += s.L))];
  return (
    <View>
      <Header title="Continuous Beam Solver" sub="Direct stiffness method · kN, m" onBack={nav.pop} />
      <Card>
        <BeamSketch spans={spans} supports={supports} />
        <T>Supports (बाएँ से)</T>
        {supports.map((s, i) => (
          <Row key={i} style={{ alignItems: 'center' }}><Text style={{ width: 70, color: C.sub }}>Node {i + 1}</Text>
            {(['fixed', 'pin', 'free'] as Support[]).map((k) => <Chip key={k} label={k} active={s === k} onPress={() => setSupports(supports.map((x, j) => (j === i ? k : x)))} />)}
          </Row>
        ))}
      </Card>
      {spans.map((sp, i) => (
        <Card key={i}>
          <Row style={{ justifyContent: 'space-between', alignItems: 'center' }}><T>Span {i + 1}</T>
            {spans.length > 1 && <Pressable accessibilityRole="button" onPress={() => { setSpans(spans.filter((_, k) => k !== i)); setSupports(supports.filter((_, k) => k !== i + 1)); }}><Text style={{ color: C.bad }}>हटाएँ</Text></Pressable>}
          </Row>
          <Row><Half><NumField label="Span L (m)" value={sp.L} onChange={(x) => setSpan(i, { L: x })} /></Half><Half><NumField label="UDL w (kN/m)" value={sp.w} onChange={(x) => setSpan(i, { w: x })} /></Half></Row>
          <NumField label="EI (kN·m²)" value={sp.EI} onChange={(x) => setSpan(i, { EI: x })} />
          {sp.points.map((p, k) => (
            <Row key={k} style={{ alignItems: 'flex-end' }}>
              <Half><NumField label={`P${k + 1} (kN)`} value={p.P} onChange={(x) => setSpan(i, { points: sp.points.map((q, j) => (j === k ? { ...q, P: x } : q)) })} /></Half>
              <Half><NumField label="a from left (m)" value={p.a} onChange={(x) => setSpan(i, { points: sp.points.map((q, j) => (j === k ? { ...q, a: x } : q)) })} /></Half>
              <Pressable accessibilityRole="button" style={{ paddingBottom: 18 }} onPress={() => setSpan(i, { points: sp.points.filter((_, j) => j !== k) })}><Text style={{ color: C.bad }}>✕</Text></Pressable>
            </Row>
          ))}
          <Btn small kind="ghost" label="+ Point load" onPress={() => setSpan(i, { points: [...sp.points, { P: 10, a: sp.L / 2 }] })} />
        </Card>
      ))}
      <Btn kind="ghost" label="+ Span जोड़ें" onPress={() => { setSpans([...spans, { L: 5, EI: spans[0]?.EI ?? 50000, w: 10, points: [] }]); setSupports([...supports, 'pin']); }} />
      <Card style={{ marginTop: 12 }}>
        <H>Results</H>
        {!res.ok ? <Text style={{ color: C.bad, fontWeight: '700' }}>{res.error}</Text> : (
          <>
            <Result rows={[...res.reactions.map((r) => [`Node ${r.node + 1} (x=${f(r.x, 2)})`, `R = ${f(r.R, 2)} kN${r.M ? `, M = ${f(r.M, 2)} kN·m` : ''}`] as [string, string]),
              ['Max +M (sagging)', `${f(res.maxM.M, 2)} kN·m @ ${f(res.maxM.x, 2)} m`], ['Max −M (hogging)', `${f(res.minM.M, 2)} kN·m @ ${f(res.minM.x, 2)} m`], ['Max |V|', `${f(res.maxV, 2)} kN`], ['Max deflection', `${f(res.maxDefl.y, 2)} mm @ ${f(res.maxDefl.x, 2)} m`]]} />
            <Diagram title="Shear Force Diagram" xs={res.pts.map((p) => p.x)} ys={res.pts.map((p) => p.V)} unit="kN" color={C.good} marks={nodesX} />
            <Diagram title="Bending Moment Diagram (sagging +)" xs={res.pts.map((p) => p.x)} ys={res.pts.map((p) => p.M)} unit="kN·m" color={C.brand} marks={nodesX} />
            <Diagram title="Deflected shape" xs={res.pts.map((p) => p.x)} ys={res.pts.map((p) => p.y)} unit="mm" color={C.warn} marks={nodesX} />
          </>
        )}
      </Card>
    </View>
  );
}

/* ============================ Truss solver ============================ */
export function TrussTool() {
  const nav = useNav();
  const rec = useRecent();
  React.useEffect(() => { rec('truss'); }, []);
  const init = prattPreset(4, 3, 3, 10);
  const [nodes, setNodes] = useState<TNode[]>(init.nodes);
  const [members, setMembers] = useState<TMember[]>(init.members);
  const [mi, setMi] = useState(''); const [mj, setMj] = useState('');
  const res = useMemo(() => analyzeTruss(nodes, members), [nodes, members]);
  const setNode = (i: number, p: Partial<TNode>) => setNodes(nodes.map((n, k) => (k === i ? { ...n, ...p } : n)));
  return (
    <View>
      <Header title="Plane Truss Solver" sub="Tension + (नीला), Compression − (लाल) · kN, m" onBack={nav.pop} />
      <Card>
        <TrussDraw nodes={nodes} members={members} forces={res.ok ? res.forces : undefined} />
        {!res.ok && <Text style={{ color: C.bad, fontWeight: '700' }}>{res.error}</Text>}
        <Row>
          <Btn small kind="ghost" label="Pratt 4" onPress={() => { const p = prattPreset(4, 3, 3, 10); setNodes(p.nodes); setMembers(p.members); }} />
          <Btn small kind="ghost" label="Pratt 6" onPress={() => { const p = prattPreset(6, 3, 3.5, 20); setNodes(p.nodes); setMembers(p.members); }} />
          <Btn small kind="danger" label="Clear" onPress={() => confirm('Truss साफ़ करें?', 'सभी nodes और members हट जाएँगे।', () => { setNodes([]); setMembers([]); })} />
        </Row>
      </Card>
      {res.ok && (
        <Card>
          <H>Member forces</H>
          <Result rows={[...members.map((m, k) => [`M${k + 1} (${m.i + 1}–${m.j + 1})`, `${f(res.forces[k], 2)} kN ${Math.abs(res.forces[k]) < 1e-6 ? 'zero' : res.forces[k] > 0 ? 'T' : 'C'}`] as [string, string]), ...res.reactions.map((r) => [`Reaction node ${r.node + 1}`, `Rx ${f(r.Rx, 2)}, Ry ${f(r.Ry, 2)} kN`] as [string, string])]} />
        </Card>
      )}
      <Card>
        <H>Nodes</H>
        {nodes.map((n, i) => (
          <View key={i} style={{ borderBottomWidth: 1, borderColor: C.line, paddingBottom: 6, marginBottom: 6 }}>
            <Row style={{ alignItems: 'center', justifyContent: 'space-between' }}><T>Node {i + 1}</T>
              <Pressable accessibilityRole="button" onPress={() => { setNodes(nodes.filter((_, k) => k !== i)); setMembers(members.filter((m) => m.i !== i && m.j !== i).map((m) => ({ i: m.i > i ? m.i - 1 : m.i, j: m.j > i ? m.j - 1 : m.j }))); }}><Text style={{ color: C.bad }}>✕</Text></Pressable></Row>
            <Row><Half><NumField label="x (m)" value={n.x} onChange={(x) => setNode(i, { x })} /></Half><Half><NumField label="y (m)" value={n.y} onChange={(y) => setNode(i, { y })} /></Half></Row>
            <Row><Half><NumField label="Load Fx (kN)" value={n.Fx} onChange={(Fx) => setNode(i, { Fx })} /></Half><Half><NumField label="Load Fy, ↓ = − (kN)" value={n.Fy} onChange={(Fy) => setNode(i, { Fy })} /></Half></Row>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{(['none', 'pin', 'rollerX', 'rollerY'] as TSupport[]).map((s) => <Chip key={s} label={s} active={n.sup === s} onPress={() => setNode(i, { sup: s })} />)}</View>
          </View>
        ))}
        <Btn small kind="ghost" label="+ Node" onPress={() => setNodes([...nodes, { x: 0, y: 0, sup: 'none', Fx: 0, Fy: 0 }])} />
      </Card>
      <Card>
        <H>Members</H>
        <Sub>{members.map((m, k) => `M${k + 1}: ${m.i + 1}–${m.j + 1}`).join(' · ')}</Sub>
        <Row><Half><Field label="From node" value={mi} onChange={setMi} kb="numeric" /></Half><Half><Field label="To node" value={mj} onChange={setMj} kb="numeric" /></Half></Row>
        <Row>
          <Btn small kind="ghost" label="+ Member" onPress={() => { const a = num(mi) - 1, b = num(mj) - 1; if (a >= 0 && b >= 0 && a !== b && a < nodes.length && b < nodes.length) { setMembers([...members, { i: a, j: b }]); setMi(''); setMj(''); } }} />
          {members.length > 0 && <Btn small kind="danger" label="Last हटाएँ" onPress={() => setMembers(members.slice(0, -1))} />}
        </Row>
        <Note>Stability: m + r ≥ 2j ज़रूरी (m members, r reactions, j joints)।</Note>
      </Card>
    </View>
  );
}

/* ============================== CPM ============================== */
export function CpmEditor({ acts, onChange }: { acts: Act[]; onChange: (a: Act[]) => void }) {
  const [a, setA] = useState({ id: '', name: '', dur: 0, preds: '' });
  const r = cpm(acts);
  return (
    <View>
      <Card>
        <H>Activity जोड़ें</H>
        <Row><Half><Field label="ID" value={a.id} onChange={(x) => setA({ ...a, id: x.toUpperCase() })} placeholder="A" /></Half><Half><NumField label="Duration (days)" value={a.dur} onChange={(x) => setA({ ...a, dur: x })} /></Half></Row>
        <Field label="Name" value={a.name} onChange={(x) => setA({ ...a, name: x })} placeholder="Excavation" />
        <Field label="Predecessors (comma)" value={a.preds} onChange={(x) => setA({ ...a, preds: x.toUpperCase() })} placeholder="A, B" />
        <Btn label="+ Add" onPress={() => { if (!a.id || acts.some((x) => x.id === a.id)) return; onChange([...acts, { id: a.id, name: a.name, dur: a.dur, preds: a.preds.split(',').map((s) => s.trim()).filter(Boolean) }]); setA({ id: '', name: '', dur: 0, preds: '' }); }} />
        {acts.length === 0 && <Btn small kind="ghost" label="Sample building network भरें" onPress={() => onChange([
          { id: 'A', name: 'Site clearance & layout', dur: 5, preds: [] }, { id: 'B', name: 'Excavation', dur: 10, preds: ['A'] },
          { id: 'C', name: 'Footing & plinth', dur: 15, preds: ['B'] }, { id: 'D', name: 'Material procurement', dur: 12, preds: ['A'] },
          { id: 'E', name: 'Columns & slab GF', dur: 20, preds: ['C', 'D'] }, { id: 'F', name: 'Brickwork', dur: 18, preds: ['E'] },
          { id: 'G', name: 'Electrical & plumbing', dur: 14, preds: ['E'] }, { id: 'H', name: 'Plaster & finishing', dur: 20, preds: ['F', 'G'] },
        ])} />}
      </Card>
      {r.ok && acts.length > 0 && (
        <Card>
          <H>Project duration: {r.T} दिन</H>
          <Sub>Critical path: {r.path.join(' → ')}</Sub>
          {r.rows.map((x) => (
            <Row key={x.id} style={{ paddingVertical: 6, borderBottomWidth: 1, borderColor: C.line, alignItems: 'center' }}>
              <Pill text={x.id} color={x.critical ? C.bad : C.brand} />
              <View style={{ flex: 1 }}><Text style={{ color: C.ink, fontWeight: '600' }}>{x.name || x.id} ({x.dur} d)</Text><Sub>ES {x.ES} · EF {x.EF} · LS {x.LS} · LF {x.LF} · Float {x.float}</Sub></View>
              <Pressable accessibilityRole="button" onPress={() => onChange(acts.filter((y) => y.id !== x.id).map((y) => ({ ...y, preds: y.preds.filter((p) => p !== x.id) })))}><Text style={{ color: C.bad }}>✕</Text></Pressable>
            </Row>
          ))}
          <GanttMini rows={r.rows} T={r.T} />
        </Card>
      )}
      {!r.ok && <Text style={{ color: C.bad }}>{r.error}</Text>}
    </View>
  );
}
function GanttMini({ rows, T: total }: { rows: { id: string; ES: number; EF: number; critical: boolean; float: number }[]; T: number }) {
  const T_ = total || 1;
  return (
    <View style={{ marginTop: 10 }}>
      <T>Bar chart</T>
      {rows.slice().sort((a, b) => a.ES - b.ES).map((x) => (
        <View key={x.id} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 3 }}>
          <Text style={{ width: 28, fontSize: 11, color: C.sub }}>{x.id}</Text>
          <View style={{ flex: 1, height: 10, backgroundColor: '#F0F2F7', borderRadius: 4 }}>
            <View style={{ position: 'absolute', left: `${(x.ES / T_) * 100}%`, width: `${((x.EF - x.ES) / T_) * 100}%`, height: 10, borderRadius: 4, backgroundColor: x.critical ? C.bad : C.brand }} />
            {x.float > 0 && <View style={{ position: 'absolute', left: `${(x.EF / T_) * 100}%`, width: `${(x.float / T_) * 100}%`, height: 10, borderRadius: 4, backgroundColor: '#D5DBE8' }} />}
          </View>
        </View>
      ))}
    </View>
  );
}
export function CpmTool() {
  const nav = useNav();
  const rec = useRecent();
  React.useEffect(() => { rec('cpm'); }, []);
  const [acts, setActs] = useState<Act[]>([]);
  return <View><Header title="CPM Network" sub="Floats और critical path" onBack={nav.pop} /><CpmEditor acts={acts} onChange={setActs} /></View>;
}
