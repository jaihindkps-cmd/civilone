import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { ActivityIndicator, BackHandler, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { StoreProvider, useStore } from './src/store';
import { NavProvider, Route, TABS } from './src/nav';
import Home from './src/screens/Home';
import { WorksList, WorkDetail, StageScreen, ToolScreen } from './src/screens/Works';
import { CalcHome, CalcCat, CalcForm, BbsList, BbsDocScreen, RateList, RateDocScreen, BeamTool, TrussTool, CpmTool } from './src/screens/Calc';
import { StudyHome, PlanScreen, QuizScreen, MockScreen, CardsScreen, SubjectsScreen, SubjectScreen, ExamsScreen, ExamScreen, AnalyticsScreen, AiGenScreen } from './src/screens/Study';
import { AiHome, DocGen, Tutor } from './src/screens/AI';
import Settings from './src/screens/Settings';
import { ErrorBoundary } from './src/ui';
import { rescheduleReminders } from './src/device';
import { C } from './src/theme';

const SCREENS: Record<string, React.ComponentType> = {
  home: Home, settings: Settings,
  works: WorksList, work: WorkDetail, stage: StageScreen, tool: ToolScreen,
  calc: CalcHome, calcCat: CalcCat, calcForm: CalcForm, bbs: BbsList, bbsDoc: BbsDocScreen, rate: RateList, rateDoc: RateDocScreen, beam: BeamTool, truss: TrussTool, cpm: CpmTool,
  study: StudyHome, plan: PlanScreen, quiz: QuizScreen, mock: MockScreen, cards: CardsScreen, subjects: SubjectsScreen, subject: SubjectScreen, exams: ExamsScreen, exam: ExamScreen, analytics: AnalyticsScreen, aigen: AiGenScreen,
  ai: AiHome, docgen: DocGen, tutor: Tutor,
};

function Shell() {
  const { ready, state } = useStore();
  const remKey = state.works.map((w) => `${w.id}${w.bidDue}${w.end}${w.stage}`).join('|') + JSON.stringify(state.reminders);
  useEffect(() => { if (ready) { const t = setTimeout(() => rescheduleReminders(state).catch(() => {}), 2000); return () => clearTimeout(t); } }, [ready, remKey]);
  const [tab, setTab] = useState('home');
  const [stacks, setStacks] = useState<Record<string, Route[]>>(() => Object.fromEntries(TABS.map((t) => [t.key, [{ name: t.root }]])));
  const scroll = useRef<ScrollViewInstance>(null);
  const stack = stacks[tab];
  const route = stack[stack.length - 1];
  const toTop = () => setTimeout(() => scroll.current?.scrollTo({ y: 0, animated: false }), 0);

  const push = useCallback((name: string, params?: Record<string, any>) => { setStacks((s) => ({ ...s, [tab]: [...s[tab], { name, params }] })); toTop(); }, [tab]);
  const pop = useCallback(() => { setStacks((s) => ({ ...s, [tab]: s[tab].length > 1 ? s[tab].slice(0, -1) : s[tab] })); toTop(); }, [tab]);
  const goTab = useCallback((t: string, r?: Route) => {
    setTab(t);
    if (r) setStacks((s) => { const root = TABS.find((x) => x.key === t)!.root; return { ...s, [t]: r.name === root ? [{ name: root }] : [{ name: root }, r] }; });
    toTop();
  }, []);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) { pop(); return true; }
      if (tab !== 'home') { setTab('home'); return true; }
      return false;
    });
    return () => sub.remove();
  }, [stack.length, tab, pop]);

  if (!ready) return <View style={[s.root, { justifyContent: 'center' }]}><ActivityIndicator color={C.brand} /></View>;
  const Screen = SCREENS[route.name] ?? Home;
  return (
    <NavProvider value={{ push, pop, tab: goTab, route }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView ref={scroll} contentContainerStyle={{ padding: 14, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
          <ErrorBoundary key={`${tab}-${stack.length}-${route.name}`} onReset={pop}><Screen /></ErrorBoundary>
        </ScrollView>
      </KeyboardAvoidingView>
      <View style={s.bar}>
        {TABS.map((t) => (
          <Pressable key={t.key} style={s.tab} onPress={() => (t.key === tab ? setStacks((x) => ({ ...x, [t.key]: [{ name: t.root }] })) : setTab(t.key))}>
            <Text style={{ fontSize: 20, opacity: tab === t.key ? 1 : 0.6 }}>{t.icon}</Text>
            <Text style={[s.tl, tab === t.key && { color: C.brand, fontWeight: '800' }]}>{t.label}</Text>
          </Pressable>
        ))}
      </View>
    </NavProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <SafeAreaView style={s.root} edges={['top', 'bottom']}>
          <StatusBar style="dark" />
          <Shell />
        </SafeAreaView>
      </StoreProvider>
    </SafeAreaProvider>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  bar: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderColor: C.line, paddingVertical: 6 },
  tab: { flex: 1, alignItems: 'center' },
  tl: { fontSize: 10, color: C.sub, marginTop: 1 },
});
