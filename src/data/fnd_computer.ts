/** Competitive-exam foundation: Computer Awareness. Original Hinglish notes. Chapter string: 'Title ~ short note ~ key facts (;-separated) ~ exam tip'. Lessons keyed '1','2',… */
import { L } from './lessonfmt';
import type { Level } from './library';
import type { SubjectId } from './subjects';

export const FND_COMPUTER_COURSE: { id: string; level: Level; name: string; hi: string; icon: string; s?: SubjectId; books: string[]; ch: string[] } = {
  id: 'fnd-computer', level: 'comp', name: 'Computer Awareness', hi: 'कंप्यूटर ज्ञान', icon: '💻', s: 'computer', books: ['NCERT'],
  ch: [
  ],
};

export const FND_COMPUTER_LESSONS: Record<string, string> = {};
void L;
