import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { KATEGORIE_SLUGS } from './data/kategorien';

// Anbieter: eine Markdown-Datei pro Anbieter in src/content/anbieter/
// Der Text unter den Kopfdaten ist die deutsche Beschreibung.
const anbieter = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/anbieter' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      beispielprofil: z.boolean().default(false),
      aktiv: z.boolean().default(true),
      paket: z.enum(['basic', 'premium', 'elite']),
      gruendungspartner: z.boolean().default(false),
      kategorie: z.enum(KATEGORIE_SLUGS),
      stadt: z.string(),
      bundesland: z.string().optional(),
      region: z.string().optional(),
      telefon: z.string(),
      website: z.string().url().optional(),
      instagram: z.string().url().optional(),
      preisniveau: z.number().int().min(1).max(4).optional(),
      preise: z.string().optional(),
      kurz: z.string().optional(),
      beschreibung_tr: z.string().optional(),
      leistungen: z.array(z.string()).default([]),
      titelbild: image(),
      bilder: z.array(image()).default([]),
      video: z.string().url().optional(),
      startseite: z.boolean().default(false),
      aktiv_bis: z.coerce.date().optional(),
    }),
});

// Magazin: eine Markdown-Datei pro Artikel in src/content/magazin/
const magazin = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/magazin' }),
  schema: ({ image }) =>
    z.object({
      titel: z.string(),
      teaser: z.string(),
      thema: z.enum(['Kına', 'Dekoration', 'Brautmode', 'Traditionen']),
      datum: z.coerce.date(),
      lesezeit: z.number().int(),
      titelbild: image(),
      bildAlt: z.string(),
      platzhalter: z.boolean().default(false),
      anbieter: z.array(z.string()).default([]),
    }),
});

export const collections = { anbieter, magazin };
