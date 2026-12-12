/** Competitive-exam foundation: Child Development & Pedagogy. Original Hinglish notes. Chapter string: 'Title ~ short note ~ key facts (;-separated) ~ exam tip'. Lessons keyed '1','2',… */
import { L } from './lessonfmt';
import type { Level } from './library';
import type { SubjectId } from './subjects';

export const FND_CDP_COURSE: { id: string; level: Level; name: string; hi: string; icon: string; s?: SubjectId; books: string[]; ch: string[] } = {
  id: 'fnd-cdp', level: 'comp', name: 'Child Development & Pedagogy', hi: 'बाल विकास एवं शिक्षाशास्त्र', icon: '🧒', s: 'cdp', books: ['NCERT'],
  ch: [
  ],
};

export const FND_CDP_LESSONS: Record<string, string> = {};
void L;
