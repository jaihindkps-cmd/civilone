/** UPESSC TGT Social Science (code 09) — Economics. Original Hinglish notes. Chapter string format: 'Title ~ short note ~ key facts (;-separated) ~ exam tip'. */
import { L } from './lessonfmt';
import type { Level } from './library';
import type { SubjectId } from './subjects';

export const TGT_ECO_COURSE: { id: string; level: Level; name: string; hi: string; icon: string; s?: SubjectId; books: string[]; ch: string[] } = {
  id: 'tgt-eco', level: 'exam', name: 'TGT SST: Economics', hi: 'अर्थशास्त्र (TGT)', icon: '💹', s: 'economy', books: ['NCERT (6–12)'],
  ch: [
    'Economic theory, consumer, producer ~ (लिखा जाना बाकी) ~ ~ ',
    'Markets, distribution, money and banking ~ (लिखा जाना बाकी) ~ ~ ',
    'Public finance, trade, institutions ~ (लिखा जाना बाकी) ~ ~ ',
    'Indian economy and development ~ (लिखा जाना बाकी) ~ ~ ',
  ],
};

export const TGT_ECO_LESSONS: Record<string, string> = {};
void L;
