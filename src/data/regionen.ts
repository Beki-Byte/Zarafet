// Die elf Metropolregionen Deutschlands und eine Liste von Städten.
// Neue Stadt? Einfach unten ergänzen: 'Stadtname': ['Bundesland', 'Metropolregion' oder null].

export const METROPOLREGIONEN = [
  'Berlin/Brandenburg',
  'Hamburg',
  'Bremen-Oldenburg',
  'Hannover-Braunschweig-Göttingen-Wolfsburg',
  'Rhein-Ruhr',
  'FrankfurtRheinMain',
  'Rhein-Neckar',
  'Stuttgart',
  'Nürnberg',
  'München',
  'Mitteldeutschland',
] as const;

export const BUNDESLAENDER = [
  'Baden-Württemberg', 'Bayern', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg', 'Hessen',
  'Mecklenburg-Vorpommern', 'Niedersachsen', 'Nordrhein-Westfalen', 'Rheinland-Pfalz',
  'Saarland', 'Sachsen', 'Sachsen-Anhalt', 'Schleswig-Holstein', 'Thüringen',
] as const;

type Eintrag = [bundesland: string, region: string | null];

export const STAEDTE: Record<string, Eintrag> = {
  Berlin: ['Berlin', 'Berlin/Brandenburg'],
  Potsdam: ['Brandenburg', 'Berlin/Brandenburg'],
  Hamburg: ['Hamburg', 'Hamburg'],
  Bremen: ['Bremen', 'Bremen-Oldenburg'],
  Oldenburg: ['Niedersachsen', 'Bremen-Oldenburg'],
  Hannover: ['Niedersachsen', 'Hannover-Braunschweig-Göttingen-Wolfsburg'],
  Braunschweig: ['Niedersachsen', 'Hannover-Braunschweig-Göttingen-Wolfsburg'],
  Köln: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Düsseldorf: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Duisburg: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Essen: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Dortmund: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Bochum: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Gelsenkirchen: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Wuppertal: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Bonn: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Mönchengladbach: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Krefeld: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Oberhausen: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Hagen: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Leverkusen: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Neuss: ['Nordrhein-Westfalen', 'Rhein-Ruhr'],
  Bielefeld: ['Nordrhein-Westfalen', null],
  'Frankfurt am Main': ['Hessen', 'FrankfurtRheinMain'],
  'Offenbach am Main': ['Hessen', 'FrankfurtRheinMain'],
  Wiesbaden: ['Hessen', 'FrankfurtRheinMain'],
  Darmstadt: ['Hessen', 'FrankfurtRheinMain'],
  Hanau: ['Hessen', 'FrankfurtRheinMain'],
  Mainz: ['Rheinland-Pfalz', 'FrankfurtRheinMain'],
  Mannheim: ['Baden-Württemberg', 'Rhein-Neckar'],
  Heidelberg: ['Baden-Württemberg', 'Rhein-Neckar'],
  'Ludwigshafen am Rhein': ['Rheinland-Pfalz', 'Rhein-Neckar'],
  Stuttgart: ['Baden-Württemberg', 'Stuttgart'],
  'Esslingen am Neckar': ['Baden-Württemberg', 'Stuttgart'],
  Ludwigsburg: ['Baden-Württemberg', 'Stuttgart'],
  Böblingen: ['Baden-Württemberg', 'Stuttgart'],
  Sindelfingen: ['Baden-Württemberg', 'Stuttgart'],
  Heilbronn: ['Baden-Württemberg', 'Stuttgart'],
  Göppingen: ['Baden-Württemberg', 'Stuttgart'],
  Reutlingen: ['Baden-Württemberg', 'Stuttgart'],
  Karlsruhe: ['Baden-Württemberg', null],
  Ulm: ['Baden-Württemberg', null],
  München: ['Bayern', 'München'],
  Augsburg: ['Bayern', 'München'],
  Nürnberg: ['Bayern', 'Nürnberg'],
  Fürth: ['Bayern', 'Nürnberg'],
  Erlangen: ['Bayern', 'Nürnberg'],
  Leipzig: ['Sachsen', 'Mitteldeutschland'],
  Dresden: ['Sachsen', 'Mitteldeutschland'],
  Kiel: ['Schleswig-Holstein', null],
  Saarbrücken: ['Saarland', null],
};

export const ortInfo = (stadt: string, bundesland?: string, region?: string) => {
  const e = STAEDTE[stadt];
  return {
    bundesland: bundesland ?? e?.[0] ?? '',
    region: region ?? e?.[1] ?? null,
  };
};

// Städte als Adresse: Köln -> koeln, Düsseldorf -> duesseldorf
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/i̇/g, 'i')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
