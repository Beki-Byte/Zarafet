// Zentrale Angaben zur Website. Alles in [ECKIGEN KLAMMERN] ist ein Platzhalter, den du ersetzt.
export const SITE = {
  name: 'ZARAFET',
  claim: 'The Art of Turkish Weddings',
  url: 'https://www.zarafet.de', // [DOMAIN], auch in astro.config.mjs ändern

  // Kontakt und Impressum
  inhaber: '[NAME]',
  adresse: '[ADRESSE]',
  email: '[E-MAIL]', // z. B. anfrage@zarafet.de
  emailPartner: '[E-MAIL]', // z. B. partner@zarafet.de
  telefon: '[TELEFON]',
  instagram: '[INSTAGRAM-LINK]',

  // Formulare: Adresse deines EU-Formulardienstes (z. B. ein Endpunkt, der per POST E-Mails verschickt)
  formEndpoint: '[FORM_ENDPOINT]',

  // Hoster und Formulardienst für die Datenschutzerklärung
  hoster: '[HOSTER, z. B. IONOS SE, Elgendorfer Str. 57, 56410 Montabaur]',
  formulardienst: '[FORMULARDIENST MIT ANSCHRIFT]',

  // Gründungspartner: freie Plätze pflegst du hier selbst
  gruenderPlaetzeGesamt: 30,
  gruenderPlaetzeFrei: 30,
} as const;

export const formReady = () => !SITE.formEndpoint.startsWith('[');
