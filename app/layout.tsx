import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import MotionProvider from '../components/MotionProvider'
import StructuredData from '../components/StructuredData'
import { shareImage, siteDescription, siteName, siteTitle, siteUrl } from '../lib/site'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: 'pruebas mecánicas, laboratorio, ensayos mecánicos, metalografía, microscopía óptica',
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  robots: 'index, follow',
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: [shareImage],
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: 'any' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/favicon/site.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: siteName,
  },
}

export const viewport: Viewport = {
  themeColor: '#102c57',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es-MX" className={poppins.variable}>
      <body>
        <StructuredData />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
