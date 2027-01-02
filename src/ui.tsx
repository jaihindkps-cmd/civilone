import { parseYmd, ymd } from './eng/core';
import React, { useEffect, useState } from 'react';
import { Alert, KeyboardTypeOptions, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
import { C, R, SHADOW } from './theme';

export const Card = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => <View style={[s.card, style]}>{children}</View>;
export const H = ({ children }: { children: React.ReactNode }) => <Text style={s.h}>{children}</Text>;
export const T = ({ children, style }: { children: React.ReactNode; style?: object }) => <Text style={[s.t, style]}>{children}</Text>;
export const Sub = ({ children, style }: { children: React.ReactNode; style?: object }) => <Text style={[s.sub, style]}>{children}</Text>;
export const Row = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => <View style={[{ flexDirection: 'row', gap: 8 }, style]}>{children}</View>;
export const Half = ({ children }: { children: React.ReactNode }) => <View style={{ flex: 1 }}>{children}</View>;
/** Ask before destructive actions */
export const confirm = (title: string, msg: string, onYes: () => void, yes = 'हाँ, हटाएँ') =>
  // web पर Alert.alert कुछ नहीं दिखाता, इसलिए browser का अपना confirm
  Platform.OS === 'web' ? void ((globalThis as any).confirm?.(`${title}\n${msg}`) && onYes()) :
  Alert.alert(title, msg, [{ text: 'रद्द करें', style: 'cancel' }, { text: yes, style: 'destructive', onPress: onYes }]);
/** ॥ श्री राधा ॥ : एक पतली पंक्ति, हर screen के सबसे ऊपर (App.tsx में एक ही जगह)। PDF/export में कभी नहीं जाती। */
export const RADHA_NAAM = '॥ श्री राधा ॥';
export const RadhaLine = () => (
  <View style={{ backgroundColor: C.bg, alignItems: 'center', paddingTop: 2, paddingBottom: 2 }} accessible accessibilityRole="text" accessibilityLabel="श्री राधा">
    <Text style={{ fontSize: 12.5, fontWeight: '700', color: C.sub, letterSpacing: 0.5 }}>{RADHA_NAAM}</Text>
  </View>
);
export const Section = ({ children }: { children: React.ReactNode }) => <Text style={s.section}>{children}</Text>;

export const Btn = ({ label, onPress, kind = 'primary', small, disabled }: {
  label: string; onPress: () => void; kind?: 'primary' | 'ghost' | 'danger' | 'good'; small?: boolean; disabled?: boolean;
}) => (
  <Pressable disabled={disabled} onPress={onPress} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: !!disabled }} style={({ pressed }) => [
    s.btn, small && s.btnSm,
    kind === 'primary' && { backgroundColor: C.brand }, kind === 'good' && { backgroundColor: C.good },
    kind === 'ghost' && { backgroundColor: C.brandSoft }, kind === 'danger' && { backgroundColor: C.badSoft },
    (pressed || disabled) && { opacity: 0.6 },
  ]}>
    <Text style={[s.btnT, small && { fontSize: 13 }, kind === 'ghost' && { color: C.brand }, kind === 'danger' && { color: C.bad }]}>{label}</Text>
  </Pressable>
);

export const Field = ({ label, value, onChange, kb = 'default', placeholder, multiline, unit, secure }: {
  label: string; value: string; onChange: (v: string) => void; kb?: KeyboardTypeOptions; placeholder?: string; multiline?: boolean; unit?: string; secure?: boolean;
}) => (
  <View style={{ marginBottom: 12 }}>
    {!!label && <Text style={s.label}>{label}</Text>}
    <View style={[s.inputWrap, multiline && { alignItems: 'flex-start' }]}>
      <TextInput value={value} onChangeText={onChange} keyboardType={kb} placeholder={placeholder} placeholderTextColor={C.mute} secureTextEntry={secure} autoCapitalize={secure ? 'none' : undefined} autoCorrect={secure ? false : undefined}
        multiline={multiline} selectTextOnFocus={kb !== 'default'} style={[s.input, multiline && { minHeight: 100, textAlignVertical: 'top' }]} />
      {!!unit && <Text style={s.unit}>{unit}</Text>}
    </View>
  </View>
);

/** "Load w (kN/m)" → ["Load w", "kN/m"] so units sit inside the input box */
export const splitUnit = (label: string): [string, string] => {
  const m = label.match(/^(.*?)\s*\(([^()]{1,18})\)\s*$/);
  return m ? [m[1], m[2]] : [label, ''];
};

export function NumField({ label, value, onChange, placeholder }: { label: string; value: number; onChange: (n: number) => void; placeholder?: string }) {
  const [txt, setTxt] = useState(String(value ?? 0));
  useEffect(() => { const p = parseFloat(txt); if ((Number.isFinite(p) ? p : 0) !== value) setTxt(String(value ?? 0)); }, [value]);
  const [l, u] = splitUnit(label);
  return <Field label={l} unit={u} value={txt} kb="decimal-pad" placeholder={placeholder ?? '0'} onChange={(t) => { setTxt(t); const p = parseFloat(t.replace(/,/g, '')); onChange(Number.isFinite(p) ? p : 0); }} />;
}

export const Chip = ({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) => (
  <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: !!active }} style={[s.chip, active && { backgroundColor: C.brand, borderColor: C.brand }]}>
    <Text style={[s.chipT, active && { color: '#fff' }]}>{label}</Text>
  </Pressable>
);
export const Chips = ({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) => (
  <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{options.map((o) => <Chip key={o} label={o} active={o === value} onPress={() => onChange(o)} />)}</View>
);
export const Check = ({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) => (
  <Pressable onPress={onPress} accessibilityRole="checkbox" accessibilityLabel={label} accessibilityState={{ checked: on }} style={s.row}>
    <View style={[s.box, on && { backgroundColor: C.good, borderColor: C.good }]}>{on && <Text style={{ color: '#fff', fontSize: 13, fontWeight: '800' }}>✓</Text>}</View>
    <Text style={[s.rowT, on && { color: C.mute }]}>{label}</Text>
  </Pressable>
);
export const Bar = ({ pct, color = C.brand, h = 8 }: { pct: number; color?: string; h?: number }) => (
  <View style={[s.barBg, { height: h }]}><View style={{ height: h, borderRadius: 6, width: `${Math.min(100, Math.max(0, pct))}%`, backgroundColor: color }} /></View>
);
export const Stat = ({ label, value, color }: { label: string; value: string; color?: string }) => (
  <View style={s.stat}><Text style={[s.statV, color ? { color } : null]} numberOfLines={1} adjustsFontSizeToFit>{value}</Text><Text style={s.statL}>{label}</Text></View>
);
/** First row is the main answer (big); the rest are details */
export const Result = ({ rows, ok }: { rows: [string, string][]; ok?: boolean }) => {
  if (!rows.length) return null;
  const [hk, hv] = rows[0];
  const tone = ok === false ? C.bad : ok === true ? C.good : C.brand;
  return (
    <View style={[s.result, { borderColor: tone + '33' }]}>
      <View style={[s.hero, { backgroundColor: ok === false ? C.badSoft : ok === true ? C.goodSoft : C.brandSoft }]}>
        <Text style={s.heroK}>{hk}</Text>
        <Text style={[s.heroV, { color: tone }]} selectable>{hv}</Text>
        {ok !== undefined && <Text style={{ color: tone, fontWeight: '800', fontSize: 12, marginTop: 2 }}>{ok ? '✓ ठीक है' : '✗ जाँचें / बदलें'}</Text>}
      </View>
      {rows.slice(1).map(([k, v], i) => (
        <View key={k + i} style={[s.resRow, i % 2 === 1 && { backgroundColor: '#F8FAFC' }]}><Text style={s.resK}>{k}</Text><Text style={s.resV} selectable>{v}</Text></View>
      ))}
    </View>
  );
};
export const Pill = ({ text, color }: { text: string; color: string }) => (
  <View style={[s.pill, { backgroundColor: color + '1F' }]}><Text style={[s.pillT, { color }]}>{text}</Text></View>
);

export function HelpSheet({ visible, onClose, title, lines, onGlossary }: { visible: boolean; onClose: () => void; title: string; lines: string[]; onGlossary?: () => void }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable accessibilityRole="button" style={s.backdrop} onPress={onClose} />
      <View style={s.sheet}>
        <View style={s.grab} />
        <Text style={s.h}>❓ {title}</Text>
        <ScrollView style={{ maxHeight: 420 }}>
          {lines.map((l, i) => <Text key={i} style={[s.helpLine, i === 0 && { fontWeight: '700' }]}>{l}</Text>)}
        </ScrollView>
        <Row>
          {onGlossary && <Half><Btn kind="ghost" label="📖 शब्दकोश" onPress={() => { onClose(); onGlossary(); }} /></Half>}
          <Half><Btn label="समझ गया" onPress={onClose} /></Half>
        </Row>
      </View>
    </Modal>
  );
}

export const Header = ({ title, sub, onBack, right }: { title: string; sub?: string; onBack?: () => void; right?: React.ReactNode }) => (
  <View style={s.header}>
    {onBack && <Pressable onPress={onBack} hitSlop={12} style={s.back} accessibilityRole="button" accessibilityLabel="वापस"><Text style={{ fontSize: 24, color: C.ink, marginTop: -3 }}>‹</Text></Pressable>}
    <View style={{ flex: 1 }}><Text style={s.hT} numberOfLines={2}>{title}</Text>{!!sub && <Text style={[s.sub, { marginTop: 2 }]}>{sub}</Text>}</View>
    {right}
  </View>
);
export const Item = ({ title, sub, right, icon, onPress, tint }: { title: string; sub?: string; right?: React.ReactNode; icon?: string; onPress?: () => void; tint?: string }) => (
  <Pressable onPress={onPress} accessibilityRole={onPress ? 'button' : undefined} accessibilityLabel={onPress ? [title, sub].filter(Boolean).join('. ') : undefined} style={({ pressed }) => [s.item, pressed && { opacity: 0.75 }]}>
    {!!icon && <View style={[s.ico, { backgroundColor: (tint ?? C.brand) + '1A' }]}><Text style={{ fontSize: 20 }}>{icon}</Text></View>}
    <View style={{ flex: 1 }}><Text style={s.itemT}>{title}</Text>{!!sub && <Text style={[s.sub, { marginTop: 2 }]} numberOfLines={3}>{sub}</Text>}</View>
    {right}{onPress && <Text style={{ color: C.mute, fontSize: 22, marginLeft: 6 }}>›</Text>}
  </Pressable>
);
export const Tile = ({ icon, title, sub, onPress, color = C.brand }: { icon: string; title: string; sub?: string; onPress: () => void; color?: string }) => (
  <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={[title, sub].filter(Boolean).join('. ')} style={({ pressed }) => [s.tile, pressed && { opacity: 0.8 }]}>
    <View style={[s.ico, { backgroundColor: color + '1A', marginBottom: 8 }]}><Text style={{ fontSize: 22 }}>{icon}</Text></View>
    <Text style={s.tileT} numberOfLines={2}>{title}</Text>
    {!!sub && <Text style={s.tileS} numberOfLines={2}>{sub}</Text>}
  </Pressable>
);
export const Grid = ({ children }: { children: React.ReactNode }) => <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 4 }}>{children}</View>;
export const Empty = ({ text, icon = '📭' }: { text: string; icon?: string }) => (
  <View style={{ alignItems: 'center', marginVertical: 28 }}><Text style={{ fontSize: 36 }}>{icon}</Text><Text style={[s.sub, { textAlign: 'center', marginTop: 6 }]}>{text}</Text></View>
);
export const Note = ({ children }: { children: React.ReactNode }) => <Text style={s.note}>{children}</Text>;
export const Tip = ({ children }: { children: React.ReactNode }) => (
  <View style={s.tip}><Text style={{ fontSize: 16, marginRight: 8 }}>💡</Text><Text style={[s.sub, { flex: 1, color: '#78350F' }]}>{children}</Text></View>
);

export function DateField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const valid = !value || (/^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(parseYmd(value)));
  const shift = (days: number) => { const base = valid && value ? parseYmd(value) : Date.now(); onChange(ymd(new Date(base + days * 864e5))); };
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={s.label}>{label}</Text>
      <View style={[s.inputWrap, !valid && { borderColor: C.bad }]}>
        <TextInput value={value} onChangeText={(t) => onChange(t.replace(/[^\d-]/g, '').slice(0, 10))} placeholder="YYYY-MM-DD" placeholderTextColor={C.mute} keyboardType="numbers-and-punctuation" style={s.input} />
        <Text style={s.unit}>📅</Text>
      </View>
      {!valid && <Text style={{ color: C.bad, fontSize: 11, marginTop: 2 }}>तारीख ऐसे लिखें: 2026-12-31</Text>}
      <View style={{ flexDirection: 'row', marginTop: 6, flexWrap: 'wrap' }}>
        {[['आज', 0], ['+7 दिन', 7], ['+30 दिन', 30], ['−1 दिन', -1]].map(([l, d]) => (
          <Pressable accessibilityRole="button" key={String(l)} onPress={() => (d === 0 ? onChange(ymd()) : shift(d as number))} style={s.mini}>
            <Text style={{ fontSize: 11.5, color: C.brand, fontWeight: '700' }}>{l}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode; onReset: () => void }, { err: Error | null }> {
  state = { err: null as Error | null };
  static getDerivedStateFromError(err: Error) { return { err }; }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <View style={[s.card, { borderWidth: 1, borderColor: C.bad }]}>
        <Text style={s.h}>⚠️ यह screen खुल नहीं पाई</Text>
        <Text style={s.sub}>आपका data सुरक्षित है। वापस जाकर फिर कोशिश करें।{'\n'}{String(this.state.err.message).slice(0, 200)}</Text>
        <Btn label="वापस जाएँ" onPress={() => { this.setState({ err: null }); this.props.onReset(); }} />
      </View>
    );
  }
}

const s = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: R, padding: 16, marginBottom: 12, ...SHADOW },
  h: { fontSize: 18, fontWeight: '800', color: C.ink, marginBottom: 8 },
  t: { fontSize: 15, fontWeight: '700', color: C.ink, marginTop: 8, marginBottom: 6 },
  sub: { fontSize: 13.5, color: C.sub, lineHeight: 20 },
  section: { fontSize: 12, fontWeight: '800', color: C.mute, letterSpacing: 0.8, marginTop: 10, marginBottom: 8, marginLeft: 4 },
  note: { fontSize: 12, color: C.mute, lineHeight: 17, marginTop: 8 },
  btn: { minHeight: 48, paddingHorizontal: 16, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  btnSm: { minHeight: 44, paddingHorizontal: 12, borderRadius: 10 },
  btnT: { color: '#fff', fontWeight: '800', fontSize: 15 },
  label: { fontSize: 13, color: C.sub, marginBottom: 6, fontWeight: '700' },
  inputWrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: '#CBD5E1', borderRadius: 12, backgroundColor: '#fff', paddingRight: 10 },
  input: { flex: 1, minWidth: 0, paddingHorizontal: 12, paddingVertical: 11, fontSize: 16, color: C.ink },
  unit: { fontSize: 12, color: C.mute, fontWeight: '700', marginLeft: 6 },
  chip: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 13, paddingVertical: 8, borderRadius: 18, borderWidth: 1.5, borderColor: '#CBD5E1', marginRight: 8, marginBottom: 8, backgroundColor: '#fff' },
  chipT: { fontSize: 13, color: C.ink, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 9, minHeight: 44 },
  rowT: { flex: 1, fontSize: 14.5, color: C.ink, marginLeft: 12, lineHeight: 20 },
  box: { width: 24, height: 24, borderRadius: 7, borderWidth: 2, borderColor: '#94A3B8', alignItems: 'center', justifyContent: 'center' },
  barBg: { backgroundColor: '#E2E8F0', borderRadius: 6, overflow: 'hidden' },
  stat: { flex: 1, alignItems: 'center', paddingVertical: 8, paddingHorizontal: 2 },
  statV: { fontSize: 20, fontWeight: '800', color: C.ink },
  statL: { fontSize: 11.5, color: C.sub, marginTop: 2, textAlign: 'center' },
  result: { borderRadius: 14, marginTop: 8, overflow: 'hidden', borderWidth: 1, backgroundColor: '#fff' },
  hero: { padding: 14 },
  heroK: { fontSize: 12.5, color: C.sub, fontWeight: '700' },
  heroV: { fontSize: 24, fontWeight: '900', marginTop: 2 },
  resRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9, paddingHorizontal: 14, gap: 10 },
  resK: { color: C.sub, fontSize: 13.5, flex: 1 },
  resV: { color: C.ink, fontWeight: '800', fontSize: 14, flexShrink: 1, textAlign: 'right' },
  pill: { alignSelf: 'flex-start', paddingHorizontal: 9, paddingVertical: 3, borderRadius: 10, marginRight: 6 },
  pillT: { fontSize: 11.5, fontWeight: '800' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 14, marginTop: 2 },
  back: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginRight: 10, ...SHADOW },
  hT: { fontSize: 22, fontWeight: '900', color: C.ink },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: R, padding: 14, marginBottom: 10, ...SHADOW },
  ico: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  itemT: { fontSize: 15.5, fontWeight: '800', color: C.ink },
  tile: { width: '48.5%', backgroundColor: C.card, borderRadius: R, padding: 14, marginBottom: 10, minHeight: 118, ...SHADOW },
  tileT: { fontSize: 15, fontWeight: '800', color: C.ink },
  tileS: { fontSize: 12, color: C.sub, marginTop: 3, lineHeight: 16 },
  tip: { flexDirection: 'row', backgroundColor: C.accentSoft, borderRadius: 12, padding: 12, marginBottom: 12, alignItems: 'flex-start' },
  mini: { paddingHorizontal: 10, paddingVertical: 5, marginRight: 6, marginBottom: 4, borderRadius: 10, backgroundColor: C.brandSoft },
  backdrop: { flex: 1, backgroundColor: '#0F172A66' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 30 },
  grab: { width: 44, height: 5, borderRadius: 3, backgroundColor: '#CBD5E1', alignSelf: 'center', marginBottom: 12 },
  helpLine: { fontSize: 14.5, color: C.ink, lineHeight: 22, marginBottom: 8 },
});

/** Renders lesson text: "## heading", "- bullet", paragraphs */
export function Lesson({ text }: { text: string }) {
  return (
    <View>
      {text.split('\n').map((line, i) => {
        const l = line.trim();
        if (!l) return <View key={i} style={{ height: 6 }} />;
        if (l.startsWith('## ')) return <Text key={i} style={{ fontSize: 16, fontWeight: '900', color: C.brand, marginTop: 12, marginBottom: 4 }}>{l.slice(3)}</Text>;
        if (l.startsWith('# ')) return <Text key={i} style={{ fontSize: 18, fontWeight: '900', color: C.ink, marginTop: 12, marginBottom: 4 }}>{l.slice(2)}</Text>;
        if (/^[-•*] /.test(l)) return <View key={i} style={{ flexDirection: 'row', marginBottom: 4 }}><Text style={{ color: C.brand, marginRight: 8, fontSize: 15 }}>•</Text><Text selectable style={{ flex: 1, fontSize: 15, color: C.ink, lineHeight: 23 }}>{l.replace(/^[-•*] /, '').replace(/\*\*/g, '')}</Text></View>;
        return <Text key={i} selectable style={{ fontSize: 15, color: C.ink, lineHeight: 24, marginBottom: 4 }}>{l.replace(/\*\*/g, '')}</Text>;
      })}
    </View>
  );
}
