/** Competitive-exam foundation: General Hindi. Original Hinglish notes. Chapter string: 'Title ~ short note ~ key facts (;-separated) ~ exam tip'. Lessons keyed '1','2',… */
import { L } from './lessonfmt';
import type { Level } from './library';
import type { SubjectId } from './subjects';

export const FND_HINDI_COURSE: { id: string; level: Level; name: string; hi: string; icon: string; s?: SubjectId; books: string[]; ch: string[] } = {
  id: 'fnd-hindi', level: 'comp', name: 'General Hindi', hi: 'सामान्य हिन्दी', icon: '📝', s: 'hindi', books: ['NCERT'],
  ch: [
  ],
};

export const FND_HINDI_LESSONS: Record<string, string> = {};
void L;
