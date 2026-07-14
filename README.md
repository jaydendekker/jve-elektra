# JVE Elektra — website

Premium, handgemaakte website voor **JVE Elektra**, zelfstandig elektricien in
IJmuiden en omgeving. Gebouwd met [Astro](https://astro.build) (statische output),
handgeschreven CSS met design tokens en minimale vanilla JS. Geen Tailwind, geen
UI-library.

Slogan: *"Uw partner in elektrotechniek"* · Kernwaarden: **Veilig · Vakkundig · Betrouwbaar**

Zie [`DESIGN.md`](./DESIGN.md) voor de ontwerpkeuzes (tokens, fonts, het
leidingwerk-motief en de zelfkritiek op het ontwerp).

---

## Lokaal draaien

Vereist: **Node 18+** (getest op Node 24).

```bash
npm install        # dependencies installeren
npm run dev        # dev-server op http://localhost:4321
```

## Bouwen & previewen

```bash
npm run build      # statische site naar ./dist
npm run preview    # de gebouwde site lokaal bekijken
```

De volledige site staat na `build` als statische HTML/CSS/JS in **`dist/`**.

## Deployen

Het is een statische site — `dist/` kan op elke host.

- **Netlify:** build command `npm run build`, publish directory `dist`.
- **Vercel:** framework preset "Astro" (detecteert alles automatisch).
- **Gewone hosting (FTP):** draai `npm run build` en upload de inhoud van `dist/`
  naar de webroot.

> Zet na deploy het echte domein op de juiste plekken (zie TODO's hieronder), zodat
> canonical-URLs, sitemap en Open Graph kloppen.

---

## Foto's

De echte projectfoto's staan in **`src/assets/projects/`** en worden door Astro
automatisch geoptimaliseerd (resize + WebP, geen layout shift). Ze zijn gekoppeld
via `src/data/images.ts`.

| Bestand | Gebruikt voor |
|---|---|
| `kabelgoten-utiliteit.jpg` | Hero + dienst *installaties* + project utiliteit |
| `groepenkast-nieuwbouw.jpg` | Dienst *nieuwbouw* + project nieuwbouw |
| `meterkast-vervangen.jpg` | Dienst *storing* + project meterkast |
| `groepenkast-inbouw.jpg` | Dienst *groepenkast* + project inbouw |
| `meterkast-zonnepanelen.jpg` | Dienst *veiligheidscontroles* + project zon |
| `verlichting-maatwerk.jpg` | Dienst *verlichting* + project verlichting |

**Een foto vervangen:** leg het nieuwe bestand met dezelfde naam in
`src/assets/projects/` en bouw opnieuw. Nieuwe foto's toevoegen: importeer ze in
`src/data/images.ts` en gebruik de sleutel in `src/data/diensten.ts` /
`src/data/projecten.ts`.

De originele, aangeleverde foto's (los + de merkposter) staan in `_bronfotos/`
(niet in git).

> Gebruik uitsluitend echte foto's van eigen werk — geen stockfoto's of AI-beelden.

## Social preview & favicon

```bash
npm run og         # genereert public/og-image.jpg (1200×630) + public/apple-touch-icon.png
```

Het script (`scripts/generate-og.mjs`) maakt de OG-image van de hero-foto met het
JVE-woordmerk erover. Draai het opnieuw als het logo, de slogan of de hero-foto
wijzigt. Het `favicon.svg` staat in `public/`.

---

## Nog invullen (TODO's)

Alle placeholders zijn in de code gemarkeerd met `[TODO]`. Overzicht:

| Wat | Waar |
|---|---|
| **KvK-nummer** | `src/data/site.ts` → `kvk` |
| **Naam eigenaar + achtergrond/ervaring** | `src/pages/over/index.astro` (`[TODO: …]`) |
| **Portretfoto vakman** | plaats in `src/assets/over/` en koppel in `over/index.astro` + home over-teaser |
| **Formulier-endpoint** | `src/pages/contact/index.astro` → vervang `WEB3FORMS_ACCESS_KEY` (maak gratis key op [web3forms.com](https://web3forms.com)) |
| **Echt domein** | `astro.config.mjs` (`SITE`), `public/robots.txt`, en `src/data/site.ts` (`url`) |
| **E-mailadres** | nu `jve.elektra@outlook.com` in `src/data/site.ts`; bij eigen domein vervangen door `info@…` |
| **Reactietijd** | `src/data/site.ts` → `reactietijd` (afstemmen met klant) |
| **Normvermelding (NEN 1010)** | nu bewust "volgens de geldende normen"; concreet maken pas na akkoord klant |
| **Privacy-details** | `src/pages/privacy/index.astro` — bewaartermijn, formulierverwerker, datum |
| **Reviews-sectie** | uitgecommentarieerd in `src/pages/over/index.astro`; invullen zodra er echte reviews zijn |

Er is bewust **niets verzonnen**: geen reviews, keurmerken, ervaringsjaren, prijzen
of garantietermijnen. Waar dat later logisch is, staat het component klaar met een
`[TODO]`.

---

## Structuur

```
src/
  assets/projects/     de 6 projectfoto's (worden geoptimaliseerd)
  components/          Header, Footer, Logo, Icon, ConduitLine, CtaBlock, Faq, …
  data/                site.ts (gegevens), diensten.ts, projecten.ts, images.ts
  layouts/Base.astro   HTML-skelet, fonts, SEO-head, header/footer
  lib/icons.ts         de zelfgetekende SVG-lijniconenset
  pages/               index, diensten/[slug], projecten, over, contact, privacy, 404
  styles/global.css    design tokens + type-scale + primitieven
public/                favicon, og-image, robots.txt
scripts/generate-og.mjs
```

Één bron van waarheid voor bedrijfsgegevens: **`src/data/site.ts`**. Pas daar een
telefoonnummer, e-mail of het werkgebied aan en het verandert overal.

## Techniek

- **Astro** static output, `trailingSlash: 'always'`, gecomprimeerde HTML.
- **Self-hosted variabele fonts** (Space Grotesk / Instrument Sans / JetBrains Mono)
  via `@fontsource-variable`, met `font-display: swap`.
- **SEO:** unieke title + meta-description per pagina, canonical, Open Graph,
  `sitemap.xml` (via `@astrojs/sitemap`), `robots.txt`, `lang="nl"`.
- **Structured data (JSON-LD):** `Electrician` op elke pagina, `FAQPage` op pagina's
  met FAQ, `Service` + `BreadcrumbList` op de dienstpagina's.
- **Toegankelijkheid:** semantische HTML, skip-link, zichtbare focus-states,
  AA-contrast, gekoppelde formulierlabels, `prefers-reduced-motion` volledig
  gerespecteerd (het leidingmotief staat dan stil).
- **Performance:** geoptimaliseerde WebP-afbeeldingen met vaste afmetingen (geen
  layout shift), lazy-loading buiten de hero, minimale JS. Doel: Lighthouse ≥ 95.
```
