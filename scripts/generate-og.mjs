// Genereert de OG-image (1200x630) en de apple-touch-icon (180x180).
// OG = de echte hero-foto (kabelgoten) met een navy-panel en het JVE-woordmerk.
// Draai met: npm run og
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const W = 1200;
const H = 630;
const PHOTO = 'src/assets/projects/kabelgoten-utiliteit.jpg';

await mkdir('public', { recursive: true });

// Navy-panel + woordmerk + slogan als SVG-overlay.
const overlay = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#060B16" stop-opacity="0.97"/>
      <stop offset="0.55" stop-color="#060B16" stop-opacity="0.82"/>
      <stop offset="1" stop-color="#060B16" stop-opacity="0.25"/>
    </linearGradient>
    <linearGradient id="vert" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#060B16" stop-opacity="0.35"/>
      <stop offset="0.6" stop-color="#060B16" stop-opacity="0"/>
      <stop offset="1" stop-color="#060B16" stop-opacity="0.6"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#scrim)"/>
  <rect width="${W}" height="${H}" fill="url(#vert)"/>

  <!-- woordmerk -->
  <g transform="translate(80, 132)">
    <text x="0" y="0" font-family="Helvetica, Arial, sans-serif" font-size="112" font-weight="700" fill="#FFFFFF" letter-spacing="2">JVE</text>
    <path d="M232 -96 L198 -44 L216 -44 L204 -6 L242 -58 L222 -58 L236 -96 Z" fill="#2D7DF6"/>
    <text x="4" y="44" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="500" fill="#E9EEF6" letter-spacing="14">ELEKTRA</text>
  </g>

  <!-- slogan + regio -->
  <text x="82" y="360" font-family="Helvetica, Arial, sans-serif" font-size="52" font-weight="700" fill="#FFFFFF">Uw partner in elektrotechniek</text>
  <text x="82" y="416" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="400" fill="#9FB2CC">Elektricien in IJmuiden en omgeving</text>

  <!-- 24/7 badge -->
  <g transform="translate(82, 470)">
    <rect x="0" y="0" width="360" height="56" rx="28" fill="#0C1626" stroke="#2D7DF6" stroke-opacity="0.5"/>
    <circle cx="34" cy="28" r="6" fill="#6FB2FF"/>
    <text x="54" y="37" font-family="Helvetica, Arial, sans-serif" font-size="24" font-weight="500" fill="#6FB2FF">24/7 bij spoed &amp; storingen</text>
  </g>

  <!-- telefoon -->
  <text x="82" y="580" font-family="Helvetica, Arial, sans-serif" font-size="34" font-weight="700" fill="#2D7DF6">06 18 33 78 58</text>
</svg>`;

const base = await sharp(PHOTO).resize(W, H, { fit: 'cover', position: 'right' }).toBuffer();
await sharp(base)
  .composite([{ input: Buffer.from(overlay) }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile('public/og-image.jpg');
console.log('✓ public/og-image.jpg');

// apple-touch-icon uit de favicon
await sharp('public/favicon.svg', { density: 384 })
  .resize(180, 180)
  .png()
  .toFile('public/apple-touch-icon.png');
console.log('✓ public/apple-touch-icon.png');
