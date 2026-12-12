/**
 * OWNER-ONLY master notes → PDF builder. Never imported by the app, so it is not in the APK.
 *   npx tsx tools/notes/build_pdf.ts                # every UPSC (GS) course
 *   npx tsx tools/notes/build_pdf.ts gs-pol gs-hist # chosen course ids
 *   npx tsx tools/notes/build_pdf.ts --level exam   # every course of a level (upsc|btech|mtech|phd|mba|exam)
 * Output: out/notes/<course>.pdf + out/notes/ALL-<label>.pdf  (out/ is git-ignored). Needs google-chrome.
 */
import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { COURSES, Course } from '../../src/data/library';
import { LESSONS } from '../../src/data/lessons';
import { lessonParts } from '../../src/memory';
import { QUESTIONS } from '../../src/data/questions';
import { relatedQuestions } from '../../src/memory';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
const CSS = `body{font-family:'Noto Sans Devanagari','FreeSans',sans-serif;font-size:11pt;line-height:1.5;color:#0f172a;margin:0}
h1{font-size:20pt;margin:0 0 4px}h2{font-size:15pt;margin:0 0 6px;color:#1d4ed8}.sub{color:#64748b;font-size:9.5pt}
.ch{page-break-inside:avoid;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px;margin:0 0 12px}
.ch.long{page-break-inside:auto}.k{font-weight:700;color:#7c3aed;margin-top:6px}.pt li{margin:2px 0}
.ex{background:#f1f5f9;padding:5px 8px;border-radius:6px}.exam{background:#fef3c7;padding:5px 8px;border-radius:6px}
.f{font-family:monospace;color:#0f766e}.tip{color:#b45309}.q{font-size:10pt;margin:3px 0}.a{color:#15803d}
.cover{page-break-after:always;padding-top:200px;text-align:center}.toc li{margin:2px 0}`;

function course(c: Course) {
  const body = c.chapters.map((ch, i) => {
    const t = LESSONS[ch.id];
    const p = t ? lessonParts(t) : null;
    const note = !p || (!p.concept && !p.points.length) ? esc(ch.note) : '';
    const qs = relatedQuestions(QUESTIONS as any, ch.id, 3);
    return `<div class="ch${(p?.points.length ?? 0) > 8 ? ' long' : ''}"><h2>${i + 1}. ${esc(ch.title)}</h2>`
      + (p?.concept ? `<div>${esc(p.concept)}</div>` : '') + (note ? `<div>${note}</div>` : '')
      + (p?.points.length ? `<div class="k">मुख्य बातें</div><ul class="pt">${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '')
      + (p?.example ? `<div class="ex"><b>उदाहरण:</b> ${esc(p.example)}</div>` : '')
      + (p?.exam ? `<div class="exam" style="margin-top:6px"><b>Exam में:</b> ${esc(p.exam)}</div>` : '')
      + (ch.formulas.length ? `<div class="k">Formulas / Facts</div><div class="f">${ch.formulas.map(esc).join('<br>')}</div>` : '')
      + (ch.tip ? `<div class="tip">💡 ${esc(ch.tip)}</div>` : '')
      + (qs.length ? `<div class="k">खुद से पूछें (active recall)</div>${qs.map((q) => `<div class="q">• ${esc(q.q.split('\n')[0])} <span class="a">→ ${esc(q.o[q.a])}</span></div>`).join('')}` : '')
      + `</div>`;
  }).join('');
  return `<section><h1>${esc(c.hi || c.name)}</h1><div class="sub">${esc(c.name)} · ${c.chapters.length} chapters</div><br>${body}</section>`;
}

const html = (title: string, cs: Course[]) => `<html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="cover"><h1>${esc(title)}</h1><p class="sub">CivilOne master notes · owner copy · ${new Date().toISOString().slice(0, 10)}</p></div>
<ol class="toc">${cs.map((c) => `<li>${esc(c.hi || c.name)} (${c.chapters.length})</li>`).join('')}</ol>${cs.map(course).join('')}</body></html>`;

function pdf(name: string, title: string, cs: Course[]) {
  const dir = path.join(process.cwd(), 'out', 'notes');
  fs.mkdirSync(dir, { recursive: true });
  const h = path.join(dir, `${name}.html`);
  fs.writeFileSync(h, html(title, cs));
  const out = path.join(dir, `${name}.pdf`);
  execFileSync('google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}`, `file://${h}`], { stdio: 'ignore' });
  fs.unlinkSync(h);
  console.log('wrote', out);
}

const args = process.argv.slice(2);
const li = args.indexOf('--level');
const picked = li >= 0 ? COURSES.filter((c) => c.level === args[li + 1]) : args.length ? COURSES.filter((c) => args.some((a) => c.id === a || c.id.startsWith(a))) : COURSES.filter((c) => c.level === 'upsc');
if (!picked.length) { console.error('no matching courses'); process.exit(1); }
picked.forEach((c) => pdf(c.id, c.hi || c.name, [c]));
pdf(`ALL-${li >= 0 ? args[li + 1] : args.length ? 'selected' : 'upsc'}`, 'CivilOne Master Notes', picked);
