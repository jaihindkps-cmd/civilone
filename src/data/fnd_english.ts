/** Competitive-exam foundation: General English. Original Hinglish notes. Chapter string: 'Title ~ short note ~ key facts (;-separated) ~ exam tip'. Lessons keyed '1','2',… */
import { L } from './lessonfmt';
import type { Level } from './library';
import type { SubjectId } from './subjects';

export const FND_ENGLISH_COURSE: { id: string; level: Level; name: string; hi: string; icon: string; s?: SubjectId; books: string[]; ch: string[] } = {
  id: 'fnd-english', level: 'comp', name: 'General English', hi: 'सामान्य अंग्रेज़ी', icon: '🔤', s: 'english', books: ['NCERT'],
  ch: [
  ],
};

export const FND_ENGLISH_LESSONS: Record<string, string> = {};
void L;
