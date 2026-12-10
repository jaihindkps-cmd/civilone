/** The user's own Claude API key: stored in a separate file on this phone only (not in app state, backup or sync). */
import { File, Paths } from 'expo-file-system';

const NAME = 'ai-key.txt';
let cache: string | null = null;
const file = () => new File(Paths.document, NAME);

export async function loadKey(): Promise<string> {
  if (cache !== null) return cache;
  try { const f = file(); cache = f.exists ? (await f.text()).trim() : ''; } catch { cache = ''; }
  return cache;
}
export const keySync = () => cache ?? '';
export async function saveKey(k: string) {
  const v = k.trim();
  try {
    const f = file();
    if (f.exists) f.delete();
    if (v) { f.create(); f.write(v); }
    cache = v;
  } catch { cache = v; }   // web preview: memory only
}
