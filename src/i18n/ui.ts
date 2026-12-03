// Texte der Bedienoberfläche. Türkisch und Englisch werden später hier ergänzt.
export const LANGS = { de: 'Deutsch', tr: 'Türkçe', en: 'English' } as const;
export type Lang = keyof typeof LANGS;
export const DEFAULT_LANG: Lang = 'de';

export const UI = {
  de: {
    'nav.anbieter': 'Anbieter finden',
    'nav.planer': 'Hochzeitsplaner',
    'nav.inspiration': 'Inspiration',
    'nav.fuerAnbieter': 'Für Anbieter',
    'nav.ueber': 'Über uns',
    'nav.menu': 'Menü',
    'nav.close': 'Schließen',
    'cta.gruender': 'Gründungspartner werden',
    'cta.suchen': 'Suchen',
    'cta.anfrage': 'Anfrage senden',
    'cta.profil': 'Profil ansehen',
    'cta.anrufen': 'Anrufen',
    'badge.elite': 'Empfohlen',
    'badge.premium': 'Premium',
    'badge.gruender': 'Gründungspartner',
    'badge.beispiel': 'Beispielprofil',
    'search.kategorie': 'Kategorie',
    'search.ort': 'Stadt oder Region',
    'search.alle': 'Alle Kategorien',
    'search.ortPlaceholder': 'z. B. Köln',
    'footer.rechtliches': 'Rechtliches',
  },
} as const;

export type UIKey = keyof (typeof UI)['de'];

export function t(key: UIKey, lang: Lang = DEFAULT_LANG): string {
  const table = (UI as Record<string, Record<string, string>>)[lang] ?? UI.de;
  return table[key] ?? UI.de[key];
}
