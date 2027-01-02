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
import { StudyHome, PlanScreen, QuizScreen, MockScreen, CardsScreen, SubjectsScreen, SubjectScreen, ExamsScreen, ExamScreen, AnalyticsScreen, AiGenScreen, CertsScreen } from './src/screens/Study';
import { AiHome, DocGen, Tutor } from './src/screens/AI';
import Settings from './src/screens/Settings';
import { TermsGate, TermsScreen } from './src/screens/Terms';
import { Onboarding, GlossaryScreen } from './src/screens/Onboard';
import { LibraryHome, LevelScreen, CourseScreen, ChapterScreen } from './src/screens/Library';
import { UpscHub, UpscPaper, InterviewScreen } from './src/screens/Upsc';
import { HELP } from './src/help';
import { ExamAnalysisScreen } from './src/screens/Analysis';
import { loadKey } from './src/keystore';
import { NewsScreen } from './src/screens/News';
import { MissionScreen, MainsPracticeScreen } from './src/screens/Mission';
import { ReviseScreen, SheetScreen, MistakesScreen, MethodScreen } from './src/screens/Memory';
import { HelpSheet, RadhaLine } from './src/ui';
import { ErrorBoundary } from './src/ui';
import { rescheduleReminders } from './src/device';
import { AREA, C } from './src/theme';

const SCREENS: Record<string, React.ComponentType> = {
  home: Home, settings: Settings, terms: TermsScreen, glossary: GlossaryScreen,
  works: WorksList, work: WorkDetail, stage: StageScreen, tool: ToolScreen,
  calc: CalcHome, calcCat: CalcCat, calcForm: CalcForm, bbs: BbsList, bbsDoc: BbsDocScreen, rate: RateList, rateDoc: RateDocScreen, beam: BeamTool, truss: TrussTool, cpm: CpmTool,
  study: StudyHome, plan: PlanScreen, quiz: QuizScreen, mock: MockScreen, cards: CardsScreen, subjects: SubjectsScreen, subject: SubjectScreen, exams: ExamsScreen, exam: ExamScreen, analytics: AnalyticsScreen, examAnalysis: ExamAnalysisScreen, revise: ReviseScreen, mission: MissionScreen, news: NewsScreen, mainsPractice: MainsPracticeScreen, sheet: SheetScreen, mistakes: MistakesScreen, method: MethodScreen, aigen: AiGenScreen,
  library: LibraryHome, level: LevelScreen, course: CourseScreen, chapter: ChapterScreen,
  upsc: UpscHub, upscPaper: UpscPaper, interview: InterviewScreen, certs: CertsScreen,
  ai: AiHome, docgen: DocGen, tutor: Tutor,
};

function Shell() {
  const { ready, state, saveError } = useStore();
  const remKey = state.works.map((w) => `${w.id}${w.bidDue}${w.end}${w.stage}`).join('|') + JSON.stringify(state.reminders) + `|${Object.keys(state.study.learned ?? {}).length}|${Object.keys(state.study.chrev ?? {}).length}|${new Date().toDateString()}|${state.study.examId}|${state.study.formDone ? 1 : 0}`;
  useEffect(() => { loadKey().catch(() => {}); }, []);
  useEffect(() => { if (ready) { const t = setTimeout(() => rescheduleReminders(state).catch(() => {}), 2000); return () => clearTimeout(t); } }, [ready, remKey]);
  const [tab, setTab] = useState('home');
  const [stacks, setStacks] = useState<Record<string, Route[]>>(() => Object.fromEntries(TABS.map((t) => [t.key, [{ name: t.root }]])));
  const scroll = useRef<ScrollViewInstance>(null);
  const [help, setHelp] = useState(false);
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
  if (!state.profile.onboarded) return <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}><Onboarding /></ScrollView>;
  const area = AREA[tab] ?? AREA.home;
  const h = HELP[route.name] ?? HELP[tab];
  const Screen = SCREENS[route.name] ?? Home;
  return (
    <NavProvider value={{ push, pop, tab: goTab, route }}>
      <View style={s.top}>
        <View style={[s.dot, { backgroundColor: area.color }]} />
        <Text style={s.topT}>CivilOne <Text style={{ color: area.color }}>· {TABS.find((t) => t.key === tab)?.label}</Text></Text>
        <Pressable hitSlop={10} onPress={() => setHelp(true)} accessibilityRole="button" accessibilityLabel="मदद" style={[s.topBtn, { backgroundColor: area.soft }]}><Text style={{ fontWeight: '900', color: area.color }}>?</Text></Pressable>
        <Pressable hitSlop={10} onPress={() => goTab('home', { name: 'settings' })} accessibilityRole="button" accessibilityLabel="Settings" style={s.topBtn}><Text>⚙️</Text></Pressable>
      </View>
      {!!saveError && <View style={{ backgroundColor: C.badSoft, paddingHorizontal: 16, paddingVertical: 8 }}><Text style={{ color: C.bad, fontWeight: '700', fontSize: 12.5 }}>⚠️ {saveError}</Text></View>}
      {h && <HelpSheet visible={help} onClose={() => setHelp(false)} title={h.title} lines={h.lines} onGlossary={() => goTab('home', { name: 'glossary' })} />}
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView ref={scroll} contentContainerStyle={{ padding: 16, paddingTop: 4, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
          <ErrorBoundary key={`${tab}-${stack.length}-${route.name}`} onReset={pop}><Screen /></ErrorBoundary>
        </ScrollView>
      </KeyboardAvoidingView>
      <View style={s.bar}>
        {TABS.map((t) => {
          const on = t.key === tab, a = AREA[t.key];
          return (
            <Pressable key={t.key} style={s.tab} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={t.label} onPress={() => { if (on) setStacks((x) => ({ ...x, [t.key]: [{ name: t.root }] })); else setTab(t.key); toTop(); }}>
              <View style={[s.tabPill, on && { backgroundColor: a.soft }]}><Text style={{ fontSize: 20, opacity: on ? 1 : 0.55 }}>{t.icon}</Text></View>
              <Text style={[s.tl, on && { color: a.color, fontWeight: '900' }]} numberOfLines={1}>{t.label}</Text>
            </Pressable>
          );
        })}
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
          <RadhaLine />
          <TermsGate><Shell /></TermsGate>
        </SafeAreaView>
      </StoreProvider>
    </SafeAreaProvider>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  bar: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderColor: C.line, paddingTop: 6, paddingBottom: 4 },
  tab: { flex: 1, alignItems: 'center' },
  tabPill: { width: 52, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  tl: { fontSize: 10.5, color: C.sub, marginTop: 2, fontWeight: '600' },
  top: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 4, backgroundColor: C.bg },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  topT: { flex: 1, fontSize: 16, fontWeight: '900', color: C.ink },
  topBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginLeft: 8, backgroundColor: '#fff' },
});
