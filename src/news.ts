/**
 * Current affairs feed: fetches official/public RSS feeds directly on the phone (no server),
 * parses headlines, and links each headline to the matching Prelims GS chapter by keywords.
 * Only titles + links are shown; the full article opens on the source website.
 */
export interface Feed { id: string; name: string; url: string; lang: 'hi' | 'en' }
export const FEEDS: Feed[] = [
  { id: 'pib-hi', name: 'PIB (हिंदी)', url: 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=2&Regid=3', lang: 'hi' },
  { id: 'pib-en', name: 'PIB (English)', url: 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3', lang: 'en' },
  { id: 'hindu', name: 'The Hindu: National', url: 'https://www.thehindu.com/news/national/feeder/default.rss', lang: 'en' },
  { id: 'hindu-ed', name: 'The Hindu: Editorial', url: 'https://www.thehindu.com/opinion/editorial/feeder/default.rss', lang: 'en' },
  { id: 'hindu-env', name: 'The Hindu: Environment', url: 'https://www.thehindu.com/sci-tech/energy-and-environment/feeder/default.rss', lang: 'en' },
];

export interface NewsItem { title: string; link: string; date: string; feed: string }

const decode = (s: string) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/\s+/g, ' ').trim();
const tag = (block: string, t: string) => { const m = block.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`, 'i')); return m ? decode(m[1]) : ''; };

/** Minimal RSS 2.0 / Atom parser (no dependencies). */
export function parseRss(xml: string, feed: string, max = 40): NewsItem[] {
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) ?? [];
  const out: NewsItem[] = [];
  for (const b of blocks) {
    const title = tag(b, 'title');
    let link = tag(b, 'link');
    if (!link) { const m = b.match(/<link[^>]*href="([^"]+)"/i); link = m ? m[1] : ''; }
    if (!title || !/^https?:\/\//.test(link)) continue;
    out.push({ title, link: link.trim(), date: tag(b, 'pubDate') || tag(b, 'updated') || tag(b, 'published'), feed });
    if (out.length >= max) break;
  }
  return out;
}

/** Keyword → Prelims chapter. Order matters: first match wins. */
const RULES: [RegExp, string, string][] = [
  [/ramsar|wetland|tiger reserve|national park|sanctuary|biosphere|wildlife|species|iucn|elephant|leopard|forest|वन्यजीव|रामसर|बाघ|वन/i, 'Environment', 'gs-env-3'],
  [/climate|cop\s?\d|emission|net.?zero|carbon|unfccc|paris agreement|heatwave|जलवायु|उत्सर्जन/i, 'Environment', 'gs-env-5'],
  [/pollution|aqi|plastic|waste|ozone|प्रदूषण|प्लास्टिक/i, 'Environment', 'gs-env-7'],
  [/repo|rbi|monetary|inflation|cpi|wpi|रिज़र्व बैंक|रिजर्व बैंक|रेपो|महंगाई|मुद्रास्फीति/i, 'Economy', 'gs-eco-4'],
  [/gst|tax|budget|fiscal|deficit|बजट|जीएसटी/i, 'Economy', 'gs-eco-7'],
  [/export|import|trade|forex|rupee|fdi|current account/i, 'Economy', 'gs-eco-9'],
  [/msp|farmer|kisan|crop|agricultur|food security|fci|किसान|फसल|कृषि/i, 'Economy', 'gs-eco-11'],
  [/highway|railway|metro|airport|port|infrastructure|ppp|road|bridge|expressway|corridor|राजमार्ग|रेल|सड़क|पुल|बंदरगाह|हवाई अड्डा|बुनियादी ढांचे/i, 'Economy', 'gs-eco-12'],
  [/isro|satellite|launch|chandrayaan|gaganyaan|aditya|space|इसरो|उपग्रह|अंतरिक्ष/i, 'Science & Tech', 'gs-sci-5'],
  [/missile|drdo|defence|navy|army|air force|exercise|रक्षा|मिसाइल|नौसेना|सेना|वायु सेना/i, 'Science & Tech', 'gs-sci-6'],
  [/\bai\b|artificial intelligence|semiconductor|quantum|cyber|5g|digital/i, 'Science & Tech', 'gs-sci-7'],
  [/vaccine|disease|health|tb\b|malaria|genome|biotech|स्वास्थ्य|टीका|रोग/i, 'Science & Tech', 'gs-sci-3'],
  [/nuclear|thorium|reactor/i, 'Science & Tech', 'gs-sci-8'],
  [/supreme court|high court|judge|writ|सर्वोच्च न्यायालय|उच्च न्यायालय/i, 'Polity', 'gs-pol-11'],
  [/parliament|lok sabha|rajya sabha|bill|ordinance|संसद|लोकसभा|राज्यसभा|विधेयक/i, 'Polity', 'gs-pol-9'],
  [/election commission|governor|president|cabinet/i, 'Polity', 'gs-pol-7'],
  [/panchayat|municipal|local body/i, 'Polity', 'gs-pol-13'],
  [/brics|sco|g20|quad|asean|united nations|\bun\b|bilateral|summit|visit/i, 'IR', 'gs-ir-1'],
  [/scheme|yojana|mission|abhiyan|योजना|मिशन|अभियान/i, 'Schemes', 'gs-ir-2'],
  [/cyclone|earthquake|flood|monsoon|el ni|la ni|चक्रवात|भूकंप|बाढ़|मानसून/i, 'Geography', 'gs-geo-4'],
  [/heritage|unesco|festival|dance|temple|culture|विरासत|यूनेस्को|संस्कृति/i, 'Art & Culture', 'gs-anc-8'],
];
export function linkChapter(title: string): { area: string; ch: string } | null {
  for (const [re, area, ch] of RULES) if (re.test(title)) return { area, ch };
  return null;
}

export async function fetchFeed(f: Feed, timeoutMs = 15000): Promise<NewsItem[]> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const r = await fetch(f.url, { signal: ctl.signal, headers: { accept: 'application/rss+xml, application/xml, text/xml, */*' } });
    if (!r.ok) throw new Error(String(r.status));
    return parseRss(await r.text(), f.id);
  } finally { clearTimeout(t); }
}

export interface FeedLoad { items: NewsItem[]; feed: string | null; failed: string[] }
/**
 * Try the preferred feed first, then the others, and return the first non-empty result.
 * Never throws: if every feed fails, `feed` is null and `failed` lists all ids (the screen shows an offline message).
 */
export async function loadFirstWorking(feeds: Feed[], preferred: string, fetcher: (f: Feed) => Promise<NewsItem[]> = fetchFeed): Promise<FeedLoad> {
  const order = [...feeds.filter((f) => f.id === preferred), ...feeds.filter((f) => f.id !== preferred)];
  const failed: string[] = [];
  for (const f of order) {
    try { const items = await fetcher(f); if (items.length) return { items, feed: f.id, failed }; failed.push(f.id); } catch { failed.push(f.id); }
  }
  return { items: [], feed: null, failed };
}

/** Shown when no feed could be loaded (no internet or sources blocked). */
export const OFFLINE_NEWS_TIPS = [
  'अपने “मेरे CA notes” देखें: पहले save की हुई ख़बरें बिना इंटरनेट के खुलती हैं।',
  'इंटरनेट आते ही “🔄 ताज़ा करें” दबाएँ; Wi-Fi या मोबाइल data बदलकर देखें।',
  'अभी के लिए अपने monthly magazine / compilation से current affairs पढ़ें।',
  'हर ख़बर का chapter app में offline खुलता है: उसका static भाग दोहराएँ।',
];
