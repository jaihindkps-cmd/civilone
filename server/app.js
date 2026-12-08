// CivilOne backend v3 — zero npm dependencies (Node ≥ 22.13: node:sqlite, crypto, http).
// Features: accounts (scrypt + signed tokens), cloud sync with revision/conflict detection,
// server-owned AI prompts (documents, tutor, MCQ generator with JSON validation), per-user AI quota,
// per-IP rate limiting, legacy /api/claude for older app versions.
'use strict';
const http = require('node:http');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const PROMPTS = {
  doc: `You are CivilOne, an expert assistant for Indian civil engineers, contractors and public-works departments.
Write concise, professional, ready-to-send documents in Indian construction practice (NIT, BOQ, MB, RA bill, EOT, DLP, CC, SD, PG).
Never invent facts, figures, dates, clause numbers or code citations: write "[__]" where data is missing.
Use the language of the user's notes (Hindi, English or Hinglish). Use formal letter format where relevant.`,
  tutor: `You are CivilOne Tutor, a top civil-engineering professor and exam mentor for GATE, ESE, SSC JE, RRB JE, State AE/JE, UPSC CSE civil optional and university exams.
Explain step by step in simple Hindi-English mix, show formulas with units, give a small numerical example, mention IS/IRC clauses only if sure (else say "verify in code"), and end with 2 quick self-check questions.
For answer-writing evaluation: give marks out of the stated maximum, strengths, missing points, and a model answer outline.`,
  mcq: `You write exam-quality multiple-choice questions for Indian civil-engineering competitive exams (GATE, ESE, SSC JE, State AE/JE).
Return ONLY a JSON array, no prose. Each item: {"q": string, "o": [4 strings], "a": index 0-3 of the single correct option, "e": short explanation in Hindi-English with formula/values, "t": topic}.
Rules: exactly one correct option; plausible distractors; numerical questions must have verified arithmetic; use standard IS/IRC values only when certain; no ambiguity.`,
};

function createApp(cfg = {}) {
  const C = {
    dbPath: cfg.dbPath ?? process.env.DB_PATH ?? 'civilone.db',
    secret: cfg.secret ?? process.env.JWT_SECRET ?? '',
    apiKey: cfg.apiKey ?? process.env.ANTHROPIC_API_KEY ?? '',
    apiBase: (cfg.apiBase ?? process.env.ANTHROPIC_BASE_URL ?? 'https://api.anthropic.com').replace(/\/$/, ''),
    model: cfg.model ?? process.env.CLAUDE_MODEL ?? 'claude-sonnet-5-5',
    aiDaily: Number(cfg.aiDaily ?? process.env.AI_DAILY_LIMIT ?? 100),
    appToken: cfg.appToken ?? process.env.APP_TOKEN ?? '',
    maxState: Number(cfg.maxState ?? process.env.MAX_STATE_BYTES ?? 8 * 1024 * 1024),
    ipPerMin: Number(cfg.ipPerMin ?? process.env.IP_PER_MIN ?? 120),
  };
  if (!C.secret) {
    C.secret = crypto.randomBytes(32).toString('hex');
    if (!cfg.quiet) console.warn('⚠ JWT_SECRET not set: using a random secret (logins reset on restart). Set JWT_SECRET in production.');
  }

  const db = new DatabaseSync(C.dbPath);
  db.exec(`PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT, salt TEXT NOT NULL, hash TEXT NOT NULL, created INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS states (user_id TEXT PRIMARY KEY, rev INTEGER NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL, device TEXT);
    CREATE TABLE IF NOT EXISTS ai_usage (user_id TEXT NOT NULL, day TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (user_id, day));`);
  const q = {
    userByEmail: db.prepare('SELECT * FROM users WHERE email = ?'),
    userById: db.prepare('SELECT id, email, name, created FROM users WHERE id = ?'),
    addUser: db.prepare('INSERT INTO users (id, email, name, salt, hash, created) VALUES (?, ?, ?, ?, ?, ?)'),
    userFull: db.prepare('SELECT * FROM users WHERE id = ?'),
    setPw: db.prepare('UPDATE users SET salt = ?, hash = ? WHERE id = ?'),
    delUser: db.prepare('DELETE FROM users WHERE id = ?'),
    delState: db.prepare('DELETE FROM states WHERE user_id = ?'),
    delUsage: db.prepare('DELETE FROM ai_usage WHERE user_id = ?'),
    getState: db.prepare('SELECT rev, data, updated, device FROM states WHERE user_id = ?'),
    putState: db.prepare('INSERT INTO states (user_id, rev, data, updated, device) VALUES (?, ?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET rev = excluded.rev, data = excluded.data, updated = excluded.updated, device = excluded.device'),
    usage: db.prepare('SELECT n FROM ai_usage WHERE user_id = ? AND day = ?'),
    bump: db.prepare('INSERT INTO ai_usage (user_id, day, n) VALUES (?, ?, 1) ON CONFLICT(user_id, day) DO UPDATE SET n = n + 1'),
  };

  /* ---------- auth helpers ---------- */
  const b64u = (b) => Buffer.from(b).toString('base64url');
  const sign = (payload) => { const p = b64u(JSON.stringify(payload)); return `${p}.${crypto.createHmac('sha256', C.secret).update(p).digest('base64url')}`; };
  const verify = (tok) => {
    if (!tok || typeof tok !== 'string' || !tok.includes('.')) return null;
    const [p, s] = tok.split('.');
    const exp = crypto.createHmac('sha256', C.secret).update(p).digest('base64url');
    if (s.length !== exp.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(exp))) return null;
    try { const d = JSON.parse(Buffer.from(p, 'base64url').toString()); return d.exp > Date.now() ? d : null; } catch { return null; }
  };
  const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString('hex');
  const issue = (u) => ({ token: sign({ uid: u.id, exp: Date.now() + 90 * 864e5 }), user: { id: u.id, email: u.email, name: u.name } });

  /* ---------- rate limit ---------- */
  const hits = new Map();
  const limited = (ip) => {
    const now = Date.now(), arr = (hits.get(ip) || []).filter((t) => now - t < 60000);
    arr.push(now); hits.set(ip, arr);
    if (hits.size > 5000) for (const [k, v] of hits) if (!v.length || now - v[v.length - 1] > 60000) hits.delete(k);
    return arr.length > C.ipPerMin;
  };

  /* ---------- Claude ---------- */
  async function claude(system, messages, maxTokens = 2000) {
    if (!C.apiKey) throw Object.assign(new Error('AI not configured on server'), { status: 503 });
    const r = await fetch(`${C.apiBase}/v1/messages`, {
      method: 'POST',
      headers: { 'x-api-key': C.apiKey, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: C.model, max_tokens: maxTokens, system, messages }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j?.error?.message || `AI error ${r.status}`), { status: 502 });
    return (j.content || []).map((b) => b.text || '').join('');
  }
  const cleanMsgs = (m) => (Array.isArray(m) ? m : []).filter((x) => x && (x.role === 'user' || x.role === 'assistant') && typeof x.content === 'string')
    .slice(-12).map((x) => ({ role: x.role, content: x.content.slice(0, 20000) }));
  function quota(uid) {
    const day = new Date().toISOString().slice(0, 10);
    const n = q.usage.get(uid, day)?.n ?? 0;
    if (n >= C.aiDaily) throw Object.assign(new Error(`आज की AI सीमा (${C.aiDaily}) पूरी हो गई`), { status: 429 });
    q.bump.run(uid, day);
    return C.aiDaily - n - 1;
  }
  function validateMcq(raw, n) {
    const s = raw.indexOf('['), e = raw.lastIndexOf(']');
    if (s < 0 || e < s) return [];
    let arr; try { arr = JSON.parse(raw.slice(s, e + 1)); } catch { return []; }
    return (Array.isArray(arr) ? arr : []).filter((x) => x && typeof x.q === 'string' && x.q.length > 8 && Array.isArray(x.o) && x.o.length === 4
      && x.o.every((o) => typeof o === 'string' && o.trim()) && new Set(x.o.map((o) => o.trim().toLowerCase())).size === 4
      && Number.isInteger(x.a) && x.a >= 0 && x.a <= 3 && typeof x.e === 'string')
      .slice(0, n).map((x) => ({ q: x.q.trim(), o: x.o.map((o) => o.trim()), a: x.a, e: x.e.trim(), t: typeof x.t === 'string' ? x.t.slice(0, 80) : '' }));
  }

  /* ---------- http plumbing ---------- */
  const send = (res, code, obj) => { res.writeHead(code, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(obj)); };
  async function body(req, limit) {
    let size = 0; const chunks = [];
    for await (const c of req) { size += c.length; if (size > limit) throw Object.assign(new Error('Payload too large'), { status: 413 }); chunks.push(c); }
    if (!size) return {};
    try { return JSON.parse(Buffer.concat(chunks).toString()); } catch { throw Object.assign(new Error('Invalid JSON'), { status: 400 }); }
  }
  const authed = (req) => {
    const h = req.headers.authorization || '';
    const d = verify(h.startsWith('Bearer ') ? h.slice(7) : '');
    if (!d) throw Object.assign(new Error('Login ज़रूरी है'), { status: 401 });
    const u = q.userById.get(d.uid);
    if (!u) throw Object.assign(new Error('User नहीं मिला'), { status: 401 });
    return u;
  };

  const routes = {
    'GET /api/health': async () => ({ ok: true, ai: !!C.apiKey, version: 3 }),
    'POST /api/auth/register': async (req) => {
      const { email, password, name } = await body(req, 10000);
      const em = String(email || '').trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) throw Object.assign(new Error('सही email डालें'), { status: 400 });
      if (String(password || '').length < 8) throw Object.assign(new Error('Password कम से कम 8 अक्षर'), { status: 400 });
      if (q.userByEmail.get(em)) throw Object.assign(new Error('यह email पहले से registered है'), { status: 409 });
      const salt = crypto.randomBytes(16).toString('hex');
      const u = { id: crypto.randomUUID(), email: em, name: String(name || '').slice(0, 80) };
      q.addUser.run(u.id, u.email, u.name, salt, hashPw(String(password), salt), Date.now());
      return issue(u);
    },
    'POST /api/auth/login': async (req) => {
      const { email, password } = await body(req, 10000);
      const u = q.userByEmail.get(String(email || '').trim().toLowerCase());
      const ok = u && crypto.timingSafeEqual(Buffer.from(hashPw(String(password || ''), u.salt), 'hex'), Buffer.from(u.hash, 'hex'));
      if (!ok) throw Object.assign(new Error('Email या password गलत'), { status: 401 });
      return issue(u);
    },
    'GET /api/me': async (req) => ({ user: authed(req) }),
    'POST /api/auth/password': async (req) => {
      const u = authed(req);
      const { oldPassword, newPassword } = await body(req, 10000);
      const full = q.userFull.get(u.id);
      if (!crypto.timingSafeEqual(Buffer.from(hashPw(String(oldPassword || ''), full.salt), 'hex'), Buffer.from(full.hash, 'hex'))) throw Object.assign(new Error('पुराना password गलत है'), { status: 401 });
      if (String(newPassword || '').length < 8) throw Object.assign(new Error('नया password कम से कम 8 अक्षर'), { status: 400 });
      const salt = crypto.randomBytes(16).toString('hex');
      q.setPw.run(salt, hashPw(String(newPassword), salt), u.id);
      return { ok: true };
    },
    // Permanent account + data deletion (required by app-store policies)
    'POST /api/account/delete': async (req) => {
      const u = authed(req);
      const { password } = await body(req, 10000);
      const full = q.userFull.get(u.id);
      if (!crypto.timingSafeEqual(Buffer.from(hashPw(String(password || ''), full.salt), 'hex'), Buffer.from(full.hash, 'hex'))) throw Object.assign(new Error('Password गलत है'), { status: 401 });
      q.delState.run(u.id); q.delUsage.run(u.id); q.delUser.run(u.id);
      return { ok: true, deleted: true };
    },
    'GET /api/state': async (req) => {
      const u = authed(req);
      const s = q.getState.get(u.id);
      return s ? { rev: s.rev, updated: s.updated, device: s.device, data: JSON.parse(s.data) } : { rev: 0, updated: 0, data: null };
    },
    'PUT /api/state': async (req) => {
      const u = authed(req);
      const { baseRev, data, device, force } = await body(req, C.maxState);
      if (!data || typeof data !== 'object') throw Object.assign(new Error('data missing'), { status: 400 });
      const cur = q.getState.get(u.id);
      const curRev = cur?.rev ?? 0;
      if (!force && Number(baseRev) !== curRev) return { conflict: true, rev: curRev, updated: cur?.updated, device: cur?.device, data: cur ? JSON.parse(cur.data) : null };
      const rev = curRev + 1, updated = Date.now();
      q.putState.run(u.id, rev, JSON.stringify(data), updated, String(device || '').slice(0, 60));
      return { rev, updated };
    },
    'POST /api/ai/chat': async (req) => {
      const u = authed(req);
      const { kind, messages } = await body(req, 200000);
      const sys = PROMPTS[kind === 'doc' ? 'doc' : 'tutor'];
      const msgs = cleanMsgs(messages);
      if (!msgs.length || msgs[msgs.length - 1].role !== 'user') throw Object.assign(new Error('messages invalid'), { status: 400 });
      const left = quota(u.id);
      return { text: await claude(sys, msgs, kind === 'doc' ? 2500 : 4000), left };
    },
    'POST /api/ai/mcq': async (req) => {
      const u = authed(req);
      const { subject, topic, count, level, exam } = await body(req, 10000);
      const n = Math.min(10, Math.max(1, Number(count) || 5));
      const left = quota(u.id);
      const prompt = `Exam: ${String(exam || 'GATE CE').slice(0, 60)}\nSubject: ${String(subject || '').slice(0, 80)}\nTopic: ${String(topic || 'mixed').slice(0, 120)}\nDifficulty: ${['easy', 'medium', 'hard'][Math.min(2, Math.max(0, (Number(level) || 2) - 1))]}\nWrite ${n} questions.`;
      const items = validateMcq(await claude(PROMPTS.mcq, [{ role: 'user', content: prompt }], 3500), n);
      if (!items.length) throw Object.assign(new Error('AI से valid questions नहीं मिले, फिर कोशिश करें'), { status: 502 });
      return { items, left };
    },
    // Legacy endpoint (app v2): unauthenticated unless APP_TOKEN set
    'POST /api/claude': async (req) => {
      if (C.appToken && req.headers['x-app-token'] !== C.appToken) throw Object.assign(new Error('unauthorized'), { status: 401 });
      const { system, messages, prompt } = await body(req, 200000);
      const msgs = cleanMsgs(messages?.length ? messages : [{ role: 'user', content: String(prompt || '') }]);
      if (!msgs.length) throw Object.assign(new Error('empty'), { status: 400 });
      return { text: await claude(String(system || PROMPTS.tutor).slice(0, 8000), msgs) };
    },
  };

  const server = http.createServer(async (req, res) => {
    res.setHeader('access-control-allow-origin', '*');
    res.setHeader('access-control-allow-headers', 'content-type, authorization, x-app-token');
    res.setHeader('access-control-allow-methods', 'GET, POST, PUT, OPTIONS');
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '';
    if (limited(ip)) return send(res, 429, { error: 'बहुत ज़्यादा requests, थोड़ी देर बाद' });
    const h = routes[`${req.method} ${(req.url || '').split('?')[0]}`];
    if (!h) return send(res, 404, { error: 'not found' });
    try { send(res, 200, await h(req)); }
    catch (e) { const st = e.status || 500; if (st === 500 && !cfg.quiet) console.error(e); send(res, st, { error: st === 500 ? 'server error' : e.message }); }
  });
  return { server, db, close: () => { server.close(); db.close(); } };
}

module.exports = { createApp, PROMPTS };
