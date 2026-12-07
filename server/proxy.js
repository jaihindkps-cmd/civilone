// CivilOne AI proxy. Run:  ANTHROPIC_API_KEY=sk-ant-... node server/proxy.js
// Keeps your API key off the phone. Optional: APP_TOKEN=secret → app must send header x-app-token.
const http = require('http');
const MODEL = process.env.CLAUDE_MODEL || 'claude-sonnet-5-5';
const KEY = process.env.ANTHROPIC_API_KEY;
const TOKEN = process.env.APP_TOKEN || '';
if (!KEY) { console.error('ANTHROPIC_API_KEY set करें'); process.exit(1); }

const hits = new Map(); // naive rate limit: 30 req / 10 min per IP
function limited(ip) {
  const now = Date.now(), arr = (hits.get(ip) || []).filter((t) => now - t < 600000);
  arr.push(now); hits.set(ip, arr);
  return arr.length > 30;
}

http.createServer(async (req, res) => {
  res.setHeader('access-control-allow-origin', '*');
  res.setHeader('access-control-allow-headers', 'content-type, x-app-token');
  if (req.method === 'OPTIONS') return res.end();
  if (req.method !== 'POST' || req.url !== '/api/claude') { res.statusCode = 404; return res.end(); }
  if (TOKEN && req.headers['x-app-token'] !== TOKEN) { res.statusCode = 401; return res.end(); }
  if (limited(req.socket.remoteAddress || '')) { res.statusCode = 429; return res.end(); }
  let body = '';
  for await (const c of req) { body += c; if (body.length > 120000) { res.statusCode = 413; return res.end(); } }
  try {
    const { system, prompt, messages } = JSON.parse(body);
    const msgs = Array.isArray(messages) && messages.length
      ? messages.filter((m) => m && (m.role === 'user' || m.role === 'assistant')).map((m) => ({ role: m.role, content: String(m.content).slice(0, 20000) }))
      : [{ role: 'user', content: String(prompt || '').slice(0, 20000) }];
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: MODEL, max_tokens: 2000, system: String(system || '').slice(0, 8000), messages: msgs }),
    });
    const j = await r.json();
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ text: (j.content || []).map((b) => b.text || '').join('') }));
  } catch (e) { res.statusCode = 500; res.end(JSON.stringify({ error: 'proxy error' })); }
}).listen(process.env.PORT || 8787, () => console.log('CivilOne proxy on :' + (process.env.PORT || 8787)));
