import { TERMS_HI, accepted, record } from '../src/terms';
import { analyzeBeam, analyzeTruss, prattPreset, iSec, rectSec } from '../src/eng/structural';
import { designBeam, designShear, tauC, designSlab, designColumn, designFooting, devLength } from '../src/eng/rcc';
import { compression, boltValue, filletWeld, tension } from '../src/eng/steel';
import { concreteMaterials, NOMINAL_MIX, brickwork, mixDesign, cuttingLength, bbsCompute } from '../src/eng/quantity';
import { pipeFlow, normalDepth, channel, hydraulicJump, criticalDepth } from '../src/eng/fluids';
import { bcFactors, bearing, rankine, consolidation, phase } from '../src/eng/geotech';
import { simpleCurve, riseFall, traverse, areaOffsets } from '../src/eng/survey';
import { ssd, osd, minRadius, msa, webster } from '../src/eng/transport';
import { populationForecast, bodT, waterDemand } from '../src/eng/env';
import { bidCapacity, raBill, DEFAULT_DED, escalation, ld, cpm, evm, similarWorkCheck } from '../src/eng/works';

let pass = 0, fail = 0;
const near = (name: string, got: number, exp: number, tol = 0.02) => {
  const ok = Math.abs(got - exp) <= Math.abs(exp) * tol + 1e-6;
  ok ? pass++ : fail++;
  console.log(`${ok ? '✓' : '✗'} ${name}: ${got.toFixed(4)} (exp ${exp})`);
};
const yes = (name: string, c: boolean) => { c ? pass++ : fail++; console.log(`${c ? '✓' : '✗'} ${name}`); };

// ---- Beams
let b = analyzeBeam({ supports: ['pin', 'pin'], spans: [{ L: 6, EI: 1e4, w: 10, points: [] }] });
near('SS UDL Mmax', b.maxM.M, 45); near('SS UDL R', b.reactions[0].R, 30); near('SS UDL defl mm', -b.maxDefl.y, 16.875);
b = analyzeBeam({ supports: ['fixed', 'free'], spans: [{ L: 3, EI: 1e4, w: 0, points: [{ P: 10, a: 3 }] }] });
near('Cantilever M', b.minM.M, -30); near('Cantilever R', b.reactions[0].R, 10); near('Cantilever defl', -b.maxDefl.y, 9);
b = analyzeBeam({ supports: ['pin', 'pin', 'pin'], spans: [{ L: 5, EI: 1e4, w: 12, points: [] }, { L: 5, EI: 1e4, w: 12, points: [] }] });
near('2-span middle M = -wL²/8', b.minM.M, -37.5); near('2-span end R = 3wL/8', b.reactions[0].R, 22.5); near('2-span mid R = 10wL/8', b.reactions[1].R, 75);
b = analyzeBeam({ supports: ['fixed', 'fixed'], spans: [{ L: 8, EI: 1e4, w: 0, points: [{ P: 40, a: 4 }] }] });
near('FF centre P end M', b.minM.M, -40); near('FF centre P mid M', b.maxM.M, 40); near('FF defl PL³/192EI', -b.maxDefl.y, 40 * 512 / 192 / 1e4 * 1000);
b = analyzeBeam({ supports: ['pin', 'free'], spans: [{ L: 4, EI: 1e4, w: 5, points: [] }] });
yes('Mechanism detected', !b.ok);

// ---- Truss
const pr = prattPreset(4, 3, 3, 10);
const t = analyzeTruss(pr.nodes, pr.members);
yes('Truss solved', t.ok);
near('Truss reaction', t.reactions[0].Ry, 15);
const mid = pr.members.findIndex((m) => m.i === 1 && m.j === 2);
near('Bottom chord panel-2 force (M/h)', t.forces[mid], 15);
const topIdx = pr.members.findIndex((m) => m.i === 5 && m.j === 6);
near('Top chord compression', t.forces[topIdx], -20);

// ---- Sections
near('Rect I', rectSec(200, 400).I, 200 * 400 ** 3 / 12);
const I = iSec(140, 12.4, 275.2, 7.5); near('I-sec ~ISMB300 Ix', I.I, 86.04e6, 0.08);

// ---- RCC
const bd = designBeam(140.6, 230, 500, 50, 25, 500);
near('Beam Ast', bd.Ast, 862, 0.02); yes('Singly', bd.type === 'Singly');
const bd2 = designBeam(250, 230, 500, 50, 20, 415); yes('Doubly when Mu>Mulim', bd2.type === 'Doubly' && bd2.Asc > 0);
near('τc M20 pt0.5', tauC(20, 0.5), 0.48, 0.03); near('τc M25 pt1.0', tauC(25, 1.0), 0.64, 0.03); near('τc M30 pt2', tauC(30, 2), 0.84, 0.03);
const sh = designShear(150, 230, 450, 942, 20, 415); yes('Shear spacing sensible', sh.sv > 50 && sh.sv <= 300);
near('Ld 16mm Fe500 M25', devLength(16, 500, 25), 777, 0.01);
const sl = designSlab(4, 5, 150, 3, 1, 20, 415); yes('Two-way slab', sl.type.startsWith('Two') && sl.spacingX > 80);
const col = designColumn(1500, 300, 450, 3, 25, 500); yes('Column steel ≥0.8%', col.pt >= 0.8 && col.ok);
const ft = designFooting(800, 200, 400, 25, 500); yes(`Footing B=${ft.B} D=${ft.D}`, ft.B >= 2 && ft.oneWay[0] <= ft.oneWay[1] && ft.punching[0] <= ft.punching[1]);

// ---- Steel
near('fcd λ100 fy250 curve c', compression(1000, 100, 1, 250, 'c').fcd, 107, 0.03);
near('fcd λ50 fy250 curve b', compression(1000, 50, 1, 250, 'b').fcd, 200, 0.03);
yes('Bolt value', boltValue(20, 400, 410, 10, 40, 60).value > 40);
near('Weld 6mm 100mm shop', filletWeld(6, 100, 410).capacity, 0.7 * 6 * 100 * 410 / (Math.sqrt(3) * 1.25) / 1000);
near('Tension Tdg', tension(1000, 850, 250, 410).Tdg, 227.27);

// ---- Quantities
near('M20 cement bags/m³', concreteMaterials(1, NOMINAL_MIX.M20, 1.54, 0.5, 0).bags, 8.064);
near('Bricks/m³', brickwork(1).perM3, 500);
const md = mixDesign({ fck: 25, exposure: 'Moderate', wc: 0.45, maxAgg: 20, slump: 75, zone: 2 });
near('Mix target', md.target, 31.6); near('Mix water', md.water, 191.58); yes('Mix FA/CA realistic', md.FA > 550 && md.FA < 800 && md.CA > 1000 && md.CA < 1300);
near('Stirrup cut length 230x450 c25 8mm', cuttingLength('stirrup', 8, [230, 450, 25]), 2 * (172 + 392) + 160 - 48 - 48);
const bb = bbsCompute([{ id: '1', member: 'B1', mark: 'a', shape: 'straight', dia: 16, dims: [4000, 0], nMembers: 2, nBars: 3 }]);
near('BBS kg', bb.totalKg, 24 * 256 / 162);

// ---- Fluids
const pf = pipeFlow(0.05, 0.2, 500, 0.15); yes(`Pipe turbulent hf=${pf.hf.toFixed(2)}`, pf.regime === 'Turbulent' && pf.hf > 5.8 && pf.hf < 6.8);
const yn = normalDepth(10, 4, 0, 0.015, 0.001); near('Normal depth back-check Q', channel(4, 0, yn, 0.015, 0.001).Q, 10);
near('Critical depth rect', criticalDepth(10, 4, 0), Math.cbrt(2.5 ** 2 / 9.81));
near('Jump y2', hydraulicJump(0.5, 6).y2, 1.682, 0.01);

// ---- Geotech
const bf = bcFactors(30); near('Nq30', bf.Nq, 18.4, 0.01); near('Nc30', bf.Nc, 30.14, 0.01); near('Ng30', bf.Ng, 22.4, 0.01);
near('Nc φ=0', bcFactors(0).Nc, 5.14);
yes('Bearing positive', bearing({ shape: 'square', B: 2, Df: 1.5, c: 0, phi: 30, gamma: 18 }).qsafe > 300);
near('Ka30', rankine(30, 0, 18, 5).Ka, 1 / 3); near('Pa', rankine(30, 0, 18, 5).Pa, 75);
near('Settlement', consolidation(0.3, 4, 0.9, 100, 50), 0.3 * 4 / 1.9 * Math.log10(1.5));
near('γd', phase(2.7, 0.6, 0.15).gd, 2.7 * 9.81 / 1.6);

// ---- Survey
const sc = simpleCurve(300, 40, 1000, 20); near('Curve T', sc.T, 109.19, 0.005); near('Curve L', sc.L, 209.44, 0.005);
near('Pegs total deflection = Δ/2', sc.pegs[sc.pegs.length - 1].totalDeg, 20, 0.003);
const rf = riseFall([{ kind: 'BS', v: 1.5 }, { kind: 'IS', v: 1.2 }, { kind: 'FS', v: 0.9 }, { kind: 'BS', v: 1.8 }, { kind: 'FS', v: 2.1 }], 100);
near('RF arithmetic check', rf.check[0], rf.check[1]); near('RF final RL', rf.rows[rf.rows.length - 1].rl, 100.3);
const tr = traverse([[100, 0], [100, 90], [100, 180], [100.5, 270]]); yes(`Traverse error ${tr.err.toFixed(2)}`, Math.abs(tr.err - 0.5) < 0.01);
near('Simpson area', areaOffsets([0, 2, 4, 2, 0], 10).simp, 10 / 3 * (0 + 8 + 8 + 8 + 0));

// ---- Transport
near('SSD 60', ssd(60), 82.2, 0.01); yes('OSD 80 ~ 470+', osd(80).osd > 400 && osd(80).osd < 600);
near('Rmin 60', minRadius(60), 128.85, 0.01); yes('msa positive', msa(2000, 0.05, 2, 15) > 10);
near('Webster C0', webster(10, [0.3, 0.25]).C0, (15 + 5) / 0.45);

// ---- Env
near('Arithmetic pop', populationForecast([100000, 120000, 145000], 1).arithmetic, 167500);
near('BOD5', bodT(200, 0.1, 5), 200 * (1 - 10 ** -0.5));
near('Water demand MLD', waterDemand(100000).avg, 13.5);

// ---- Works
near('Bid capacity', bidCapacity([10, 12, 15, 11, 9], 2, 5, 2, 0).capacity, 55);
const ra = raBill(5e6, 3e6, DEFAULT_DED, 18); near('RA net', ra.net, 2e6 * 1.18 - 2e6 * 0.075);
near('Escalation', escalation(1e6, [{ name: 'Labour', pct: 25, Po: 100, Pi: 110 }]).total, 25000);
near('LD capped', ld(1e7, 700, 0.5, 'week').ld, 1e6);
const c = cpm([{ id: 'A', name: '', dur: 3, preds: [] }, { id: 'B', name: '', dur: 2, preds: ['A'] }, { id: 'C', name: '', dur: 4, preds: ['A'] }, { id: 'D', name: '', dur: 1, preds: ['B', 'C'] }]);
yes('CPM T=8 path A-C-D', c.ok && c.T === 8 && c.path.join('') === 'ACD');
near('EVM CPI', evm(1e7, 50, 40, 5e6).cpi, 0.8);
yes('Similar work', similarWorkCheck(1e7, [9e6]).ok);

// ---- Question bank integrity
{
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { QUESTIONS } = require('../src/data/questions');
  const ids = new Set<string>();
  const okBank = QUESTIONS.every((q: any) => { const u = !ids.has(q.id); ids.add(q.id); return u && q.o.length === 4 && q.a >= 0 && q.a <= 3 && new Set(q.o).size === 4 && q.e; });
  const { SUBJECT } = require('../src/data/subjects');
  const offTopic = QUESTIONS.filter((q: any) => !SUBJECT[q.s]?.topics.includes(q.t)).map((q: any) => q.id);
  yes(`Every question topic is a syllabus topic (off: ${offTopic.length})`, offTopic.length === 0);
  yes(`Question bank valid (${QUESTIONS.length})`, okBank && QUESTIONS.length >= 250);
}
// ---- Library & lessons integrity
{
  const { COURSES, findChapter } = require('../src/data/library');
  const { LESSONS } = require('../src/data/lessons');
  const orphan = Object.keys(LESSONS).filter((k: string) => !findChapter(k));
  yes(`Lessons map to chapters (${Object.keys(LESSONS).length}), orphans: ${orphan.join(',') || 'none'}`, orphan.length === 0);
  const noLesson = COURSES.flatMap((c: any) => c.chapters).filter((ch: any) => !LESSONS[ch.id]).length;
  yes(`Every chapter has an offline lesson (missing ${noLesson})`, noLesson === 0);
  const { HIGH_YIELD } = require('../src/data/analysis');
  const bad = Object.values(HIGH_YIELD).flat().filter((h: any) => !findChapter(h.ch)).map((h: any) => h.ch);
  yes(`High-yield map → real chapters, bad: ${bad.join(',') || 'none'}`, bad.length === 0);
  yes('Every chapter has note & tip', COURSES.every((c: any) => c.chapters.every((ch: any) => ch.note && ch.tip)));
}
// ---- Memory engine (active recall + chapter spaced revision)
{
  const M = require('../src/memory');
  const parts = M.lessonParts('## समझें\nA\nB\n## मुख्य बातें\n- p1\n- p2\n## उदाहरण\nex\n## Exam में\ntip');
  yes('lessonParts splits sections', parts.concept === 'A\nB' && parts.points.join('|') === 'p1|p2' && parts.example === 'ex' && parts.exam === 'tip');
  const { COURSES } = require('../src/data/library');
  const empty = COURSES.flatMap((c: any) => c.chapters).filter((ch: any) => M.recallPoints(ch.id).length === 0).length;
  yes(`Every chapter has recall points (empty ${empty})`, empty === 0);
  const t0 = Date.UTC(2026, 0, 1);
  const st: any = { learned: { 'em-1': t0, 'som-1': t0 }, chrev: { 'em-1': M.firstRevision(t0) } };
  yes('Chapter not due on day 0', M.dueChapters(st, t0 + 3600e3).length === 0);
  yes('Both chapters due after 1 day', M.dueChapters(st, t0 + 86400e3).length === 2);
  const r1 = M.reviseChapter(st.chrev, 'em-1', 4, 4, t0 + 86400e3);
  const r2 = M.reviseChapter(r1.chrev, 'em-1', 4, 4, t0 + 2 * 86400e3);
  yes(`Intervals grow when remembered (${r1.days} → ${r2.days})`, r1.days === 1 && r2.days === 6);
  const bad = M.reviseChapter(r2.chrev, 'em-1', 0, 4, t0 + 9 * 86400e3);
  yes('Forgotten chapter comes back next day', bad.days === 1 && bad.quality === 1);
  const cards = M.formulaCards();
  const { SUBJECT } = require('../src/data/subjects');
  const ids = new Set(cards.map((c: any) => c.id));
  yes(`Auto flashcards (${cards.length}) valid, unique, real subjects`, cards.length > 500 && ids.size === cards.length && cards.every((c: any) => SUBJECT[c.s] && c.f && c.b));
  const html = M.revisionSheetHtml(COURSES[0]);
  yes('Revision sheet HTML has every chapter', COURSES[0].chapters.every((ch: any) => html.includes(ch.title.replace(/&/g, '&amp;'))));
  const { QUESTIONS } = require('../src/data/questions');
  yes('Related questions for a chapter', M.relatedQuestions(QUESTIONS, 'som-1', 5).length === 5);
}
// ---- Mission 2027 plan
{
  const MP = require('../src/data/mission2027');
  const { findChapter, COURSES } = require('../src/data/library');
  const bad = MP.PLAN_CHAPTERS.filter((id: string) => !findChapter(id));
  yes(`Mission weeks → real chapters (bad: ${bad.join(',') || 'none'})`, bad.length === 0);
  const starts = MP.WEEKS.map((w: any) => new Date(w.start + 'T00:00:00').getTime());
  yes('Mission weeks are consecutive Mondays', starts.every((t: number, i: number) => i === 0 || t - starts[i - 1] === 7 * 86400000) && new Date(MP.WEEKS[0].start + 'T00:00:00').getDay() === 1);
  const last = new Date(MP.WEEKS[MP.WEEKS.length - 1].start + 'T00:00:00').getTime();
  const pre = new Date(MP.DATES.prelims + 'T00:00:00').getTime();
  yes('Last week contains Prelims day', pre >= last && pre < last + 7 * 86400000);
  const gs = COURSES.filter((c: any) => c.level === 'upsc').flatMap((c: any) => c.chapters.map((ch: any) => ch.id));
  const missing = gs.filter((id: string) => !MP.PLAN_CHAPTERS.includes(id));
  yes(`Every Prelims GS chapter is scheduled (missing: ${missing.join(',') || 'none'})`, missing.length === 0);
  yes('No chapter scheduled twice', new Set(MP.PLAN_CHAPTERS).size === MP.PLAN_CHAPTERS.length);
}
// ---- Mains practice data
{
  const MN = require('../src/data/mains');
  const ALL = require('../src/data/mains_all').ALL_MAINS;
  yes(`All mains prompts (${ALL.length}) have unique ids`, new Set(ALL.map((q: any) => q.id)).size === ALL.length && ALL.every((q: any) => q.points.length >= 4 && q.keys));
  const ids = MN.MAINS_QS.map((q: any) => q.id);
  yes(`Mains prompts (${ids.length}) unique, every paper covered, each with ≥4 points`, new Set(ids).size === ids.length && ['GS1', 'GS2', 'GS3', 'GS4', 'Essay', 'Optional'].every((p) => MN.MAINS_QS.some((q: any) => q.paper === p)) && MN.MAINS_QS.every((q: any) => q.points.length >= 4 && q.keys));
  const st = MN.MAINS_WEEKS.map((w: any) => new Date(w.start + 'T00:00:00').getTime());
  yes('Mains weeks consecutive, start after Prelims, last week contains 20 Aug', st.every((t: number, i: number) => i === 0 || t - st[i - 1] === 7 * 86400000) && st[0] > new Date('2027-05-23T00:00:00').getTime() && new Date('2027-08-20T00:00:00').getTime() - st[st.length - 1] < 7 * 86400000);
}
// ---- Current affairs parser + chapter linking
{
  const N = require('../src/news');
  const xml = `<?xml version="1.0"?><rss><channel><title>PIB</title>
<item><title><![CDATA[Cabinet approves new Ramsar site &amp; wetland plan]]></title><link>https://pib.gov.in/x?PRID=1</link><pubDate>Tue, 08 Dec 2026 10:00:00 GMT</pubDate></item>
<item><title>RBI keeps repo rate unchanged</title><link> https://example.org/2 </link></item>
<item><title>No link item</title></item>
<item><title>इसरो ने उपग्रह लॉन्च किया</title><link>https://pib.gov.in/x?PRID=3</link></item></channel></rss>`;
  const it = N.parseRss(xml, 'pib-en');
  yes(`RSS parser: CDATA, entities, missing links (${it.length})`, it.length === 3 && it[0].title === 'Cabinet approves new Ramsar site & wetland plan' && it[1].link === 'https://example.org/2');
  const atom = '<feed><entry><title>Atom title here</title><link href="https://a.org/1"/><updated>2026-12-08</updated></entry></feed>';
  yes('Atom entries parsed', N.parseRss(atom, 'x')[0]?.link === 'https://a.org/1');
  yes('Headline → chapter (English + Hindi)', N.linkChapter(it[0].title)?.ch === 'gs-env-3' && N.linkChapter(it[1].title)?.ch === 'gs-eco-4' && N.linkChapter(it[2].title)?.ch === 'gs-sci-5' && N.linkChapter('Weather is pleasant') === null);
  const { findChapter } = require('../src/data/library');
  yes('All feeds https', N.FEEDS.every((f: any) => f.url.startsWith('https://')));
  const src = require('fs').readFileSync(require('path').join(process.cwd(), 'src/news.ts'), 'utf8');
  const chs = [...src.matchAll(/'(gs-[a-z]+-\d+)'\]/g)].map((m: any) => m[1]);
  yes(`Linked chapters exist (${chs.length})`, chs.length > 15 && chs.every((c: string) => findChapter(c)));
}
// ---- Direct AI helpers
{
  const D = require('../src/direct');
  const raw = 'Here: [{"q":"Which writ protects personal liberty?","o":["Mandamus","Habeas corpus","Certiorari","Quo warranto"],"a":1,"e":"Habeas corpus","t":"Judiciary"},{"q":"bad item","o":["a","a","b","c"],"a":0,"e":"x"}]';
  const v = D.validateMcq(raw, 5);
  yes('Direct MCQ validation keeps only valid items', v.length === 1 && v[0].a === 1);
  yes('Invalid JSON → []', D.validateMcq('no json', 3).length === 0);
  yes('MCQ prompt clamps count', D.mcqPrompt({ subject: 'Polity', topic: 'x', count: 50, level: 9, exam: 'UPSC' }).n === 10);
  yes('Key format check', D.looksLikeKey('sk-ant-api03-abcdefghijklmnopqrstuvwxyz012345') && !D.looksLikeKey('hello'));
}
// ---- Fixed full-length papers + weekly progress
{
  const S = require('../src/study');
  const p1 = S.paperSet('upscpre', 1), p2 = S.paperSet('upscpre', 2), p3 = S.paperSet('upscpre', 3);
  const ids = (p: any[]) => new Set(p.map((q) => q.id));
  const ov = (a: any[], b: any[]) => [...ids(a)].filter((x) => ids(b).has(x)).length;
  yes(`UPSC fixed papers: 100 Q each, unique inside (overlap 1-2: ${ov(p1, p2)}, 2-3: ${ov(p2, p3)})`, [p1, p2, p3].every((p) => p.length === 100 && ids(p).size === 100) && ov(p1, p2) <= 10 && ov(p2, p3) <= 10);
  yes('Fixed paper is deterministic', S.paperSet('upscpre', 2).map((q: any) => q.id).join() === p2.map((q: any) => q.id).join());
  const c = S.paperSet('upsccsat', 1);
  yes(`CSAT fixed paper (${c.length})`, c.length === 80 && c.every((q: any) => q.s === 'ga' || q.s === 'reason'));
  const st: any = { learned: { 'gs-pol-1': 1 }, mocks: [{ at: new Date('2026-12-09T10:00:00').getTime(), exam: 'upscpre', score: 60, max: 200, correct: 0, wrong: 0, skipped: 0, minutes: 0 }] };
  const wp = S.weeklyProgress(st, [{ n: 1, start: '2026-12-07', ch: ['gs-pol-1', 'gs-pol-2'] }, { n: 2, start: '2030-01-07', ch: [] }], new Date('2026-12-10T00:00:00').getTime());
  yes('Weekly progress counts chapters and best mock %', wp.length === 1 && wp[0].done === 1 && wp[0].planned === 2 && wp[0].mock === 30);
}
// ---- Audit fixes (A1–A3, A7, A8)
{
  const S = require('../src/study');
  yes('isUpsc + UPSC defaults (23 May 2027)', S.isUpsc('upscpre') && S.isUpsc('upsccsat') && !S.isUpsc('gate') && S.UPSC_DEFAULTS.examDate === '2027-05-23');
  const MP = require('../src/data/mission2027');
  const before = new Date('2027-01-01T00:00:00').getTime();
  yes('Form reminders on 13/26/31 Jan, gone once form is done', MP.dueMilestones(false, before).filter((m: any) => m.form).length === 3 && MP.dueMilestones(true, before).every((m: any) => !m.form) && MP.dueMilestones(false, new Date('2027-06-01').getTime()).length === 0);
  const fs = require('fs'), path = require('path');
  const src = (f: string) => fs.readFileSync(path.join(process.cwd(), f), 'utf8');
  yes('Mock buttons never overwrite the target exam', !/examId: 'upsc/.test(src('src/screens/Mission.tsx')) && !/examId: 'upsc/.test(src('src/screens/Upsc.tsx')));
  const { QUESTIONS } = require('../src/data/questions');
  const st2 = QUESTIONS.filter((q: any) => q.o.includes('Both 1 and 2'));
  yes(`Statement options keep the real-paper order (${st2.length})`, st2.length > 50 && st2.every((q: any) => q.o.join('|') === '1 only|2 only|Both 1 and 2|Neither 1 nor 2'));
}
// ---- A5: chapter-true weekly test, chapter practice, news fallback
{
  const S = require('../src/study');
  const { WEEKS, PLAN_CHAPTERS } = require('../src/data/mission2027');
  const { CHAPTER_TOPICS } = require('../src/data/chapter_topics');
  const { SUBJECT } = require('../src/data/subjects');
  const { findChapter } = require('../src/data/library');
  const st: any = { attempts: [], custom: [] };
  const subjOf = (id: string) => findChapter(id)?.course.s;
  yes('Chapter topic map uses real subject topics', Object.entries(CHAPTER_TOPICS).every(([, m]: any) => m.t.every((t: string) => SUBJECT[m.s].topics.includes(t))));
  yes('Every Mission chapter is mapped, except gs-ir/gs-csat', PLAN_CHAPTERS.every((id: string) => CHAPTER_TOPICS[id] || /^gs-(ir|csat)-/.test(id)));
  const inTopics = (w: any, qs: any[]) => { const ok = new Set<string>(); w.ch.forEach((id: string) => CHAPTER_TOPICS[id]?.t.forEach((t: string) => ok.add(`${CHAPTER_TOPICS[id].s}|${t}`))); return qs.every((q) => ok.has(`${q.s}|${q.t}`)); };
  const t1 = S.weeklyTest(st, WEEKS[0], subjOf), t2 = S.weeklyTest(st, WEEKS[1], subjOf);
  yes(`Week 1 test: 20 unique Q, all in week-1 topics (${t1.length})`, t1.length === 20 && new Set(t1.map((q: any) => q.id)).size === 20 && inTopics(WEEKS[0], t1));
  yes('Week 2 test: all in week-2 topics and differs from week 1', t2.length === 20 && inTopics(WEEKS[1], t2) && t1.map((q: any) => q.id).join() !== t2.map((q: any) => q.id).join());
  yes('Weekly test is deterministic', S.weeklyTest(st, WEEKS[0], subjOf).map((q: any) => q.id).join() === t1.map((q: any) => q.id).join());
  const bad = WEEKS.filter((w: any) => w.ch.some((id: string) => CHAPTER_TOPICS[id])).filter((w: any) => { const q = S.weeklyTest(st, w, subjOf); const pool = S.topicQuestions(st, w.ch); return pool.length >= 20 ? !(q.length === 20 && inTopics(w, q)) : q.length === 0; });
  yes(`Every mapped week yields a test (${bad.map((w: any) => w.n)})`, bad.length === 0);
  const ir = S.weeklyTest(st, WEEKS[18], subjOf);   // gs-ir week: no topics mapped, falls back to the whole subject
  yes(`Unmapped week falls back to whole subject (${ir.length})`, ir.length > 0 && ir.every((q: any) => q.s === 'gk'));
  const wrongFirst: any = { attempts: [{ qid: t1[0].id, s: t1[0].s, t: t1[0].t, ok: true, ms: 1, at: 1 }] };
  yes('Correctly answered questions go last', !S.weeklyTest(wrongFirst, WEEKS[0], subjOf).slice(0, 19).some((q: any) => q.id === t1[0].id) || S.topicQuestions(st, WEEKS[0].ch).length <= 20);
  const pr = S.chapterPractice(st, 'gs-pol-4');
  yes(`Chapter practice stays in the chapter's topics (${pr?.length})`, !!pr && pr.length === 10 && pr.every((q: any) => q.s === 'polity' && q.t === 'Fundamental Rights & Duties, DPSP'));
  yes('Chapter practice null for unmapped chapter', S.chapterPractice(st, 'gs-ir-1') === null && S.chapterPractice(st, 'cons-1') === null);
}
{
  const N = require('../src/news');
  const f = N.FEEDS;
  (async () => {
    const dead = await N.loadFirstWorking(f, 'hindu', async () => { throw new Error('offline'); });
    yes('News: all feeds fail -> no throw, feed null, all listed', dead.feed === null && dead.failed.length === f.length && dead.items.length === 0 && N.OFFLINE_NEWS_TIPS.length >= 3);
    const calls: string[] = [];
    const ok = await N.loadFirstWorking(f, 'hindu', async (x: any) => { calls.push(x.id); if (x.id === 'hindu') throw new Error('x'); return [{ title: 't', link: 'https://a', date: '', feed: x.id }]; });
    yes('News: preferred tried first, then falls through to a working feed', calls[0] === 'hindu' && ok.feed === calls[1] && ok.items.length === 1);
  })();
}
// ---- Local date helpers
import { ymd, parseYmd } from '../src/eng/core';
yes('ymd local date', ymd(new Date(2026, 0, 5, 1, 0)) === '2026-01-05');
yes('parseYmd local midnight', new Date(parseYmd('2026-03-10')).getHours() === 0 && Number.isNaN(parseYmd('2026-02-31')));

// ---- A8: GS explanations must give a reason (not a bare answer)
{
  const { QUESTIONS } = require('../src/data/questions');
  const UPSC = ['polity', 'history', 'geog', 'economy', 'envgs', 'scitech', 'gk', 'eseGs'];
  const shortAll = QUESTIONS.filter((q: any) => q.e.length < 25);
  const shortUpsc = shortAll.filter((q: any) => UPSC.includes(q.s));
  console.log(`Short explanations (<25 chars): UPSC subjects ${shortUpsc.length}, all subjects ${shortAll.length}`);
  yes('No UPSC GS explanation is under 25 chars', shortUpsc.length === 0);
  const longUpsc = QUESTIONS.filter((q: any) => UPSC.includes(q.s) && q.e.length > 400);
  yes('No UPSC GS explanation over 400 chars', longUpsc.length === 0);
}

// ---- A6: optional Hindi question text (kept correct through the per-id option shuffle)
{
  const { QUESTIONS, QMAP } = require('../src/data/questions');
  const { HINDI_Q, H_S2, H_S3, H_N3, H_N4, H_SI, H_AR } = require('../src/data/hindi_q');
  const { hindiFor, shownQuestion } = require('../src/data/hindi');
  const ids = Object.keys(HINDI_Q);
  console.log(`Hindi entries: ${ids.length}`);
  yes('Hindi: at least 120 entries (polity + history)', ids.length >= 120 && ids.every((id) => /^(polity|history)-/.test(id)));
  yes('Hindi: every id exists in the question bank', ids.every((id) => !!QMAP[id]));
  yes('Hindi: 4 non-empty, distinct options and a Devanagari stem', ids.every((id) => { const h = HINDI_Q[id]; return h.o.length === 4 && new Set(h.o).size === 4 && h.o.every((x: string) => x.trim()) && /[ऀ-ॿ]/.test(h.q); }));
  yes('Hindi: option count equals English option count', ids.every((id) => HINDI_Q[id].o.length === QMAP[id].o.length));
  // stored authored-order answer index equals the English authored answer (a0)
  yes('Hindi: stored answer index = English authored answer (a0)', ids.every((id) => HINDI_Q[id].a === QMAP[id].a0));
  // after shuffle mapping the Hindi option at the English correct index is the translation of the correct option
  const orig = (q: any) => { const o = [...q.o]; if (q.a !== q.a0) [o[q.a], o[q.a0]] = [o[q.a0], o[q.a]]; return o; };
  yes('Hindi: mapped correct option sits at the English correct index', ids.every((id) => { const q = QMAP[id], v = hindiFor(q); return !!v && v.o[q.a] === HINDI_Q[id].o[HINDI_Q[id].a]; }));
  // the mapping is a permutation identical to the English one: option k of English <-> option k of Hindi (via authored order)
  yes('Hindi: mapped options are a permutation of the stored ones', ids.every((id) => { const v = hindiFor(QMAP[id]); return !!v && [...v.o].sort().join('|') === [...HINDI_Q[id].o].sort().join('|'); }));
  // English text check on the correct option: standard sets resolve to the right Hindi set entry
  const SET = (o: string[]) => (/^1 only/.test(o[0]) ? H_S2 : /^1 and 2 only/.test(o[0]) ? H_S3 : /^Only one/.test(o[0]) ? (o[2] === 'All three' ? H_N3 : H_N4) : /^Both Statement-I/.test(o[0]) ? H_SI : /^Both A and R/.test(o[0]) ? H_AR : null);
  const setIds = ids.filter((id) => SET(orig(QMAP[id])));
  console.log(`Hindi entries with a standard option set: ${setIds.length}`);
  yes('Hindi: standard option sets map position-for-position (English text -> shared Hindi set)', setIds.every((id) => { const eo = orig(QMAP[id]); return SET(eo).every((x: string, k: number) => HINDI_Q[id].o[k] === x) && eo.length === 4; }));
  // every digit run in the English correct option (article/amendment numbers, years) survives in the Hindi correct option
  yes('Hindi: numbers in the correct option are preserved', ids.every((id) => { const e = orig(QMAP[id])[HINDI_Q[id].a], h = HINDI_Q[id].o[HINDI_Q[id].a]; return (e.match(/\d+/g) ?? []).every((n: string) => h.includes(n)); }));
  // numbers in every option and statement numbering lines are preserved in the stem
  yes('Hindi: statement lines keep the same count and numbering as English', ids.every((id) => { const e = QMAP[id].q.split('\n'), h = HINDI_Q[id].q.split('\n'); return e.length === h.length && e.every((l: string, k: number) => (l.match(/^\d\./)?.[0] ?? '') === (h[k].match(/^\d\./)?.[0] ?? '')); }));
  yes('Hindi: digits in every English option appear in the Hindi option', ids.every((id) => { const eo = orig(QMAP[id]); return eo.every((e: string, k: number) => (e.match(/\d+/g) ?? []).every((n: string) => HINDI_Q[id].o[k].includes(n))); }));
  // shuffle-safety: a synthetic shuffled question keeps the right answer in Hindi
  const syn = { id: 'x1', o: ['B', 'A', 'C', 'D'], a: 1, a0: 0 };   // authored ['A','B','C','D'], answer A swapped with B
  const mp = { x1: { q: 'प्र', o: ['ए', 'बी', 'सी', 'डी'], a: 0 } };
  const hv = hindiFor(syn, mp);
  yes('hindiFor: swap-back keeps correct option', !!hv && hv.o[1] === 'ए' && hv.o[0] === 'बी' && hv.o[2] === 'सी' && hv.o[3] === 'डी');
  yes('hindiFor: stale answer index or missing entry falls back to null', hindiFor({ ...syn, a0: 2 }, mp) === null && hindiFor({ id: 'zz', o: ['a', 'b', 'c', 'd'], a: 0 }, mp) === null);
  yes('shownQuestion: off => English, on+missing => English, on+present => Hindi', shownQuestion({ ...syn, q: 'Q' }, false, mp).q === 'Q' && shownQuestion({ id: 'zz', o: ['a', 'b', 'c', 'd'], a: 0, q: 'Q' }, true, mp).hi === false && shownQuestion({ ...syn, q: 'Q' }, true, mp).q === 'प्र');
  const shuffled = ids.filter((id) => QMAP[id].a !== QMAP[id].a0).length;
  console.log(`Hindi entries whose English options were shuffled: ${shuffled}`);
  yes('Hindi: some entries exercise the shuffle path', shuffled > 0);
  const rd = (f: string) => require('fs').readFileSync(require('path').join(process.cwd(), f), 'utf8');
  yes('Hindi flag: default false in EMPTY and normalised to a strict boolean (backup-safe; store.tsx is RN-only so checked by source)', /hindiQ: false,\n\};/.test(rd('src/store.tsx')) && /hindiQ: o\.hindiQ === true/.test(rd('src/store.tsx')) && /hindiQ\?: boolean/.test(rd('src/types.ts')));
  yes('Hindi: English bank is untouched (answers still in range)', QUESTIONS.every((q: any) => q.a >= 0 && q.a < q.o.length));
}

{
  // A4 batch 2 (questions_b20, id letter f): new-format GS items, balanced keys, canonical option sets
  const { MOREN: B20 } = require('../src/data/questions_b20');
  const { SUBJECTS: SUBJ } = require('../src/data/subjects');
  const SI = ['Both Statement-I and Statement-II are correct and Statement-II explains Statement-I', 'Both Statement-I and Statement-II are correct, but Statement-II does not explain Statement-I', 'Statement-I is correct, but Statement-II is incorrect', 'Statement-I is incorrect, but Statement-II is correct'];
  const N3 = ['Only one', 'Only two', 'All three', 'None'], N4 = ['Only one', 'Only two', 'Only three', 'All four'];
  const subs = Object.keys(B20);
  const all: any[] = subs.flatMap((s) => B20[s].map((r: any) => ({ s, r })));
  yes('A4b: 72 items, 12 in each of the six GS subjects', all.length === 72 && ['polity', 'economy', 'envgs', 'geog', 'scitech', 'history'].every((s) => B20[s]?.length === 12));
  yes('A4b: topics exist in SUBJECTS', all.every(({ s, r }) => (SUBJ.find((x: any) => x.id === s)?.topics ?? []).includes(r[0])));
  yes('A4b: every item uses a canonical set (Statement-I/II or how-many) in UPSC order', all.every(({ r }) => [SI, N3, N4].some((set) => set.join('|') === r[3].join('|'))));
  yes('A4b: at least half are difficulty 3', all.filter(({ r }) => r[1] === 3).length >= 36);
  const hm = all.filter(({ r }) => r[3][0] === 'Only one'), hist = [0, 1, 2, 3].map((k) => hm.filter(({ r }) => r[4] === k).length);
  console.log(`A4b how-many answer histogram: ${hist.join('/')}`);
  yes('A4b: how-many keys are not skewed (no index above 40%)', hist.every((n) => n <= hm.length * 0.4));
  yes('A4b: explanations are Devanagari and at least 60 chars', all.every(({ r }) => /[ऀ-ॿ]/.test(r[5]) && r[5].length >= 60));
  const ids = require('../src/data/questions').QUESTIONS.filter((q: any) => /-f\d+$/.test(q.id));
  yes('A4b: all 72 reach QUESTIONS with unique -f ids (none removed as duplicates)', ids.length === 72 && new Set(ids.map((q: any) => q.id)).size === 72);
}

// ---- UPESSC TGT Social Science
{
  const S = require('../src/study');
  const { COURSE } = require('../src/data/library');
  const { LESSONS } = require('../src/data/lessons');
  const { QUESTIONS } = require('../src/data/questions');
  const { EXAM } = require('../src/data/exams');
  const ids = ['tgt-geo', 'tgt-hist', 'tgt-eco', 'tgt-civ'];
  const chs = ids.flatMap((c: string) => COURSE[c]?.chapters ?? []);
  yes(`TGT: 4 sections, 27 chapters, all with lessons (${chs.length})`, chs.length === 27 && chs.every((c: any) => !!LESSONS[c.id] && LESSONS[c.id].length > 1500));
  const tq = QUESTIONS.filter((q: any) => S.isTgtQuestion(q.id));
  yes(`TGT: 300+ practice questions in all four sections (${tq.length})`, tq.length >= 300 && ['geog', 'history', 'economy', 'polity'].every((s) => tq.filter((q: any) => q.s === s).length >= 60));
  yes('TGT exam: defaults and mock pattern', S.isTgt('uptgtsst') && S.examDefaults('uptgtsst').examDate === '2026-12-23' && EXAM.uptgtsst.full.questions === 120 && EXAM.uptgtsst.mock.negative === 1);
}
// ---- UP TGT Maths
{
  const S = require('../src/study');
  const { EXAM } = require('../src/data/exams');
  const { COURSE } = require('../src/data/library');
  const { SUBJECT } = require('../src/data/subjects');
  const m = EXAM.uptgtmath;
  const w = Object.values(m.weights).reduce((a: number, b: any) => a + b, 0);
  yes('TGT Maths exam: 120 Q × 3, weights 100, 14-unit course', S.isTgt('uptgtmath') && m.full.questions === 120 && m.mock.marks === 3 && w === 100 && COURSE['tgt-math']?.chapters.length === 14 && SUBJECT.math.topics.length === 14);
  yes('TGT banks: maths bank only maths, SST bank only SST', S.examBankFilter('uptgtmath')('math-a1') && !S.examBankFilter('uptgtmath')('history-d1') && S.examBankFilter('uptgtsst')('history-d1'));
}
// ---- शर्तें
yes('Terms: पहली बार नहीं मानी', !accepted(null));
yes('Terms: ख़राब data पर दोबारा पूछे', !accepted('{oops') && !accepted('null') && !accepted('{}'));
yes('Terms: पुराना version दोबारा पूछे', !accepted(JSON.stringify({ v: '1.0|2025-01-01', at: 'x' })));
yes('Terms: मानने के बाद याद रहे', accepted(record(new Date(0))));
yes('Terms: ज़रूरी बातें मौजूद', ['Anthropic', 'PIB', 'IS code', 'sync'].every((k) => TERMS_HI.some(([, b]) => b.includes(k))));

// ---- Mock: बीच में बंद हो तो वापस, और अंदाज़े की सलाह
{
  const S = require('../src/study'); const { EXAM } = require('../src/data/exams');
  const ex = EXAM.upscpre, qs = S.paperSet('upscpre', 1), at = 1_800_000_000_000, H = 3600000;
  const run = { exam: 'upscpre', full: true, paper: 1, ids: qs.map((q: any) => q.id), ans: { [qs[0].id]: qs[0].a, [qs[1].id]: (qs[1].a + 1) % 4, [qs[2].id]: qs[2].a }, unsure: [qs[1].id, qs[2].id, qs[9].id], i: 2, at, minutes: 120 };
  const st: any = { ...S.EMPTY_STUDY, run }, back = S.resumeMock(JSON.parse(JSON.stringify(st)), at + H);
  yes('अधूरा mock: वही 100 सवाल, जवाब और जगह', !!back && !back.over && back.qs.length === 100 && back.qs[7].id === qs[7].id && back.run.ans[qs[0].id] === qs[0].a && back.run.i === 2);
  yes('अधूरा mock: समय पूरा हो तो over, 24 घंटे बाद या सवाल बदलने पर null', S.resumeMock(st, at + 3 * H).over && S.resumeMock(st, at + 25 * H) === null && S.resumeMock({ ...st, run: { ...run, ids: ['नहीं-है'] } }, at + H) === null && S.resumeMock(S.EMPTY_STUDY) === null && S.resumeMock({ ...st, run: { ...run, ids: 'x' } }, at + H) === null);
  const g = S.guessStats(qs, run.ans, run.unsure);
  yes('अंदाज़ा: सिर्फ़ वे गिनें जिनका जवाब दिया', g.n === 2 && g.ok === 1);
  yes('बराबरी: −⅓ पर 25%', Math.abs(S.breakEven(ex) - 0.25) < 0.005 && Math.abs(S.breakEven(EXAM.gate) - 0.25) < 1e-9);
  const m = (n: number, ok: number, exam = 'upscpre') => ({ at, exam, score: 0, max: 200, correct: 0, wrong: 0, skipped: 0, minutes: 1, g: { n, ok } });
  const v = (...a: any[]) => S.guessAdvice(a, ex).verdict;
  yes('सलाह: कम data / फ़ायदा / नुकसान / साफ़ नहीं', v(m(10, 9)) === 'few' && v(m(30, 14)) === 'attempt' && v(m(40, 4)) === 'skip' && v(m(40, 11)) === 'unclear' && v(m(30, 14, 'gate')) === 'few');
  yes('सलाह: पुराने mock (बिना g) से गड़बड़ नहीं', v({ at, exam: 'upscpre', score: 1, max: 2, correct: 1, wrong: 0, skipped: 0, minutes: 1 }) === 'few');
  const net = S.guessAdvice([m(30, 14)], ex).net; yes('सलाह: marks का हिसाब', Math.abs(net - (14 * ex.mock.marks - 16 * ex.mock.negative)) < 1e-9);
}

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
