import { revisionCounts } from './memory';
import { WEEKS, PLAN_CHAPTERS, weekIndex, dueMilestones } from './data/mission2027';
import { findChapter } from './data/library';
import { ymd } from './eng/core';
/* Device features: backup/restore files, site photos, local reminders. */
import { Platform } from 'react-native';
import * as Sharing from 'expo-sharing';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import * as Notifications from 'expo-notifications';
import { Directory, File, Paths } from 'expo-file-system';
import { AppState } from './types';
import { normalize } from './store';
import { STAGES } from './data/lifecycle';

/* ---------------- Backup / restore ---------------- */
export async function exportBackup(s: AppState) {
  const data = { app: 'CivilOne', version: 3, exportedAt: new Date().toISOString(), state: { ...s, account: { ...s.account, token: '' } } };
  const f = new File(Paths.cache, `CivilOne-backup-${ymd()}.json`);
  if (f.exists) f.delete();
  f.create();
  f.write(JSON.stringify(data));
  await Sharing.shareAsync(f.uri, { mimeType: 'application/json', dialogTitle: 'CivilOne backup' });
}
export async function importBackup(current: AppState): Promise<AppState | null> {
  const r = await DocumentPicker.getDocumentAsync({ type: ['application/json', 'text/plain', '*/*'], copyToCacheDirectory: true });
  if (r.canceled || !r.assets?.[0]) return null;
  const txt = await new File(r.assets[0].uri).text();
  let j: any;
  try { j = JSON.parse(txt); } catch { throw new Error('यह valid backup file नहीं है'); }
  if (j?.app !== 'CivilOne' || !j.state) throw new Error('यह CivilOne backup नहीं है');
  // keep this device's login & server settings
  return normalize({ ...j.state, account: { ...current.account, dirty: true }, proxyUrl: current.proxyUrl || j.state.proxyUrl, reminders: current.reminders });
}

/* ---------------- Site photos ---------------- */
function photoDir() {
  const d = new Directory(Paths.document, 'photos');
  if (!d.exists) d.create();
  return d;
}
export async function takePhoto(camera: boolean): Promise<string | null> {
  const perm = camera ? await ImagePicker.requestCameraPermissionsAsync() : await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted) throw new Error(camera ? 'Camera की अनुमति दें' : 'Photos की अनुमति दें');
  const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.45, exif: false };
  const r = camera ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
  if (r.canceled || !r.assets?.[0]) return null;
  const src = new File(r.assets[0].uri);
  const dest = new File(photoDir(), `site-${Date.now()}.jpg`);
  src.copySync(dest);
  return dest.uri;
}
export function deletePhoto(uri: string) { try { const f = new File(uri); if (f.exists) f.delete(); } catch { /* ignore */ } }

/* ---------------- Reminders ---------------- */
Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
});
export async function ensureNotifPermission(): Promise<boolean> {
  if (Platform.OS === 'android') await Notifications.setNotificationChannelAsync('default', { name: 'CivilOne', importance: Notifications.AndroidImportance.HIGH });
  const cur = await Notifications.getPermissionsAsync();
  if (cur.granted) return true;
  return (await Notifications.requestPermissionsAsync()).granted;
}
/** Rebuild all scheduled reminders from current state (idempotent). Returns number scheduled. */
export async function rescheduleReminders(s: AppState): Promise<number> {
  await Notifications.cancelAllScheduledNotificationsAsync();
  const hasDates = s.works.some((w) => w.bidDue || w.end);
  if (!(s.reminders.bids && hasDates) && !s.reminders.study) return 0;
  if (!(await ensureNotifPermission())) return 0;
  let n = 0;
  const now = Date.now();
  if (s.reminders.bids) {
    for (const w of s.works) {
      const si = STAGES.findIndex((x) => x.id === w.stage);
      const items: [string, string, string][] = [];
      if (si <= 5 && w.bidDue) items.push([w.bidDue, '📅 Bid due', `"${w.name}" की bid`]);
      if (w.end && si >= 8 && si <= 10) items.push([w.end, '⏰ Completion date', `"${w.name}" की stipulated completion`]);
      for (const [date, title, body] of items) {
        const due = Date.parse(`${date}T09:00:00`);
        if (!Number.isFinite(due)) continue;
        for (const daysBefore of [3, 1]) {
          const at = due - daysBefore * 864e5;
          if (at > now + 60000) {
            await Notifications.scheduleNotificationAsync({ content: { title, body: `${body} ${daysBefore} दिन में है (${date})` }, trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: new Date(at) } });
            n++;
          }
        }
      }
    }
  }
  if (s.reminders.study) {
    const rc = revisionCounts(s.study);
    // UPSC aspirants: name today's Mission 2027 chapter in the morning reminder
    let mission = '';
    if (String(s.study.examId).startsWith('upsc')) {
      const w = WEEKS[weekIndex()];
      const id = w.ch.find((c) => !s.study.learned?.[c]) ?? PLAN_CHAPTERS.find((c) => !s.study.learned?.[c]);
      const t = id ? findChapter(id)?.chapter.title : '';
      if (t) mission = `Mission 2027: आज “${t}”। `;
    }
    const body = mission + (rc.chapters || rc.cards ? `आज दोहराना है: ${rc.chapters} chapter, ${rc.cards} cards/सवाल। 15 मिनट का revision भूलने से बचाता है।` : 'Plan तैयार है: एक नया chapter पढ़ें, फिर “खुद को परखो” करें।');
    await Notifications.scheduleNotificationAsync({ content: { title: '🎓 आज की पढ़ाई', body }, trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: s.reminders.hour, minute: s.reminders.minute } });
    n++;
    // UPSC 2027 timeline: form window and exam-day reminders (one-off)
    if (String(s.study.examId).startsWith('upsc')) {
      for (const m of dueMilestones(!!s.study.formDone)) {
        await Notifications.scheduleNotificationAsync({ content: { title: m.title, body: m.body }, trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: new Date(m.at) } });
        n++;
      }
    }
    // Evening nudge: revision is what makes it stick
    const eh = s.reminders.hour < 19 ? 20 : (s.reminders.hour + 2) % 24;
    await Notifications.scheduleNotificationAsync({ content: { title: '🧠 आज का revision', body: 'सोने से पहले 10 मिनट: Due flashcards और “मेरी गलतियाँ”। नींद में याद पक्की होती है।' }, trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: eh, minute: 0 } });
    n++;
  }
  return n;
}

/* ---------------- CSV (opens in Excel / Sheets) ---------------- */
export async function shareCsv(name: string, csv: string) {
  const f = new File(Paths.cache, `${name.replace(/[^\w\u0900-\u097F .-]+/g, '_').slice(0, 60)}.csv`);
  if (f.exists) f.delete();
  f.create();
  f.write('\uFEFF' + csv);   // BOM so Excel shows Hindi/₹ correctly
  await Sharing.shareAsync(f.uri, { mimeType: 'text/csv', dialogTitle: name, UTI: 'public.comma-separated-values-text' });
}
