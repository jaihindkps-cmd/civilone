/* Client for CivilOne server v3 (accounts, sync, AI). Falls back to legacy /api/claude when not logged in. */
import { AppState } from './types';

export class ApiError extends Error { constructor(msg: string, public status = 0) { super(msg); } }

async function req<T>(base: string, path: string, opt: { method?: string; body?: unknown; token?: string; timeout?: number } = {}): Promise<T> {
  if (!base.trim()) throw new ApiError('Server URL डालें (Settings)');
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), opt.timeout ?? 45000);
  try {
    const r = await fetch(base.trim().replace(/\/$/, '') + path, {
      method: opt.method ?? 'GET', signal: ctl.signal,
      headers: { 'content-type': 'application/json', ...(opt.token ? { authorization: `Bearer ${opt.token}` } : {}) },
      body: opt.body !== undefined ? JSON.stringify(opt.body) : undefined,
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new ApiError((j as { error?: string }).error ?? `Server error ${r.status}`, r.status);
    return j as T;
  } catch (e) {
    if (e instanceof ApiError) throw e;
    throw new ApiError((e as Error).name === 'AbortError' ? 'Server ने समय पर जवाब नहीं दिया' : 'Server से connect नहीं हुआ (internet/URL जाँचें)');
  } finally { clearTimeout(t); }
}

export type Auth = { token: string; user: { id: string; email: string; name: string } };
export const health = (base: string) => req<{ ok: boolean; ai: boolean; version: number }>(base, '/api/health', { timeout: 10000 });
export const register = (base: string, email: string, password: string, name: string) => req<Auth>(base, '/api/auth/register', { method: 'POST', body: { email, password, name } });
export const login = (base: string, email: string, password: string) => req<Auth>(base, '/api/auth/login', { method: 'POST', body: { email, password } });

/** Data that is synced: everything except device-local things (account/token, reminders) */
export type SyncData = Pick<AppState, 'works' | 'bbs' | 'rates' | 'study' | 'name'>;
export const syncable = (s: AppState): SyncData => ({ works: s.works, bbs: s.bbs, rates: s.rates, study: s.study, name: s.name });
export const pull = (base: string, token: string) => req<{ rev: number; updated: number; device?: string; data: SyncData | null }>(base, '/api/state', { token });
export const push = (base: string, token: string, baseRev: number, data: SyncData, force = false) =>
  req<{ rev: number; updated: number; conflict?: boolean; data?: SyncData; device?: string }>(base, '/api/state', { method: 'PUT', token, body: { baseRev, data, device: 'android', force }, timeout: 90000 });

export const aiChat = (base: string, token: string, kind: 'doc' | 'tutor', messages: { role: string; content: string }[]) =>
  req<{ text: string; left: number }>(base, '/api/ai/chat', { method: 'POST', token, body: { kind, messages }, timeout: 120000 });
export const aiMcq = (base: string, token: string, p: { subject: string; topic: string; count: number; level: number; exam: string }) =>
  req<{ items: { q: string; o: string[]; a: number; e: string; t: string }[]; left: number }>(base, '/api/ai/mcq', { method: 'POST', token, body: p, timeout: 150000 });
export const changePassword = (base: string, token: string, oldPassword: string, newPassword: string) => req<{ ok: boolean }>(base, '/api/auth/password', { method: 'POST', token, body: { oldPassword, newPassword } });
export const deleteAccount = (base: string, token: string, password: string) => req<{ ok: boolean }>(base, '/api/account/delete', { method: 'POST', token, body: { password } });
