import type { ImageMetadata } from 'astro';
import saal from '../assets/images/saal.png';
import kina from '../assets/images/kina-hand.png';
import ringe from '../assets/images/ringe.png';
import bogen from '../assets/images/bogen.png';
import blumen from '../assets/images/blumen.png';
import kleid from '../assets/images/brautkleid.png';
import davul from '../assets/images/davul-zurna.png';
import mokka from '../assets/images/mokka.png';
import stoffe from '../assets/images/stoffe.png';
import papeterie from '../assets/images/papeterie.png';

export const KATEGORIE_SLUGS = [
  'dugun-salonlari',
  'kina-mekanlari',
  'nisan-mekanlari',
  'fotograf-video',
  'dugun-dekorasyonu',
  'gelinlik',
  'muzik-orkestra',
  'ikram-pasta',
  'gelin-sac-makyaj',
  'diger',
] as const;

export type KategorieSlug = (typeof KATEGORIE_SLUGS)[number];

export interface Kategorie {
  slug: KategorieSlug;
  tr: string;
  de: string;
  text: string;
  bild: ImageMetadata;
}

export const KATEGORIEN: Kategorie[] = [
  { slug: 'dugun-salonlari', tr: 'Düğün Salonları', de: 'Hochzeitssäle', text: 'Säle für große Feste, vom ersten Tanz bis zur takı merasimi.', bild: saal },
  { slug: 'kina-mekanlari', tr: 'Kına Mekanları', de: 'Kına-Locations', text: 'Räume für den Kına-Abend, intim oder festlich.', bild: kina },
  { slug: 'nisan-mekanlari', tr: 'Nişan Mekanları', de: 'Verlobungs-Locations', text: 'Orte für Söz und Nişan im Kreis der Familien.', bild: ringe },
  { slug: 'fotograf-video', tr: 'Fotoğraf & Video', de: 'Fotografen und Videografen', text: 'Menschen, die Ihren Tag in Bildern erzählen.', bild: bogen },
  { slug: 'dugun-dekorasyonu', tr: 'Düğün Dekorasyonu', de: 'Hochzeitsdekoration', text: 'Blumen, Licht und Tischkultur mit Handschrift.', bild: blumen },
  { slug: 'gelinlik', tr: 'Gelinlik', de: 'Brautmode', text: 'Brautkleider, Kına-Kleider und Abendmode.', bild: kleid },
  { slug: 'muzik-orkestra', tr: 'Müzik & Orkestra', de: 'Musik, DJs, Davul & Zurna', text: 'Vom Davul & Zurna-Einzug bis zum Orchester.', bild: davul },
  { slug: 'ikram-pasta', tr: 'İkram & Pasta', de: 'Catering und Hochzeitstorten', text: 'Menüs, Süßes und die Torte für den großen Moment.', bild: mokka },
  { slug: 'gelin-sac-makyaj', tr: 'Gelin Saç & Makyaj', de: 'Make-up und Hair-Styling', text: 'Make-up und Frisur für Braut und Familie.', bild: stoffe },
  { slug: 'diger', tr: 'Diğer', de: 'Weitere Dienstleister', text: 'Papeterie, Hochzeitsautos, Planung und mehr.', bild: papeterie },
];

export const kategorie = (slug: string) => KATEGORIEN.find((k) => k.slug === slug);
