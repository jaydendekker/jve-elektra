import type { ProjectImageKey } from './images';

export interface Project {
  /** mono-label, bewust géén volgordenummer — bv. "PROJECT — METERKAST" */
  label: string;
  title: string;
  beschrijving: string;
  tags: string[];
  photo: ProjectImageKey;
  alt: string;
  /** uitgelicht op de home */
  uitgelicht?: boolean;
}

export const projecten: Project[] = [
  {
    label: 'PROJECT — UTILITEIT',
    title: 'Kabelgoten & verdeelinstallatie',
    beschrijving:
      'Voedingskabels strak gebundeld op de kabelgoot en overzichtelijk aangesloten op de verdeelkast. Elke ader loopt in een rechte baan naar zijn groep, zodat uitbreiden en onderhoud later eenvoudig blijft.',
    tags: ['Utiliteit', 'Bedrijfspand'],
    photo: 'kabelgoten-utiliteit',
    alt: 'Strak aangelegde kabelgoten en verdeelkast in bedrijfspand',
    uitgelicht: true,
  },
  {
    label: 'PROJECT — NIEUWBOUW',
    title: 'Groepenkast in nieuwbouwwoning',
    beschrijving:
      'Nieuwe groepenkast opgebouwd op underlayment, met genummerde installatiebuizen die netjes gebundeld naar de kast lopen. Klaar om groep voor groep af te monteren en aan te sluiten.',
    tags: ['Woning', 'Nieuwbouw'],
    photo: 'groepenkast-nieuwbouw',
    alt: 'Nieuwe groepenkast met genummerde installatiebuizen tijdens nieuwbouw',
    uitgelicht: true,
  },
  {
    label: 'PROJECT — METERKAST',
    title: 'Meterkast vervangen',
    beschrijving:
      'Verouderde installatie vervangen door nieuwe groepen met automaten en aardlekbeveiliging, aangesloten op de slimme meter. Alles helder ingedeeld en gelabeld voor jaren vooruit.',
    tags: ['Woning', 'Renovatie'],
    photo: 'meterkast-vervangen',
    alt: 'Vervangen meterkast met nieuwe groepen en slimme meter',
    uitgelicht: true,
  },
  {
    label: 'PROJECT — INBOUW',
    title: 'Inbouw groepenkast',
    beschrijving:
      'Groepenkast strak weggewerkt in de wand, met aardlekautomaten per groep. Een nette, vlakke afwerking die past in een afgewerkte woonruimte zonder op te vallen.',
    tags: ['Woning', 'Afwerking'],
    photo: 'groepenkast-inbouw',
    alt: 'Strak weggewerkte inbouw groepenkast met aardlekautomaten',
  },
  {
    label: 'PROJECT — ZONNEPANELEN',
    title: 'Meterkast uitgebreid voor zonnepanelen',
    beschrijving:
      'Bestaande meterkast uitgebreid met de aansluiting voor de omvormer van de zonnepanelen. De opwek is veilig ingekoppeld op de installatie en klaar om terug te leveren.',
    tags: ['Woning', 'Verduurzaming'],
    photo: 'meterkast-zonnepanelen',
    alt: 'Meterkast uitgebreid met aansluiting voor zonnepanelen',
  },
  {
    label: 'PROJECT — VERLICHTING',
    title: 'Maatwerk LED-verlichting in boekenkast',
    beschrijving:
      'Warme LED-strips onder de planken van een boekenkast op maat, netjes weggewerkt en dimbaar. Overdag onzichtbaar, na zonsondergang een rustige lichtlijn door de kamer.',
    tags: ['Woning', 'Verlichting'],
    photo: 'verlichting-maatwerk',
    alt: 'Maatwerk LED-verlichting in boekenkast op maat',
  },
];

export const uitgelichteProjecten = projecten.filter((p) => p.uitgelicht);
