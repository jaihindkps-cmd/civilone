'use strict';
const http = require('node:http');
const assert = require('node:assert');
const { createApp } = require('./app');

(async () => {
  // mock Anthropic
  let mode = 'ok';
  const mock = http.createServer((req, res) => {
    let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => {
      const j = JSON.parse(b);
      const isMcq = j.system.includes('JSON array');
      const text = isMcq ? (mode === 'bad' ? 'sorry' : 'Here: [{"q":"Ec of concrete as per IS 456?","o":["5000√fck","5700√fck","0.7√fck","2×10⁵"],"a":0,"e":"Ec = 5000√fck","t":"WSM vs LSM"},{"q":"dup options","o":["a","a","b","c"],"a":0,"e":"x"}]') : `echo:${j.messages.at(-1).content}`;
      res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ content: [{ type: 'text', text }] }));
    });
  }).listen(0);
  await new Promise((r) => mock.once('listening', r));
  const app = createApp({ dbPath: ':memory:', secret: 's3cret', apiKey: 'k', apiBase: `http://127.0.0.1:${mock.address().port}`, aiDaily: 3, quiet: true, ipPerMin: 1000 });
  app.server.listen(0); await new Promise((r) => app.server.once('listening', r));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  const call = async (method, path, body, tok) => {
    const r = await fetch(base + path, { method, headers: { 'content-type': 'application/json', ...(tok ? { authorization: `Bearer ${tok}` } : {}) }, body: body ? JSON.stringify(body) : undefined });
    return { s: r.status, j: await r.json() };
  };
  let pass = 0; const ok = (n, c) => { assert.ok(c, n); pass++; console.log('✓', n); };

  ok('health', (await call('GET', '/api/health')).j.ok === true);
  ok('bad email rejected', (await call('POST', '/api/auth/register', { email: 'x', password: '12345678' })).s === 400);
  ok('short password rejected', (await call('POST', '/api/auth/register', { email: 'a@b.in', password: '123' })).s === 400);
  const reg = await call('POST', '/api/auth/register', { email: 'Ram@Site.in', password: 'strongpass1', name: 'Ram' });
  ok('register', reg.s === 200 && reg.j.token);
  ok('duplicate email', (await call('POST', '/api/auth/register', { email: 'ram@site.in', password: 'strongpass1' })).s === 409);
  ok('wrong password', (await call('POST', '/api/auth/login', { email: 'ram@site.in', password: 'nope-nope' })).s === 401);
  const tok = (await call('POST', '/api/auth/login', { email: 'ram@site.in', password: 'strongpass1' })).j.token;
  ok('login', !!tok);
  ok('tampered token rejected', (await call('GET', '/api/me', null, tok.slice(0, -2) + 'xx')).s === 401);
  ok('state empty', (await call('GET', '/api/state', null, tok)).j.rev === 0);
  ok('push rev1', (await call('PUT', '/api/state', { baseRev: 0, data: { works: [1] }, device: 'A' }, tok)).j.rev === 1);
  const conf = await call('PUT', '/api/state', { baseRev: 0, data: { works: [2] }, device: 'B' }, tok);
  ok('stale push → conflict with server copy', conf.j.conflict === true && conf.j.data.works[0] === 1);
  ok('force overwrite', (await call('PUT', '/api/state', { baseRev: 0, data: { works: [2] }, force: true }, tok)).j.rev === 2);
  ok('pull latest', (await call('GET', '/api/state', null, tok)).j.data.works[0] === 2);
  ok('AI needs login', (await call('POST', '/api/ai/chat', { kind: 'tutor', messages: [{ role: 'user', content: 'hi' }] })).s === 401);
  const ch = await call('POST', '/api/ai/chat', { kind: 'doc', messages: [{ role: 'user', content: 'MoM' }] }, tok);
  ok('AI chat', ch.j.text === 'echo:MoM' && ch.j.left === 2);
  const m = await call('POST', '/api/ai/mcq', { subject: 'RCC', count: 5 }, tok);
  ok('MCQ validated (dup-option item dropped)', m.s === 200 && m.j.items.length === 1 && m.j.items[0].a === 0);
  mode = 'bad';
  ok('MCQ invalid JSON → 502', (await call('POST', '/api/ai/mcq', { subject: 'RCC' }, tok)).s === 502);
  ok('daily quota → 429', (await call('POST', '/api/ai/chat', { kind: 'tutor', messages: [{ role: 'user', content: 'x' }] }, tok)).s === 429);
  ok('legacy endpoint', (await call('POST', '/api/claude', { system: 's', prompt: 'old' })).j.text === 'echo:old');
  ok('unknown route 404', (await call('GET', '/api/nope')).s === 404);
  ok('password change: wrong old rejected', (await call('POST', '/api/auth/password', { oldPassword: 'xxxxxxxx', newPassword: 'newpass123' }, tok)).s === 401);
  ok('password change ok', (await call('POST', '/api/auth/password', { oldPassword: 'strongpass1', newPassword: 'newpass123' }, tok)).j.ok === true);
  ok('login with new password', (await call('POST', '/api/auth/login', { email: 'ram@site.in', password: 'newpass123' })).s === 200);
  ok('delete needs password', (await call('POST', '/api/account/delete', { password: 'wrong-one' }, tok)).s === 401);
  ok('account deleted', (await call('POST', '/api/account/delete', { password: 'newpass123' }, tok)).j.deleted === true);
  ok('deleted user token invalid', (await call('GET', '/api/state', null, tok)).s === 401);
  ok('deleted user cannot login', (await call('POST', '/api/auth/login', { email: 'ram@site.in', password: 'newpass123' })).s === 401);
  console.log(`\nserver: ${pass} passed`);
  app.close(); mock.close();
})().catch((e) => { console.error('✗', e.message); process.exit(1); });
