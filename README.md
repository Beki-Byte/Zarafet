# ZARAFET · The Art of Turkish Weddings

Statische Website mit [Astro](https://astro.build). Keine Datenbank, keine Cookies, kein Tracking.

## Starten

```bash
npm install
npm run dev      # Vorschau unter http://localhost:4321
npm run build    # fertige Website im Ordner dist/
```

## Einen Anbieter anlegen

1. Eine Datei in `src/content/anbieter/` kopieren, z. B. `beispiel-salon-koeln.md`.
2. Umbenennen: Der Dateiname wird die Adresse, z. B. `salon-yildiz-koeln.md` → `/anbieter/salon-yildiz-koeln/`.
3. Kopfdaten ausfüllen (`name`, `paket`, `kategorie`, `stadt`, `telefon` …), `beispielprofil: false` setzen.
4. Fotos nach `src/assets/images/anbieter/` legen und in `titelbild` und `bilder` eintragen.
5. Unter den Kopfdaten steht die deutsche Beschreibung, in `beschreibung_tr` die türkische.

Die Website hält sich automatisch an das Paket (Basic: 3 Fotos, kein Formular usw.).
Kategorien: `dugun-salonlari`, `kina-mekanlari`, `nisan-mekanlari`, `fotograf-video`, `dugun-dekorasyonu`, `gelinlik`, `muzik-orkestra`, `ikram-pasta`, `gelin-sac-makyaj`, `diger`.
Neue Städte: `src/data/regionen.ts`.

**Beispielprofile entfernen:** alle Dateien `src/content/anbieter/beispiel-*.md` löschen.

## Wichtige Dateien

| Was | Wo |
|---|---|
| Kontakt, Formular-Endpunkt, Gründungspartner-Plätze | `src/data/site.ts` |
| Domain | `astro.config.mjs` und `src/data/site.ts` |
| Kategorien | `src/data/kategorien.ts` |
| Magazin-Artikel | `src/content/magazin/` |
| Farben und Schriften | `src/styles/global.css` |
| Texte der Oberfläche (für TR/EN vorbereitet) | `src/i18n/ui.ts` |
| Button-, Glas- und Rahmeneffekte (React Bits) | `src/components/reactbits/` |
| Scroll-Animationen und Effekte | `src/fx/`, `src/scripts/motion.ts`, `src/scripts/home.ts` |

## Bewegung

- Bausteine (GSAP, Lenis, three.js) in `src/fx/`, Regie in `src/scripts/motion.ts` (alle Seiten) und `src/scripts/home.ts` (Startseite).
- Startseite: Preloader, Seiden-Shader im Hero, Laufband der Feste, gepinnte Geschichte „Der Weg zur Hochzeit“ (goldene Partikel: Söz → Nişan → Kına → Düğün-Blume).
- Alle Seiten: weiches Scrollen, Überschriften steigen aus einer Maske, Bilder öffnen sich, eigener Cursor, Header blendet beim Runterscrollen aus.
- Wer im System „Bewegung reduzieren“ eingestellt hat, sieht eine ruhige Fassung ohne Animation. Testen mit `?tier=low`, `?tier=mid`, `?tier=high`.
- Es wird nichts im Browser gespeichert.

## Für später vorbereitet

- Türkisch und Englisch: `i18n` in `astro.config.mjs`, Texte in `src/i18n/ui.ts`.
- Datenbank, Login, Dashboard, Stripe: Die Anbieter-Felder in `src/content.config.ts` sind das Datenmodell, das 1 : 1 in eine Datenbank übernommen werden kann.

Bildnachweise: `IMAGE-CREDITS.md`. Lizenz der React-Bits-Komponenten: `src/components/reactbits/LICENSE-react-bits.md`.
