/** Pure helpers for the optional Hindi question text (A6). No React, no I/O. */
import { HINDI_Q } from './hindi_q';

export interface HindiView { q: string; o: string[] }
interface QLike { id: string; o: string[]; a: number; a0?: number }

/**
 * Hindi text for a question, with options re-ordered to match the (shuffled) English options.
 * questions.ts swaps the authored correct position `a0` with the target position `a`; the same
 * swap is applied here, so the correct answer stays correct. Returns null when no usable Hindi exists
 * (caller falls back to English silently).
 */
export function hindiFor(q: QLike, map: Record<string, { q: string; o: string[]; a: number }> = HINDI_Q): HindiView | null {
  const h = map[q.id];
  if (!h || !h.q || !Array.isArray(h.o) || h.o.length !== q.o.length || h.o.length !== 4) return null;
  const a0 = q.a0 ?? q.a;
  if (h.a !== a0) return null;                      // stale entry: authored answer changed, refuse rather than mislead
  const o = [...h.o];
  if (a0 !== q.a) [o[a0], o[q.a]] = [o[q.a], o[a0]];
  return { q: h.q, o };
}

/** Text to show: Hindi when the flag is on and a translation exists, otherwise the English text. */
export function shownQuestion<T extends QLike & { q: string }>(q: T, hindi: boolean, map?: Record<string, { q: string; o: string[]; a: number }>): { q: string; o: string[]; hi: boolean } {
  const h = hindi ? hindiFor(q, map) : null;
  return h ? { q: h.q, o: h.o, hi: true } : { q: q.q, o: q.o, hi: false };
}
