import { Alert, Platform, Share } from 'react-native';

/** Text भेजना। कई browser में share menu नहीं होता; वहाँ text copy हो जाता है, ऐप रुकता नहीं। */
export async function shareText(message: string): Promise<void> {
  try { await Share.share({ message }); return; } catch (e) {
    // user ने share menu खुद बंद किया: यह गड़बड़ी नहीं
    if ((e as Error)?.name === 'AbortError') return;
  }
  const say = (t: string) => (Platform.OS === 'web' ? (globalThis as { alert?: (s: string) => void }).alert?.(t) : Alert.alert('Share', t));
  try {
    const clip = (globalThis as { navigator?: { clipboard?: { writeText(s: string): Promise<void> } } }).navigator?.clipboard;
    if (!clip) throw new Error('no clipboard');
    await clip.writeText(message); say('Text copy हो गया। जहाँ भेजना हो वहाँ paste करें।');
  } catch { say('यह browser share नहीं कर सकता। Text चुनकर copy करें।'); }
}
