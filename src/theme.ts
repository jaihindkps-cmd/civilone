export const C = {
  bg: '#EEF2F7', card: '#FFFFFF', ink: '#0F172A', sub: '#475569', mute: '#94A3B8', line: '#E2E8F0',
  brand: '#1D4ED8', brandDark: '#1E3A8A', brandSoft: '#E0E9FF', accent: '#F59E0B', accentSoft: '#FEF3C7',
  good: '#16A34A', goodSoft: '#DCFCE7', warn: '#D97706', warnSoft: '#FEF3C7', bad: '#DC2626', badSoft: '#FEE2E2',
};
export const R = 16;
export const SHADOW = { shadowColor: '#0F172A', shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 2 };
/** Colour per area so users learn where they are */
export const AREA: Record<string, { color: string; soft: string }> = {
  home: { color: '#1D4ED8', soft: '#E0E9FF' }, works: { color: '#B45309', soft: '#FEF3C7' }, calc: { color: '#0F766E', soft: '#CCFBF1' },
  study: { color: '#7C3AED', soft: '#EDE9FE' }, ai: { color: '#DB2777', soft: '#FCE7F3' },
};
