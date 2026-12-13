/**
 * Memory engine: turns every chapter into an active-recall + spaced-revision loop.
 *   1. समझो   – read the lesson (concept + example)
 *   2. याद करो – recall the key points WITHOUT looking, then reveal and self-check each one
 *   3. लगाओ   – apply with related MCQs
 *   4. दोहराओ – the chapter comes back on a growing schedule (SM-2: 1 → 6 → ~15 → ~40 days …)
 * Pure functions only (no React), so the logic is unit-tested.
 */
import { COURSES, Chapter, Course, findChapter } from './data/library';
import { LESSONS } from './data/lessons';
import { SrsItem, StudyState, srsUpdate } from './study';

const DAY = 86400000;

export interface LessonParts { concept: string; points: string[]; example: string; exam: string }

/** Split an offline lesson ("## समझें / ## मुख्य बातें / ## उदाहरण / ## Exam में") into parts. */
export function lessonParts(text: string): LessonParts {
  const out: LessonParts = { concept: '', points: [], example: '', exam: '' };
  let cur: keyof LessonParts | null = null;
  for (const raw of text.split('\n')) {
    const l = raw.trim();
    if (l.startsWith('## ')) {
      const h = l.slice(3);
      cur = h.startsWith('समझ') ? 'concept' : h.startsWith('मुख्य') ? 'points' : h.startsWith('उदाहरण') ? 'example' : h.startsWith('Exam') ? 'exam' : null;
      continue;
    }
    if (!l || !cur) continue;
    if (cur === 'points') out.points.push(l.replace(/^[-•*]\s*/, ''));
    else out[cur] = out[cur] ? `${out[cur]}\n${l}` : l;
  }
  return out;
}

/** What the learner must recall for a chapter: lesson key points, else the library formulas/note. */
export function recallPoints(chId: string): string[] {
  const t = LESSONS[chId];
  if (t) {
    const p = lessonParts(t).points;
    if (p.length) return p;
  }
  const f = findChapter(chId);
  if (!f) return [];
  return f.chapter.formulas.length ? f.chapter.formulas : [f.chapter.note];
}

/** First revision 1 day after a chapter is marked complete. */
export const firstRevision = (now = Date.now()): SrsItem => ({ ef: 2.5, n: 0, iv: 0, due: now + DAY });

/** Self-check score → SM-2 quality. */
export const recallQuality = (remembered: number, total: number) => {
  if (!total) return 3;
  const r = remembered / total;
  return r >= 0.9 ? 5 : r >= 0.7 ? 4 : r >= 0.5 ? 3 : r >= 0.25 ? 2 : 1;
};

/** Apply one revision result for a chapter. */
export function reviseChapter(chrev: Record<string, SrsItem> | undefined, chId: string, remembered: number, total: number, now = Date.now()) {
  const q = recallQuality(remembered, total);
  const next = srsUpdate(chrev?.[chId], q, now);
  return { chrev: { ...(chrev ?? {}), [chId]: next }, quality: q, days: next.iv };
}

/** Chapters due for revision (most overdue first). Only completed chapters count. */
export function dueChapters(st: Pick<StudyState, 'learned'> & { chrev?: Record<string, SrsItem> }, now = Date.now()): string[] {
  const rev = st.chrev ?? {};
  return Object.keys(st.learned ?? {})
    .filter((id) => findChapter(id) && (rev[id]?.due ?? (st.learned[id] + DAY)) <= now)
    .sort((a, b) => (rev[a]?.due ?? st.learned[a] + DAY) - (rev[b]?.due ?? st.learned[b] + DAY));
}

/** Next scheduled revision date for a chapter (ms) or null if not learned. */
export function nextRevision(st: Pick<StudyState, 'learned'> & { chrev?: Record<string, SrsItem> }, chId: string): number | null {
  if (!st.learned?.[chId]) return null;
  return st.chrev?.[chId]?.due ?? st.learned[chId] + DAY;
}

/* ---------------- Auto formula flashcards from every library chapter ---------------- */
export interface FCard { id: string; s: string; f: string; b: string }
/**
 * For each chapter formula of the form "LHS = RHS" (short LHS), make a recall card:
 * front "Chapter: LHS = ?" / back the full formula. Cards from all 348 chapters.
 */
export function formulaCards(courses: Course[] = COURSES): FCard[] {
  const out: FCard[] = [];
  const seen = new Set<string>();
  const add = (id: string, s: string, f: string, b: string) => { const k = b.toLowerCase(); if (seen.has(k)) return; seen.add(k); out.push({ id, s, f, b }); };
  for (const c of courses) {
    if (!c.s) continue;   // cards are grouped by exam subject
    for (const ch of c.chapters) {
      ch.formulas.forEach((fm, i) => {
        const k = fm.indexOf('=');
        if (k < 1) return;
        const lhs = fm.slice(0, k).trim();
        if (lhs.length > 28 || fm.length - k < 2) return;
        add(`fc-${ch.id}-${i}`, c.s!, `${ch.title}\n${lhs} = ?`, fm);
      });
      // Lesson key points written as "Term: meaning" become recall cards too
      const t = LESSONS[ch.id];
      if (t) lessonParts(t).points.forEach((p, i) => {
        const k = p.indexOf(':');
        if (k < 2 || k > 32 || p.length - k < 6) return;
        add(`kp-${ch.id}-${i}`, c.s!, `${ch.title}\n${p.slice(0, k).trim()} — ?`, p);
      });
    }
  }
  return out;
}

/** Everything needed for a 1-page revision sheet of a course. */
export function revisionSheet(c: Course): { ch: Chapter; points: string[]; formulas: string[] }[] {
  return c.chapters.map((ch) => {
    const points = recallPoints(ch.id);
    const all = points.join(' ');
    return { ch, points, formulas: ch.formulas.filter((f) => !all.includes(f)) };   // no repeats
  });
}

export function revisionSheetHtml(c: Course): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const rows = revisionSheet(c).map(({ ch, points, formulas }, i) => `<h3>${i + 1}. ${esc(ch.title)}</h3><ul>${points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>${formulas.length ? `<p class="f">${formulas.map(esc).join(' &nbsp;|&nbsp; ')}</p>` : ''}<p class="t">💡 ${esc(ch.tip)}</p>`).join('');
  return `<html><head><meta charset="utf-8"><style>body{font-family:sans-serif;font-size:11.5pt;margin:18px;color:#0f172a}h1{font-size:17pt;margin:0 0 4px}h3{font-size:12.5pt;margin:12px 0 4px;color:#1d4ed8}ul{margin:0 0 4px 18px;padding:0}li{margin:2px 0}.f{background:#f1f5f9;padding:6px;border-radius:6px;margin:4px 0}.t{color:#475569;margin:2px 0}</style></head><body><h1>${esc(c.icon)} ${esc(c.name)} — Revision sheet</h1><p>CivilOne · ${c.chapters.length} chapters · पहले बिना देखे याद करें, फिर मिलाएँ।</p>${rows}</body></html>`;
}

/** Counts used in reminder text. */
export function revisionCounts(st: StudyState & { chrev?: Record<string, SrsItem> }, now = Date.now()) {
  const q = Object.values(st.srs ?? {}).filter((v) => v.due <= now).length;
  return { chapters: dueChapters(st, now).length, cards: q };
}

/** Questions related to a chapter (title words matched against topic/question), else the subject bank. */
const STOP = new Set(['india', 'indian', 'world', 'with', 'from', 'post', 'early', 'basic', 'age', 'and', 'the', 'their', 'other', 'types', 'concepts', 'practice']);
/** Practice questions that best match a chapter (scored by distinctive words of its title, note and facts). TGT chapters draw only from the TGT bank. */
export function relatedQuestions(all: { id: string; s: string; t: string; q: string }[], chId: string, n = 5) {
  const f = findChapter(chId);
  if (!f?.course.s) return [];
  const text = `${f.chapter.title} ${f.chapter.note} ${f.chapter.formulas.join(' ')}`.toLowerCase();
  const words = [...new Set(text.split(/[^a-z\u0900-\u097f]+/).filter((w) => w.length > 3 && !STOP.has(w)))];
  const tgt = f.course.id.startsWith('tgt-');
  const subj = all.filter((q) => q.s === f.course.s && (!tgt || /^(geog-e|history-d|economy-c|polity-b|math-[abc])\d+$/.test(q.id)));
  const scored = subj.map((q) => {
    const h = `${q.t} ${q.q}`.toLowerCase();
    return { q, k: words.reduce((a, w) => a + (h.includes(w) ? 1 : 0), 0) };
  }).filter((x) => x.k > 0).sort((a, b) => b.k - a.k);
  const rel = scored.map((x) => x.q);
  return (rel.length >= 3 ? rel : [...rel, ...subj.filter((q) => !rel.includes(q))]).slice(0, n);
}
