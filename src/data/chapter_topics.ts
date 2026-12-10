/**
 * Chapter → question-bank topics for the UPSC GS courses (audit A5).
 * Each value lists exact topic names from `SUBJECT[s].topics` (src/data/subjects.ts) in the bank subject `s`.
 * Chapters not listed (gs-ir, gs-csat) have no clean topic and use the whole subject as fallback.
 */
import { SubjectId } from './subjects';

export interface ChapterTopics { s: SubjectId; t: string[] }
const P = (s: SubjectId, ...t: string[]): ChapterTopics => ({ s, t });

const CP = 'Constitution making & Preamble', FR = 'Fundamental Rights & Duties, DPSP', UE = 'Union executive & Parliament';
const FED = 'Federalism & centre-state relations', EM = 'Emergency provisions & amendments';
const MB = 'Money, banking & RBI', INF = 'Inflation & monetary policy', FIS = 'Fiscal policy, budget, taxation (GST)';
const EXT = 'External sector (BoP, forex, trade)';
const MOD = 'Modern India (1757–1857)', NM = 'National movement (1885–1947)', ANC = 'Ancient India (Harappa, Vedic, Mauryan, Gupta)';
const MED = 'Medieval India (Sultanate, Mughal, Bhakti-Sufi)', ART = 'Art & culture (architecture, dance, music, painting)';
const GEOM = 'Geomorphology', CLIM = 'Climatology & monsoon', PHY = 'Indian physiography & drainage', SOIL = 'Soils, vegetation, agriculture';
const BIO = 'Biodiversity & conservation (PAs, hotspots)', CC = 'Climate change & conventions', ECO = 'Ecology & ecosystems';
const PHYS = 'Basic physics, chemistry, biology (NCERT)', BT = 'Biotechnology & health';

export const CHAPTER_TOPICS: Record<string, ChapterTopics> = {
  'gs-pol-1': P('polity', CP), 'gs-pol-2': P('polity', CP), 'gs-pol-3': P('polity', FED),
  'gs-pol-4': P('polity', FR), 'gs-pol-5': P('polity', FR), 'gs-pol-6': P('polity', EM),
  'gs-pol-7': P('polity', UE), 'gs-pol-8': P('polity', UE, 'State government'), 'gs-pol-9': P('polity', UE), 'gs-pol-10': P('polity', UE),
  'gs-pol-11': P('polity', 'Judiciary'), 'gs-pol-12': P('polity', FED, EM), 'gs-pol-13': P('polity', 'Local government (73rd/74th)'), 'gs-pol-14': P('polity', 'Constitutional & statutory bodies'),
  'gs-eco-1': P('economy', 'National income & growth'), 'gs-eco-2': P('economy', INF), 'gs-eco-3': P('economy', MB), 'gs-eco-4': P('economy', INF),
  'gs-eco-5': P('economy', MB), 'gs-eco-6': P('economy', MB), 'gs-eco-7': P('economy', FIS), 'gs-eco-8': P('economy', FIS),
  'gs-eco-9': P('economy', EXT), 'gs-eco-10': P('economy', EXT), 'gs-eco-11': P('economy', 'Agriculture & food security'),
  'gs-eco-12': P('economy', 'Poverty, employment, inclusive growth', 'Industry, infrastructure & investment models (PPP)'),
  'gs-mod-1': P('history', MOD), 'gs-mod-2': P('history', MOD), 'gs-mod-3': P('history', MOD, NM),
  'gs-mod-4': P('history', NM), 'gs-mod-5': P('history', NM), 'gs-mod-6': P('history', NM), 'gs-mod-7': P('history', NM), 'gs-mod-8': P('history', NM),
  'gs-mod-9': P('history', NM, MOD), 'gs-mod-10': P('history', NM),
  'gs-anc-1': P('history', ANC), 'gs-anc-2': P('history', ANC), 'gs-anc-3': P('history', ANC), 'gs-anc-4': P('history', ANC),
  'gs-anc-5': P('history', MED), 'gs-anc-6': P('history', MED), 'gs-anc-7': P('history', ART), 'gs-anc-8': P('history', ART),
  'gs-geo-1': P('geog', GEOM), 'gs-geo-2': P('geog', GEOM), 'gs-geo-3': P('geog', CLIM), 'gs-geo-4': P('geog', CLIM),
  'gs-geo-5': P('geog', 'Oceanography'), 'gs-geo-6': P('geog', PHY), 'gs-geo-7': P('geog', PHY), 'gs-geo-8': P('geog', CLIM, SOIL),
  'gs-geo-9': P('geog', SOIL), 'gs-geo-10': P('geog', 'Resources & industries'), 'gs-geo-11': P('geog', 'Mapping (places in news)'),
  'gs-geo-12': P('geog', 'Population & urbanisation', 'Disasters'),
  'gs-env-1': P('envgs', ECO), 'gs-env-2': P('envgs', BIO), 'gs-env-3': P('envgs', BIO), 'gs-env-4': P('envgs', BIO),
  'gs-env-5': P('envgs', CC), 'gs-env-6': P('envgs', CC), 'gs-env-7': P('envgs', 'Pollution & waste'), 'gs-env-8': P('envgs', 'Environmental laws & bodies'),
  'gs-env-9': P('envgs', 'Sustainable development & SDGs'), 'gs-env-10': P('envgs', ECO),
  'gs-sci-1': P('scitech', PHYS), 'gs-sci-2': P('scitech', PHYS), 'gs-sci-3': P('scitech', BT), 'gs-sci-4': P('scitech', BT),
  'gs-sci-5': P('scitech', 'Space (ISRO missions)'), 'gs-sci-6': P('scitech', 'Defence technology'),
  'gs-sci-7': P('scitech', 'IT, AI, quantum, semiconductors'), 'gs-sci-8': P('scitech', 'Energy & nuclear'),
};
