import React, { useEffect, useState } from 'react';
import { KeyboardTypeOptions, Pressable, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
import { C, R } from './theme';

export const Card = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => <View style={[s.card, style]}>{children}</View>;
export const H = ({ children }: { children: React.ReactNode }) => <Text style={s.h}>{children}</Text>;
export const T = ({ children, style }: { children: React.ReactNode; style?: object }) => <Text style={[s.t, style]}>{children}</Text>;
export const Sub = ({ children, style }: { children: React.ReactNode; style?: object }) => <Text style={[s.sub, style]}>{children}</Text>;
export const Row = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => <View style={[{ flexDirection: 'row', gap: 8 }, style]}>{children}</View>;
export const Half = ({ children }: { children: React.ReactNode }) => <View style={{ flex: 1 }}>{children}</View>;

export const Btn = ({ label, onPress, kind = 'primary', small, disabled }: {
  label: string; onPress: () => void; kind?: 'primary' | 'ghost' | 'danger' | 'good'; small?: boolean; disabled?: boolean;
}) => (
  <Pressable disabled={disabled} onPress={onPress} style={({ pressed }) => [
    s.btn, small && s.btnSm,
    kind === 'primary' && { backgroundColor: C.brand }, kind === 'good' && { backgroundColor: C.good },
    kind === 'ghost' && { backgroundColor: '#EAEFFF' }, kind === 'danger' && { backgroundColor: '#FDECEA' },
    (pressed || disabled) && { opacity: 0.6 },
  ]}>
    <Text style={[s.btnT, kind === 'ghost' && { color: C.brand }, kind === 'danger' && { color: C.bad }]}>{label}</Text>
  </Pressable>
);

export const Field = ({ label, value, onChange, kb = 'default', placeholder, multiline }: {
  label: string; value: string; onChange: (v: string) => void; kb?: KeyboardTypeOptions; placeholder?: string; multiline?: boolean;
}) => (
  <View style={{ marginBottom: 10 }}>
    {!!label && <Text style={s.label}>{label}</Text>}
    <TextInput value={value} onChangeText={onChange} keyboardType={kb} placeholder={placeholder} placeholderTextColor="#9AA3B5"
      multiline={multiline} style={[s.input, multiline && { minHeight: 100, textAlignVertical: 'top' }]} />
  </View>
);

/** Numeric field that keeps the typed text (so "1." or "" work) and reports numbers */
export function NumField({ label, value, onChange, placeholder }: { label: string; value: number; onChange: (n: number) => void; placeholder?: string }) {
  const [txt, setTxt] = useState(value ? String(value) : '');
  useEffect(() => { const p = parseFloat(txt); if ((Number.isFinite(p) ? p : 0) !== value) setTxt(value ? String(value) : ''); }, [value]);
  return <Field label={label} value={txt} kb="decimal-pad" placeholder={placeholder ?? '0'} onChange={(t) => { setTxt(t); const p = parseFloat(t.replace(/,/g, '')); onChange(Number.isFinite(p) ? p : 0); }} />;
}

export const Chip = ({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) => (
  <Pressable onPress={onPress} style={[s.chip, active && { backgroundColor: C.brand, borderColor: C.brand }]}>
    <Text style={[s.chipT, active && { color: '#fff' }]}>{label}</Text>
  </Pressable>
);
export const Chips = ({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) => (
  <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{options.map((o) => <Chip key={o} label={o} active={o === value} onPress={() => onChange(o)} />)}</View>
);
export const Check = ({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) => (
  <Pressable onPress={onPress} style={s.row}>
    <View style={[s.box, on && { backgroundColor: C.good, borderColor: C.good }]}>{on && <Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>✓</Text>}</View>
    <Text style={[s.rowT, on && { color: C.sub }]}>{label}</Text>
  </Pressable>
);
export const Bar = ({ pct, color = C.brand, h = 8 }: { pct: number; color?: string; h?: number }) => (
  <View style={[s.barBg, { height: h }]}><View style={{ height: h, borderRadius: 6, width: `${Math.min(100, Math.max(0, pct))}%`, backgroundColor: color }} /></View>
);
export const Stat = ({ label, value, color }: { label: string; value: string; color?: string }) => (
  <View style={s.stat}><Text style={[s.statV, color ? { color } : null]} numberOfLines={1} adjustsFontSizeToFit>{value}</Text><Text style={s.statL}>{label}</Text></View>
);
export const Result = ({ rows, ok }: { rows: [string, string][]; ok?: boolean }) => (
  <View style={[s.result, ok === false && { backgroundColor: '#FFF1F0' }, ok === true && { backgroundColor: '#EEFBF3' }]}>
    {rows.map(([k, v], i) => (
      <View key={k + i} style={s.resRow}><Text style={s.resK}>{k}</Text><Text style={s.resV} selectable>{v}</Text></View>
    ))}
  </View>
);
export const Pill = ({ text, color }: { text: string; color: string }) => (
  <View style={[s.pill, { backgroundColor: color + '22' }]}><Text style={[s.pillT, { color }]}>{text}</Text></View>
);
export const Header = ({ title, sub, onBack, right }: { title: string; sub?: string; onBack?: () => void; right?: React.ReactNode }) => (
  <View style={s.header}>
    {onBack && <Pressable onPress={onBack} hitSlop={12} style={{ paddingRight: 10 }}><Text style={{ fontSize: 22, color: C.brand }}>‹</Text></Pressable>}
    <View style={{ flex: 1 }}><Text style={s.hT} numberOfLines={2}>{title}</Text>{!!sub && <Text style={s.sub}>{sub}</Text>}</View>
    {right}
  </View>
);
export const Item = ({ title, sub, right, icon, onPress }: { title: string; sub?: string; right?: React.ReactNode; icon?: string; onPress?: () => void }) => (
  <Pressable onPress={onPress} style={({ pressed }) => [s.item, pressed && { opacity: 0.7 }]}>
    {!!icon && <Text style={{ fontSize: 22, marginRight: 10 }}>{icon}</Text>}
    <View style={{ flex: 1 }}><Text style={s.itemT}>{title}</Text>{!!sub && <Text style={s.sub} numberOfLines={2}>{sub}</Text>}</View>
    {right}{onPress && <Text style={{ color: '#B8C0D0', fontSize: 20, marginLeft: 6 }}>›</Text>}
  </Pressable>
);
export const Empty = ({ text }: { text: string }) => <Text style={[s.sub, { textAlign: 'center', marginVertical: 24 }]}>{text}</Text>;
export const Note = ({ children }: { children: React.ReactNode }) => <Text style={s.note}>{children}</Text>;

const s = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: R, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: C.line },
  h: { fontSize: 17, fontWeight: '800', color: C.ink, marginBottom: 6 },
  t: { fontSize: 14, fontWeight: '700', color: C.ink, marginVertical: 6 },
  sub: { fontSize: 13, color: C.sub, lineHeight: 19 },
  note: { fontSize: 12, color: C.sub, lineHeight: 17, marginTop: 6, fontStyle: 'italic' },
  btn: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12, alignItems: 'center', marginTop: 6 },
  btnSm: { paddingVertical: 8, paddingHorizontal: 12 },
  btnT: { color: '#fff', fontWeight: '700', fontSize: 14 },
  label: { fontSize: 12, color: C.sub, marginBottom: 4, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: C.line, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, fontSize: 15, color: C.ink, backgroundColor: '#FAFBFD' },
  chip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, borderWidth: 1, borderColor: C.line, marginRight: 8, marginBottom: 8, backgroundColor: '#fff' },
  chipT: { fontSize: 13, color: C.ink, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 7 },
  rowT: { flex: 1, fontSize: 14, color: C.ink, marginLeft: 10, lineHeight: 19 },
  box: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: '#B8C0D0', alignItems: 'center', justifyContent: 'center' },
  barBg: { backgroundColor: '#E8ECF4', borderRadius: 6, overflow: 'hidden' },
  stat: { flex: 1, alignItems: 'center', paddingVertical: 6, paddingHorizontal: 2 },
  statV: { fontSize: 19, fontWeight: '800', color: C.ink },
  statL: { fontSize: 11, color: C.sub, marginTop: 2, textAlign: 'center' },
  result: { backgroundColor: '#F0F4FF', borderRadius: 12, padding: 12, marginTop: 6 },
  resRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4, gap: 10 },
  resK: { color: C.sub, fontSize: 13, flex: 1 },
  resV: { color: C.ink, fontWeight: '800', fontSize: 14, flexShrink: 1, textAlign: 'right' },
  pill: { alignSelf: 'flex-start', paddingHorizontal: 9, paddingVertical: 3, borderRadius: 10, marginRight: 6 },
  pillT: { fontSize: 11, fontWeight: '800' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  hT: { fontSize: 20, fontWeight: '800', color: C.ink },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: R, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: C.line },
  itemT: { fontSize: 15, fontWeight: '700', color: C.ink },
});

/** Date input with validation and quick buttons (YYYY-MM-DD) */
export function DateField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const valid = !value || (/^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)));
  const shift = (days: number) => { const base = valid && value ? Date.parse(value) : Date.now(); onChange(new Date(base + days * 864e5).toISOString().slice(0, 10)); };
  return (
    <View style={{ marginBottom: 10 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput value={value} onChangeText={(t) => onChange(t.replace(/[^\d-]/g, '').slice(0, 10))} placeholder="YYYY-MM-DD" placeholderTextColor="#9AA3B5" keyboardType="numbers-and-punctuation"
        style={[s.input, !valid && { borderColor: C.bad }]} />
      {!valid && <Text style={{ color: C.bad, fontSize: 11, marginTop: 2 }}>फ़ॉर्मेट YYYY-MM-DD रखें</Text>}
      <View style={{ flexDirection: 'row', marginTop: 4 }}>
        {[['आज', 0], ['+7', 7], ['+30', 30], ['−1', -1]].map(([l, d]) => (
          <Pressable key={String(l)} onPress={() => (d === 0 ? onChange(new Date().toISOString().slice(0, 10)) : shift(d as number))} style={{ paddingHorizontal: 8, paddingVertical: 3, marginRight: 6, borderRadius: 8, backgroundColor: '#EEF2FF' }}>
            <Text style={{ fontSize: 11, color: C.brand, fontWeight: '700' }}>{l}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

/** Keeps one broken screen from crashing the whole app */
export class ErrorBoundary extends React.Component<{ children: React.ReactNode; onReset: () => void }, { err: Error | null }> {
  state = { err: null as Error | null };
  static getDerivedStateFromError(err: Error) { return { err }; }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <View style={[s.card, { borderColor: C.bad }]}>
        <Text style={s.h}>⚠️ यह screen खुल नहीं पाई</Text>
        <Text style={s.sub}>आपका data सुरक्षित है। वापस जाकर फिर कोशिश करें।{'\n'}{String(this.state.err.message).slice(0, 200)}</Text>
        <Btn label="वापस जाएँ" onPress={() => { this.setState({ err: null }); this.props.onReset(); }} />
      </View>
    );
  }
}
