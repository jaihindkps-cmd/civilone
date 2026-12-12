/** Competitive-exam foundation: Quantitative Aptitude. Original Hinglish notes. Chapter string: 'Title ~ short note ~ key facts (;-separated) ~ exam tip'. Lessons keyed '1','2',… */
import { L } from './lessonfmt';
import type { Level } from './library';
import type { SubjectId } from './subjects';

export const FND_QUANT_COURSE: { id: string; level: Level; name: string; hi: string; icon: string; s?: SubjectId; books: string[]; ch: string[] } = {
  id: 'fnd-quant', level: 'comp', name: 'Quantitative Aptitude', hi: 'गणित (संख्यात्मक अभियोग्यता)', icon: '🔢', s: 'quant', books: ['NCERT'],
  ch: [
  ],
};

export const FND_QUANT_LESSONS: Record<string, string> = {};
void L;
