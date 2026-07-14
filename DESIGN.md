# DESIGN.md — JVE Elektra

Ontwerpdocument. Eerst denken, dan bouwen. Dit legt de definitieve keuzes vast en
verantwoordt waarom de site er zó uitziet en niet als "zomaar een installateur".

---

## 1. Concept in één zin

**"Van donker naar licht."** JVE Elektra brengt letterlijk stroom en licht in een
pand — dat vertalen we in een pagina die ademt tussen diepe, elektrische
nachtblauw-secties (hero, spoed, footer) en rustige, heldere werk-secties
(diensten, projecten, werkwijze). Het contrast is inhoudelijk logisch, niet
decoratief. Rustig en volwassen; de durf zit op één plek (het leidingmotief),
de rest is gedisciplineerd.

---

## 2. Design tokens (definitief)

Alles als CSS custom properties in `src/styles/global.css`.

| Token | Waarde | Gebruik |
|---|---|---|
| `--navy-950` | `#060B16` | Basis donkere secties (diep nachtblauw, geen plat zwart) |
| `--navy-900` | `#0A1424` | Donkere sectie-variant / gradient-diepte |
| `--navy-800` | `#0C1626` | Kaarten/vlakken op donker |
| `--navy-700` | `#16233A` | Randen/hairlines op donker |
| `--blauw` | `#2D7DF6` | Primair accent: CTA's, actieve states, puls |
| `--blauw-glow` | `#6FB2FF` | Highlights, focus-ring, animatie-puls |
| `--blauw-ink` | `#1B5FCC` | Tekst-links op licht (AA-contrast, i.p.v. te lichte `--blauw`) |
| `--offwhite` | `#F4F6FA` | Lichte secties |
| `--wit` | `#FFFFFF` | Kaarten op licht, koppen |
| `--tekst-licht` | `#E9EEF6` | Tekst op donker |
| `--tekst-donker` | `#0E1523` | Tekst op licht |
| `--grijs` | `#8A94A6` | Secundaire tekst, mono-labels |
| `--lijn-licht` | `rgba(14,21,35,.10)` | Hairlines op licht |

**Contrastregels (WCAG AA):**
- `--blauw` NOOIT als lopende tekst op donker of als kleine tekst op licht.
  Voor links op licht gebruiken we `--blauw-ink`.
- Body op donker = `--tekst-licht` op `--navy-950` → ~13:1. ✔
- Body op licht = `--tekst-donker` op `--offwhite` → ~15:1. ✔
- Focus-ring altijd `--blauw-glow`, 2px, met offset — zichtbaar op beide achtergronden.

**Radius/lijn (afgeleid van het vak):** één hoekradius `--radius: 14px` (grote
vlakken) en `--radius-s: 8px`. Het leidingmotief en de iconen delen dezelfde
bochtstraal → alsof alles met dezelfde installatiebuis is gebogen. Lijnen zijn
hairline (1px) of "kabel" (2px). Nooit dikke borders.

---

## 3. Typografie

Drie families, elk met een taak. Bewust NIET Inter/Montserrat.

- **Display — Space Grotesk (variable, tot 700).**
  Technische grotesk met eigenzinnige, geëngineerde lettervormen. Draagt grote
  maten met lef, voelt precies/gemaakt — past bij elektrotechniek — en is geen
  standaardkeuze. Zwaar en strak gespatieerd voor H1/H2; in kapitalen voor korte
  koppen ("STORING?").
- **Body — Instrument Sans (variable).**
  Neutrale, humanistische sans met uitstekende leesbaarheid, iets warmer dan
  Inter. Houdt de lopende tekst rustig zodat display en mono mogen spreken.
- **Utility — JetBrains Mono (variable).**
  Monospace voor eyebrows, specs en het telefoonnummer in de spoedsectie:
  `DIENST — GROEPENKASTEN`, `PROJECT — METERKAST`. Geeft een
  "installatietekening"-laag die bij het vak hoort.

Allemaal **self-hosted** via `@fontsource-variable/*`, `font-display: swap`.

**Schaal (`clamp()`, fluid):**

```
--step--1: clamp(.83rem, .8rem + .15vw, .9rem)     labels klein
--step-0 : clamp(1rem, .96rem + .2vw, 1.125rem)    body
--step-1 : clamp(1.2rem, 1.1rem + .5vw, 1.5rem)    intro
--step-2 : clamp(1.5rem, 1.3rem + 1vw, 2.1rem)     H3
--step-3 : clamp(2rem, 1.6rem + 2vw, 3.25rem)      H2
--step-4 : clamp(2.6rem, 1.9rem + 3.6vw, 5rem)     H1
--step-5 : clamp(3.4rem, 2rem + 7vw, 8rem)         display "STORING?" / telefoon
```

H1 op desktop richting ~80px, spoed-display richting ~128px. Line-height voor
display 0.98–1.05, tracking negatief (−0.02em) bij grote koppen.

---

## 4. Signatuur: het leidingwerk-lijnmotief

Het ene ding waaraan de site herkend wordt. Vertaling van de kaarsrechte,
parallelle kabelbanen op de projectfoto's naar één dunne (2px) "kabelgoot" die
door de pagina loopt.

**Verloop (desktop):**

```
   HERO ┐  (lijn vertrekt uit het logo/hero-hoek)
        │
        │        secties links langs de goot
        └──┐     (90°-bocht, afgeronde hoek = installatiebuis)
           │
        ┌──┘     jog naar binnen bij de spoedsectie
        │
        │
        └──────● eindigt bij contact in een klein bliksem-eindpunt
```

- **Techniek:** één `<svg>`, absoluut gepositioneerd over de volledige
  documenthoogte, in een 1:1 pixel-coördinatenstelsel (viewBox = `0 0 breedte
  hoogte`, herberekend bij load + resize → geen vervorming van de bochten). Path
  loopt door de linker "goot" met 2–3 afgeronde 90°-bochten, met kleine
  knooppunt-stipjes ter hoogte van elke sectie-kop (`data-conduit-node`) → "langs
  de secties".
- **Page-load (één georkestreerd moment):** de lijn "trekt" zichzelf in via
  `stroke-dashoffset` van volle lengte → 0 in ~600ms, `ease-out`. Daarna
  terughoudend.
- **Puls (stroom door de leiding):** een tweede, heldere `--blauw-glow`-segment
  (~120px) reist periodiek langs het path (elke ~7s, of getriggerd bij scroll),
  met `drop-shadow`-glow. In de spoedsectie nét iets nadrukkelijker
  (sneller/helderder).
- **Mobiel (≤720px):** versimpeld — geen doorlopende goot, maar korte verticale
  "goot-tikjes" als sectiescheiding + het bliksem-eindpunt bij contact. Puls uit.
- **`prefers-reduced-motion`:** volledig respecteren — lijn staat meteen
  getekend, geen draw-in, geen puls. Alles blijft zichtbaar en klopt.

De durf zit hier. De rest van de site beweegt niet uit zichzelf.

---

## 5. Iconen & logo

- **Iconen:** één zelfgetekende SVG-lijniconenset, 1.5px stroke, `round`
  lijneinden, dezelfde bochtradius als het leidingmotief. Geen emoji, geen
  icon-font, geen gemixte stijlen. Set: bliksem, vergrootglas (storing), huis
  (nieuwbouw), groepenkast, lamp (verlichting), schild (keuring), telefoon,
  whatsapp, mail, pijl, check, klok.
- **Logo:** SVG-woordmerk `JVE` met een bliksemschicht geïntegreerd in de V,
  daaronder gespatieerd `ELEKTRA` tussen twee streepjes (zoals de poster, maar
  volwassener/rustiger). Wit-op-donker en donker-op-licht variant via
  `currentColor`.
- **Favicon:** de J+bliksem als compact merkteken (`favicon.svg`).
- **OG-image:** 1200×630, donker navy, logo + slogan "Uw partner in
  elektrotechniek", gerasterd uit SVG via `sharp` (`scripts/generate-og.mjs`).

---

## 6. Home — layout per sectie (wireframes)

Ritme: **donker → licht → licht → DONKER → licht → licht → licht → licht →
DONKER**. Elke sectie een ander patroon; nergens "drie identieke kaartjes" als
enige truc.

**1. Hero (donker, full-bleed foto + navy-overlay)**
```
┌───────────────────────────────────────────────┐
│ mono: JVE ELEKTRA — IJMUIDEN EN OMGEVING        │  ← foto: kabelgoten-utiliteit
│                                                 │     navy-overlay links→transparant
│ Elektrotechniek                                 │
│ zonder losse eindjes.            [kabelbeeld]   │
│ subregel …                                      │
│ [ Bel 06 18 33 78 58 ]  Bekijk ons werk →       │
│ ◦ 24/7 bereikbaar bij spoed & storingen         │  ← leidingmotief start hier
└───────────────────────────────────────────────┘
```
Geen "tekst links / stockfoto rechts"-cliché: de foto is full-bleed bewijs van
vakmanschap, content ligt eroverheen met een navy-verloop voor leesbaarheid.

**2. Vertrouwensstrook (licht) — géén carrousel**
```
── Eén vast aanspreekpunt · Duidelijke offerte vooraf ─────────────
── Volgens de geldende normen · KvK-geregistreerd ────────────────
```
Vier korte punten op één horizontale hairline-strip met mono-scheiding.

**3. Diensten (licht) — asymmetrische hover-lijst, GEEN 6 kaartjes**
```
┌── lijst (mono-label + grote titel + 1 zin) ──┐ ┌── foto-reveal ──┐
│ DIENST — INSTALLATIES   Elektrische inst… →  │ │                 │
│ DIENST — STORING        Storing zoeken … →   │ │  [foto wisselt  │
│ DIENST — NIEUWBOUW      Nieuwbouw & reno →    │ │   bij hover/tap]│
│ … (6 rijen)                                  │ │                 │
└──────────────────────────────────────────────┘ └─────────────────┘
```
Hover/tap op een rij toont rechts de bijpassende projectfoto. Mobiel: rijen met
kleine inline-thumbnail. Elke rij linkt naar de eigen dienstpagina.

**4. Spoedsectie (donker, statement)**
```
┌───────────────────────────────────────────────┐
│  STORING?                                       │  ← display, paginabreed
│  06 18 33 78 58                                 │  ← mono/tel-link, enorm
│  Dag en nacht staan wij voor u klaar — 24/7.    │
└───────────────────────────────────────────────┘
```
Puls door de leiding hier nadrukkelijker. Typografie doet het werk, geen foto.

**5. Recente projecten (licht)** — 3 uitgelicht, ongelijke mozaïek (1 groot + 2),
mono-label + titel, link → /projecten/.

**6. Werkwijze (licht)** — 4 genummerde stappen op een lijn (nummering mág: het
is een volgorde). Grote `01–04` in outline-cijfers langs de goot.

**7. Over-teaser (licht)** — portret-placeholder links, statement rechts: "geen
callcenter, geen planner, geen wisselende monteurs" → /over/.

**8. FAQ (licht)** — `details/summary`-accordion, 5 vragen, hairline-scheiding.
`FAQPage` JSON-LD.

**9. Contact-CTA + footer (donker)** — groot bel/app-blok, dan footer met
diensten-links, werkgebied, KvK `[TODO]`, privacy. Leidingmotief eindigt hier in
bliksem-eindpunt.

**Mobiel:** sticky bottom-bar met "Bellen" + "WhatsApp" (verdwijnt bij het
contactformulier). Header wordt bij scroll een slanke sticky bar.

---

## 7. Dienstpagina's, projecten, over, contact

- **Dienst-template** (`/diensten/[slug]/`): hero (dienstnaam + 1 zin) → "Wat we
  doen" (3–5 concrete punten, correct vakjargon) → "Wanneer schakelt u ons in"
  (herkenbare situaties) → gekoppelde projectfoto → mini-FAQ (3) → CTA-blok met
  telefoonnummer. Unieke copy per dienst uit `src/data/diensten.ts`.
- **Fotokoppeling:** groepenkast → meterkast/inbouw-foto's; verlichting →
  boekenkast; nieuwbouw → plywood-installatie; storing → meterkast-vervangen;
  installaties → kabelgoten; veiligheid → inbouw-groepenkast.
- **/projecten/:** 6 echte projecten, `PROJECT — METERKAST`-labels (geen
  volgorde-nummers), tags (Woning/Utiliteit/Verlichting), natuurlijke foto's.
- **/over/:** zzp-verhaal, kernwaarden Veilig/Vakkundig/Betrouwbaar in 3 alinea's
  (geen kaartjes). Naam/achtergrond/KvK als `[TODO]`.
- **/contact/:** groot tel + WhatsApp + mail bovenaan, dán kort formulier
  (Web3Forms-endpoint placeholder + `mailto:`-fallback).

---

## 8. Zelfkritiek — wat ik heb weggegooid omdat het generiek was

Voor het bouwen langs de "ziet dit eruit als élke installateur?"-lat gehaald:

1. **6 identieke dienstkaartjes in een grid** → vervangen door een asymmetrische
   hover-lijst met foto-reveal. Reden: het drie/zes-kaartjes-grid is hét
   AI-installateur-cliché.
2. **Hero met tekst links en foto rechts** → vervangen door full-bleed
   vakmanschap-foto met navy-verloop en overliggende content. De foto ís het
   argument.
3. **Fade-in op elke sectie** → geschrapt. Eén georkestreerd leidingmotief-moment
   bij load; secties zijn verder stil. Geen scroll-confetti.
4. **Paars/roze gradients, glassmorphism-kaarten, emoji-iconen** → verboden.
   Alleen diep navy, echte foto's, hairline-lijnen, één zelfgetekende iconenset.
5. **Eén lange donkere pagina** (zwart + neonaccent) → vervangen door het
   donker↔licht-ritme; donker is diep navy, niet plat zwart.
6. **Verzonnen sociale bewijzen** (reviews, keurmerken, jaren ervaring) → niet
   gebruikt. Reviews-component wél gebouwd maar uitgecommentarieerd met `[TODO]`;
   de klant is net gestart.
7. **Nietszeggende knoppen** ("Meer info", "Submit") → knoppen zeggen wat er
   gebeurt: "Bel 06 18 33 78 58", "Vraag offerte aan", "Bekijk projecten".

---

## 9. Techniek & kwaliteit (doelen)

- Astro, statische output, handgeschreven CSS + minimale vanilla JS. Geen
  Tailwind/UI-library.
- Mobile-first; getest op 375 / 768 / 1440. Self-hosted fonts, WebP via
  `astro:assets`, `loading="lazy"` buiten de hero, geen layout shift.
- Toegankelijk: semantische HTML, zichtbare focus (`--blauw-glow`), AA-contrast,
  Nederlandse alt-teksten, gekoppelde formulierlabels, skip-link.
- SEO: unieke title + meta per pagina (dienst + IJmuiden e.o.), Open Graph,
  `lang="nl"`, sitemap.xml, robots.txt, canonical, JSON-LD `Electrician` +
  `FAQPage`.
- Doel: Lighthouse ≥ 95 op alle vier de scores.
