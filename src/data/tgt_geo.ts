/** UPESSC TGT Social Science (code 09) — Geography. Original Hinglish notes. Chapter string format: 'Title ~ short note ~ key facts (;-separated) ~ exam tip'. */
import { L } from './lessonfmt';
import type { Level } from './library';
import type { SubjectId } from './subjects';

export const TGT_GEO_COURSE: { id: string; level: Level; name: string; hi: string; icon: string; s?: SubjectId; books: string[]; ch: string[] } = {
  id: 'tgt-geo', level: 'exam', name: 'TGT SST: Geography', hi: 'भूगोल (TGT)', icon: '🌍', s: 'geog', books: ['NCERT (6–12)'],
  ch: [
    'Earth and the solar system ~ (लिखा जाना बाकी) ~ ~ ',
    'Lithosphere and landforms ~ (लिखा जाना बाकी) ~ ~ ',
    'Atmosphere and climate ~ (लिखा जाना बाकी) ~ ~ ',
    'Oceans ~ (लिखा जाना बाकी) ~ ~ ',
    'Biosphere and human geography ~ (लिखा जाना बाकी) ~ ~ ',
    'Economic geography of the world ~ (लिखा जाना बाकी) ~ ~ ',
    'India: location, relief, drainage, climate ~ (लिखा जाना बाकी) ~ ~ ',
    'India: soils, vegetation, hazards, resources ~ (लिखा जाना बाकी) ~ ~ ',
    'India: industry, population, transport, trade ~ (लिखा जाना बाकी) ~ ~ ',
  ],
};

export const TGT_GEO_LESSONS: Record<string, string> = {};
void L;
