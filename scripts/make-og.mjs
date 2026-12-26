import sharp from 'sharp';

const avatarSize = 240;
const avatarLeft = 880;
const avatarTop = 195;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#161b14"/>
  <g font-family="sans-serif" font-weight="600">
    <text x="80" y="200" font-size="36" fill="#7db582">Phạm Gia Doanh (phDoanh)</text>
    <text x="80" y="320" font-size="52" fill="#ecf2e4">I automate the repetitive</text>
    <text x="80" y="394" font-size="52" fill="#ecf2e4">work in your business</text>
  </g>
</svg>`;

const avatarMask = `<svg xmlns="http://www.w3.org/2000/svg" width="${avatarSize}" height="${avatarSize}">
  <circle cx="${avatarSize / 2}" cy="${avatarSize / 2}" r="${avatarSize / 2}" fill="#fff"/>
</svg>`;
const avatarRing = `<svg xmlns="http://www.w3.org/2000/svg" width="${avatarSize}" height="${avatarSize}">
  <circle cx="${avatarSize / 2}" cy="${avatarSize / 2}" r="${avatarSize / 2 - 3}" fill="none" stroke="#7db582" stroke-width="6"/>
</svg>`;

const avatar = await sharp('public/ghava.jpg')
  .resize(avatarSize, avatarSize)
  .composite([{ input: Buffer.from(avatarMask), blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(Buffer.from(svg))
  .composite([
    { input: avatar, left: avatarLeft, top: avatarTop },
    { input: Buffer.from(avatarRing), left: avatarLeft, top: avatarTop },
  ])
  .png()
  .toFile('public/og.png');

const iconSize = 180;
const iconMask = `<svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}">
  <circle cx="${iconSize / 2}" cy="${iconSize / 2}" r="${iconSize / 2}" fill="#fff"/>
</svg>`;
const iconRing = `<svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}">
  <circle cx="${iconSize / 2}" cy="${iconSize / 2}" r="${iconSize / 2 - 4}" fill="none" stroke="#7db582" stroke-width="8"/>
</svg>`;

const icon = await sharp('public/ghava.jpg')
  .resize(iconSize, iconSize)
  .composite([{ input: Buffer.from(iconMask), blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(icon)
  .composite([{ input: Buffer.from(iconRing) }])
  .png()
  .toFile('public/favicon.png');
