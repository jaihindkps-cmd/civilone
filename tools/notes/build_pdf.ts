/**
 * OWNER-ONLY master notes → PDF builder. Never imported by the app, so it is not in the APK.
 *   npx tsx tools/notes/build_pdf.ts                # every UPSC (GS) course
 *   npx tsx tools/notes/build_pdf.ts gs-pol gs-hist # chosen course ids (prefix match)
 *   npx tsx tools/notes/build_pdf.ts --level exam   # every course of a level
 * For a complete exam pack (pattern, plan, notes, practice + answer key) use exam_pack.ts.
 */
import { COURSES, Course } from '../../src/data/library';
import { CSS, course, esc, toPdf } from './render';

const html = (title: string, cs: Course[]) => `<html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="cover"><h1>${esc(title)}</h1><p class="sub">CivilOne master notes · owner copy · ${new Date().toISOString().slice(0, 10)}</p></div>
<ol class="toc">${cs.map((c) => `<li>${esc(c.hi || c.name)} (${c.chapters.length})</li>`).join('')}</ol>${cs.map(course).join('')}</body></html>`;

const args = process.argv.slice(2);
const li = args.indexOf('--level');
const picked = li >= 0 ? COURSES.filter((c) => c.level === args[li + 1]) : args.length ? COURSES.filter((c) => args.some((a) => c.id === a || c.id.startsWith(a))) : COURSES.filter((c) => c.level === 'upsc');
if (!picked.length) { console.error('no matching courses'); process.exit(1); }
picked.forEach((c) => console.log('wrote', toPdf(c.id, html(c.hi || c.name, [c]))));
console.log('wrote', toPdf(`ALL-${li >= 0 ? args[li + 1] : args.length ? 'selected' : 'upsc'}`, html('CivilOne Master Notes', picked)));
