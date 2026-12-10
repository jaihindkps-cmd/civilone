import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { File, Paths } from 'expo-file-system';
import { AppState, Work } from './types';
import { EMPTY_STUDY } from './study';
import { DEFAULT_DED } from './eng/works';
import * as API from './api';

const KEY = 'civilone:v2';
/* Primary storage = JSON file in app documents (no 2 MB AsyncStorage row limit), written atomically via a temp file.
   AsyncStorage is kept as a fallback (and for web). */
const MAIN = 'civilone-state.json', TMP = 'civilone-state.tmp.json';
const fileOk = (() => { try { return !!Paths.document?.uri; } catch { return false; } })();
async function readSaved(): Promise<string | null> {
  if (fileOk) {
    for (const n of [MAIN, TMP]) {
      try { const f = new File(Paths.document, n); if (f.exists) { const t = await f.text(); if (t) { JSON.parse(t); return t; } } } catch { /* corrupted → try next */ }
    }
  }
  return AsyncStorage.getItem(KEY);
}
async function writeSaved(json: string): Promise<void> {
  if (fileOk) {
    try {
      const tmp = new File(Paths.document, TMP);
      if (tmp.exists) tmp.delete();
      tmp.create(); tmp.write(json);
      const main = new File(Paths.document, MAIN);
      if (main.exists) main.delete();
      tmp.move(main);
      return;
    } catch { /* fall through */ }
  }
  await AsyncStorage.setItem(KEY, json);
}
const OLD = 'civilone:v1';
export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
export const EMPTY: AppState = {
  v: 2, works: [], bbs: [], rates: [], study: EMPTY_STUDY, proxyUrl: '', name: '',
  account: { email: '', name: '', token: '', rev: 0, lastSync: 0, dirty: false },
  reminders: { bids: true, study: false, hour: 7, minute: 30 },
  profile: { role: 'engineer', onboarded: false },
  calcMem: {}, recent: [], hindiQ: false,
};

export function newWork(p: Partial<Work> = {}): Work {
  return {
    id: uid(), name: '', client: '', createdAt: Date.now(), stage: 'pretender', checks: {},
    estimate: 0, emd: 0, fee: 0, periodMonths: 12, bidDue: '', nitNotes: '', scores: {},
    turnovers: [0, 0, 0, 0, 0], N: 1, B: 0, M: 2, escPct: 7, similarWorks: [],
    boq: [], ohPct: 10, profitPct: 8, gstPct: 18, direct: 0, bids: [], ourBid: 0,
    contractValue: 0, start: '', end: '', actualPct: 0, spent: 0,
    tasks: [], logs: [], risks: [], acts: [], hindrances: [],
    bills: [], ded: { ...DEFAULT_DED }, gstWorks: 18,
    escComps: [
      { name: 'Labour', pct: 25, Po: 100, Pi: 100 },
      { name: 'Materials (other than cement/steel)', pct: 40, Po: 100, Pi: 100 },
      { name: 'POL (fuel)', pct: 10, Po: 100, Pi: 100 },
    ],
    completedOn: '', ldRate: 0.5, ldPer: 'week', ldCap: 10, concreteQty: 0,
    ...p,
  };
}

/** Normalise any loaded/imported/synced object into a valid AppState (defensive against old or partial data) */
export function normalize(s: any): AppState {
  const o = s && typeof s === 'object' ? s : {};
  return {
    ...EMPTY, ...o, v: 2,
    works: Array.isArray(o.works) ? o.works.map((w: Work) => newWork(w)) : [],
    bbs: Array.isArray(o.bbs) ? o.bbs : [], rates: Array.isArray(o.rates) ? o.rates : [],
    study: { ...EMPTY_STUDY, ...(o.study ?? {}), custom: Array.isArray(o.study?.custom) ? o.study.custom : [] },
    account: { ...EMPTY.account, ...(o.account ?? {}) },
    reminders: { ...EMPTY.reminders, ...(o.reminders ?? {}) },
    calcMem: o.calcMem && typeof o.calcMem === 'object' ? o.calcMem : {}, recent: Array.isArray(o.recent) ? o.recent.slice(0, 12) : [],
    hindiQ: o.hindiQ === true,
    profile: { ...EMPTY.profile, ...(o.profile ?? {}), onboarded: o.profile?.onboarded ?? (Array.isArray(o.works) && o.works.length > 0) },
  };
}

function migrate(old: any): Partial<AppState> {
  const works: Work[] = [];
  (old.tenders ?? []).forEach((t: any) => {
    if (t.converted) return;
    works.push(newWork({ name: t.name, client: t.client, estimate: t.value, emd: t.emd, bidDue: t.due, stage: t.stage === 'Won' ? 'award' : t.stage === 'Submitted' ? 'opening' : 'nit', scores: t.scores ?? {} }));
  });
  (old.projects ?? []).forEach((p: any) => {
    works.push(newWork({ name: p.name, client: p.client, estimate: p.budget, contractValue: p.budget, spent: p.spent, start: p.start, end: p.end, actualPct: p.actualPct, tasks: p.tasks ?? [], logs: p.logs ?? [], risks: p.risks ?? [], stage: 'execute' }));
  });
  return { works, proxyUrl: old.proxyUrl ?? '' };
}

export type SyncStatus = { state: 'idle' | 'syncing' | 'ok' | 'conflict' | 'error'; msg: string; server?: { data: API.SyncData | null; rev: number; updated?: number; device?: string } };
interface Ctx {
  state: AppState; ready: boolean; sync: SyncStatus; saveError: string;
  update: (fn: (s: AppState) => AppState, opt?: { silent?: boolean }) => void;
  syncNow: (mode?: 'auto' | 'keepLocal' | 'takeServer') => Promise<void>;
}
const StoreCtx = createContext<Ctx>({ state: EMPTY, ready: false, saveError: '', sync: { state: 'idle', msg: '' }, update: () => {}, syncNow: async () => {} });

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(EMPTY);
  const [ready, setReady] = useState(false);
  const [sync, setSync] = useState<SyncStatus>({ state: 'idle', msg: '' });
  const [saveError, setSaveError] = useState('');
  const latest = useRef(state);
  latest.current = state;
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const syncTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const syncing = useRef(false);

  const persist = () => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      writeSaved(JSON.stringify(latest.current)).then(() => setSaveError('')).catch((e) => setSaveError(`Data save नहीं हुआ: ${e?.message ?? e}. Backup लें।`));
    }, 300);
  };
  const update = useCallback((fn: (s: AppState) => AppState, opt: { silent?: boolean } = {}) => {
    let next = fn(latest.current);
    if (!opt.silent && next.account.token && !next.account.dirty) next = { ...next, account: { ...next.account, dirty: true } };
    latest.current = next;
    setState(next);
    persist();
  }, []);

  const syncNow = useCallback(async (mode: 'auto' | 'keepLocal' | 'takeServer' = 'auto') => {
    const s = latest.current;
    if (!s.account.token || !s.proxyUrl || syncing.current) return;
    syncing.current = true;
    setSync({ state: 'syncing', msg: 'Sync हो रहा है…' });
    const apply = (data: API.SyncData, rev: number) => update((x) => normalize({ ...x, ...data, account: { ...x.account, rev, lastSync: Date.now(), dirty: false }, proxyUrl: x.proxyUrl, reminders: x.reminders, profile: x.profile, calcMem: x.calcMem, recent: x.recent }), { silent: true });
    const mark = (rev: number) => update((x) => ({ ...x, account: { ...x.account, rev, lastSync: Date.now(), dirty: false } }), { silent: true });
    try {
      if (mode === 'takeServer') {
        const r = await API.pull(s.proxyUrl, s.account.token);
        if (r.data) apply(r.data, r.rev); else mark(r.rev);
      } else if (mode === 'keepLocal' || s.account.dirty) {
        const r = await API.push(s.proxyUrl, s.account.token, s.account.rev, API.syncable(s), mode === 'keepLocal');
        if (r.conflict) {
          setSync({ state: 'conflict', msg: 'दूसरे device पर भी बदलाव हुए हैं: चुनें कौन सा data रखना है', server: { data: r.data ?? null, rev: r.rev, updated: r.updated, device: r.device } });
          syncing.current = false; return;
        }
        mark(r.rev);
      } else {
        const r = await API.pull(s.proxyUrl, s.account.token);
        if (r.rev > s.account.rev && r.data) apply(r.data, r.rev); else mark(r.rev || s.account.rev);
      }
      setSync({ state: 'ok', msg: `Synced ${new Date().toLocaleTimeString()}` });
    } catch (e) {
      if (e instanceof API.ApiError && e.status === 401) update((x) => ({ ...x, account: { ...x.account, token: '' } }), { silent: true });
      setSync({ state: 'error', msg: (e as Error).message });
    }
    syncing.current = false;
  }, [update]);

  useEffect(() => {
    (async () => {
      try {
        const raw = await readSaved();
        if (raw) setState((latest.current = normalize(JSON.parse(raw))));
        else {
          const old = await AsyncStorage.getItem(OLD);
          if (old) setState((latest.current = normalize({ ...EMPTY, ...migrate(JSON.parse(old)) })));
        }
      } catch { /* corrupted storage: start fresh rather than crash */ }
      setReady(true);
      setTimeout(() => syncNow('auto'), 1500);
    })();
  }, []);

  // auto-sync 20 s after the last change while logged in
  useEffect(() => {
    if (!ready || !state.account.token || !state.account.dirty) return;
    if (syncTimer.current) clearTimeout(syncTimer.current);
    syncTimer.current = setTimeout(() => syncNow('auto'), 20000);
  }, [state, ready]);

  return <StoreCtx.Provider value={{ state, update, ready, sync, syncNow, saveError }}>{children}</StoreCtx.Provider>;
}
export const useStore = () => useContext(StoreCtx);

export function useWork(id: string) {
  const { state, update } = useStore();
  const work = state.works.find((w) => w.id === id);
  const patch = (p: Partial<Work> | ((w: Work) => Partial<Work>)) =>
    update((s) => ({ ...s, works: s.works.map((w) => (w.id === id ? { ...w, ...(typeof p === 'function' ? p(w) : p) } : w)) }));
  return { work, patch };
}
