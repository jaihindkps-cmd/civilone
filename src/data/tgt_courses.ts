/** UPESSC TGT Social Science courses + lessons, one file per section so writers never collide. */
import { TGT_GEO_COURSE, TGT_GEO_LESSONS } from './tgt_geo';
import { TGT_HIST_COURSE, TGT_HIST_LESSONS } from './tgt_hist';
import { TGT_ECO_COURSE, TGT_ECO_LESSONS } from './tgt_eco';
import { TGT_CIV_COURSE, TGT_CIV_LESSONS } from './tgt_civ';
export { TGT_GEO_COURSE, TGT_HIST_COURSE, TGT_ECO_COURSE, TGT_CIV_COURSE };
export const TGT_LESSONS: Record<string, string> = { ...keyed('tgt-geo', TGT_GEO_LESSONS), ...keyed('tgt-hist', TGT_HIST_LESSONS), ...keyed('tgt-eco', TGT_ECO_LESSONS), ...keyed('tgt-civ', TGT_CIV_LESSONS) };
/** Lessons files are keyed by chapter number ("1", "2" …) so authors need no prefixes; ids become tgt-geo-1 etc. */
function keyed(course: string, m: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [`${course}-${k}`, v]));
}
