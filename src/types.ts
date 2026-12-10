import { BbsRow, RateLine } from './eng/quantity';
import { BillDeductions, Act } from './eng/works';
import { StudyState } from './study';

export interface Task { id: string; title: string; done: boolean }
export interface Log { id: string; date: string; text: string; manpower: number; qty?: string; photos?: string[] }
export interface Risk { id: string; title: string; prob: number; impact: number; plan?: string }
export interface BoqItem { id: string; desc: string; unit: string; qty: number; estRate: number; myRate: number; doneQty: number }
export interface Bill { id: string; no: number; date: string; cumGross: number; esc: number }
export interface CompBid { id: string; name: string; amount: number }
export interface Hindrance { id: string; from: string; to: string; text: string }

export interface Work {
  id: string; name: string; client: string; createdAt: number;
  stage: string;                                   // lifecycle stage id
  checks: Record<string, Record<string, boolean>>; // stage → item → done
  // NIT
  estimate: number; emd: number; fee: number; periodMonths: number; bidDue: string; nitNotes: string;
  scores: Record<string, number>;
  // eligibility
  turnovers: number[]; N: number; B: number; M: number; escPct: number; similarWorks: number[];
  // pricing
  boq: BoqItem[]; ohPct: number; profitPct: number; gstPct: number; direct: number;
  bids: CompBid[]; ourBid: number;
  // contract & execution
  contractValue: number; start: string; end: string; actualPct: number; spent: number;
  tasks: Task[]; logs: Log[]; risks: Risk[]; acts: Act[]; hindrances: Hindrance[];
  bills: Bill[]; ded: BillDeductions; gstWorks: number;
  escComps: { name: string; pct: number; Po: number; Pi: number }[];
  completedOn: string; ldRate: number; ldPer: 'week' | 'month' | 'day'; ldCap: number;
  concreteQty: number;
}

export interface BbsDoc { id: string; name: string; rows: BbsRow[] }
export interface RateDoc { id: string; name: string; unit: string; output: number; lines: RateLine[]; ohp: number }

export interface AppState {
  v: 2;
  works: Work[]; bbs: BbsDoc[]; rates: RateDoc[];
  study: StudyState;
  proxyUrl: string;          // server URL (v3 server or legacy proxy)
  name: string;
  account: Account;
  reminders: Reminders;
  profile: Profile;
  calcMem: Record<string, Record<string, string>>;   // last inputs per calculator
  recent: string[];                                  // recently opened tools (ids)
  hindiQ?: boolean;                                  // A6: show Hindi question text when available (default off)
}
export type Role = 'student' | 'engineer' | 'contractor' | 'consultant';
export interface Profile { role: Role; onboarded: boolean }
export interface Account { email: string; name: string; token: string; rev: number; lastSync: number; dirty: boolean }
export interface Reminders { bids: boolean; study: boolean; hour: number; minute: number }
