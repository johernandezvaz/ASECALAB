// Genera public/og-aseca.jpg, la imagen para compartir (DESIGN.md 7).
// Uso, desde la raíz del repo y con las dependencias instaladas: node scripts/og-image.mjs
// Necesita internet: lee Poppins de Google Fonts, igual que next/font en el build.
import { statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createElement as h } from 'react'
import { ImageResponse } from 'next/og.js'
import sharp from 'sharp'

const WIDTH = 1200
const HEIGHT = 630
const MARGIN = 72
const LOGO_CIRCLE = 144
const LOGO = 120
const MAX_BYTES = 300 * 1024

// Mismos textos que components/Hero.tsx
const TITLE = ['Laboratorio de', 'Pruebas Mecánicas']
const SUBTITLE = ['Asesoría y Capacitación', 'de Ensayos Mecánicos']

const publicFile = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url))

const loadPoppins = async (weight) => {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Poppins:wght@${weight}`)).text()
  const url = css.match(/src: url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.ttf)\)/)?.[1]
  if (!url) throw new Error(`Google Fonts no devolvió Poppins ${weight} en TTF`)
  const response = await fetch(url)
  if (!response.ok) throw new Error(`No se pudo leer Poppins ${weight}: ${response.status}`)
  return { name: 'Poppins', weight, style: 'normal', data: await response.arrayBuffer() }
}

const lines = (texts, style) =>
  h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', ...style } },
    ...texts.map((text) => h('div', { key: text }, text)))

// Texto abajo a la izquierda. No pasa del 60 % del ancho: ahí el overlay aún cubre al 80 %.
const text = new ImageResponse(
  h('div',
    {
      style: {
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end', padding: MARGIN, fontFamily: 'Poppins'
      }
    },
    lines(TITLE, { fontSize: 68, fontWeight: 500, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#ffffff' }),
    lines(SUBTITLE, { marginTop: 24, fontSize: 40, fontWeight: 400, lineHeight: 1.3, color: '#d9e2ef' })
  ),
  { width: WIDTH, height: HEIGHT, fonts: await Promise.all([loadPoppins(500), loadPoppins(400)]) }
)

const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <defs><linearGradient id="overlay">
    <stop offset="0" stop-color="#102c57" stop-opacity="0.9"/>
    <stop offset="0.6" stop-color="#102c57" stop-opacity="0.8"/>
    <stop offset="1" stop-color="#102c57" stop-opacity="0.35"/>
  </linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#overlay)"/>
  <circle cx="${MARGIN + LOGO_CIRCLE / 2}" cy="${MARGIN + LOGO_CIRCLE / 2}" r="${LOGO_CIRCLE / 2}" fill="#ffffff"/>
</svg>`)

const logo = await sharp(publicFile('assets/ASE-CA LAB-02.png'))
  .resize(LOGO, LOGO, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer()

const output = publicFile('og-aseca.jpg')
await sharp(publicFile('assets/hero_section.jpg'))
  .resize(WIDTH, HEIGHT, { fit: 'cover' })
  .composite([
    { input: svg },
    { input: logo, left: MARGIN + (LOGO_CIRCLE - LOGO) / 2, top: MARGIN + (LOGO_CIRCLE - LOGO) / 2 },
    { input: Buffer.from(await text.arrayBuffer()) }
  ])
  .jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: '4:4:4' })
  .toFile(output)

const { size } = statSync(output)
if (size >= MAX_BYTES) throw new Error(`La imagen pesa ${size} bytes; el máximo es ${MAX_BYTES}`)
console.log(`${path.relative(process.cwd(), output)}: ${WIDTH}×${HEIGHT}, ${Math.round(size / 1024)} KB`)
