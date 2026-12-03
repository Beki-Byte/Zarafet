import { getCollection, type CollectionEntry } from 'astro:content';
import { ortInfo, slugify } from '../data/regionen';

export type Paket = 'basic' | 'premium' | 'elite';
export type AnbieterEntry = CollectionEntry<'anbieter'>;

// Was jedes Paket zeigen darf. Die Website hält sich automatisch daran,
// auch wenn in der Datei mehr eingetragen ist.
export const PAKET_LIMITS: Record<Paket, {
  bilder: number; video: boolean; beschreibung: boolean; preise: boolean; links: boolean; anfrage: boolean;
}> = {
  basic: { bilder: 3, video: false, beschreibung: false, preise: false, links: false, anfrage: false },
  premium: { bilder: 20, video: true, beschreibung: true, preise: true, links: true, anfrage: true },
  elite: { bilder: 20, video: true, beschreibung: true, preise: true, links: true, anfrage: true },
};

const RANG: Record<Paket, number> = { elite: 0, premium: 1, basic: 2 };

export interface Anbieter {
  id: string;
  slug: string;
  data: AnbieterEntry['data'];
  entry: AnbieterEntry;
  bundesland: string;
  region: string | null;
  stadtSlug: string;
  limits: (typeof PAKET_LIMITS)[Paket];
  bilder: AnbieterEntry['data']['bilder'];
}

const heute = () => new Date();

// Mehrere Elite-Anbieter teilen sich Platz 1: Die Reihenfolge rotiert wöchentlich bei jedem Neubau.
const wochenSeed = () => Math.floor(Date.now() / (7 * 24 * 3600 * 1000));
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, wochenSeed());

export function sortiere(list: Anbieter[]): Anbieter[] {
  return [...list].sort((a, b) => {
    const r = RANG[a.data.paket] - RANG[b.data.paket];
    if (r) return r;
    if (a.data.gruendungspartner !== b.data.gruendungspartner) return a.data.gruendungspartner ? -1 : 1;
    if (a.data.paket === 'elite') return hash(a.id) - hash(b.id);
    return a.data.name.localeCompare(b.data.name, 'de');
  });
}

export async function alleAnbieter(): Promise<Anbieter[]> {
  const entries = await getCollection('anbieter', ({ data }) =>
    data.aktiv && (!data.aktiv_bis || data.aktiv_bis >= heute()),
  );
  return sortiere(
    entries.map((entry) => {
      const { bundesland, region } = ortInfo(entry.data.stadt, entry.data.bundesland, entry.data.region);
      const limits = PAKET_LIMITS[entry.data.paket];
      return {
        id: entry.id,
        slug: entry.id,
        data: entry.data,
        entry,
        bundesland,
        region,
        stadtSlug: slugify(entry.data.stadt),
        limits,
        bilder: entry.data.bilder.slice(0, limits.bilder),
      };
    }),
  );
}

export const preisLabel = (n?: number) => (n ? '€'.repeat(n) : '');
export const telHref = (tel: string) => 'tel:' + tel.replace(/[^\d+]/g, '');
