/**
 * OWNER-ONLY "crack the exam" pack builder → one PDF per exam. Never imported by the app (not in the APK).
 *   npx tsx tools/notes/exam_pack.ts uptgtmath [--days 10]   # one exam
 *   npx tsx tools/notes/exam_pack.ts --all                    # every exam that has notes (exam.courses) 
 * Pack: 1 Pattern & marking · 2 Day-by-day plan to the exam date · 3 Strategy & exam-hall rules ·
 *       4 Syllabus coverage · 5 Chapter notes (with formula/fact lines) · 6 Practice paper + answer key.
 * Output: out/notes/PACK-<exam>.pdf
 */
import { EXAM, EXAMS } from '../../src/data/exams';
import { COURSE } from '../../src/data/library';
import { QUESTIONS } from '../../src/data/questions';
import { SUBJECT } from '../../src/data/subjects';
import { examBankFilter, paperSet } from '../../src/study';
import { CSS, course, esc, toPdf } from './render';

const args = process.argv.slice(2);
const di = args.indexOf('--days');
const daysArg = di >= 0 ? Number(args[di + 1]) : 0;
const ids = args.includes('--all') ? EXAMS.filter((e) => e.courses?.length).map((e) => e.id) : args.filter((a) => !a.startsWith('--') && a !== args[di + 1] || (di < 0 && !a.startsWith('--')));

const daysTo = (iso?: string) => (iso ? Math.ceil((new Date(iso + 'T00:00:00').getTime() - Date.now()) / 86400000) : 0);

function pack(examId: string) {
  const ex = EXAM[examId];
  if (!ex) { console.error('unknown exam', examId); return; }
  const courses = (ex.courses ?? []).map((id) => COURSE[id]).filter(Boolean);
  const total = courses.reduce((a, c) => a + c.chapters.length, 0);
  const weights = Object.entries(ex.weights).sort((a, b) => b[1] - a[1]);
  const m = ex.mock, f = ex.full ?? { questions: m.questions, minutes: m.minutes };
  const maxMarks = f.questions * m.marks;
  const days = daysArg || 0;

  // 2) Plan: chapters spread over the days left (last 2 days revision only), weakest-weight first
  let plan = '';
  if (days > 0) {
    const learnDays = Math.max(1, days - 2);
    const order = courses.flatMap((c) => c.chapters.map((ch, i) => ({ c, ch, i })));
    const per = Math.ceil(order.length / learnDays);
    for (let d = 0; d < days; d++) {
      const slice = order.slice(d * per, d * per + per);
      const rev = d >= learnDays;
      plan += `<tr><td>दिन ${d + 1}</td><td>${rev ? 'सिर्फ़ revision: formula/fact sheet, गलत सवाल, एक full mock' : slice.length ? slice.map((x) => `${esc(x.c.hi)} ${x.i + 1}. ${esc(x.ch.title.split(':')[0])}`).join('<br>') : 'पिछले दिनों का revision + 20 सवाल'}</td><td>${rev ? '2 घंटे' : 'पढ़ें 60 मिनट + 15 सवाल 30 मिनट + कल का revision 15 मिनट'}</td></tr>`;
    }
  }

  // 5) Notes
  const notes = courses.map(course).join('');

  // 6) Practice paper + key (fixed deterministic paper from the exam's own bank)
  const inBank = examBankFilter(examId);
  const own = QUESTIONS.filter((q) => inBank(q.id));
  const paper = (own.length >= 30 ? own : paperSet(examId, 1, 60) as any[]).slice(0, 60);
  const qHtml = paper.map((q, i) => `<div class="q" style="page-break-inside:avoid;margin-bottom:9px"><b>${i + 1}.</b> ${esc(q.q)}<div style="margin-left:14px">${q.o.map((o: string, k: number) => `(${'ABCD'[k]}) ${esc(o)}`).join('<br>')}</div></div>`).join('');
  const keyHtml = paper.map((q, i) => `<div class="q"><b>${i + 1}.</b> <span class="a">${'ABCD'[q.a]}</span> — ${esc(q.e)}</div>`).join('');

  const html = `<html><head><meta charset="utf-8"><style>${CSS} table{border-collapse:collapse;width:100%;font-size:10pt}td,th{border:1px solid #cbd5e1;padding:4px 6px;vertical-align:top}th{background:#eff6ff}h1.big{font-size:24pt}.box{border-left:5px solid #1d4ed8;background:#f8fafc;padding:8px 12px;margin:8px 0}</style></head><body>
<div class="cover"><h1 class="big">${esc(ex.name)}</h1><p class="sub">Crack-the-exam pack · ${esc(ex.body)}</p><p class="sub">CivilOne · owner copy · ${new Date().toISOString().slice(0, 10)}</p></div>

<h1>1. Exam का pattern और marking</h1>
<table><tr><th>बात</th><th>विवरण</th></tr>
<tr><td>कुल प्रश्न</td><td>${f.questions} (हर सही = +${m.marks})</td></tr>
<tr><td>कुल अंक</td><td>${maxMarks}</td></tr>
<tr><td>समय</td><td>${f.minutes} मिनट (≈ ${(f.minutes * 60 / f.questions).toFixed(0)} सेकंड प्रति प्रश्न)</td></tr>
<tr><td>Negative marking</td><td>${m.negative ? `हर गलत पर −${m.negative} (app का अनुमान; official advertisement से मिलाएँ)` : 'नहीं'}</td></tr>
<tr><td>Official site</td><td>${esc(ex.officialSite)}</td></tr></table>
${ex.stages.map((s) => `<div class="box"><b>${esc(s.name)}:</b> ${esc(s.detail)}</div>`).join('')}
<h2>अंकों का बँटवारा (app का अनुमान)</h2>
<table><tr><th>विषय</th><th>वज़न %</th><th>लगभग अंक</th></tr>${weights.map(([s, w]) => `<tr><td>${esc((SUBJECT as any)[s]?.hi ?? s)}</td><td>${w}</td><td>${Math.round((w / weights.reduce((a, b) => a + b[1], 0)) * maxMarks)}</td></tr>`).join('')}</table>

<h1>2. ${days ? `${days} दिन का plan` : 'Plan'}</h1>
${days ? `<table><tr><th>दिन</th><th>क्या पढ़ें</th><th>समय</th></tr>${plan}</table>` : `<div class="box">Plan बनाने के लिए तारीख़ दें: <code>--days N</code> (परीक्षा में N दिन बाकी)। नियम: कुल ${total} chapter ÷ (दिन − 2); आख़िरी 2 दिन नया कुछ नहीं।</div>`}

<h1>3. Strategy और exam-hall के नियम</h1>
<ul>${ex.strategy.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
<div class="box"><b>याद करने का तरीका:</b> एक बार पढ़ें → तुरंत 10–15 सवाल (active recall) → अगले दिन 15 मिनट revision → 1 हफ़्ते बाद फिर। रोज़ सोने से पहले formula/fact sheet एक बार पढ़ें।</div>
<div class="box"><b>Exam hall:</b> पहले 5 मिनट पूरा paper पलटें → आसान सवाल पहले → ${f.minutes ? `हर सवाल ${(f.minutes * 60 / f.questions).toFixed(0)} सेकंड में` : ''} → अटकें तो निशान लगाकर आगे → आख़िरी 10 मिनट OMR की जाँच। OMR में एक ही गोला, काला/नीला पेन (सूचना के अनुसार)।</div>

<h1>4. Syllabus coverage (${courses.length} भाग, ${total} chapter)</h1>
${courses.map((c) => `<h2>${esc(c.hi)}</h2><ol>${c.chapters.map((ch) => `<li>${esc(ch.title)}</li>`).join('')}</ol>`).join('')}

<h1>5. Chapter notes</h1>
${notes}

<h1>6. Practice paper (${paper.length} प्रश्न)</h1>${qHtml}
<h1>Answer key + explanation</h1>${keyHtml}
</body></html>`;
  console.log('wrote', toPdf(`PACK-${examId}`, html), `(${total} chapters, ${paper.length} practice Q)`);
}

if (!ids.length) { console.error('usage: exam_pack.ts <examId>... [--days N] | --all'); process.exit(1); }
ids.forEach(pack);
