import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, Work } from './types';
import { EMPTY_STUDY } from './study';
import { DEFAULT_DED } from './eng/works';

const KEY = 'civilone:v2';
const OLD = 'civilone:v1';
export const uid = () => Math.random().toString(36).slice(2, 10);
const EMPTY: AppState = { v: 2, works: [], bbs: [], rates: [], study: EMPTY_STUDY, proxyUrl: '', name: '' };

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

/** v1 → v2 migration (tenders + projects become works) */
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

interface Ctx { state: AppState; update: (fn: (s: AppState) => AppState) => void; ready: boolean }
const StoreCtx = createContext<Ctx>({ state: EMPTY, update: () => {}, ready: false });

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(EMPTY);
  const [ready, setReady] = useState(false);
  const latest = useRef(state);
  latest.current = state;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) {
          const s = JSON.parse(raw);
          setState({ ...EMPTY, ...s, study: { ...EMPTY_STUDY, ...(s.study ?? {}) }, works: (s.works ?? []).map((w: Work) => newWork(w)) });
        } else {
          const old = await AsyncStorage.getItem(OLD);
          if (old) setState({ ...EMPTY, ...migrate(JSON.parse(old)) });
        }
      } catch { /* start fresh */ }
      setReady(true);
    })();
  }, []);

  const update = (fn: (s: AppState) => AppState) => {
    const next = fn(latest.current);
    latest.current = next;
    setState(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { AsyncStorage.setItem(KEY, JSON.stringify(latest.current)).catch(() => {}); }, 300);
  };
  return <StoreCtx.Provider value={{ state, update, ready }}>{children}</StoreCtx.Provider>;
}
export const useStore = () => useContext(StoreCtx);

/** Helper hook for one work */
export function useWork(id: string) {
  const { state, update } = useStore();
  const work = state.works.find((w) => w.id === id);
  const patch = (p: Partial<Work> | ((w: Work) => Partial<Work>)) =>
    update((s) => ({ ...s, works: s.works.map((w) => (w.id === id ? { ...w, ...(typeof p === 'function' ? p(w) : p) } : w)) }));
  return { work, patch };
}
