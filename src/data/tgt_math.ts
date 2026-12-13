/** UP TGT गणित course: 14 chapters (one per syllabus unit), written in three parts. */
import type { Level } from './library';
import type { SubjectId } from './subjects';
import { MATH_A_CH, MATH_A_LESSONS } from './tgt_math_a';
import { MATH_B_CH, MATH_B_LESSONS } from './tgt_math_b';
import { MATH_C_CH, MATH_C_LESSONS } from './tgt_math_c';

export const TGT_MATH_COURSE: { id: string; level: Level; name: string; hi: string; icon: string; s?: SubjectId; books: string[]; ch: string[] } = {
  id: 'tgt-math', level: 'exam', name: 'TGT: Mathematics', hi: 'गणित (TGT)', icon: '📐', s: 'math', books: ['NCERT गणित 9–12', 'B.Sc. गणित'],
  ch: [...MATH_A_CH, ...MATH_B_CH, ...MATH_C_CH],
};
const L: Record<string, string> = { ...MATH_A_LESSONS, ...MATH_B_LESSONS, ...MATH_C_LESSONS };
export const TGT_MATH_LESSONS: Record<string, string> = Object.fromEntries(Object.entries(L).map(([k, v]) => [`tgt-math-${k}`, v]));
