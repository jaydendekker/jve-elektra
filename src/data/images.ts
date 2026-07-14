// Centrale beeld-map. Alle projectfoto's worden hier geïmporteerd zodat
// astro:assets ze optimaliseert (resize + WebP) en we ze via een sleutel
// kunnen koppelen aan diensten en projecten.
//
// Nieuwe of vervangende foto's: leg het bestand in src/assets/projects/ met
// dezelfde naam en het hele project pakt de nieuwe versie automatisch op.

import type { ImageMetadata } from 'astro';

import kabelgotenUtiliteit from '../assets/projects/kabelgoten-utiliteit.jpg';
import groepenkastNieuwbouw from '../assets/projects/groepenkast-nieuwbouw.jpg';
import meterkastVervangen from '../assets/projects/meterkast-vervangen.jpg';
import groepenkastInbouw from '../assets/projects/groepenkast-inbouw.jpg';
import meterkastZonnepanelen from '../assets/projects/meterkast-zonnepanelen.jpg';
import verlichtingMaatwerk from '../assets/projects/verlichting-maatwerk.jpg';

export const projectImages = {
  'kabelgoten-utiliteit': kabelgotenUtiliteit,
  'groepenkast-nieuwbouw': groepenkastNieuwbouw,
  'meterkast-vervangen': meterkastVervangen,
  'groepenkast-inbouw': groepenkastInbouw,
  'meterkast-zonnepanelen': meterkastZonnepanelen,
  'verlichting-maatwerk': verlichtingMaatwerk,
} satisfies Record<string, ImageMetadata>;

export type ProjectImageKey = keyof typeof projectImages;
