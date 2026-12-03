// Inhalte des Hochzeitsplaners (/planer/). Texte und Zuordnungen hier anpassen.
import type { KategorieSlug } from './kategorien';

export const FESTE = [
  { id: 'soz', tr: 'Söz', de: 'Das Versprechen', bild: 'mokka' },
  { id: 'nisan', tr: 'Nişan', de: 'Die Verlobung', bild: 'ringe' },
  { id: 'kina', tr: 'Kına', de: 'Der Kına-Abend', bild: 'kina-hand' },
  { id: 'dugun', tr: 'Düğün', de: 'Die Hochzeit', bild: 'saal' },
] as const;

// Welche Kategorien jedes Fest braucht
export const FEST_KATEGORIEN: Record<string, KategorieSlug[]> = {
  soz: ['ikram-pasta', 'fotograf-video'],
  nisan: ['nisan-mekanlari', 'fotograf-video', 'gelinlik', 'dugun-dekorasyonu', 'gelin-sac-makyaj', 'ikram-pasta'],
  kina: ['kina-mekanlari', 'dugun-dekorasyonu', 'gelinlik', 'fotograf-video', 'muzik-orkestra', 'gelin-sac-makyaj'],
  dugun: ['dugun-salonlari', 'fotograf-video', 'muzik-orkestra', 'gelinlik', 'dugun-dekorasyonu', 'gelin-sac-makyaj', 'ikram-pasta'],
};

export const GAESTE = [
  { id: 'bis-150', label: 'bis 150', text: 'Im kleinen Kreis' },
  { id: '150-300', label: '150 – 300', text: 'Familie und Freunde' },
  { id: '300-600', label: '300 – 600', text: 'Das große Fest' },
  { id: 'ueber-600', label: 'über 600', text: 'Alle sind eingeladen' },
] as const;

export const BUDGET = [
  { id: '1', label: '€', text: 'Bewusst' },
  { id: '2', label: '€€', text: 'Gehoben' },
  { id: '3', label: '€€€', text: 'Premium' },
  { id: '4', label: '€€€€', text: 'Luxus' },
  { id: '', label: '–', text: 'Möchte ich nicht sagen' },
] as const;

export const SCHON: { id: KategorieSlug; label: string }[] = [
  { id: 'dugun-salonlari', label: 'Saal' },
  { id: 'kina-mekanlari', label: 'Kına-Location' },
  { id: 'nisan-mekanlari', label: 'Nişan-Location' },
  { id: 'fotograf-video', label: 'Fotograf & Video' },
  { id: 'gelinlik', label: 'Kleid' },
  { id: 'muzik-orkestra', label: 'Musik' },
  { id: 'dugun-dekorasyonu', label: 'Dekoration' },
  { id: 'ikram-pasta', label: 'Catering & Torte' },
  { id: 'gelin-sac-makyaj', label: 'Make-up & Hair' },
];

export const STILE = [
  { id: 'prunkvoll', label: 'Prunkvoll-klassisch', text: 'Kronleuchter, Blumen, großer Auftritt', bild: 'saal', themen: ['Dekoration', 'Brautmode'] },
  { id: 'modern', label: 'Modern-schlicht', text: 'Klare Linien, viel Licht, wenig Farbe', bild: 'blumen', themen: ['Dekoration', 'Brautmode'] },
  { id: 'traditionell', label: 'Traditionell', text: 'Davul & Zurna, Bindallı, alle Bräuche', bild: 'davul-zurna', themen: ['Traditionen', 'Kına'] },
  { id: 'intim', label: 'Klein und intim', text: 'Kerzenlicht, enger Kreis, persönlich', bild: 'kina-hand', themen: ['Kına', 'Dekoration'] },
] as const;

// Reihenfolge zum Buchen mit kurzem Hinweis (allgemeine Empfehlung, keine Garantie)
export const PHASEN: { titel: string; tr: string; kategorien: KategorieSlug[] }[] = [
  { titel: 'Zuerst', tr: 'Önce', kategorien: ['dugun-salonlari', 'kina-mekanlari', 'nisan-mekanlari'] },
  { titel: 'Danach', tr: 'Sonra', kategorien: ['fotograf-video', 'muzik-orkestra', 'gelinlik'] },
  { titel: 'Zum Schluss', tr: 'En son', kategorien: ['dugun-dekorasyonu', 'ikram-pasta', 'gelin-sac-makyaj'] },
];

export const WARUM: Record<string, string> = {
  'dugun-salonlari': 'Der Saal bestimmt Datum und Gästezahl. Beliebte Säle sind oft lange im Voraus vergeben.',
  'kina-mekanlari': 'Planen Sie den Kına-Abend zusammen mit dem Saal, die Termine liegen meist nah beieinander.',
  'nisan-mekanlari': 'Für die Verlobung reicht oft ein kleinerer Raum. Früh anfragen lohnt sich trotzdem.',
  'fotograf-video': 'Gute Fotografen haben pro Tag nur einen Termin. Am besten direkt nach dem Saal anfragen.',
  'muzik-orkestra': 'Davul & Zurna, Band oder DJ: Klären Sie früh, welche Musik zu welchem Fest gehört.',
  gelinlik: 'Kleider brauchen Zeit für Bestellung und Anpassung. Für den Kına-Abend an das Bindallı denken.',
  'dugun-dekorasyonu': 'Die Dekoration richtet sich nach Saal und Stil. Fragen Sie am besten mit Fotos vom Saal an.',
  'ikram-pasta': 'Menü und Torte hängen von Saal und Gästezahl ab.',
  'gelin-sac-makyaj': 'Ein Probetermin vor dem großen Tag gibt Sicherheit.',
};
