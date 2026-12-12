/** UPESSC TGT Social Science (code 09) — Civics (Political Science). Original Hinglish notes. Chapter string format: 'Title ~ short note ~ key facts (;-separated) ~ exam tip'. */
import { L } from './lessonfmt';
import type { Level } from './library';
import type { SubjectId } from './subjects';

export const TGT_CIV_COURSE: { id: string; level: Level; name: string; hi: string; icon: string; s?: SubjectId; books: string[]; ch: string[] } = {
  id: 'tgt-civ', level: 'exam', name: 'TGT SST: Civics (Political Science)', hi: 'नागरिक शास्त्र (TGT)', icon: '🏛', s: 'polity', books: ['NCERT (6–12)'],
  ch: [
    'Basic concepts ~ (लिखा जाना बाकी) ~ ~ ',
    'Political thinkers ~ (लिखा जाना बाकी) ~ ~ ',
    'Forms and organs of government ~ (लिखा जाना बाकी) ~ ~ ',
    'Freedom-movement leaders (political thought) ~ (लिखा जाना बाकी) ~ ~ ',
    'Indian Constitution: rights and principles ~ (लिखा जाना बाकी) ~ ~ ',
    'Union, state, local government ~ (लिखा जाना बाकी) ~ ~ ',
    'Democracy in practice ~ (लिखा जाना बाकी) ~ ~ ',
  ],
};

export const TGT_CIV_LESSONS: Record<string, string> = {};
void L;
