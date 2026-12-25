import { ymd, parseYmd } from './eng/core';
/* Adaptive learning engine: spaced repetition (SM-2), mastery analytics, weakness ranking, study plan, mocks. */
import { EXAM, Exam } from './data/exams';
import { QUESTIONS, Question } from './data/questions';
import { SubjectId, SUBJECT } from './data/subjects';
import { CHAPTER_TOPICS } from './data/chapter_topics';

export interface Attempt { qid: string; s: SubjectId; t: string; ok: boolean; ms: number; at: number }
export interface SrsItem { ef: number; n: number; iv: number; due: number }   // ease, reps, interval days, due ts
export interface MockResult { at: number; exam: string; score: number; max: number; correct: number; wrong: number; skipped: number; minutes: number; g?: { n: number; ok: number } }   // g = "पक्का नहीं" वाले जवाब और उनमें सही
/** चलता हुआ mock: हर जवाब पर सहेजा जाता है, ताकि फ़ोन app बंद कर दे तब भी 2 घंटे की मेहनत न जाए */
export interface RunningMock { exam: string; full: boolean; paper?: number; ids: string[]; ans: Record<string, number>; unsure: string[]; i: number; at: number; minutes: number }
export interface StudyState {
  examId: string; examDate: string; hoursPerDay: number; offDay: number;  // 0=Sun … 6=Sat, -1 none
  attempts: Attempt[]; srs: Record<string, SrsItem>; mocks: MockResult[];
  studied: Record<string, number>;   // 'YYYY-MM-DD' → minutes
  bookmarks: string[];
  custom: Question[];                // AI-generated questions
  learned: Record<string, number>;   // library chapter id → completed at (ms)
  notes: Record<string, string>;     // chapter id → AI lecture saved for offline reading
  certs: Cert[];                     // certificates earned
  run?: RunningMock;                 // अधूरा mock, अगर कोई चल रहा है
  chrev?: Record<string, SrsItem>;   // chapter id → spaced revision schedule
  mainsDone?: Record<string, number>; // mains practice question id → time written
  formDone?: boolean;                // UPSC form submitted (stops form reminders)
  caNotes?: { title: string; link: string; feed: string; at: number; area?: string; ch?: string; note?: string }[];   // saved current affairs
}
export interface Cert { id: string; kind: 'course' | 'mock'; title: string; detail: string; score: number; max: number; at: number }
export const EMPTY_STUDY: StudyState = { examId: 'gate', examDate: '', hoursPerDay: 4, offDay: -1, attempts: [], srs: {}, mocks: [], studied: {}, bookmarks: [], custom: [], learned: {}, notes: {}, certs: [] };

const DAY = 86400000;
/** Built-in bank + user's AI-generated questions */
/** UPSC CSE targets follow the Mission 2027 plan instead of the generic subject plan. */
export const isUpsc = (examId: string) => examId.startsWith('upsc');
export const UPSC_DEFAULTS = { examDate: '2027-05-23', hoursPerDay: 2 };
/** UPESSC TGT Social Science (code 09). Exam date as reported for Advt 07/2026 (verify on upessc.up.gov.in). */
export const isTgt = (examId: string) => examId === 'uptgtsst' || examId === 'uptgtmath';
export const TGT_DEFAULTS = { examDate: '2026-12-23', hoursPerDay: 2 };
/** Default exam date/hours when a target exam is first chosen. */
export const examDefaults = (examId: string) => (isUpsc(examId) ? UPSC_DEFAULTS : isTgt(examId) ? TGT_DEFAULTS : {});
/** TGT-only practice bank: the four TGT batches (ids geog-e*, history-d*, economy-c*, polity-b*). */
export const isTgtQuestion = (id: string) => /^(geog-e|history-d|economy-c|polity-b)\d+$/.test(id);
/** Exam-specific practice bank: SST = the four TGT batches, Maths = all 'math' questions. */
export const examBankFilter = (examId: string) => (examId === 'uptgtmath' ? (id: string) => id.startsWith('math-') : isTgtQuestion);

export const allQuestions = (st: StudyState): Question[] => (st.custom?.length ? [...QUESTIONS, ...st.custom] : QUESTIONS);
export const qById = (st: StudyState, id: string): Question | undefined => QUESTIONS.find((q) => q.id === id) ?? st.custom?.find((q) => q.id === id);
export const today = () => ymd();

/** SM-2 update. quality 0–5 */
export function srsUpdate(it: SrsItem | undefined, quality: number, now = Date.now()): SrsItem {
  const cur = it ?? { ef: 2.5, n: 0, iv: 0, due: now };
  let { ef, n, iv } = cur;
  if (quality < 3) { n = 0; iv = 1; }
  else { n += 1; iv = n === 1 ? 1 : n === 2 ? 6 : Math.round(iv * ef); }
  ef = Math.max(1.3, ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  return { ef, n, iv, due: now + iv * DAY };
}
export const qualityFrom = (ok: boolean, ms: number) => (!ok ? 1 : ms < 30000 ? 5 : ms < 90000 ? 4 : 3);
export const dueIds = (srs: Record<string, SrsItem>, now = Date.now()) => Object.entries(srs).filter(([, v]) => v.due <= now).map(([k]) => k);

/** Normalised exam weights over the subjects that exist in the bank */
export function examWeights(exam: Exam): [SubjectId, number][] {
  const e = Object.entries(exam.weights) as [SubjectId, number][];
  const tot = e.reduce((s, [, w]) => s + w, 0) || 1;
  return e.map(([k, w]) => [k, (w / tot) * 100]);
}

export interface SubjectStat { s: SubjectId; attempts: number; correct: number; acc: number; mastery: number; coverage: number; avgSec: number; weight: number; priority: number; weakTopics: { t: string; acc: number; n: number }[] }
export function subjectStats(st: StudyState): SubjectStat[] {
  const exam = EXAM[st.examId] ?? EXAM.gate;
  return examWeights(exam).map(([s, weight]) => {
    const recent = st.attempts.filter((a) => a.s === s).slice(-60);
    const correct = recent.filter((a) => a.ok).length, attempts = recent.length;
    const bank = allQuestions(st).filter((q) => q.s === s).length || 1;
    const distinct = new Set(st.attempts.filter((a) => a.s === s).map((a) => a.qid)).size;
    const coverage = Math.min(1, distinct / bank);
    const acc = attempts ? correct / attempts : 0;
    const bayes = (correct + 1) / (attempts + 3);              // prior ≈ 33% (guessing on 4 options is 25%)
    const mastery = bayes * (0.6 + 0.4 * coverage);
    const avgSec = attempts ? recent.reduce((x, a) => x + a.ms, 0) / attempts / 1000 : 0;
    const topics: Record<string, { n: number; ok: number }> = {};
    recent.forEach((a) => { topics[a.t] = topics[a.t] ?? { n: 0, ok: 0 }; topics[a.t].n++; if (a.ok) topics[a.t].ok++; });
    const weakTopics = Object.entries(topics).map(([t, v]) => ({ t, acc: v.ok / v.n, n: v.n })).filter((x) => x.n >= 2 && x.acc < 0.6).sort((a, b) => a.acc - b.acc);
    const priority = weight * (1 - mastery);
    return { s, attempts, correct, acc, mastery, coverage, avgSec, weight, priority, weakTopics };
  }).sort((a, b) => b.priority - a.priority);
}

/** Predicted score % for the target exam (mastery weighted) */
export function readiness(stats: SubjectStat[]) {
  const tot = stats.reduce((s, x) => s + x.weight, 0) || 1;
  return stats.reduce((s, x) => s + x.weight * x.mastery, 0) / tot * 100;
}

export interface PlanDay { date: string; off: boolean; phase: string; blocks: { s: SubjectId; min: number; what: string }[]; mock: boolean; reviews: boolean }
export function studyPlan(st: StudyState, days = 14): { phase: string; daysToExam: number; plan: PlanDay[]; advice: string[] } {
  const stats = subjectStats(st);
  const exam = EXAM[st.examId] ?? EXAM.gate;
  const dte = st.examDate ? Math.ceil((parseYmd(st.examDate) - Date.now()) / DAY) : 120;
  const phase = dte > 90 ? 'Concept building' : dte > 30 ? 'Practice + PYQ' : dte > 7 ? 'Revision + Mocks' : 'Final revision';
  const minutes = Math.max(30, st.hoursPerDay * 60);
  const recentHits: Record<string, number> = {};
  const plan: PlanDay[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(Date.now() + i * DAY);
    const date = ymd(d);
    const off = d.getDay() === st.offDay;
    if (off) { plan.push({ date, off, phase, blocks: [], mock: false, reviews: true }); continue; }
    const mock = (phase === 'Revision + Mocks' && i % 3 === 2) || (phase === 'Practice + PYQ' && i % 7 === 6) || (phase === 'Final revision' && i % 2 === 1);
    let avail = minutes - 20 - (mock ? Math.min(180, exam.mock.minutes * 2) : 0);   // 20 min SRS review
    // score each subject: priority, penalised if studied in the last 2 days, boosted on spaced revisits (+1, +3, +7)
    const scored = stats.map((x) => {
      const last = recentHits[x.s];
      let sc = x.priority;
      if (last !== undefined) { const gap = i - last; sc *= gap < 2 ? 0.25 : [3, 7].includes(gap) ? 1.4 : 1; }
      return { x, sc };
    }).sort((a, b) => b.sc - a.sc);
    const pick = scored.slice(0, minutes >= 300 ? 3 : 2);
    const blocks: PlanDay['blocks'] = [];
    const sum = pick.reduce((s, p) => s + p.sc, 0) || 1;
    pick.forEach(({ x, sc }, k) => {
      const min = Math.max(25, Math.round(((avail * sc) / sum) / 5) * 5);
      const weak = x.weakTopics[0]?.t;
      const subj = SUBJECT[x.s];
      const topic = weak ?? subj.topics[(i + k) % subj.topics.length];
      const what = phase === 'Concept building' ? `Theory: ${topic} + 15 MCQ` : phase === 'Practice + PYQ' ? `PYQ/MCQ: ${topic} (timed)` : `Revise formulas + weak: ${topic}`;
      blocks.push({ s: x.s, min, what });
      recentHits[x.s] = i;
    });
    plan.push({ date, off, phase, blocks, mock, reviews: true });
  }
  const advice: string[] = [];
  const weakest = stats.slice(0, 3).map((x) => SUBJECT[x.s].name);
  advice.push(`सबसे ज़्यादा ध्यान: ${weakest.join(', ')} (exam weight × कमज़ोरी के आधार पर)`);
  const slow = stats.filter((x) => x.avgSec > 90 && x.attempts >= 5);
  if (slow.length) advice.push(`${slow.map((x) => SUBJECT[x.s].name).join(', ')} में speed कम है: timed sets लगाएँ`);
  const untouched = stats.filter((x) => x.attempts === 0 && x.weight >= 5);
  if (untouched.length) advice.push(`अभी शुरू नहीं किया: ${untouched.slice(0, 4).map((x) => SUBJECT[x.s].name).join(', ')}`);
  if (st.mocks.length >= 2) {
    const [a, b] = st.mocks.slice(-2);
    const d = (b.score / b.max - a.score / a.max) * 100;
    advice.push(`पिछले mock से ${d >= 0 ? '+' : ''}${d.toFixed(1)}% बदलाव`);
  }
  if (dte <= 30 && dte > 0) advice.push('नया topic शुरू न करें, revision और mocks पर टिकें');
  return { phase, daysToExam: dte, plan, advice };
}

/** Build a mock: questions sampled by exam weight, harder first for strong subjects, weak subjects slightly over-sampled */
export function buildMock(st: StudyState, count?: number): Question[] {
  const exam = EXAM[st.examId] ?? EXAM.gate;
  const n = count ?? exam.mock.questions;
  const stats = subjectStats(st);
  const pool: Question[] = [];
  const used = new Set<string>();
  const weights = stats.map((x) => ({ s: x.s, w: x.weight * (1 + (1 - x.mastery) * 0.5) }));
  const tot = weights.reduce((s, x) => s + x.w, 0) || 1;
  weights.forEach(({ s, w }) => {
    const k = Math.round((n * w) / tot);
    const qs = shuffle(allQuestions(st).filter((q) => q.s === s)).slice(0, k);
    qs.forEach((q) => { pool.push(q); used.add(q.id); });
  });
  const extra = shuffle(allQuestions(st).filter((q) => !used.has(q.id) && exam.weights[q.s] !== undefined));
  while (pool.length < n && extra.length) pool.push(extra.pop()!);
  return shuffle(pool).slice(0, n);
}
/**
 * Fixed full-length paper N (1-based) for an exam: deterministic, same for every attempt, follows exam weights,
 * and different papers use different questions per subject while the bank allows (slices of a stable hash order).
 */
export function paperSet(examId: string, paperNo: number, n?: number): Question[] {
  const exam = EXAM[examId] ?? EXAM.gate;
  const total = n ?? exam.full?.questions ?? exam.mock.questions;
  const h = (id: string) => { let x = 2166136261; for (let i = 0; i < id.length; i++) x = Math.imul(x ^ id.charCodeAt(i), 16777619) >>> 0; return x; };
  const subs = Object.entries(exam.weights);
  const wsum = subs.reduce((a, [, w]) => a + (w as number), 0) || 1;
  const out: Question[] = [];
  const used = new Set<string>();
  subs.forEach(([s, w]) => {
    const k = Math.round((total * (w as number)) / wsum);
    const list = QUESTIONS.filter((q) => q.s === s).sort((a, b) => h(a.id) - h(b.id));
    if (!list.length) return;
    const start = ((paperNo - 1) * k) % list.length;
    for (let j = 0; j < k && j < list.length; j++) { const q = list[(start + j) % list.length]; if (!used.has(q.id)) { used.add(q.id); out.push(q); } }
  });
  const extra = QUESTIONS.filter((q) => exam.weights[q.s] !== undefined && !used.has(q.id)).sort((a, b) => h(a.id + paperNo) - h(b.id + paperNo));
  while (out.length < total && extra.length) out.push(extra.shift()!);
  return out.slice(0, total).sort((a, b) => h(a.id + 'o' + paperNo) - h(b.id + 'o' + paperNo));
}

/** Mission progress per week: chapters done vs planned, and best UPSC mock % in that week. */
export function weeklyProgress(st: StudyState, weeks: { n: number; start: string; ch: string[] }[], now = Date.now()) {
  return weeks.filter((w) => new Date(`${w.start}T00:00:00`).getTime() <= now).map((w) => {
    const s = new Date(`${w.start}T00:00:00`).getTime(), e = s + 7 * DAY;
    const ms = (st.mocks ?? []).filter((m) => m.exam.startsWith('upsc') && m.at >= s && m.at < e && m.max > 0);
    return { n: w.n, planned: w.ch.length, done: w.ch.filter((id) => st.learned?.[id]).length, mock: ms.length ? Math.max(...ms.map((m) => Math.round((m.score / m.max) * 100))) : null };
  });
}

export function scoreMock(exam: Exam, qs: Question[], answers: Record<string, number>) {
  let correct = 0, wrong = 0;
  qs.forEach((q) => { const a = answers[q.id]; if (a === undefined) return; if (a === q.a) correct++; else wrong++; });
  const score = correct * exam.mock.marks - wrong * exam.mock.negative;
  return { correct, wrong, skipped: qs.length - correct - wrong, score, max: qs.length * exam.mock.marks };
}
/** सहेजा हुआ mock वापस लाना। सवाल अब bank में न हों, या 24 घंटे बीत गए हों तो null। over = समय पूरा हो चुका (घड़ी रुकती नहीं)। */
export function resumeMock(st: StudyState, now = Date.now()): { run: RunningMock; qs: Question[]; over: boolean } | null {
  const run = st.run;
  if (!run || !Array.isArray(run.ids) || !run.ids.length || !EXAM[run.exam] || now - run.at > DAY || now < run.at) return null;
  const by = new Map(allQuestions(st).map((q) => [q.id, q]));
  const qs = run.ids.map((id) => by.get(id)).filter((q): q is Question => !!q);
  return qs.length === run.ids.length ? { run, qs, over: now >= run.at + run.minutes * 60000 } : null;
}

/** "पक्का नहीं" लगाए जवाबों का हिसाब */
export function guessStats(qs: Question[], ans: Record<string, number>, unsure: string[]): { n: number; ok: number } {
  const u = new Set(unsure), a = qs.filter((q) => u.has(q.id) && ans[q.id] !== undefined);
  return { n: a.length, ok: a.filter((q) => ans[q.id] === q.a).length };
}
/** इतने प्रतिशत से ऊपर सही हों तभी अंदाज़ा फ़ायदे का है: −⅓ पर 25% */
export const breakEven = (exam: Exam) => exam.mock.negative / (exam.mock.marks + exam.mock.negative);

/**
 * पिछले 10 mocks से सलाह: अंदाज़ा लगाएँ या छोड़ें। कम जवाब या फ़र्क़ इत्तफ़ाक़ जितना हो तो साफ़ कहता है कि अभी पता नहीं।
 */
export function guessAdvice(mocks: MockResult[], exam: Exam): { n: number; ok: number; net: number; verdict: 'few' | 'unclear' | 'attempt' | 'skip'; text: string } {
  const g = mocks.filter((m) => m.exam === exam.id && m.g).slice(-10).reduce((a, m) => ({ n: a.n + m.g!.n, ok: a.ok + m.g!.ok }), { n: 0, ok: 0 });
  const be = breakEven(exam), net = g.ok * exam.mock.marks - (g.n - g.ok) * exam.mock.negative, pc = Math.round((g.ok / Math.max(1, g.n)) * 100), at = Math.round(be * 100);
  const out = (verdict: 'few' | 'unclear' | 'attempt' | 'skip', text: string) => ({ ...g, net, verdict, text });
  if (!exam.mock.negative) return out('attempt', 'इस exam में negative marking नहीं है: कोई सवाल खाली न छोड़ें।');
  if (g.n < 20) return out('few', `अब तक ऐसे ${g.n} जवाब। 20 होने पर सलाह मिलेगी कि आपको अंदाज़ा लगाना चाहिए या छोड़ना।`);
  const se = Math.sqrt((be * (1 - be)) / g.n), z = (g.ok / g.n - be) / se;
  if (z >= 1) return out('attempt', `आपके अंदाज़े ${pc}% सही हैं, ज़रूरत ${at}% की है। दो विकल्प कट जाएँ तो जवाब दें।`);
  if (z <= -1) return out('skip', `आपके अंदाज़े सिर्फ़ ${pc}% सही हैं, ज़रूरत ${at}% की है। ऐसे सवाल अभी छोड़ें।`);
  return out('unclear', `आपके अंदाज़े ${pc}% सही हैं और बराबरी ${at}% पर है। फ़र्क़ अभी इत्तफ़ाक़ हो सकता है; कुछ और mocks दें।`);
}
export function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
/** Practice set: due SRS first, then weak topics, then unseen */
export function practiceSet(st: StudyState, s: SubjectId | 'smart', n = 10): Question[] {
  const due = new Set(dueIds(st.srs));
  const seen = new Set(st.attempts.map((a) => a.qid));
  const all = allQuestions(st);
  const pool = s === 'smart' ? all.filter((q) => (EXAM[st.examId]?.weights ?? {})[q.s] !== undefined) : all.filter((q) => q.s === s);
  const stats = subjectStats(st);
  const weakT = new Set(stats.flatMap((x) => x.weakTopics.map((w) => `${x.s}|${w.t}`)));
  // tier first (due → weak → unseen → seen), then weighted random by exam weight (Efraimidis–Spirakis)
  const wmap = Object.fromEntries(stats.map((x) => [x.s, Math.max(0.5, x.weight)]));
  const key = new Map(pool.map((q) => [q.id, (due.has(q.id) ? 0 : weakT.has(`${q.s}|${q.t}`) ? 1 : !seen.has(q.id) ? 2 : 3) * 10 - Math.pow(Math.random(), 1 / (wmap[q.s] ?? 1))]));
  const picked = [...pool].sort((a, b) => key.get(a.id)! - key.get(b.id)!).slice(0, n);
  return s === 'smart' ? shuffle(picked) : picked;
}
export function streak(studied: Record<string, number>): number {
  let k = 0;
  for (let i = 0; i < 400; i++) {
    const d = ymd(new Date(Date.now() - i * DAY));
    if ((studied[d] ?? 0) > 0) k++; else if (i > 0) break;
  }
  return k;
}

/** Stable 32-bit string hash (FNV-1a): the seed for deterministic, week/chapter-specific ordering. */
export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

/** Questions whose subject+topic belong to the given chapters (empty if none of them is mapped in CHAPTER_TOPICS). */
export function topicQuestions(st: StudyState, chapterIds: string[]): Question[] {
  const keys = new Set<string>();
  chapterIds.forEach((id) => { const m = CHAPTER_TOPICS[id]; if (m) m.t.forEach((t) => keys.add(`${m.s}|${t}`)); });
  return keys.size ? allQuestions(st).filter((q) => keys.has(`${q.s}|${q.t}`)) : [];
}

/** Unattempted or last-answered-wrong first, then by a seeded hash: same seed + same history = same set. */
function seededPick(st: StudyState, pool: Question[], seed: string, n: number): Question[] {
  const last = new Map<string, boolean>();
  (st.attempts ?? []).forEach((a) => last.set(a.qid, a.ok));
  const rank = (q: Question) => (last.get(q.id) === true ? 1 : 0);
  return [...pool].sort((a, b) => rank(a) - rank(b) || hashStr(`${seed}|${a.id}`) - hashStr(`${seed}|${b.id}`)).slice(0, n);
}

/**
 * Mission 2027 weekly test: only questions whose topics map to that week's chapters, a different set each week
 * (week number is the seed). Falls back to the whole subject(s) of the week's chapters when fewer than `min` match.
 */
export function weeklyTest(st: StudyState, week: { n: number; ch: string[] }, subjectOf: (chId: string) => SubjectId | undefined, n = 20, min = 20): Question[] {
  let pool = topicQuestions(st, week.ch);
  if (pool.length < min) {
    const subj = new Set(week.ch.map(subjectOf).filter(Boolean));
    pool = allQuestions(st).filter((q) => subj.has(q.s));
  }
  return seededPick(st, pool, `week${week.n}`, n);
}

/** Chapter "Practice": the chapter's own topics (seeded by chapter id); null when the chapter has no mapping or < min questions. */
export function chapterPractice(st: StudyState, chId: string, n = 10, min = 3): Question[] | null {
  const pool = topicQuestions(st, [chId]);
  return pool.length >= min ? seededPick(st, pool, chId, n) : null;
}
