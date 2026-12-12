/** UPESSC TGT Social Science (code 09) — History. Original Hinglish notes. Chapter string format: 'Title ~ short note ~ key facts (;-separated) ~ exam tip'. */
import { L } from './lessonfmt';
import type { Level } from './library';
import type { SubjectId } from './subjects';

export const TGT_HIST_COURSE: { id: string; level: Level; name: string; hi: string; icon: string; s?: SubjectId; books: string[]; ch: string[] } = {
  id: 'tgt-hist', level: 'exam', name: 'TGT SST: History', hi: 'इतिहास (TGT)', icon: '📜', s: 'history', books: ['NCERT (6–12)'],
  ch: [
    'Prehistory, Indus and Vedic age ~ (लिखा जाना बाकी) ~ ~ ',
    'Religious and philosophical movements ~ (लिखा जाना बाकी) ~ ~ ',
    'Mauryan and post-Mauryan India ~ (लिखा जाना बाकी) ~ ~ ',
    'Gupta and post-Gupta India ~ (लिखा जाना बाकी) ~ ~ ',
    'Delhi Sultanate and early medieval India ~ (लिखा जाना बाकी) ~ ~ ',
    'Mughals, Rana Pratap, Shivaji ~ (लिखा जाना बाकी) ~ ~ ',
    'Modern India 1858-1958 ~ (लिखा जाना बाकी) ~ ~ ',
  ],
};

export const TGT_HIST_LESSONS: Record<string, string> = {};
void L;
