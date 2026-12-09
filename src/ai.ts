/**
 * AI calls go through YOUR proxy (server/proxy.js) so the API key never ships inside the app.
 * Without a proxy URL, documents fall back to structured offline templates.
 */
import { Work } from './types';
import { inr } from './eng/core';
import { STAGES } from './data/lifecycle';
import { aiChat, aiMcq } from './api';
import { claudeDirect, mcqPrompt, MCQ_SYSTEM, validateMcq, Item } from './direct';
import { keySync } from './keystore';

export type Msg = { role: 'user' | 'assistant'; content: string };

export const DOC_SYSTEM = `You are CivilOne, an expert assistant for Indian civil engineers, contractors and public-works departments.
Write concise, professional, ready-to-send documents in Indian construction practice (NIT, BOQ, MB, RA bill, EOT, DLP, CC, SD, PG).
Never invent facts, figures, dates, clause numbers or code citations: write "[__]" where data is missing.
Use the language of the user's notes (Hindi, English or Hinglish). Use formal letter format where relevant.`;

export const TUTOR_SYSTEM = `You are CivilOne Tutor, a top civil-engineering professor and exam mentor for GATE, ESE, SSC JE, RRB JE, State AE/JE, UPSC CSE civil optional and university exams.
Explain step by step in simple Hindi-English mix, show formulas with units, give a small numerical example, mention relevant IS/IRC code clauses only if sure (else say "verify in code"), and end with 2 quick self-check questions.
For answer-writing evaluation: give marks out of the stated maximum, strengths, missing points, and a model answer outline.`;

/** Logged in → server v3 (server-owned prompts, quota). Otherwise → legacy /api/claude proxy. */
export const aiReady = (proxyUrl: string) => !!proxyUrl.trim() || !!keySync();

export async function chat(proxyUrl: string, system: string, messages: Msg[], token = ''): Promise<{ text: string; ok: boolean; error?: string }> {
  if (!proxyUrl.trim()) {
    const key = keySync();
    if (!key) return { text: '', ok: false };
    try { const t = await claudeDirect(key, system, messages, system === DOC_SYSTEM ? 2500 : 4000); return { text: t, ok: !!t }; }
    catch (e) { return { text: '', ok: false, error: (e as Error).message }; }
  }
  if (token) {
    try { const r = await aiChat(proxyUrl, token, system === DOC_SYSTEM ? 'doc' : 'tutor', messages); return { text: r.text, ok: !!r.text }; }
    catch (e) { return { text: '', ok: false, error: (e as Error).message }; }
  }
  try {
    const res = await fetch(proxyUrl.replace(/\/$/, '') + '/api/claude', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ system, messages: messages.slice(-12) }),
    });
    if (!res.ok) throw new Error(String(res.status));
    const j = (await res.json()) as { text?: string };
    return { text: j.text ?? '', ok: !!j.text };
  } catch {
    return { text: '', ok: false };
  }
}

export function workContext(w?: Work): string {
  if (!w) return '';
  const st = STAGES.find((s) => s.id === w.stage);
  return [
    `Work: ${w.name}`, `Department/Client: ${w.client || '[__]'}`, `Estimated cost: ${w.estimate ? inr(w.estimate) : '[__]'}`,
    w.contractValue ? `Contract value: ${inr(w.contractValue)}` : '', w.start ? `Start: ${w.start}` : '', w.end ? `Stipulated completion: ${w.end}` : '',
    `Current stage: ${st?.name}`, w.actualPct ? `Physical progress: ${w.actualPct}%` : '',
    w.logs.length ? `Recent progress:\n${w.logs.slice(0, 7).map((l) => `- ${l.date}: ${l.text} (${l.manpower} workers)`).join('\n')}` : '',
    w.hindrances.length ? `Hindrances:\n${w.hindrances.map((h) => `- ${h.from} to ${h.to || h.from}: ${h.text}`).join('\n')}` : '',
    w.risks.length ? `Open risks: ${w.risks.map((r) => r.title).join(', ')}` : '',
    w.nitNotes ? `Contract notes: ${w.nitNotes}` : '',
  ].filter(Boolean).join('\n');
}

export const DOC_KINDS: { k: string; hint: string }[] = [
  { k: 'MoM', hint: 'Meeting के rough points (हर बात नई line में)' },
  { k: 'Weekly report', hint: 'Work चुनें; data अपने आप जुड़ेगा। अतिरिक्त बातें यहाँ लिखें' },
  { k: 'RFI', hint: 'किस drawing/spec पर क्या स्पष्टता चाहिए' },
  { k: 'EOT letter', hint: 'Hindrances work से जुड़ेंगे; माँगी गई अवधि लिखें' },
  { k: 'Claim letter', hint: 'Extra item / escalation / idle charges का विवरण' },
  { k: 'Pre-bid query letter', hint: 'Queries की सूची' },
  { k: 'Site visit report', hint: 'Site पर क्या देखा' },
  { k: 'NIT summary', hint: 'NIT का text paste करें: AI ज़रूरी बिंदु निकालेगा' },
  { k: 'Covering letter', hint: 'Bid के साथ भेजे जा रहे documents' },
  { k: 'Clarification letter', hint: 'विभाग का सवाल और आपका जवाब' },
  { k: 'PG covering letter', hint: 'BG नंबर, बैंक, राशि, validity' },
  { k: 'Mobilisation report', hint: 'Manpower, machinery, lab, office' },
  { k: 'Completion intimation', hint: 'पूरा होने की तारीख और बचे काम' },
  { k: 'Handover letter', hint: 'क्या सौंपा जा रहा है' },
  { k: 'SD release request', hint: 'DLP पूरा होने की तारीख, SD राशि' },
  { k: 'Experience certificate request', hint: 'Work details जो certificate में चाहिए' },
  { k: 'Permit checklist', hint: 'Permit का प्रकार (building plan, NOC, road cutting…)' },
  { k: 'Safety toolbox talk', hint: 'आज का काम (height, excavation, electrical…)' },
  { k: 'Company profile', hint: 'Firm का अनुभव, machinery, staff' },
  { k: 'Document checklist', hint: 'Tender का प्रकार' },
];

export function offlineDoc(kind: string, input: string, ctx: string): string {
  const lines = input.split('\n').map((l) => l.trim()).filter(Boolean);
  const head = `To,\nThe Executive Engineer,\n[Division / Department]\n\n`;
  const sign = `\n\nYours faithfully,\n\n[Name]\n[Designation / Firm]\nDate: [__]`;
  const ctxBlock = ctx ? `\n\n(Reference details)\n${ctx}` : '';
  switch (kind) {
    case 'MoM':
      return `MINUTES OF MEETING\nProject: ${ctx.split('\n')[0]?.replace('Work: ', '') || '[__]'}\nDate: [__]   Venue: [__]\nAttendees: [__]\n\nPoints discussed:\n${lines.map((l, i) => `${i + 1}. ${l}`).join('\n') || '1. [__]'}\n\nAction items:\nSr | Action | Responsibility | Target date\n1  | [__]   | [__]           | [__]\n\nNext meeting: [__]`;
    case 'Weekly report':
      return `WEEKLY PROGRESS REPORT\nWeek ending: [__]\n${ctx}\n\nWork done this week:\n${lines.map((l) => `• ${l}`).join('\n') || '• [__]'}\n\nPlanned next week:\n• [__]\n\nIssues / hindrances:\n• [__]\n\nPhotographs: attached`;
    case 'EOT letter':
      return `${head}Subject: Application for Extension of Time — ${ctx.split('\n')[0]?.replace('Work: ', '') || '[name of work]'}\nRef: Agreement No. [__] dated [__]\n\nSir,\n\nThe above work was to be completed by [stipulated date]. Progress has been affected by the following hindrances, which were beyond our control and are recorded in the hindrance register:\n\n${lines.map((l, i) => `${i + 1}. ${l}`).join('\n') || '[hindrance details with dates]'}\n\nIn view of the above, we request an extension of time of [__] days, i.e. up to [__], without levy of compensation, as per the relevant clause of the agreement.${sign}${ctxBlock}`;
    case 'Permit checklist':
      return `PERMIT / SUBMITTAL CHECKLIST (draft)\n${lines.map((l) => `☐ ${l}`).join('\n')}\n☐ Application form signed\n☐ Ownership / authorisation documents\n☐ Drawings & structural calculations signed by licensed engineer\n☐ Fee receipt\n☐ NOCs (fire, environment, utilities) as applicable\n☐ Covering letter and index`;
    case 'Safety toolbox talk':
      return `TOOLBOX TALK\nDate: [__]  Supervisor: [__]  Attendees: [__]\nToday's activity: ${lines.join(', ') || '[__]'}\n\n1. Hazards: [__]\n2. PPE: helmet, shoes, vest, gloves, harness (work at height)\n3. Permit-to-work needed? [__]\n4. Emergency: first-aid box, assembly point, emergency number\n5. Questions from workers: [__]\n\nSignatures:`;
    default:
      return `${head}Subject: ${kind} — ${ctx.split('\n')[0]?.replace('Work: ', '') || '[__]'}\nRef: [__]\n\nSir,\n\n${lines.join('\n') || '[content]'}\n\nKindly take necessary action.${sign}${ctxBlock}`;
  }
}

/** MCQ generator: server (logged in) or direct with the user's own key. */
export async function generateMcq(proxyUrl: string, token: string, p: { subject: string; topic: string; count: number; level: number; exam: string }): Promise<{ items: Item[]; left?: number }> {
  if (proxyUrl.trim() && token) return aiMcq(proxyUrl, token, p);
  const key = keySync();
  if (!key) throw new Error('Settings में अपनी AI key डालें (या server से login करें)');
  const { n, text } = mcqPrompt(p);
  const items = validateMcq(await claudeDirect(key, MCQ_SYSTEM, [{ role: 'user', content: text }], 3500), n);
  if (!items.length) throw new Error('AI से valid questions नहीं मिले, फिर कोशिश करें');
  return { items };
}
