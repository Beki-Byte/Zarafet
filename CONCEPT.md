# ZARAFET – Konzept

## Das Geschäft in 3 Sätzen
ZARAFET ist eine kuratierte Plattform für türkische Hochzeiten in ganz Deutschland: Söz, Nişan, Kına und Düğün.
Paare und ihre Familien finden hier ausgewählte Anbieter (Salons, Musik, Fotografie, Brautmode, Dekoration …) und
stellen ihnen direkt Anfragen; Anbieter werden aufgenommen, nicht eingekauft.
Die Seite verdient über Partnerschaften mit Anbietern (Gründungspartner, später Pakete) und muss deshalb wie eine
Luxusmarke wirken, nicht wie ein Branchenbuch.

## Zielgruppe und Hauptaktion
- **Paare (25–35) und ihre Mütter**, türkischstämmig, in Deutschland, oft am Handy. Hauptaktion: Anbieter finden
  bzw. den Hochzeitsplaner ausfüllen und Anfragen stellen.
- **Anbieter**: Hauptaktion Bewerbung als Gründungspartner.

## Persona für den Rundgang
**Elif, 29, Köln**, plant mit ihrer Mutter Nişan und Düğün für nächsten Sommer, ca. 400 Gäste. Sie sucht abends am
Handy einen Salon in Rhein-Ruhr und eine Davul-&-Zurna-Gruppe und will wissen, ob sie den Anbietern trauen kann.

## Funktionen
| Funktion | Seite | Stand |
|---|---|---|
| Suche nach Kategorie, Region, Fest | Startseite, `/anbieter/` | läuft (statisch, Client-Filter) |
| Filter und Ergebnisliste | Kategorie- und Regionsseiten | läuft |
| Hochzeitsplaner (7 Fragen → Plan) | `/planer/` | läuft, Zustand nur in der URL |
| Anfrage an Anbieter | Anbieterprofil | Formular → `[FORM_ENDPOINT]` |
| Bewerbung Gründungspartner | `/fuer-anbieter/` | Formular → `[FORM_ENDPOINT]` |
| Eintrag melden | `/eintrag-melden/` | Formular → `[FORM_ENDPOINT]` |
| Magazin | `/inspiration/` | läuft |

Datenmodell: Astro-Content-Collections (Anbieter, Artikel), keine Datenbank, keine Logins, keine Cookies.
Alle Anbieter sind derzeit als **Beispielprofil** markiert.

## Richtung: Luxus & Stille, mit editorialem Charakter
Hochzeitsmagazin statt Verzeichnis: viel Raum, Cormorant als Serifenschrift, Jost für Fließtext, Palette aus dem Logo
(Espresso, Karamell, Gold, Elfenbein). Moodboard und Logo werden unverändert übernommen.

**Bewegungsmaß:** langsam und weich (1,6–2,6 s, power2/power3), nur wo man ohnehin hinschaut. Keine Effekte in
Formularen, Planer, Filtern. „Bewegung reduzieren“ und schwache Geräte: alles steht sofort da.

Bewusst **nicht** verwendet (Klischee-Liste): Preloader 0–100, Shader-Hero, Partikel, Laufband, Hervorhebungs-Text
beim Scrollen, hochzählende Zahlen, riesiger Footer-Schriftzug, eigener Cursor, Smooth-Scroll-Bibliothek.

## Seitenplan Startseite
| Sektion | Frage der Besucherin | Bewegung |
|---|---|---|
| Hero mit Collage | Bin ich hier richtig? | **Besonderer Moment 1:** das große Bild wechselt langsam zwischen den Festen, die Beschriftung Düğün · Nişan · Söz zeigt, welches gerade zu sehen ist |
| Suche | Wo fange ich an? | keine |
| Der Weg zur Hochzeit | Was brauche ich für welches Fest? | **Besonderer Moment 2:** ein goldener Faden zieht sich beim Scrollen durch die vier Feste |
| Beliebte Kategorien | Was gibt es? | Bilder öffnen sich langsam |
| Ausgewählte Anbieter | Wer ist gut? | Karten kommen nacheinander |
| In ganz Deutschland | Gibt es das bei mir? | Liste kommt nacheinander |
| Inspiration | Ideen | Bilder öffnen sich |
| Gründungspartner | (Anbieter) Lohnt sich das? | keine |

Überall sonst: Seitenüberschrift Wort für Wort, Abschnittsüberschriften beim Hineinscrollen.

## Technik
GSAP 3.13 + ScrollTrigger lokal gebündelt (`src/fx/`, `src/scripts/motion.ts`, `src/scripts/home.ts`),
Geräte-Stufen über `src/fx/quality.js` (`?tier=low` zum Testen).

## Review
**Runde 1**
- Finish-Gate: HOLD → behoben: Filterlisten wurden durch Bild-Einblendung verdeckt (Ergebnislisten jetzt ohne Effekt);
  Glas-Navigation zeigte Text durchscheinend (jetzt fast deckend, kaum Verzerrung); Suche und Button im Hero stehen sofort da;
  goldener Faden nur am Desktop (mobil wird gewischt); keine Wortdrehung mehr.
- Barrierefreiheit: Nacharbeit → behoben: Anhalten-Knopf für den Bildwechsel (2.2.2), Planer springt bei Pfeiltasten
  nicht mehr weiter (3.2.2), Fehlermeldung im Planer als `role="alert"` und verknüpft (3.3.1), Kontraste
  (Fest-Beschriftung, Untertitel, Platzhalter, Fokus der Formularfelder).
- Persona Elif: Bewegung ließ beim Laden Lücken → behoben (sichtbare Bilder sofort, Kopf schneller).
  Offen und mit der Kundin zu klären (Inhalt, nicht Bewegung): „Empfohlen“/„Gründungspartner“ auf Beispielprofilen,
  fehlende E-Mail-Adresse in Fehlermeldung und Footer, Wortlaut Planer-Frage 6, Mehrfachauswahl Anlass, Kına-Tipp
  nur bei Kına, Leerseite mit Planer als erster Aktion.
- Reality Checker: Lauf abgebrochen (Nutzungslimit). Ersatzweise selbst geprüft: 35 Seiten, normal und mit
  „Bewegung reduzieren“, 0 Konsolenfehler, 0 Fehlerantworten, 0 verdeckte Inhalte, 0 externe Anfragen,
  kein localStorage/sessionStorage/Cookie im Build; Planer-Regressionstest bestanden. Unabhängige Wiederholung steht aus.
