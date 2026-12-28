import { absoluteUrl, facebookUrl, shareImage, siteDescription, siteName, siteUrl } from '../lib/site'
import { services } from './Services'

// Solo datos que ya están en el sitio. Las normas de Certifications son temas de
// capacitación, no acreditaciones: no van aquí.
const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}#organization`,
  name: siteName,
  url: siteUrl,
  logo: absoluteUrl('/favicon/android-chrome-512x512.png'),
  image: absoluteUrl(shareImage.url),
  description: siteDescription,
  sameAs: [facebookUrl],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios',
    itemListElement: services.map(({ heading, description }) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: heading, description }
    }))
  }
}

const StructuredData = () => (
  <script
    type="application/ld+json"
    // Se escapa "<" para que ningún texto pueda cerrar la etiqueta
    dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }}
  />
)

export default StructuredData
