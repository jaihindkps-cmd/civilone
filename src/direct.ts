/**
 * Direct AI mode: the app calls the Claude API with the user's OWN key (kept only on this phone,
 * never in backup or cloud sync). Use when no CivilOne server is deployed. Pure helpers here are unit-tested.
 */
export const DIRECT_MODEL = 'claude-sonnet-5-5';
export const DIRECT_URL = 'https://api.anthropic.com/v1/messages';

export const MCQ_SYSTEM = `You write exam-quality multiple-choice questions for Indian competitive exams (GATE, ESE, SSC JE, State AE/JE, UPSC CSE Prelims GS and CSAT).
Return ONLY a JSON array, no prose. Each item: {"q": string, "o": [4 strings], "a": index 0-3 of the single correct option, "e": short explanation in Hindi-English, "t": topic}.
Rules: exactly one correct option; plausible distractors; numerical questions must have verified arithmetic; facts must be standard and stable (no uncertain current figures); UPSC questions may use statement format ("Consider the following statements…"); no ambiguity.`;

export type Item = { q: string; o: string[]; a: number; e: string; t: string };

export function mcqPrompt(p: { subject: string; topic: string; count: number; level: number; exam: string }) {
  const n = Math.min(10, Math.max(1, Number(p.count) || 5));
  return { n, text: `Exam: ${String(p.exam || 'GATE CE').slice(0, 60)}\nSubject: ${String(p.subject).slice(0, 80)}\nTopic: ${String(p.topic || 'mixed').slice(0, 120)}\nDifficulty: ${['easy', 'medium', 'hard'][Math.min(2, Math.max(0, (Number(p.level) || 2) - 1))]}\nWrite ${n} questions.` };
}

/** Same validation as the server: exactly 4 distinct options, one integer answer 0–3, explanation present. */
export function validateMcq(raw: string, n: number): Item[] {
  const s = raw.indexOf('['), e = raw.lastIndexOf(']');
  if (s < 0 || e < s) return [];
  let arr: unknown;
  try { arr = JSON.parse(raw.slice(s, e + 1)); } catch { return []; }
  return (Array.isArray(arr) ? arr : []).filter((x: any) => x && typeof x.q === 'string' && x.q.length > 8 && Array.isArray(x.o) && x.o.length === 4
    && x.o.every((o: unknown) => typeof o === 'string' && o.trim()) && new Set(x.o.map((o: string) => o.trim().toLowerCase())).size === 4
    && Number.isInteger(x.a) && x.a >= 0 && x.a <= 3 && typeof x.e === 'string')
    .slice(0, n).map((x: any) => ({ q: x.q.trim(), o: x.o.map((o: string) => o.trim()), a: x.a, e: x.e.trim(), t: typeof x.t === 'string' ? x.t.slice(0, 80) : '' }));
}

export const looksLikeKey = (k: string) => /^sk-ant-[A-Za-z0-9_\-]{20,}$/.test(k.trim());

export async function claudeDirect(key: string, system: string, messages: { role: 'user' | 'assistant'; content: string }[], maxTokens = 3000): Promise<string> {
  const r = await fetch(DIRECT_URL, {
    method: 'POST',
    headers: { 'x-api-key': key.trim(), 'anthropic-version': '2023-06-01', 'content-type': 'application/json', 'anthropic-dangerous-direct-browser-access': 'true' },
    body: JSON.stringify({ model: DIRECT_MODEL, max_tokens: maxTokens, system, messages: messages.slice(-12).map((m) => ({ role: m.role, content: m.content.slice(0, 20000) })) }),
  });
  const j: any = await r.json().catch(() => ({}));
  if (!r.ok) {
    if (r.status === 401) throw new Error('API key गलत है या रद्द हो चुकी है');
    if (r.status === 429) throw new Error('AI सीमा पूरी हो गई, थोड़ी देर बाद कोशिश करें');
    throw new Error(j?.error?.message || `AI error ${r.status}`);
  }
  return (j.content || []).map((b: any) => b.text || '').join('');
}
