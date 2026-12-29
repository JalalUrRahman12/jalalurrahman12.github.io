import sharp from 'sharp'

// Generate responsive formats from local, unmodified source artwork.
const portrait = sharp('assets/jalal-editorial.png')
for (const width of [580, 1120]) {
  await portrait
    .clone()
    .resize(width)
    .webp({ quality: 90, alphaQuality: 92 })
    .toFile('public/jalal-' + width + '.webp')
}
const cover = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#101010"/><circle cx="890" cy="329" r="265" fill="#ff5325"/>
<g font-family="Arial, sans-serif" font-weight="bold" fill="#f5f4ef"><text x="60" y="148" font-size="25" fill="#ff6736" letter-spacing="4">SOFTWARE ENGINEER</text><text x="50" y="305" font-size="125" letter-spacing="-7">JALAL UR</text><text x="50" y="442" font-size="125" letter-spacing="-7">RAHMAN<tspan fill="#ff5325">.</tspan></text></g></svg>`)
await sharp(cover)
  .composite([
    { input: await portrait.clone().resize({ height: 610 }).png().toBuffer(), left: 647, top: 20 },
  ])
  .png({ palette: true })
  .toFile('public/share.png')
