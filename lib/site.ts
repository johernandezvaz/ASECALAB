// Datos del sitio que comparten los metadatos, robots, sitemap y los datos estructurados.
// El dominio se define solo aquí.
export const siteUrl = 'https://asecalab.com.mx/'
export const siteName = 'ASE-CA LAB'
export const siteTitle = 'ASE-CA LAB | Laboratorio de Pruebas Mecánicas en Chihuahua'
export const siteDescription =
  'Laboratorio de pruebas mecánicas, metalografía y microscopía óptica en Chihuahua. Ensayos, asesoría y capacitación con registro ante la STPS.'

export const facebookUrl = 'https://www.facebook.com/profile.php?id=100068220014623'

// La genera scripts/og-image.mjs
export const shareImage = {
  url: '/og-aseca.jpg',
  width: 1200,
  height: 630,
  alt: 'Logotipo de ASE-CA LAB sobre una foto de engranes metálicos, con el texto: Laboratorio de Pruebas Mecánicas. Asesoría y Capacitación de Ensayos Mecánicos.'
}

export const absoluteUrl = (path: string) => new URL(path, siteUrl).href
