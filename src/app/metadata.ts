import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Arts Black and White | Éducation Artistique Mayotte',
  description: 'Ateliers musicaux, théâtre, projets audiovisuels et arts plastiques pour les écoles de Mayotte. De 420€ à 1240€. Musique, expression scénique, création vidéo et arts visuels.',
  keywords: [
    'éducation artistique Mayotte',
    'ateliers scolaires Mayotte',
    'musique école Mayotte',
    'théâtre scolaire',
    'audiovisuel éducatif',
    'arts plastiques Mayotte',
    'Mamoudzou',
    'association culturelle',
    'ateliers créatifs',
    'projets éducatifs'
  ],
  authors: [{ name: 'Arts Black and White' }],
  creator: 'Arts Black and White',
  publisher: 'Arts Black and White',

  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://artsblackwhite.yt',
    title: 'Arts Black and White | Éducation Artistique Mayotte',
    description: 'Ateliers artistiques pour écoles à Mayotte : musique, théâtre, audiovisuel, arts plastiques',
    siteName: 'Arts Black and White',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Arts Black and White - Éducation Artistique Mayotte',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Arts Black and White | Éducation Artistique Mayotte',
    description: 'Ateliers artistiques pour écoles à Mayotte',
    images: ['/og-image.jpg'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },

  manifest: '/site.webmanifest',
}
