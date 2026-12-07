import React, { createContext, useContext } from 'react';

export type Route = { name: string; params?: Record<string, any> };
export interface Nav { push: (name: string, params?: Record<string, any>) => void; pop: () => void; tab: (t: string, r?: Route) => void; route: Route }
export const NavCtx = createContext<Nav>({ push: () => {}, pop: () => {}, tab: () => {}, route: { name: '' } });
export const useNav = () => useContext(NavCtx);
export const TABS: { key: string; icon: string; label: string; root: string }[] = [
  { key: 'home', icon: '🏠', label: 'Home', root: 'home' },
  { key: 'works', icon: '🏗', label: 'Tender/काम', root: 'works' },
  { key: 'calc', icon: '🧮', label: 'Calculator', root: 'calc' },
  { key: 'study', icon: '🎓', label: 'पढ़ाई', root: 'study' },
  { key: 'ai', icon: '🤖', label: 'AI सहायक', root: 'ai' },
];
export const NavProvider = ({ value, children }: { value: Nav; children: React.ReactNode }) => <NavCtx.Provider value={value}>{children}</NavCtx.Provider>;
