/** Competitive-exam foundation courses (SSC, Bank, Railway, TET, PCS, Police): one file per subject so writers never collide. */
import { FND_QUANT_COURSE, FND_QUANT_LESSONS } from './fnd_quant';
import { FND_ENGLISH_COURSE, FND_ENGLISH_LESSONS } from './fnd_english';
import { FND_HINDI_COURSE, FND_HINDI_LESSONS } from './fnd_hindi';
import { FND_CDP_COURSE, FND_CDP_LESSONS } from './fnd_cdp';
import { FND_COMPUTER_COURSE, FND_COMPUTER_LESSONS } from './fnd_computer';
export const FND_RAW = [FND_QUANT_COURSE, FND_ENGLISH_COURSE, FND_HINDI_COURSE, FND_CDP_COURSE, FND_COMPUTER_COURSE];
export const FND_LESSONS: Record<string, string> = { ...keyed('fnd-quant', FND_QUANT_LESSONS), ...keyed('fnd-english', FND_ENGLISH_LESSONS), ...keyed('fnd-hindi', FND_HINDI_LESSONS), ...keyed('fnd-cdp', FND_CDP_LESSONS), ...keyed('fnd-computer', FND_COMPUTER_LESSONS) };
function keyed(course: string, m: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [`${course}-${k}`, v]));
}
