import type { ProjectImageKey } from './images';
import type { IconName } from '../lib/icons';

export interface Dienst {
  slug: string;
  icon: IconName;
  /** mono-eyebrow, bv. "DIENST — GROEPENKAST" */
  label: string;
  title: string;
  navTitle: string;
  /** één zin voor de home-lijst */
  oneLiner: string;
  photo: ProjectImageKey;
  metaTitle: string;
  metaDescription: string;
  /** één zin onder de hero-kop van de dienstpagina */
  introHero: string;
  watWeDoen: string[];
  wanneer: string[];
  faq: { q: string; a: string }[];
}

// Opmerking: we schrijven bewust "volgens de geldende normen" i.p.v. een
// concrete normverwijzing (bv. NEN 1010). Zet die pas hard neer na akkoord klant.
export const diensten: Dienst[] = [
  {
    slug: 'elektrische-installaties',
    icon: 'bolt',
    label: 'DIENST — INSTALLATIES',
    title: 'Elektrische installaties',
    navTitle: 'Elektrische installaties',
    oneLiner: 'Aanleg, uitbreiding en vernieuwing van uw installatie — netjes weggewerkt en volgens de norm.',
    photo: 'kabelgoten-utiliteit',
    metaTitle: 'Elektrische installaties in IJmuiden e.o. | JVE Elektra',
    metaDescription:
      'Nieuwe of uitgebreide elektrische installatie nodig in IJmuiden en omgeving? JVE Elektra legt groepen, leidingen en schakelmateriaal strak en volgens de norm aan.',
    introHero:
      'Nieuwe groepen, extra aansluitingen of een installatie die met u meegroeit — strak aangelegd en volgens de norm.',
    watWeDoen: [
      'Nieuwe leidingen, wandcontactdozen en schakelmateriaal aanleggen of bijplaatsen.',
      'Extra groepen aanleggen voor zware verbruikers zoals een inductiekookplaat, warmtepomp of laadpaal.',
      'Krachtstroom (400V) aanleggen voor machines, een werkplaats of een laadpunt.',
      'Bestaande bedrading vernieuwen en veilig aansluiten op de groepenkast.',
      'Leidingwerk strak en overzichtelijk wegwerken, ook in de meterkast.',
    ],
    wanneer: [
      'U verbouwt en de bestaande installatie is niet meer toereikend.',
      'Uw groepenkast zit vol en er kan geen groep meer bij.',
      'U wilt een laadpaal, zonnepanelen of warmtepomp laten aansluiten.',
      'Stoppen of automaten slaan er regelmatig uit door overbelaste groepen.',
    ],
    faq: [
      {
        q: 'Legt u ook krachtstroom (400V) aan?',
        a: 'Ja. Voor machines, een werkplaats of een laadpunt leggen wij een krachtstroomgroep aan en sluiten die veilig aan op uw installatie.',
      },
      {
        q: 'Kan de installatie terwijl ik er woon of werk?',
        a: 'Meestal wel. We stemmen vooraf af welke groepen wanneer spanningsloos gaan, zodat u zo min mogelijk merkt van het werk.',
      },
      {
        q: 'Werkt u volgens de geldende normen?',
        a: 'Ja. Uw installatie wordt aangelegd en aangesloten volgens de geldende normen, zodat alles veilig en controleerbaar is.',
      },
    ],
  },

  {
    slug: 'storing-verhelpen',
    icon: 'search',
    label: 'DIENST — STORING',
    title: 'Storing zoeken & verhelpen',
    navTitle: 'Storing verhelpen',
    oneLiner: 'Geen stroom of een groep die eruit ligt? Wij zoeken de oorzaak en verhelpen het — dag en nacht.',
    photo: 'meterkast-vervangen',
    metaTitle: 'Storing verhelpen in IJmuiden e.o. | 24/7 | JVE Elektra',
    metaDescription:
      'Elektrische storing in IJmuiden en omgeving? JVE Elektra zoekt de oorzaak en lost het snel op. 24/7 bereikbaar bij spoed en storingen.',
    introHero:
      'Geen stroom, een aardlekschakelaar die blijft uitschakelen of een groep die het begeeft — wij vinden de oorzaak en lossen het op.',
    watWeDoen: [
      'De oorzaak opsporen van een aardlekschakelaar of automaat die uitschakelt.',
      'Kortsluiting en aardlekfouten in de installatie lokaliseren en verhelpen.',
      'Defecte wandcontactdozen, schakelaars of aansluitingen vervangen.',
      'Uitval van één groep of van de hele installatie diagnosticeren.',
      'Na de reparatie controleren of de installatie weer veilig werkt.',
    ],
    wanneer: [
      'De aardlekschakelaar springt eruit en gaat er niet meer in.',
      'Een deel van uw huis of pand zit zonder stroom.',
      'Er is een brandlucht of een stopcontact wordt warm — bel dan direct.',
      'Na een verbouwing of waterschade werkt de installatie niet meer goed.',
    ],
    faq: [
      {
        q: "Zijn jullie ook 's avonds en in het weekend bereikbaar?",
        a: 'Ja. Bij spoed en storingen zijn wij dag en nacht bereikbaar. Bel 06 18 33 78 58 en we schakelen direct.',
      },
      {
        q: 'Wat kost het opsporen van een storing?',
        a: 'Dat hangt af van de aard van de storing. Na een korte intake weet u waar u aan toe bent; prijs op aanvraag. [TODO: eventueel voorrijkosten/uurtarief afstemmen met klant.]',
      },
      {
        q: 'Wat kan ik zelf doen voordat u komt?',
        a: 'Kijk of alleen een aardlekschakelaar of automaat is uitgeschakeld en probeer die één keer terug te zetten. Lukt dat niet of ruikt u iets, raak de kast dan niet aan en bel ons.',
      },
    ],
  },

  {
    slug: 'nieuwbouw-renovatie',
    icon: 'house',
    label: 'DIENST — NIEUWBOUW',
    title: 'Nieuwbouw & renovatie',
    navTitle: 'Nieuwbouw & renovatie',
    oneLiner: 'De complete elektrische installatie voor uw nieuwbouw of verbouwing — woning, bedrijf en utiliteit.',
    photo: 'groepenkast-nieuwbouw',
    metaTitle: 'Elektra nieuwbouw & renovatie IJmuiden e.o. | JVE Elektra',
    metaDescription:
      'Elektra voor nieuwbouw of verbouwing in IJmuiden en omgeving. JVE Elektra verzorgt de installatie voor woningen, bedrijven en utiliteit — van leidingwerk tot groepenkast.',
    introHero:
      'Van het eerste leidingwerk tot de afgemonteerde groepenkast — de elektra voor uw nieuwbouw of verbouwing, strak uitgevoerd.',
    watWeDoen: [
      'Complete installatie voor nieuwbouw: leidingwerk, groepenkast, schakelmateriaal en afmontage.',
      'Renovatie van bestaande installaties bij een verbouwing of uitbreiding.',
      'Installaties voor bedrijfspanden en utiliteit, inclusief verdeelkasten en kabelgoten.',
      'Meedenken over de indeling van groepen, aansluitpunten en verlichting op de tekening.',
      'Afstemmen met de andere partijen op de bouw, zodat de elektra op tijd klaar is.',
    ],
    wanneer: [
      'U bouwt een nieuwe woning of bedrijfspand en zoekt de elektricien.',
      'U verbouwt, breidt uit of gaat casco afbouwen.',
      'U wilt een aanbouw, dakopbouw of zolder van elektra voorzien.',
      'Een bedrijfsruimte moet worden ingericht met verdeelkast en krachtstroom.',
    ],
    faq: [
      {
        q: 'Werkt u samen met de aannemer of doet u alleen de elektra?',
        a: 'Beide kan. We stemmen af met uw aannemer en andere vakmensen, of we verzorgen zelfstandig het complete elektradeel.',
      },
      {
        q: 'Kunt u vanaf de bouwtekening meedenken?',
        a: 'Ja. Voordat er een kabel ligt, kijken we mee naar de indeling van groepen, aansluitpunten en verlichting, zodat het later precies klopt.',
      },
      {
        q: 'Doet u ook utiliteit en bedrijfspanden?',
        a: 'Ja. Naast woningen verzorgen wij installaties voor bedrijven en utiliteit, inclusief verdeelkasten en kabelgoten.',
      },
    ],
  },

  {
    slug: 'groepenkast-vervangen',
    icon: 'panel',
    label: 'DIENST — GROEPENKAST',
    title: 'Groepenkast & meterkast vervangen',
    navTitle: 'Groepenkast vervangen',
    oneLiner: 'Een verouderde of volle groepenkast vervangen of uitbreiden — veilig, overzichtelijk en toekomstklaar.',
    photo: 'groepenkast-inbouw',
    metaTitle: 'Groepenkast vervangen in IJmuiden e.o. | JVE Elektra',
    metaDescription:
      'Groepenkast of meterkast vervangen in IJmuiden en omgeving? JVE Elektra vervangt en breidt uit met aardlekautomaten — veilig en klaar voor koken, laden en zon.',
    introHero:
      'Een oude kast met stoppen of te weinig groepen? Wij vervangen of breiden uit — met aardlekautomaten en ruimte voor de toekomst.',
    watWeDoen: [
      'Verouderde groepenkast vervangen door een nieuwe met aardlekautomaten.',
      'Extra groepen bijplaatsen voor bijvoorbeeld inductie, een laadpaal of zonnepanelen.',
      'Meterkast opnieuw indelen en netjes bedraden, klaar voor de slimme meter.',
      'Aardlekbeveiliging controleren en op orde brengen voor de veiligheid.',
      'Groepen duidelijk labelen, zodat u weet wat waar op zit.',
    ],
    wanneer: [
      'Uw kast heeft nog oude stoppen in plaats van automaten.',
      'De groepenkast zit vol en u wilt uitbreiden.',
      'U gaat inductie koken, laden of zonnepanelen plaatsen en de kast moet mee.',
      'De aardlekschakelaar schakelt vaak uit of ontbreekt op groepen.',
    ],
    faq: [
      {
        q: 'Kan mijn oude meterkast een inductiekookplaat, laadpaal of zonnepanelen aan?',
        a: 'Vaak is daar een extra groep of een aangepaste kast voor nodig. Na een korte inspectie ziet u precies wat nodig is; wij breiden uit of vervangen waar dat moet.',
      },
      {
        q: 'Hoelang zit ik zonder stroom tijdens het vervangen?',
        a: 'Alleen tijdens het omzetten. We werken vlot door en zorgen dat u dezelfde dag weer volledig stroom heeft.',
      },
      {
        q: 'Krijg ik aardlekautomaten of losse aardlekschakelaars?',
        a: 'Meestal plaatsen we aardlekautomaten per groep. Dat is overzichtelijk en veilig: valt er één groep uit, dan blijven de andere gewoon werken.',
      },
    ],
  },

  {
    slug: 'verlichting',
    icon: 'bulb',
    label: 'DIENST — VERLICHTING',
    title: 'Verlichting binnen & buiten',
    navTitle: 'Verlichting',
    oneLiner: 'Advies en installatie van verlichting op maat — sfeer binnen, zicht en veiligheid buiten.',
    photo: 'verlichting-maatwerk',
    metaTitle: 'Verlichting binnen & buiten in IJmuiden e.o. | JVE Elektra',
    metaDescription:
      'Binnen- en buitenverlichting laten aanleggen in IJmuiden en omgeving? JVE Elektra adviseert en installeert LED, inbouwspots, dimmers en tuinverlichting op maat.',
    introHero:
      'Van warme LED in een kast op maat tot inbouwspots en verlichting in de tuin — advies en installatie die past bij uw ruimte.',
    watWeDoen: [
      'Binnenverlichting: inbouwspots, LED-strips, plafond- en wandarmaturen.',
      'Maatwerk zoals verlichting in kasten, nissen en onder keukenkastjes.',
      'Dimmers en schakelingen, zodat u de sfeer per ruimte regelt.',
      'Buitenverlichting voor oprit, gevel, tuin en berging — met sensor of schemerschakelaar.',
      'Advies over lichtpunten en lichtkleur voordat er geboord wordt.',
    ],
    wanneer: [
      'U mist lichtpunten of wilt af van één kaal plafondpunt.',
      'U wilt sfeer- of accentverlichting in kast, keuken of woonkamer.',
      "De oprit, gevel of tuin is 's avonds te donker.",
      'U wilt verlichting kunnen dimmen of automatisch laten schakelen.',
    ],
    faq: [
      {
        q: 'Adviseert u ook over lichtplan en lichtkleur?',
        a: 'Ja. Voordat we boren, kijken we samen naar het aantal lichtpunten, de plek en de lichtkleur, zodat het resultaat klopt met de ruimte.',
      },
      {
        q: 'Kunt u verlichting op maat maken, bijvoorbeeld in een kast?',
        a: 'Ja. Denk aan LED-strips onder planken of in nissen, netjes weggewerkt en met een eigen schakelaar of dimmer.',
      },
      {
        q: 'Installeert u ook buitenverlichting met sensor?',
        a: 'Zeker. We plaatsen gevel-, tuin- en opritverlichting, desgewenst met bewegingssensor of schemerschakelaar.',
      },
    ],
  },

  {
    slug: 'veiligheidscontroles',
    icon: 'shield',
    label: 'DIENST — KEURING',
    title: 'Veiligheidscontroles',
    navTitle: 'Veiligheidscontroles',
    oneLiner: 'Een periodieke controle van uw installatie — weten dat alles veilig en op orde is.',
    photo: 'meterkast-zonnepanelen',
    metaTitle: 'Veiligheidscontrole elektra IJmuiden e.o. | JVE Elektra',
    metaDescription:
      'Elektrische installatie laten controleren in IJmuiden en omgeving? JVE Elektra inspecteert groepenkast, aardlekbeveiliging en bedrading en adviseert wat nodig is.',
    introHero:
      'Weten dat uw installatie veilig is — een grondige controle van groepenkast, aardlekbeveiliging en bedrading, met een helder advies.',
    watWeDoen: [
      'Visuele en technische controle van de groepenkast en bedrading.',
      'De werking van aardlekschakelaars en automaten testen.',
      'Aarding en aansluitingen nakijken op veiligheid.',
      'Controle bij aankoop, verhuur of oplevering van een woning of pand.',
      'Heldere terugkoppeling van wat veilig is en wat aandacht nodig heeft.',
    ],
    wanneer: [
      'U koopt of verhuurt een woning en wilt de installatie laten nakijken.',
      'De installatie is jaren oud en nooit gecontroleerd.',
      'U twijfelt of de aardlekbeveiliging nog goed werkt.',
      'Een verzekeraar of huurder vraagt om een controle.',
    ],
    faq: [
      {
        q: 'Krijg ik een rapport van de controle?',
        a: 'U krijgt een duidelijke terugkoppeling van wat in orde is en wat aandacht nodig heeft, met een advies over eventuele aanpassingen. [TODO: vorm van rapportage/keuring afstemmen met klant.]',
      },
      {
        q: 'Wat controleert u precies?',
        a: 'We kijken naar de groepenkast, de werking van de aardlekbeveiliging, de aarding en de staat van de bedrading en aansluitingen.',
      },
      {
        q: 'Kunt u kleine gebreken meteen verhelpen?',
        a: 'Kleine dingen pakken we vaak direct mee. Voor grotere aanpassingen krijgt u eerst een heldere offerte.',
      },
    ],
  },
];

export const getDienst = (slug: string) => diensten.find((d) => d.slug === slug);
