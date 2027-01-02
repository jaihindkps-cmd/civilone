/* Current affairs: PIB + newspaper headlines fetched on the phone, each linked to its Prelims chapter; save to CA notes. */
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, Text, View } from 'react-native';
import { Btn, Card, Chips, Empty, Field, Header, Note, Row, Half, Sub, T, Tip } from '../ui';
import { useNav } from '../nav';
import { useStore } from '../store';
import { FEEDS, NewsItem, OFFLINE_NEWS_TIPS, linkChapter, loadFirstWorking } from '../news';
import { findChapter } from '../data/library';
import { AREA, C } from '../theme';

const when = (d: string) => { const t = Date.parse(d); return Number.isFinite(t) ? new Date(t).toLocaleDateString('hi-IN', { day: 'numeric', month: 'short' }) : ''; };

export function NewsScreen() {
  const nav = useNav();
  const { state, update } = useStore();
  const notes = state.study.caNotes ?? [];
  const [tab, setTab] = useState('आज की ख़बरें');
  const [feed, setFeed] = useState(FEEDS[0].id);
  const [items, setItems] = useState<NewsItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [onlyLinked, setOnlyLinked] = useState(true);
  const [filter, setFilter] = useState('');
  const load = async (id = feed) => {
    setBusy(true); setErr('');
    try {
      const r = await loadFirstWorking(FEEDS, id);
      setItems(r.items);
      if (!r.feed) setErr('ख़बरें अभी नहीं आ सकीं: कोई भी स्रोत (PIB, The Hindu) नहीं खुला। शायद इंटरनेट बंद है।');
      else if (r.feed !== id) setFeed(r.feed);
    } catch { setItems([]); setErr('ख़बरें अभी नहीं आ सकीं: कोई भी स्रोत नहीं खुला। शायद इंटरनेट बंद है।'); }
    setBusy(false);
  };
  useEffect(() => { load(); }, []);
  const saved = (link: string) => notes.some((n) => n.link === link);
  const save = (it: NewsItem) => {
    const l = linkChapter(it.title);
    update((s) => ({ ...s, study: { ...s.study, caNotes: [{ title: it.title, link: it.link, feed: it.feed, at: Date.now(), area: l?.area, ch: l?.ch }, ...(s.study.caNotes ?? []).filter((n) => n.link !== it.link)].slice(0, 500) } }));
  };
  const remove = (link: string) => update((s) => ({ ...s, study: { ...s.study, caNotes: (s.study.caNotes ?? []).filter((n) => n.link !== link) } }));
  const shown = items.filter((it) => !onlyLinked || linkChapter(it.title));
  const areas = Array.from(new Set(notes.map((n) => n.area ?? 'अन्य')));
  const noteList = notes.filter((n) => !filter || (n.area ?? 'अन्य') === filter);

  return (
    <View>
      <Header title="📰 Current affairs" sub="PIB + अख़बार · हर ख़बर अपने Prelims chapter से जुड़ी" onBack={nav.pop} />
      <Chips options={['आज की ख़बरें', `मेरे CA notes (${notes.length})`]} value={tab.startsWith('मेरे') ? `मेरे CA notes (${notes.length})` : tab} onChange={setTab} />
      {tab === 'आज की ख़बरें' ? (
        <>
          <Chips options={FEEDS.map((f) => f.name)} value={FEEDS.find((f) => f.id === feed)!.name} onChange={(v) => { const f = FEEDS.find((x) => x.name === v)!; setFeed(f.id); load(f.id); }} />
          <Row>
            <Half><Btn small kind={onlyLinked ? 'primary' : 'ghost'} label={onlyLinked ? '🎯 सिर्फ़ Prelims वाली' : 'सब ख़बरें'} onPress={() => setOnlyLinked(!onlyLinked)} /></Half>
            <Half><Btn small kind="ghost" label="🔄 ताज़ा करें" onPress={() => load()} /></Half>
          </Row>
          <Tip>रोज़ 20 मिनट: Prelims से जुड़ी ख़बरें पढ़ें, ज़रूरी को 📌 save करें, फिर उसका chapter खोलकर static भाग दोहराएँ। Revision के लिए “मेरे CA notes” हैं।</Tip>
          {busy && <ActivityIndicator style={{ margin: 20 }} color={AREA.study.color} />}
          {!!err && (
            <Card style={{ borderLeftWidth: 5, borderLeftColor: C.bad }}>
              <Text style={{ fontSize: 15.5, fontWeight: '800', color: C.ink, lineHeight: 22 }}>⚠ {err}</Text>
              <T>बिना इंटरनेट के क्या करें</T>
              {OFFLINE_NEWS_TIPS.map((t) => <Sub key={t} style={{ color: C.ink, marginBottom: 3 }}>• {t}</Sub>)}
              <Row>
                <Half><Btn small label="🔄 फिर कोशिश करें" onPress={() => load()} /></Half>
                <Half><Btn small kind="ghost" label={`📌 मेरे CA notes (${notes.length})`} onPress={() => setTab(`मेरे CA notes (${notes.length})`)} /></Half>
              </Row>
            </Card>
          )}
          {!busy && !err && !shown.length && <Empty icon="📭" text={onlyLinked ? 'इस स्रोत में अभी Prelims से जुड़ी ख़बर नहीं मिली। “सब ख़बरें” दबाएँ।' : 'कोई ख़बर नहीं मिली'} />}
          {shown.map((it) => {
            const l = linkChapter(it.title);
            const ch = l ? findChapter(l.ch) : null;
            return (
              <Card key={it.link}>
                <Pressable accessibilityRole="button" onPress={() => Linking.openURL(it.link)}><Text style={{ fontSize: 15.5, fontWeight: '800', color: C.ink, lineHeight: 22 }}>{it.title}</Text></Pressable>
                <Sub style={{ marginTop: 3 }}>{FEEDS.find((f) => f.id === it.feed)?.name} {when(it.date) ? `· ${when(it.date)}` : ''}{l ? ` · 🎯 ${l.area}` : ''}</Sub>
                <Row style={{ marginTop: 6 }}>
                  <Half><Btn small kind={saved(it.link) ? 'good' : 'ghost'} label={saved(it.link) ? '✓ Saved' : '📌 Save'} onPress={() => (saved(it.link) ? remove(it.link) : save(it))} /></Half>
                  <Half>{ch ? <Btn small kind="ghost" label="📖 Chapter" onPress={() => nav.push('chapter', { id: ch.chapter.id })} /> : <Btn small kind="ghost" label="↗ पढ़ें" onPress={() => Linking.openURL(it.link)} />}</Half>
                </Row>
              </Card>
            );
          })}
          <Note>ख़बरें सीधे स्रोत की वेबसाइट से आती हैं; पूरा लेख वहीं खुलता है। Monthly magazine और Prelims compilation भी ज़रूर पढ़ें।</Note>
        </>
      ) : (
        <>
          {areas.length > 1 && <Chips options={['', ...areas].map((a) => a || 'सभी')} value={filter || 'सभी'} onChange={(v) => setFilter(v === 'सभी' ? '' : v)} />}
          {!noteList.length ? <Empty icon="📌" text="अभी कोई ख़बर save नहीं की। “आज की ख़बरें” में 📌 दबाएँ।" /> : noteList.map((n) => (
            <CaNote key={n.link} n={n} onOpen={() => Linking.openURL(n.link)} onChapter={n.ch ? () => nav.push('chapter', { id: n.ch }) : undefined} onRemove={() => remove(n.link)}
              onNote={(txt) => update((s) => ({ ...s, study: { ...s.study, caNotes: (s.study.caNotes ?? []).map((x) => (x.link === n.link ? { ...x, note: txt } : x)) } }), { silent: true })} />
          ))}
          <Tip>Prelims से पहले फरवरी–मई में इन notes को 3 बार दोहराएँ। हर note में 1 लाइन लिखें: “Prelims में क्या पूछा जा सकता है?”</Tip>
        </>
      )}
    </View>
  );
}

function CaNote({ n, onOpen, onChapter, onRemove, onNote }: { n: { title: string; at: number; area?: string; note?: string }; onOpen: () => void; onChapter?: () => void; onRemove: () => void; onNote: (t: string) => void }) {
  const [txt, setTxt] = useState(n.note ?? '');
  return (
    <Card>
      <Pressable accessibilityRole="button" onPress={onOpen}><Text style={{ fontSize: 15, fontWeight: '800', color: C.ink, lineHeight: 21 }}>{n.title}</Text></Pressable>
      <Sub>{new Date(n.at).toLocaleDateString('hi-IN')} · {n.area ?? 'अन्य'}</Sub>
      <Field label="" value={txt} onChange={(v) => { setTxt(v); onNote(v); }} placeholder="मेरा point: Prelims में क्या पूछा जा सकता है?" multiline />
      <Row>
        {onChapter ? <Half><Btn small kind="ghost" label="📖 Chapter" onPress={onChapter} /></Half> : null}
        <Half><Btn small kind="ghost" label="हटाएँ" onPress={onRemove} /></Half>
      </Row>
    </Card>
  );
}
