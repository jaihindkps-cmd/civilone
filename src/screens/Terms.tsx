import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TERMS_EN, TERMS_HI, TERMS_VERSION, accepted, record } from '../terms';
import { Btn, Card, Check, H, Header, Sub } from '../ui';
import { useNav } from '../nav';
import { C } from '../theme';

const KEY = 'civilone.terms'; // backup और sync से अलग: हर फ़ोन पर अपनी सहमति

function TermsBody() {
  const part = (list: [string, string][]) => list.map(([t, b], i) => (
    <View key={t} style={{ marginTop: 10 }}>
      <Text style={{ fontWeight: '800', color: C.ink }}>{i + 1}. {t}</Text>
      <Sub>{b}</Sub>
    </View>
  ));
  return (
    <>
      <Card>{part(TERMS_HI)}</Card>
      <Card><H>English</H>{part(TERMS_EN)}</Card>
    </>
  );
}

/** Settings से दोबारा पढ़ने के लिए। */
export function TermsScreen() {
  const nav = useNav();
  return <View><Header title="शर्तें और निजता" sub={`Version ${TERMS_VERSION.replace('|', ' · ')}`} onBack={nav.pop} /><TermsBody /></View>;
}

/** पहली बार (या शर्तें बदलने पर) सहमति से पहले app का कोई हिस्सा शुरू नहीं होता: न reminder की अनुमति, न news, न sync। */
export function TermsGate({ children }: { children: React.ReactNode }) {
  const [ok, setOk] = useState<boolean | null>(null);
  const [tick, setTick] = useState(false);
  const [err, setErr] = useState('');
  useEffect(() => { AsyncStorage.getItem(KEY).then((v) => setOk(accepted(v))).catch(() => setOk(false)); }, []);
  if (ok === null) return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator color={C.brand} /></View>;
  if (ok) return <>{children}</>;
  const accept = () => AsyncStorage.setItem(KEY, record(new Date())).then(() => setOk(true))
    .catch(() => setErr('सहमति सहेज नहीं पाया। फ़ोन में जगह देखकर दोबारा कोशिश करें।'));
  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <Header title="CivilOne में स्वागत है" sub="शुरू करने से पहले शर्तें और निजता पढ़ें" />
      <TermsBody />
      <Card>
        <Check label="मैंने पढ़ लिया और मानता/मानती हूँ · I have read and agree" on={tick} onPress={() => setTick(!tick)} />
        <Btn label="आगे बढ़ें · Continue" onPress={accept} disabled={!tick} />
        {!!err && <Text style={{ color: C.bad, marginTop: 8 }}>{err}</Text>}
        <Sub>सहमति का version और समय सिर्फ़ इसी फ़ोन में रहता है।</Sub>
      </Card>
    </ScrollView>
  );
}
