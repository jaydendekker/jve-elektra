// Centrale bedrijfsgegevens — één bron van waarheid.
// Pas hier aan als een nummer, e-mail of het werkgebied verandert.

export const site = {
  naam: 'JVE Elektra',
  slogan: 'Uw partner in elektrotechniek',
  usp: '24/7 bereikbaar bij spoed & storingen',
  kernwaarden: ['Veilig', 'Vakkundig', 'Betrouwbaar'] as const,

  // Werkgebied — komt terug in titels, teksten en structured data.
  werkgebied: 'IJmuiden en omgeving',
  werkgebiedKort: 'IJmuiden e.o.',
  // Plaatsen voor lokale SEO / areaServed (IJmond en omgeving).
  plaatsen: [
    'IJmuiden', 'Velsen', 'Velserbroek', 'Santpoort', 'Driehuis',
    'Beverwijk', 'Heemskerk', 'Haarlem',
  ],

  // Contact
  telefoonDisplay: '06 18 33 78 58',
  telefoonHref: 'tel:+31618337858',
  whatsappHref: 'https://wa.me/31618337858',
  // TODO: zodra er een eigen domein is (bv. jve-elektra.nl), vervangen door info@jve-elektra.nl
  email: 'jve.elektra@outlook.com',
  emailHref: 'mailto:jve.elektra@outlook.com',

  // TODO: KvK-nummer invullen zodra bekend (klant is net ingeschreven).
  kvk: '[TODO: KvK-nummer]',

  // TODO: verwachte reactietijd afstemmen met klant voordat je dit hard neerzet.
  reactietijd: 'Op werkdagen reageren wij doorgaans binnen 24 uur. Bij spoed belt u direct.',

  // Domein (ook in astro.config.mjs). TODO: echt domein invullen.
  url: 'https://www.jve-elektra.nl',
} as const;

export type Site = typeof site;
